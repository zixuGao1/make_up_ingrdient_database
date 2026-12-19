const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const pageSize = 12

function safeString(value, limit = 100) {
  return typeof value === 'string' ? value.slice(0, limit).trim() : ''
}

exports.main = async (event) => {
  if (event.action === 'categories') {
    const result = await db.collection('categories').orderBy('_id', 'asc').limit(100).get()
    return result.data
  }
  if (event.action === 'detail') {
    const id = safeString(event.id)
    if (!id || !/^[a-z0-9-]+$/.test(id)) return null
    const result = await db.collection('ingredients').where({ _id: id }).limit(1).get()
    return result.data[0] || null
  }
  if (event.action !== 'list') throw new Error('Unknown query action')
  const query = event.query || {}
  const path = [query.track, query.level1, query.level2].map(value => safeString(value)).filter(Boolean).join('|') || '*'
  const stage = safeString(query.stage)
  const term = safeString(query.q).toLowerCase()
  const page = Math.max(1, Math.min(10000, Math.floor(Number(query.page) || 1)))
  const criteria = { filterKeys: stage ? path + '|' + stage : path }
  if (term) criteria.searchText = db.RegExp({ regexp: term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), options: 'i' })
  const collection = db.collection('ingredients').where(criteria)
  const [count, result] = await Promise.all([
    collection.count(),
    collection.orderBy('_id', 'asc').skip((page - 1) * pageSize).limit(pageSize).get(),
  ])
  return { items: result.data, total: count.total }
}

import { getCategories, listIngredients, stages, isCloud } from '../../data/repository'
import { Category, Ingredient, Query } from '../../data/types'

const emptyQuery: Query = { q: '', track: '', level1: '', level2: '', stage: '', page: 1 }

Page({
  data: {
    query: { ...emptyQuery },
    categories: [] as Category[],
    tracks: ['全部赛道'],
    firsts: ['全部一级方向'],
    seconds: ['全部二级方向'],
    stages,
    trackIndex: 0, firstIndex: 0, secondIndex: 0, stageIndex: 0,
    items: [] as Ingredient[], total: 0, loading: false, error: '',
    cloud: isCloud,
    viewMode: 'list',
    filtersOpen: true,
  },
  requestVersion: 0,
  async onLoad(options: Record<string, string | undefined>) {
    try {
      const categories = await getCategories()
      const track = options.track || ''
      const level1 = options.level1 || ''
      const level2 = options.level2 || ''
      this.setData({ categories, tracks: ['全部赛道', ...categories.map(x => x.name)] })
      this.updateFilters(track, level1, level2)
      await this.refresh()
    } catch (_) {
      this.setData({ error: '数据库连接失败，请重试。' })
    }
  },
  updateFilters(track: string, level1 = '', level2 = '') {
    const category = this.data.categories.find(x => x.name === track)
    const firsts = ['全部一级方向', ...(category ? category.children.map(x => x.name) : [])]
    const first = category && category.children.find(x => x.name === level1)
    const seconds = ['全部二级方向', ...(first ? first.children : [])]
    this.setData({
      firsts, seconds,
      trackIndex: Math.max(0, this.data.tracks.indexOf(track)),
      firstIndex: Math.max(0, firsts.indexOf(level1)),
      secondIndex: Math.max(0, seconds.indexOf(level2)),
      query: { ...this.data.query, track: category ? track : '', level1: first ? level1 : '', level2: seconds.includes(level2) ? level2 : '', page: 1 },
    })
  },
  async refresh(append = false) {
    const version = ++this.requestVersion
    this.setData({ loading: true, error: '' })
    try {
      const result = await listIngredients(this.data.query)
      if (version !== this.requestVersion) return
      this.setData({ items: append ? [...this.data.items, ...result.items] : result.items, total: result.total, loading: false })
    } catch (_) {
      if (version === this.requestVersion) {
        if (append) this.setData({ 'query.page': this.data.query.page - 1 })
        this.setData({ loading: false, error: '查询失败，请重试。' })
      }
    }
  },
  search(e: WechatMiniprogram.Input) {
    this.setData({ 'query.q': e.detail.value, 'query.page': 1 })
    this.refresh()
  },
  clearSearch() {
    this.setData({ 'query.q': '', 'query.page': 1 })
    this.refresh()
  },
  pickTrack(e: WechatMiniprogram.TouchEvent) {
    const index = Number(e.currentTarget.dataset.index)
    this.updateFilters(index ? this.data.tracks[index] : '')
    this.refresh()
  },
  pickFirst(e: WechatMiniprogram.TouchEvent) {
    const index = Number(e.currentTarget.dataset.index)
    this.updateFilters(this.data.query.track, index ? this.data.firsts[index] : '')
    this.refresh()
  },
  pickSecond(e: WechatMiniprogram.TouchEvent) {
    const index = Number(e.currentTarget.dataset.index)
    this.updateFilters(this.data.query.track, this.data.query.level1, index ? this.data.seconds[index] : '')
    this.refresh()
  },
  pickStage(e: WechatMiniprogram.TouchEvent) {
    const index = Number(e.currentTarget.dataset.index)
    this.setData({ stageIndex: index, 'query.stage': index ? stages[index] : '', 'query.page': 1 })
    this.refresh()
  },
  setView(e: WechatMiniprogram.TouchEvent) {
    const mode = e.currentTarget.dataset.mode
    if (mode === 'table' || mode === 'list') this.setData({ viewMode: mode })
  },
  toggleFilters() {
    this.setData({ filtersOpen: !this.data.filtersOpen })
  },
  reset() {
    this.setData({ query: { ...emptyQuery }, stageIndex: 0 })
    this.updateFilters('')
    this.refresh()
  },
  loadMore() {
    if (this.data.loading || this.data.items.length >= this.data.total) return
    this.setData({ 'query.page': this.data.query.page + 1 })
    this.refresh(true)
  },
  openDetail(e: WechatMiniprogram.TouchEvent) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + encodeURIComponent(e.currentTarget.dataset.id) })
  },
  openCategories() {
    wx.navigateTo({ url: '/pages/categories/categories' })
  },
  retry() {
    this.setData({ 'query.page': 1 })
    this.refresh()
  },
  onReachBottom() { this.loadMore() },
})

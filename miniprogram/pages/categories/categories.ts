import { getCategories } from '../../data/repository'
import { Category } from '../../data/types'

Page({
  data: { categories: [] as Category[], expanded: '', error: '' },
  async onLoad() {
    try { this.setData({ categories: await getCategories() }) }
    catch (_) { this.setData({ error: '无法加载研究赛道。' }) }
  },
  toggle(e: WechatMiniprogram.TouchEvent) {
    const track = e.currentTarget.dataset.track
    this.setData({ expanded: this.data.expanded === track ? '' : track })
  },
  browse(e: WechatMiniprogram.TouchEvent) {
    const { track, first, second } = e.currentTarget.dataset
    wx.reLaunch({ url: '/pages/index/index?track=' + encodeURIComponent(track) + '&level1=' + encodeURIComponent(first || '') + '&level2=' + encodeURIComponent(second || '') })
  },
})

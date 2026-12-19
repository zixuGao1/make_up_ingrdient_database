import { getIngredient } from '../../data/repository'
import { Ingredient } from '../../data/types'

Page({
  data: { item: null as Ingredient | null, loading: true, error: '' },
  async onLoad(options: Record<string, string | undefined>) {
    try {
      const item = await getIngredient(options.id || '')
      this.setData({ item: item || null, loading: false, error: item ? '' : '未找到该分子档案。' })
    } catch (_) {
      this.setData({ loading: false, error: '无法加载分子档案，请返回重试。' })
    }
  },
  copyLink(e: WechatMiniprogram.TouchEvent) {
    wx.setClipboardData({ data: e.currentTarget.dataset.url })
  },
})

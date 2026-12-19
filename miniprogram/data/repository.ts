import { categories, ingredients } from './seed'
import { cloudEnvironment } from './config'
import { Category, Ingredient, Query } from './types'

export const pageSize = 12
export const stages = ['全部阶段', '基础研究', '体外验证', '离体研究', '动物研究', '人体研究', '商业化应用', '研究综述', '待核实']
export const isCloud = Boolean(cloudEnvironment)

export function filterKey(query: Query): string {
  const path = [query.track, query.level1, query.level2].filter(Boolean).join('|') || '*'
  return query.stage ? path + '|' + query.stage : path
}

async function call<T>(action: string, data: object = {}): Promise<T> {
  const response = await wx.cloud.callFunction({ name: 'queryDatabase', data: { action, ...data } })
  return response.result as T
}

export async function getCategories(): Promise<Category[]> {
  return isCloud ? call<Category[]>('categories') : categories
}

export async function getIngredient(id: string): Promise<Ingredient | undefined> {
  return isCloud ? call<Ingredient | undefined>('detail', { id }) : ingredients.find(item => item._id === id)
}

export async function listIngredients(query: Query): Promise<{items: Ingredient[]; total: number}> {
  if (isCloud) return call('list', { query })
  const key = filterKey(query)
  const term = query.q.trim().toLowerCase()
  const matches = ingredients.filter(item => item.filterKeys.includes(key) && item.searchText.includes(term))
  const offset = (query.page - 1) * pageSize
  return { items: matches.slice(offset, offset + pageSize), total: matches.length }
}

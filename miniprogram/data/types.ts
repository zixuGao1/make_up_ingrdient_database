export interface Classification {
  track: string
  level1: string
  level2: string
}

export interface Source {
  title: string
  url: string
  kind: string
}

export interface Product {
  name: string
  brand: string
  application: string
  url: string
}

export interface Ingredient {
  _id: string
  name: string
  english: string
  inci: string
  aliases: string[]
  cas: string | null
  formula: string | null
  chemical: string
  efficacy: string
  mechanism: string
  delivery: string
  products: Product[]
  stage: string
  classifications: Classification[]
  sources: Source[]
  reviewStatus: string
  updatedAt: string
  filterKeys: string[]
  searchText: string
}

export interface Category {
  _id: string
  name: string
  children: { name: string; children: string[] }[]
}

export interface Query {
  q: string
  track: string
  level1: string
  level2: string
  stage: string
  page: number
}

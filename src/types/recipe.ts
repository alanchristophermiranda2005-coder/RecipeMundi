export type RecipeCategory = 'pratos-principais' | 'saladas' | 'sobremesas' | 'bebidas'

export interface Recipe {
  id: number
  categoria: RecipeCategory
  nome: string
  descricao: string
  ingredientes: string[]
  modoPreparo: string
  tempo: string
  imagem: string
}

export interface CategoryInfo {
  slug: RecipeCategory
  nome: string
}

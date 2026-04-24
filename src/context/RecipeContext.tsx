import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import type { Recipe, RecipeCategory } from '../types/recipe'

interface RecipeContextType {
  recipes: Recipe[]
  isLoading: boolean
  getRecipesByCategory: (category: RecipeCategory) => Recipe[]
  getRecipeById: (id: number) => Recipe | undefined
}

const RecipeContext = createContext<RecipeContextType | null>(null)

export function RecipeProvider({ children }: PropsWithChildren) {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadRecipes() {
      try {
        const response = await fetch('/data/receitas.json')
        const data: Recipe[] = await response.json()
        setRecipes(data)
      } finally {
        setIsLoading(false)
      }
    }

    loadRecipes()
  }, [])

  const value = useMemo<RecipeContextType>(
    () => ({
      recipes,
      isLoading,
      getRecipesByCategory: (category) => recipes.filter((recipe) => recipe.categoria === category),
      getRecipeById: (id) => recipes.find((recipe) => recipe.id === id),
    }),
    [isLoading, recipes],
  )

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>
}

export function useRecipes() {
  const context = useContext(RecipeContext)
  if (!context) {
    throw new Error('useRecipes deve ser usado dentro de RecipeProvider')
  }
  return context
}

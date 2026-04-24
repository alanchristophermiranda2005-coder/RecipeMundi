import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { RecipeCard } from '../components/RecipeCard'
import { useRecipes } from '../context/RecipeContext'
import { categories } from '../data/categories'
import type { RecipeCategory } from '../types/recipe'

export function CategoryRecipesPage() {
  const { categoriaSlug } = useParams()
  const { getRecipesByCategory, isLoading } = useRecipes()

  const category = categories.find((item) => item.slug === categoriaSlug)
  const recipes = useMemo(() => {
    if (!categoriaSlug || !category) {
      return []
    }
    return getRecipesByCategory(categoriaSlug as RecipeCategory)
  }, [categoriaSlug, category, getRecipesByCategory])

  if (isLoading) {
    return <p className="py-24 text-center text-lg">Carregando receitas da categoria...</p>
  }

  if (!category) {
    return <p className="py-24 text-center text-lg">Categoria não encontrada.</p>
  }

  return (
    <section className="space-y-8 py-10">
      <h1 className="font-display text-4xl font-bold text-brand-900 md:text-5xl">{category.nome}</h1>
      <p className="text-base text-stone-600 md:text-lg">{recipes.length} receitas encontradas.</p>
      <div className="grid gap-6 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  )
}

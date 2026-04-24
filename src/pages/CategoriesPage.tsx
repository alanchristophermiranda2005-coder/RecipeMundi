import { CategoryCard } from '../components/CategoryCard'
import { useRecipes } from '../context/RecipeContext'
import { categories } from '../data/categories'

export function CategoriesPage() {
  const { getRecipesByCategory, isLoading } = useRecipes()

  if (isLoading) {
    return <p className="py-24 text-center text-lg">Carregando categorias...</p>
  }

  return (
    <section className="space-y-8 py-10">
      <h1 className="font-display text-4xl font-bold text-brand-900 md:text-5xl">Categorias</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <CategoryCard
            key={category.slug}
            category={category}
            total={getRecipesByCategory(category.slug).length}
          />
        ))}
      </div>
    </section>
  )
}

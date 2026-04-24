import { Link } from 'react-router-dom'
import { CategoryCard } from '../components/CategoryCard'
import { RecipeCard } from '../components/RecipeCard'
import { useRecipes } from '../context/RecipeContext'
import { categories } from '../data/categories'

export function HomePage() {
  const { recipes, getRecipesByCategory, isLoading } = useRecipes()
  const destaque = getRecipesByCategory('pratos-principais').slice(0, 3)

  if (isLoading) {
    return <p className="py-24 text-center text-lg">Carregando receitas...</p>
  }

  return (
    <div className="space-y-14 py-8">
      <section className="grid overflow-hidden rounded-3xl bg-brand-900 text-white lg:grid-cols-2">
        <div className="space-y-5 p-8 md:p-12">
          <span className="inline-block rounded-full bg-brand-800 px-4 py-2 text-sm font-semibold uppercase tracking-wider">
            Livro de receitas
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
            Cozinhe com sabor e simplicidade.
          </h1>
          <p className="max-w-2xl text-lg text-stone-100 md:text-xl">
            Mais de 60 receitas entre pratos principais, saladas, sobremesas e bebidas para todas as
            ocasiões.
          </p>
        </div>
        <img
          src="https://blog.belasartes.br/wp-content/uploads/2022/09/Belas-artes-cozinha-industrial.png"
    
          className="h-full min-h-[340px] w-full object-cover"
        />
      </section>

      <section className="space-y-7">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-4xl font-bold text-brand-900 md:text-5xl">Categorias</h2>
            <p className="mt-1 text-lg text-stone-600 md:text-xl">Navegue pelas seções do nosso livro.</p>
          </div>
          <Link to="/categorias" className="text-base font-semibold text-brand-800 hover:underline md:text-lg">
            Ver todas
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              total={getRecipesByCategory(category.slug).length}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-4xl font-bold text-brand-900 md:text-5xl">Em destaque</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {destaque.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
        <p className="text-lg text-stone-500">Total de receitas cadastradas: {recipes.length}</p>
      </section>
    </div>
  )
}

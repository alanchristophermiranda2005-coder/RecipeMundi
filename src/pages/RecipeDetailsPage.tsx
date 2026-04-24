import { useParams } from 'react-router-dom'
import { useRecipes } from '../context/RecipeContext'

export function RecipeDetailsPage() {
  const { id } = useParams()
  const { getRecipeById, isLoading } = useRecipes()
  const recipe = getRecipeById(Number(id))

  if (isLoading) {
    return <p className="py-24 text-center text-lg">Carregando detalhes da receita...</p>
  }

  if (!recipe) {
    return <p className="py-24 text-center text-lg">Receita não encontrada.</p>
  }

  return (
    <article className="space-y-8 py-10">
      <img src={recipe.imagem} alt={recipe.nome} className="h-[420px] w-full rounded-3xl object-cover" />
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
          {recipe.categoria.replace('-', ' ')}
        </p>
        <h1 className="font-display text-4xl font-bold text-stone-800 md:text-5xl">{recipe.nome}</h1>
        <p className="text-lg text-stone-600 md:text-xl">{recipe.descricao}</p>
        <p className="text-base text-stone-700 md:text-lg">Tempo estimado: {recipe.tempo}</p>
      </div>

      <section className="grid gap-8 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-brand-900 md:text-4xl">Ingredientes</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-base md:text-lg">
            {recipe.ingredientes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold text-brand-900 md:text-4xl">Modo de preparo</h2>
          <p className="mt-4 text-base leading-relaxed text-stone-700 md:text-lg">{recipe.modoPreparo}</p>
        </div>
      </section>
    </article>
  )
}

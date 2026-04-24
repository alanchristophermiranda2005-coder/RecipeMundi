import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'

interface RecipeCardProps {
  recipe: Recipe
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <img src={recipe.imagem} alt={recipe.nome} className="h-60 w-full object-cover" />
      <div className="space-y-3 p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
          {recipe.categoria.replace('-', ' ')}
        </p>
        <h3 className="font-display text-3xl font-semibold text-stone-800">{recipe.nome}</h3>
        <p className="text-base text-stone-600">{recipe.descricao}</p>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-base text-stone-600">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6l4 2" />
            </svg>
            {recipe.tempo}
          </span>
          <Link
            to={`/receitas/${recipe.id}`}
            className="rounded-full border border-brand-800 px-4 py-2 font-medium text-brand-800 transition hover:bg-brand-800 hover:text-white"
          >
            Ver receita
          </Link>
        </div>
      </div>
    </article>
  )
}

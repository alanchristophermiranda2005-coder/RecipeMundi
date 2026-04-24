import { Link } from 'react-router-dom'
import type { CategoryInfo } from '../types/recipe'

interface CategoryCardProps {
  category: CategoryInfo
  total: number
}

export function CategoryCard({ category, total }: CategoryCardProps) {
  return (
    <Link
      to={`/categorias/${category.slug}`}
      className="block rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">Categoria</p>
      <h3 className="mt-4 font-display text-3xl font-semibold text-stone-800 md:text-4xl">{category.nome}</h3>
      <p className="mt-2 text-lg text-stone-600">{total} receitas</p>
    </Link>
  )
}

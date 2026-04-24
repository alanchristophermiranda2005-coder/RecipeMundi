import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="space-y-6 py-24 text-center">
      <h1 className="font-display text-7xl font-bold text-brand-900">404</h1>
      <p className="text-2xl text-stone-600">Página não encontrada.</p>
      <Link to="/" className="text-xl font-semibold text-brand-800 hover:underline">
        Voltar para a home
      </Link>
    </section>
  )
}

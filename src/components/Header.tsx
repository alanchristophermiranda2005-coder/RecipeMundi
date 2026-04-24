import { Link, NavLink } from 'react-router-dom'

const navigationItems = [
  { to: '/', label: 'Início' },
  { to: '/categorias', label: 'Categorias' },
  { to: '/sugerir-receita', label: 'Sugerir Receita' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-3 text-brand-900">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-800 text-white" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
              <path d="M4 11h16v2a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" />
              <path d="M20 12h1a2 2 0 0 1 0 4h-1" />
              <path d="M8 5v2M12 4v3M16 5v2" />
            </svg>
          </span>
          <span className="font-display text-2xl font-bold leading-none md:text-3xl">RecipeMundi</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive ? 'text-brand-800' : 'text-stone-600 hover:text-brand-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/login"
            className="rounded-full bg-brand-800 px-5 py-2 font-semibold text-white transition hover:bg-brand-900"
          >
            Entrar
          </NavLink>
        </nav>
      </div>
      <nav className="mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto px-4 pb-3 md:hidden">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `whitespace-nowrap text-sm font-medium ${isActive ? 'text-brand-800' : 'text-stone-600'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink
          to="/login"
          className="whitespace-nowrap rounded-full bg-brand-800 px-4 py-1.5 text-sm font-semibold text-white"
        >
          Entrar
        </NavLink>
      </nav>
    </header>
  )
}

import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Layout } from './components/Layout'
import { RecipeProvider } from './context/RecipeContext'
import { CategoriesPage } from './pages/CategoriesPage'
import { CategoryRecipesPage } from './pages/CategoryRecipesPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RecipeDetailsPage } from './pages/RecipeDetailsPage'
import { SuggestRecipePage } from './pages/SuggestRecipePage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'categorias', element: <CategoriesPage /> },
      { path: 'categorias/:categoriaSlug', element: <CategoryRecipesPage /> },
      { path: 'receitas/:id', element: <RecipeDetailsPage /> },
      { path: 'sugerir-receita', element: <SuggestRecipePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'inicio', element: <Navigate to="/" replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

function App() {
  return (
    <RecipeProvider>
      <RouterProvider router={router} />
    </RecipeProvider>
  )
}

export default App

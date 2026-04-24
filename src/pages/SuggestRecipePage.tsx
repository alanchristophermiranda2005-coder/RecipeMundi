import { useForm } from 'react-hook-form'

interface SuggestionForm {
  nome: string
  email: string
  categoria: string
  receita: string
}

export function SuggestRecipePage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<SuggestionForm>()

  function onSubmit(data: SuggestionForm) {
    console.log('Sugestao enviada:', data)
    reset()
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6 py-10">
      <h1 className="font-display text-4xl font-bold text-brand-900 md:text-5xl">Sugerir Receita</h1>
      <p className="text-base text-stone-600 md:text-lg">
        Envie uma sugestão para as próximas atualizações do nosso livro digital.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-3xl bg-white p-8 shadow-sm">
        <div>
          <label htmlFor="nome" className="mb-2 block text-base font-medium text-stone-700">
            Nome
          </label>
          <input
            id="nome"
            className="w-full rounded-xl border border-stone-300 px-4 py-3"
            {...register('nome', { required: 'Informe seu nome.' })}
          />
          {errors.nome && <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-base font-medium text-stone-700">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            className="w-full rounded-xl border border-stone-300 px-4 py-3"
            {...register('email', {
              required: 'Informe seu e-mail.',
              pattern: { value: /\S+@\S+\.\S+/, message: 'Informe um e-mail válido.' },
            })}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="categoria" className="mb-2 block text-base font-medium text-stone-700">
            Categoria
          </label>
          <select
            id="categoria"
            className="w-full rounded-xl border border-stone-300 px-4 py-3"
            {...register('categoria', { required: 'Selecione uma categoria.' })}
          >
            <option value="">Selecione</option>
            <option value="pratos-principais">Pratos Principais</option>
            <option value="saladas">Saladas</option>
            <option value="sobremesas">Sobremesas</option>
            <option value="bebidas">Bebidas</option>
          </select>
          {errors.categoria && <p className="mt-1 text-sm text-red-600">{errors.categoria.message}</p>}
        </div>

        <div>
          <label htmlFor="receita" className="mb-2 block text-base font-medium text-stone-700">
            Sua sugestão
          </label>
          <textarea
            id="receita"
            rows={5}
            className="w-full rounded-xl border border-stone-300 px-4 py-3"
            {...register('receita', {
              required: 'Descreva sua receita.',
              minLength: { value: 20, message: 'Descreva com pelo menos 20 caracteres.' },
            })}
          />
          {errors.receita && <p className="mt-1 text-sm text-red-600">{errors.receita.message}</p>}
        </div>

        <button
          type="submit"
          className="rounded-full bg-brand-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-900"
        >
          Enviar sugestão
        </button>

        {isSubmitSuccessful && <p className="text-green-700">Sugestão enviada com sucesso.</p>}
      </form>
    </section>
  )
}

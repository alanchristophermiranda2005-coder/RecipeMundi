import { useState } from 'react'
import type { FormEvent } from 'react'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email || !senha) {
      setMessage('Preencha e-mail e senha para entrar.')
      return
    }
    setMessage('Login simulado com sucesso.')
  }

  return (
    <section className="mx-auto max-w-xl space-y-6 py-10">
      <h1 className="font-display text-4xl font-bold text-brand-900 md:text-5xl">Entrar</h1>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl bg-white p-8 shadow-sm">
        <div>
          <label htmlFor="email-login" className="mb-2 block text-base font-medium text-stone-700">
            E-mail
          </label>
          <input
            id="email-login"
            type="email"
            className="w-full rounded-xl border border-stone-300 px-4 py-3"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="senha-login" className="mb-2 block text-base font-medium text-stone-700">
            Senha
          </label>
          <input
            id="senha-login"
            type="password"
            className="w-full rounded-xl border border-stone-300 px-4 py-3"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-brand-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-900"
        >
          Entrar
        </button>
        {message && <p className="text-stone-700">{message}</p>}
      </form>
    </section>
  )
}

import { useId, useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import type { Location } from 'react-router'
import { Field } from '../components/Field'
import { Header } from '../components/Header'
import { Layout } from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import './AuthPages.css'

export function LoginPage() {
  const { status, login } = useAuth()
  const location = useLocation()
  const previous = (location.state as { from?: Location } | null)?.from
  const target = previous && /^\/(?:feed\/?|profile\/[^/]+\/?)$/.test(previous.pathname)
    ? { pathname: previous.pathname, search: previous.search, hash: previous.hash }
    : '/feed'

  const id = useId()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    setError(null)
    setPending(true)
    try {
      await login(username.trim(), password)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Connexion impossible')
    } finally {
      setPending(false)
    }
  }

  if (status === 'authed') return <Navigate to={target} replace />

  return (
    <Layout header={<Header />}>
      {status === 'loading'
        ? <p role="status">Vérification de la session…</p>
        : (
          <section className="auth-card" aria-labelledby={`${id}-title`}>
            <h1 id={`${id}-title`}>Connexion</h1>
            <form onSubmit={submit} aria-busy={pending}>
              <Field id={`${id}-username`} label="Identifiant">
                <input id={`${id}-username`} name="username" autoComplete="username" value={username}
                  onChange={(event) => setUsername(event.currentTarget.value)} disabled={pending} required />
              </Field>
              <Field id={`${id}-password`} label="Mot de passe">
                <input id={`${id}-password`} name="password" type="password" autoComplete="current-password" value={password}
                  onChange={(event) => setPassword(event.currentTarget.value)} disabled={pending} required />
              </Field>
              {error && <p className="field__error" role="alert">{error}</p>}
              <button type="submit" className="btn btn--primary" disabled={pending}>
                {pending ? 'Connexion…' : 'Se connecter'}
              </button>
            </form>
            <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
          </section>
        )}
    </Layout>
  )
}

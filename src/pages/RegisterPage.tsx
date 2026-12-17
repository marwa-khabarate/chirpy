import { useId, useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, Navigate } from 'react-router'
import { z } from 'zod'
import { Field } from '../components/Field'
import { Header } from '../components/Header'
import { Layout } from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { RegisterSchema } from '../schemas/register'
import type { RegisterInput } from '../schemas/register'
import './AuthPages.css'

const fields = [
  { name: 'username', label: 'Identifiant', type: 'text', autoComplete: 'username' },
  { name: 'displayName', label: 'Nom affiché', type: 'text', autoComplete: 'name' },
  { name: 'password', label: 'Mot de passe', type: 'password', autoComplete: 'new-password' },
] as const

export function RegisterPage() {
  const { status, register } = useAuth()
  const id = useId()
  const [draft, setDraft] = useState<RegisterInput>({ username: '', displayName: '', password: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterInput, string[]>>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    setServerError(null)
    const result = RegisterSchema.safeParse(draft)
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors)
      return
    }

    setErrors({})
    setPending(true)
    try {
      const { username, password, displayName } = result.data
      await register(username, password, displayName)
    } catch (cause) {
      setServerError(cause instanceof Error ? cause.message : 'Inscription impossible')
    } finally {
      setPending(false)
    }
  }

  if (status === 'authed') return <Navigate to="/feed" replace />

  return (
    <Layout header={<Header />}>
      {status === 'loading'
        ? <p role="status">Vérification de la session…</p>
        : (
          <section className="auth-card" aria-labelledby={`${id}-title`}>
            <h1 id={`${id}-title`}>Créer un compte</h1>
            <form onSubmit={submit} aria-busy={pending} noValidate>
              {fields.map(({ name, label, type, autoComplete }) => {
                const fieldId = `${id}-${name}`
                const error = errors[name]?.[0]

                return (
                  <Field key={name} id={fieldId} label={label} error={error}>
                    <input id={fieldId} name={name} type={type} autoComplete={autoComplete}
                      value={draft[name]} disabled={pending} required aria-invalid={Boolean(error)}
                      aria-describedby={error ? `${fieldId}-error` : undefined}
                      onChange={(event) => {
                        const value = event.currentTarget.value
                        setDraft((previous) => ({ ...previous, [name]: value }))
                        setErrors((previous) => ({ ...previous, [name]: undefined }))
                        setServerError(null)
                      }} />
                  </Field>
                )
              })}
              {serverError && <p className="field__error" role="alert">{serverError}</p>}
              <button type="submit" className="btn btn--primary" disabled={pending}>
                {pending ? 'Inscription…' : 'S’inscrire'}
              </button>
            </form>
            <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
          </section>
        )}
    </Layout>
  )
}

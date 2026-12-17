import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { Header } from './Header'
import { Layout } from './Layout'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return <Layout header={<Header />}><p role="status">Vérification de la session…</p></Layout>
  }
  if (status === 'anon') return <Navigate to="/login" replace state={{ from: location }} />

  return children
}

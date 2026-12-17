import { Link } from 'react-router'
import { Header } from '../components/Header'
import { Layout } from '../components/Layout'
import './AuthPages.css'

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <section className="auth-card">
        <h1>Page introuvable</h1>
        <Link to="/feed">Retour au fil</Link>
      </section>
    </Layout>
  )
}

import { NavLink } from 'react-router'
import { useAuth } from '../context/AuthContext'
import './Header.css'

export function Header() {
  const { status, user, logout } = useAuth()

  return (
    <div className="header">
      <NavLink to="/feed" className="header__logo" aria-label="Chirpy, accueil">C</NavLink>
      <p className="header__title">Chirpy</p>
      <nav className="header__nav" aria-label="Navigation principale">
        {user && (
          <>
            <NavLink to="/feed">Fil</NavLink>
            <NavLink to={`/profile/${encodeURIComponent(user.username)}`}>@{user.username}</NavLink>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>Déconnexion</button>
          </>
        )}
        {status === 'anon' && <NavLink to="/login">Connexion</NavLink>}
      </nav>
    </div>
  )
}

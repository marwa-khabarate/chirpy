import './Header.css'

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <h1>Chirpy<span aria-hidden="true">.</span></h1>
        <p>Les petites nouvelles du jour.</p>
      </div>
    </header>
  )
}

import { NavLink, Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <>
      <div className="demo-banner" role="status">
        <strong>Demo / Testdaten</strong>
        <span>Keine echten Profile · Keine Zahlungen · Nur Jahreslisting-Konzept</span>
      </div>
      <div className="shell">
        <header className="site-header">
          <NavLink to="/" className="brand" end>
            Listora<span>.</span>
          </NavLink>
          <nav className="nav" aria-label="Hauptnavigation">
            <NavLink to="/verzeichnis" end>
              Verzeichnis
            </NavLink>
            <NavLink to="/listing" end>
              Jahreslisting
            </NavLink>
          </nav>
        </header>
      </div>
      <Outlet />
      <footer className="site-footer">
        <div className="shell">
          <p>
            © {new Date().getFullYear()} Listora Demo · Nur für Personen ab 18 Jahren · Keine
            Vermittlung, keine Client-Buchungen.
          </p>
          <p className="legal-strip">Fiktive Daten · Kein Scraping · Keine echte Zahlungsabwicklung</p>
        </div>
      </footer>
    </>
  )
}

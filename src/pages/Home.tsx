import { Link } from 'react-router-dom'

export function Home() {
  return (
    <main>
      <div className="shell">
        <section className="hero" aria-label="Listora Hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-content">
            <p className="hero-brand">
              Listora<em>.</em>
            </p>
            <h1>Jahreslisting für selbständige Profile — ohne Buchungskasse.</h1>
            <p>
              Ein klares Verzeichnis: Sichtbarkeit gegen Jahresgebühr. Keine Termine, keine
              Client-Zahlungen, keine Vermittlung auf der Plattform.
            </p>
            <div className="cta-row">
              <Link className="btn btn-primary" to="/verzeichnis">
                Demo-Verzeichnis öffnen
              </Link>
              <Link className="btn btn-ghost" to="/listing">
                Listing-Stub ansehen
              </Link>
            </div>
            <p className="age-note" style={{ color: 'rgba(247,251,250,0.78)' }}>
              Nur für Erwachsene (18+). Dies ist eine Test-/Demo-Oberfläche mit fiktiven Daten.
            </p>
          </div>
        </section>
      </div>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <h2>Was diese Demo zeigt</h2>
            <p>
              Ein schlankes Konzept für ein internationales Profilverzeichnis — finanziert über
              jährliche Listing-Gebühren der Profilinhaber:innen.
            </p>
          </div>
          <div className="feature-list">
            <article className="feature">
              <h3>Nur Verzeichnis</h3>
              <p>
                Profile browsen und filtern. Keine Chat-Kasse, kein Escrow, keine Terminbuchung über
                Listora.
              </p>
            </article>
            <article className="feature">
              <h3>Jahresgebühr</h3>
              <p>
                Umsatzmodell: feste Jahresgebühr pro Listing. Der Signup-Flow hier ist ein Stub ohne
                echte Zahlung.
              </p>
            </article>
            <article className="feature">
              <h3>Demo-Daten</h3>
              <p>
                Alle Profile sind synthetisch. Keine echten Anzeigen, keine gescrapten Inhalte, klar
                als Test gekennzeichnet.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

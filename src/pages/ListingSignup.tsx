import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

export function ListingSignup() {
  const [done, setDone] = useState(false)
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [email, setEmail] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setDone(true)
  }

  return (
    <main className="shell">
      <div className="signup">
        {done ? (
          <div className="success">
            <h2>Demo gespeichert</h2>
            <p className="page-lead" style={{ marginInline: 'auto' }}>
              Danke, {name || 'Demo'} — in der echten Produktversion würde hier die
              Jahresgebühr-Zahlung folgen. In dieser Test-App wird <strong>nichts abgebucht</strong>{' '}
              und nichts dauerhaft gespeichert.
            </p>
            <div className="cta-row" style={{ justifyContent: 'center', marginTop: '1.25rem' }}>
              <Link className="btn btn-primary" to="/verzeichnis">
                Zum Verzeichnis
              </Link>
              <button type="button" className="btn btn-ghost" onClick={() => setDone(false)}>
                Nochmal
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1>Jahreslisting anmelden</h1>
            <p className="page-lead">
              Stub-Flow für Profilinhaber:innen. Konzept: eine jährliche Listing-Gebühr — keine
              Client-Buchungen, keine Plattform-Provision auf Termine.
            </p>
            <div className="notice">
              Altersnachweis 18+ erforderlich (hier nur bestätigt per Checkbox). Keine echte
              Zahlungsintegration in der Demo.
            </div>
            <form onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="displayName">Anzeigename</label>
                <input
                  id="displayName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="z. B. Mira V."
                />
              </div>
              <div className="field">
                <label htmlFor="listingCity">Stadt</label>
                <input
                  id="listingCity"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="z. B. Wien"
                />
              </div>
              <div className="field">
                <label htmlFor="email">E-Mail (Demo)</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </div>
              <label
                style={{
                  display: 'flex',
                  gap: '0.6rem',
                  alignItems: 'flex-start',
                  fontSize: '0.92rem',
                  color: 'var(--ink-soft)',
                }}
              >
                <input type="checkbox" required style={{ marginTop: '0.2rem' }} />
                <span>
                  Ich bestätige, dass ich 18 Jahre oder älter bin und verstehe, dass dies nur eine
                  Demo ohne echte Veröffentlichung oder Zahlung ist.
                </span>
              </label>
              <button className="btn btn-primary" type="submit">
                Demo-Listing anlegen (ohne Zahlung)
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  )
}

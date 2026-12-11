import { Link, useParams } from 'react-router-dom'
import { getProfile } from '../data/profiles'

export function ProfileDetail() {
  const { id } = useParams()
  const profile = id ? getProfile(id) : undefined

  if (!profile) {
    return (
      <main className="shell" style={{ paddingBottom: '3rem' }}>
        <h1 className="page-title">Profil nicht gefunden</h1>
        <p className="page-lead">Dieses Demo-Profil existiert nicht.</p>
        <Link className="btn btn-primary" to="/verzeichnis">
          Zurück zum Verzeichnis
        </Link>
      </main>
    )
  }

  return (
    <main className="shell">
      <p className="meta" style={{ marginTop: '1.25rem' }}>
        <Link to="/verzeichnis">← Verzeichnis</Link>
      </p>
      <div className="detail">
        <div
          className="portrait"
          style={{
            background: `linear-gradient(145deg, ${profile.accent}, #1a2422 70%)`,
          }}
        >
          <strong>
            {profile.displayName}
            <br />
            <span style={{ fontWeight: 400, fontSize: '1rem', opacity: 0.9 }}>
              {profile.city} · Demo
            </span>
          </strong>
        </div>
        <div className="detail-panel">
          <p className="meta">
            {profile.city}, {profile.country} · {profile.age} Jahre · 18+
          </p>
          <h1>{profile.displayName}</h1>
          <p className="tagline">{profile.tagline}</p>
          <div className="chip-row">
            {profile.languages.map((lang) => (
              <span className="chip" key={lang}>
                {lang}
              </span>
            ))}
            {profile.verified ? <span className="chip">Demo-verifiziert</span> : null}
          </div>
          <p className="about">{profile.about}</p>
          <div className="notice">
            Listora ist ein Verzeichnis. Kontakt und Termine liegen außerhalb der Plattform — in
            dieser Demo gibt es weder Kontaktformular noch Zahlung.
          </div>
          <div className="cta-row" style={{ marginTop: '1.25rem' }}>
            <Link className="btn btn-ghost" to="/verzeichnis">
              Weitere Profile
            </Link>
            <Link className="btn btn-primary" to="/listing">
              Eigenes Jahreslisting (Stub)
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cities, countries, profiles } from '../data/profiles'

export function Directory() {
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return profiles.filter((p) => {
      if (city && p.city !== city) return false
      if (country && p.country !== country) return false
      if (!q) return true
      const hay = `${p.displayName} ${p.city} ${p.tagline} ${p.languages.join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, city, country])

  return (
    <main className="shell" style={{ paddingBottom: '2rem' }}>
      <h1 className="page-title">Verzeichnis</h1>
      <p className="page-lead">
        Suche und Filter über fiktive Demo-Profile (18+). In Produktion wären das freigegebene
        Jahreslistings — weiterhin ohne Client-Buchungen.
      </p>

      <div className="filters">
        <div className="field">
          <label htmlFor="q">Suche</label>
          <input
            id="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, Stadt, Sprache…"
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor="city">Stadt</label>
          <select id="city" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Alle</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="country">Land</label>
          <select id="country" value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">Alle</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setQuery('')
            setCity('')
            setCountry('')
          }}
        >
          Zurücksetzen
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">Keine Demo-Profile für diese Filter.</p>
      ) : (
        <ul className="profile-grid">
          {filtered.map((p, i) => (
            <li key={p.id} style={{ animationDelay: `${i * 0.04}s` }}>
              <Link className="profile-tile" to={`/profil/${p.id}`}>
                <div className="swatch" style={{ background: p.accent }} aria-hidden="true" />
                <h3>{p.displayName}</h3>
                <p className="meta">
                  {p.city}, {p.country} · {p.age} Jahre
                </p>
                <p className="tagline">{p.tagline}</p>
                {p.verified ? <span className="badge">Demo-verifiziert</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

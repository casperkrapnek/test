export type Profile = {
  id: string
  displayName: string
  city: string
  country: string
  languages: string[]
  age: number
  tagline: string
  about: string
  accent: string
  verified: boolean
}

/** Fiktive Demo-Profile — keine echten Personen, kein Scraping. */
export const profiles: Profile[] = [
  {
    id: 'mira-vienna',
    displayName: 'Mira V.',
    city: 'Wien',
    country: 'AT',
    languages: ['Deutsch', 'Englisch'],
    age: 28,
    tagline: 'Ruhige Präsenz, klare Grenzen, elegante Verabredungen.',
    about:
      'Demo-Profil. In der echten Listora-Welt würde hier ein selbst verfasstes Listing stehen — ohne Buchungsfunktion auf der Plattform.',
    accent: '#0F6B66',
    verified: true,
  },
  {
    id: 'elena-berlin',
    displayName: 'Elena K.',
    city: 'Berlin',
    country: 'DE',
    languages: ['Deutsch', 'Englisch', 'Spanisch'],
    age: 31,
    tagline: 'Stadtlicht und Gespräche — diskret und selbstbestimmt.',
    about:
      'Fiktives Demo-Listing für Layout- und Suchtests. Keine echten Kontaktdaten.',
    accent: '#3D5A80',
    verified: true,
  },
  {
    id: 'sofia-zurich',
    displayName: 'Sofia R.',
    city: 'Zürich',
    country: 'CH',
    languages: ['Deutsch', 'Französisch', 'Englisch'],
    age: 26,
    tagline: 'Klar, warm, professionell — Listing ohne Vermittlung.',
    about:
      'Nur Testdaten. Listora vermittelt keine Termine und nimmt keine Client-Zahlungen an.',
    accent: '#8B5E3C',
    verified: false,
  },
  {
    id: 'luna-munich',
    displayName: 'Luna M.',
    city: 'München',
    country: 'DE',
    languages: ['Deutsch', 'Italienisch'],
    age: 29,
    tagline: 'Abendliche Atmosphäre, stilvoll und unaufgeregt.',
    about:
      'Platzhaltertext für die Demo-App. Alter 18+ bestätigt (fiktiv).',
    accent: '#5C6B73',
    verified: true,
  },
  {
    id: 'aria-hamburg',
    displayName: 'Aria N.',
    city: 'Hamburg',
    country: 'DE',
    languages: ['Deutsch', 'Englisch', 'Dänisch'],
    age: 33,
    tagline: 'Nordlicht-Stimmung — Sichtbarkeit statt Buchungskasse.',
    about:
      'Dieses Profil existiert nur in der Demo. Jahreslisting-Modell, keine Client-Payments.',
    accent: '#2A6F7F',
    verified: false,
  },
  {
    id: 'nina-salzburg',
    displayName: 'Nina H.',
    city: 'Salzburg',
    country: 'AT',
    languages: ['Deutsch', 'Englisch'],
    age: 27,
    tagline: 'Kleine Stadt, große Diskretion — nur Verzeichnis.',
    about:
      'Demo-Eintrag zur Illustration von Stadtfiltern und Detailseiten.',
    accent: '#6B4F4F',
    verified: true,
  },
  {
    id: 'clara-cologne',
    displayName: 'Clara D.',
    city: 'Köln',
    country: 'DE',
    languages: ['Deutsch', 'Französisch'],
    age: 30,
    tagline: 'Offen, freundlich, mit klarer Profilstruktur.',
    about:
      'Kein Scraping, keine echten Anzeigen. Rein synthetische Demo-Daten.',
    accent: '#4A6741',
    verified: true,
  },
  {
    id: 'vera-geneva',
    displayName: 'Vera L.',
    city: 'Genf',
    country: 'CH',
    languages: ['Französisch', 'Englisch', 'Deutsch'],
    age: 34,
    tagline: 'International lesbar, lokal verankert.',
    about:
      'Stub-Profil für Mehrsprachigkeit und Länderfilter in der Demo.',
    accent: '#1F4E5F',
    verified: false,
  },
]

export const cities = [...new Set(profiles.map((p) => p.city))].sort()
export const countries = [...new Set(profiles.map((p) => p.country))].sort()

export function getProfile(id: string): Profile | undefined {
  return profiles.find((p) => p.id === id)
}

# Listora (Demo)

Test-/Demo-Webapp für ein internationales **Profilverzeichnis** mit jährlicher Listing-Gebühr.
Keine Client-Buchungen, keine echten Zahlungen, nur fiktive Daten (18+).

## Lokal starten

```bash
npm install
npm run dev
```

Produktion-Build:

```bash
npm run build
npm run preview
```

## Routen

| Pfad | Inhalt |
|------|--------|
| `/` | Marketing-Homepage |
| `/verzeichnis` | Demo-Profile browsen/suchen |
| `/profil/:id` | Profildetail |
| `/listing` | Stub für Jahreslisting-Signup (ohne Zahlung) |

/* Demo-Daten · Unsplash (18+ Stock)
   Jede Foto-ID global einzigartig. Cover = Galerie[0].
   Galerien nach Modell-Ähnlichkeit sortiert (nicht random Stock). */
(function () {
  function u(id, w) {
    return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + w + "&q=85";
  }

  window.DV_LADIES = {
    sofia: {
      id: "sofia",
      name: "Sofia",
      age: 24,
      origin: "Ungarn",
      height: "168 cm",
      bust: "75B",
      languages: "DE · EN · HU",
      status: "Heute im Club",
      statusClass: "",
      until: "30.08.2026",
      tagline: "Sinnlich. Ruhig. Intensiv.",
      short: "Sinnliche Escort-Lady für private Zimmer und Strip. Liebt intensive Gespräche und langsame Verführung.",
      about:
        "Sofia nimmt sich Zeit. Im Club trifft man sie oft in schwarzer Lingerie an der Bar – im Zimmer wird es intimer, langsamer, persönlicher. Ideal für Gäste, die Girlfriend Experience und echte Nähe suchen, nicht nur Tempo.",
      services: ["Private Zimmer", "Striptease", "Girlfriend Experience", "Küssen", "Französisch", "Duo auf Anfrage"],
      availability: "Club · Mo–So ab 12 Uhr · Escort nach Absprache",
      prices: [
        { label: "Zimmer 30 Min.", value: "60 €" },
        { label: "Zimmer 60 Min.", value: "99 €" },
        { label: "Striptease privat", value: "60 €" },
        { label: "Escort Outcall", value: "auf Anfrage" }
      ],
      cover: u("1652715256738-f75115e5879a", 900),
      gallery: [
        { src: u("1652715256738-f75115e5879a", 1400), label: "Lingerie" },
        { src: u("1652715256456-d151ce3cd7dd", 1400), label: "Studio / freizügig" },
        { src: u("1640433198083-1c9933de3890", 1400), label: "Boudoir" },
        { src: u("1550871685-92364adac4f1", 1400), label: "Rot / intim" },
        { src: u("1640433195067-0f50fc4ecb67", 1400), label: "Spitze" }
      ]
    },
    lara: {
      id: "lara",
      name: "Lara",
      age: 26,
      origin: "Rumänien",
      height: "170 cm",
      bust: "80C",
      languages: "DE · EN · RO",
      status: "Heute im Club",
      statusClass: "",
      until: "30.08.2026",
      tagline: "Showgirl. Energie. Party.",
      short: "Klassische Nightclub-Beauty – Gogo, Lapdance und VIP-Sessions. Ideal für Polterabend und Gruppen.",
      about:
        "Lara ist die Lady für die Bühne und die VIP-Lounge. Starke Shows, Lapdance, Gruppen – sie hält den Abend heiß und unterhaltsam. Für Polterabende und Firmenfeiern die erste Wahl.",
      services: ["Gogo / Strip", "Lapdance", "VIP Zimmer", "Duo möglich", "Polter & Gruppen", "Body-to-Body"],
      availability: "Club · besonders Fr–Sa ab 20 Uhr",
      prices: [
        { label: "Striptease-Show", value: "60 €" },
        { label: "VIP 60 Min.", value: "130 €" },
        { label: "Lapdance", value: "ab 40 €" },
        { label: "Gruppen-Show", value: "Paket" }
      ],
      cover: u("1598719830738-32b91fa649be", 900),
      gallery: [
        { src: u("1598719830738-32b91fa649be", 1400), label: "Rot / Party" },
        { src: u("1778430305834-68044213a39c", 1400), label: "Rot-Schwarz" },
        { src: u("1778436196655-eb8507c86a26", 1400), label: "Black Lace" },
        { src: u("1585250047310-592b1805a8aa", 1400), label: "Red Light" },
        { src: u("1704919260237-4df6a7e70e4a", 1400), label: "Boudoir Art" },
        { src: u("1746820254815-491ccd4abc9b", 1400), label: "Night Mood" }
      ]
    },
    mia: {
      id: "mia",
      name: "Mia",
      age: 28,
      origin: "Österreich",
      height: "165 cm",
      bust: "75B",
      languages: "DE · EN",
      status: "Escort / Outcall",
      statusClass: "is-escort",
      until: "30.08.2026",
      tagline: "Diskret. Elegant. Unterwegs.",
      short: "Diskreter Escort für Hotel & Wohnung. Business-Look oder heiße Lingerie – Sie entscheiden den Rahmen.",
      about:
        "Mia ist die Outcall-Spezialistin: Hotel in Wien oder Eisenstadt, Suite, Business-Apartment. Diskrete Ankunft, klare Absprache, kein Drama. Im Club ebenso buchbar – dann oft in Spitzen-Lingerie.",
      services: ["Hausbesuch", "Hotel-Escort", "Overnight*", "Dinner-Begleitung", "Private Zimmer"],
      availability: "Escort · Voranmeldung empfohlen · Club nach Absprache",
      prices: [
        { label: "Outcall 60 Min.", value: "ab 180 €" },
        { label: "Outcall 2 Std.", value: "ab 280 €" },
        { label: "Overnight*", value: "auf Anfrage" },
        { label: "Anfahrt", value: "je Distanz" }
      ],
      cover: u("1613618196650-ff01228662fd", 900),
      gallery: [
        { src: u("1613618196650-ff01228662fd", 1400), label: "Black Lace" },
        { src: u("1613619156882-7a28070fd28e", 1400), label: "Black Dress / Armchair" }
      ]
    },
    nina: {
      id: "nina",
      name: "Nina",
      age: 23,
      origin: "Tschechien",
      height: "172 cm",
      bust: "80B",
      languages: "DE · EN · CS",
      status: "Heute im Club",
      statusClass: "",
      until: "30.08.2026",
      tagline: "Direkt. Jung. Laufhaus-Style.",
      short: "Frisch, frech, direkt – wie im Laufhaus, aber mit Club-Service. Kurze Sessions oder längere Dates.",
      about:
        "Nina steht auf Klarheit: rein, wählen, genießen. Perfekt für Quick Sessions am Nachmittag oder längere Zimmer-Dates. Rote Lingerie ist ihr Markenzeichen – nackter wird’s im privaten Raum.",
      services: ["Quick Session", "60 / 75 Min.", "French Kiss", "Private Zimmer", "Dayclub-Special"],
      availability: "Club · besonders stark tagsüber",
      prices: [
        { label: "30 Min.", value: "60 €" },
        { label: "60 Min.", value: "99 €" },
        { label: "75 Min.", value: "120 €" },
        { label: "Day Special", value: "siehe Aktion" }
      ],
      cover: u("1642945680515-faada4c0ca7b", 900),
      gallery: [
        { src: u("1642945680515-faada4c0ca7b", 1400), label: "Rot / Lingerie" },
        { src: u("1633445159013-2d94bcf2c4c7", 1400), label: "Boudoir" },
        { src: u("1633446980074-2a9a00c0bb8e", 1400), label: "S/W Portrait" },
        { src: u("1706141542169-998c659fbb1f", 1400), label: "Weiß / intim" },
        { src: u("1526404746352-668ded9b50ab", 1400), label: "Close-up" },
        { src: u("1597215767094-bfd58452a24f", 1400), label: "Freizügig" }
      ]
    },
    amelia: {
      id: "amelia",
      name: "Amelia",
      age: 25,
      origin: "Slowakei",
      height: "170 cm",
      bust: "80C",
      languages: "DE · EN · SK",
      status: "Heute im Club",
      statusClass: "",
      until: "30.08.2026",
      tagline: "Dunkel. Spitze. Geheimnis.",
      short: "Schwarze Spitze, dunkle Haare, starke Präsenz – für Herren, die Atmosphäre und klare Körperlichkeit wollen.",
      about:
        "Amelia ist neu im Haus und sofort präsent: schwarze Spitze, ruhige Blicke, intensive Sessions. Ideal für längere Zimmer-Dates und Gäste, die eine dunklere, geheimnisvolle Note suchen.",
      services: ["Private Zimmer", "Girlfriend Experience", "Küssen", "Französisch", "Body-to-Body", "VIP auf Anfrage"],
      availability: "Club · Mo–So · ab 14 Uhr",
      prices: [
        { label: "Zimmer 30 Min.", value: "60 €" },
        { label: "Zimmer 60 Min.", value: "99 €" },
        { label: "Zimmer 75 Min.", value: "120 €" },
        { label: "VIP Upgrade", value: "auf Anfrage" }
      ],
      cover: u("1640433195555-f8ecd62effe9", 900),
      gallery: [
        { src: u("1640433195555-f8ecd62effe9", 1400), label: "Black Lace" },
        { src: u("1640433194439-23e33ba8c3d3", 1400), label: "Boudoir" },
        { src: u("1640433194309-125e6df68561", 1400), label: "Spitze / Akt" },
        { src: u("1644083598808-37a5e5446b76", 1400), label: "Bett / intim" },
        { src: u("1769029174621-c2d9d1f33bd2", 1400), label: "Torso Lace" },
        { src: u("1769029269014-ab635de7b15e", 1400), label: "Wand / freizügig" }
      ]
    },
    elena: {
      id: "elena",
      name: "Elena",
      age: 27,
      origin: "Ukraine",
      height: "169 cm",
      bust: "85C",
      languages: "DE · EN · UK · RU",
      status: "Heute im Club",
      statusClass: "",
      until: "30.08.2026",
      tagline: "Kontrolle. Luxus. Intensität.",
      short: "Elegante Dominanz light – Dessous, High Heels, Champagner. Für Herren, die Atmosphäre und Kontrolle wollen.",
      about:
        "Elena führt – mit Stil. High Heels, Champagner, VIP-Lounge oder Whirlpool. Für Herren, die Atmosphäre, klare Ansagen und eine dominante Note light wollen – ohne Schmuddeligkeit.",
      services: ["VIP Lounge", "Roleplay light", "Whirlpool*", "Champagner-Date", "Private Zimmer"],
      availability: "Club · Abend bevorzugt · VIP vorreservieren",
      prices: [
        { label: "VIP 60 Min.", value: "130 €" },
        { label: "Whirlpool 60 Min.*", value: "210 €" },
        { label: "Roleplay Session", value: "auf Anfrage" },
        { label: "Champagner", value: "Bar-Preise" }
      ],
      cover: u("1568663521381-33b7c467fda0", 900),
      gallery: [
        { src: u("1568663521381-33b7c467fda0", 1400), label: "Lingerie" },
        { src: u("1778863663181-2ae9f04df79f", 1400), label: "Türkis Lace" },
        { src: u("1778863663143-f1dc252b2489", 1400), label: "Sofa / freizügig" },
        { src: u("1625856198153-4723522a1c9b", 1400), label: "Red Light" },
        { src: u("1600601622243-f32c30680b0b", 1400), label: "Silhouette" },
        { src: u("1778863663049-5540aa1da253", 1400), label: "Sessel / Akt" }
      ]
    },
    valentina: {
      id: "valentina",
      name: "Valentina",
      age: 25,
      origin: "Italien",
      height: "167 cm",
      bust: "75C",
      languages: "DE · EN · IT",
      status: "Escort / Events",
      statusClass: "is-escort",
      until: "30.08.2026",
      tagline: "Dolce Vita. Events. Strip.",
      short: "Dolce-Vita-Feeling pur – Begleitung für Events, Polter und private Feiern. Strip vor Ort oder im Club.",
      about:
        "Valentina bringt italienisches Flair zu Polterabenden, privaten Feiern und Hotel-Dates. Event-Strip, Begleitung oder Hausbesuch – sie ist die mobile Visitenkarte des Clubs.",
      services: ["Event-Strip", "Begleitung", "Hausbesuch", "Polterabend", "Club-Zimmer"],
      availability: "Events & Escort · Club nach Buchung",
      prices: [
        { label: "Event-Strip 30–45 Min.", value: "ab 250 €" },
        { label: "Hausbesuch", value: "ab 250 €" },
        { label: "Begleitung / Abend", value: "auf Anfrage" },
        { label: "Club Session", value: "Zimmerpreise" }
      ],
      cover: u("1574539602047-548bf9557352", 900),
      gallery: [
        { src: u("1574539602047-548bf9557352", 1400), label: "Lingerie" },
        { src: u("1575186083127-03641b958f61", 1400), label: "Peach / freizügig" }
      ]
    },
    chiara: {
      id: "chiara",
      name: "Chiara",
      age: 26,
      origin: "Italien",
      height: "168 cm",
      bust: "80C",
      languages: "DE · EN · IT",
      status: "Heute im Club",
      statusClass: "",
      until: "30.08.2026",
      tagline: "Rot. Blond. Unvergesslich.",
      short: "Blonde Show-Lady in Rot- und Pink-Lingerie – auffällig, warm, direkt. Ideal für längere Sessions und Gäste mit Appetit auf Farbe.",
      about:
        "Chiara fällt sofort auf: blonde Haare, rote und pinke Dessous, klarer Blick. Im Club wirkt sie offen und gesprächig – im Zimmer wird es leidenschaftlich und unkompliziert. Für Herren, die eine andere Lady als Valentina suchen, aber ähnliche italienische Leichtigkeit.",
      services: ["Private Zimmer", "Striptease", "Girlfriend Experience", "Küssen", "Body-to-Body", "VIP auf Anfrage"],
      availability: "Club · Mo–So · besonders abends",
      prices: [
        { label: "Zimmer 30 Min.", value: "60 €" },
        { label: "Zimmer 60 Min.", value: "99 €" },
        { label: "Striptease privat", value: "60 €" },
        { label: "VIP Upgrade", value: "auf Anfrage" }
      ],
      cover: u("1762195025289-f6b87a0fef14", 900),
      gallery: [
        { src: u("1762195025289-f6b87a0fef14", 1400), label: "Rot Lace" },
        { src: u("1762195026180-50d92b3a9282", 1400), label: "Rot / Garter" },
        { src: u("1762195018097-8b0179b4ec02", 1400), label: "Pink Lace" },
        { src: u("1762195018083-d416ccb9e4bc", 1400), label: "Burgundy / Akt" },
        { src: u("1762195022353-49f945505915", 1400), label: "Schwarz / Stockings" }
      ]
    }
  };

  window.DV_LADY_ORDER = ["sofia", "lara", "mia", "nina", "amelia", "elena", "valentina", "chiara"];
})();

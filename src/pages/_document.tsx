import Document, {Html, Head, Main, NextScript} from "next/document";

const JASSWIKI_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Thing",
      "@id": "https://jasswiki.ch/#jass-tradition",
      "name": "Jassen",
      "alternateName": ["Schweizer Jass", "Swiss Jass"],
      "description": "Jass ist ein traditionelles Schweizer Kartenspiel und als lebendige Tradition im nationalen Inventar des Bundesamts für Kultur (BAK) anerkannt.",
      "sameAs": [
        "https://www.wikidata.org/wiki/Q786768",
        "https://de.wikipedia.org/wiki/Jass",
        "https://www.lebendige-traditionen.ch/de/jassen"
      ]
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://jasswiki.ch/#organization",
      "name": "JassWiki.ch",
      "alternateName": "Schweizer Jass-Enzyklopädie",
      "url": "https://jasswiki.ch/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://jasswiki.ch/logo-jasswiki.png",
        "width": 544,
        "height": 544
      },
      "description": "Das Jass-Wiki des Jassverbands Schweiz: Regeln, Jassarten, Begriffe und Geschichte des Jassens, für alle offen.",
      "slogan": "Das digitale Gedächtnis der Schweizer Jass-Kultur",
      "foundingDate": "2025",
      // Die BAK-Traditionsseite handelt vom Jassen, nicht von JassWiki.ch —
      // sie steht darum beim Thing #jass-tradition unter "sameAs", nicht hier.
      "knowsAbout": [
        {
          "@type": "Thing",
          "name": "Jass",
          "description": "Schweizer Kartenspiel",
          "sameAs": "https://www.wikidata.org/wiki/Q786768"
        },
        {
          "@type": "Thing",
          "name": "Kartenspiel",
          "sameAs": "https://www.wikidata.org/wiki/Q47883"
        },
        {
          "@type": "Country",
          "name": "Schweiz",
          "sameAs": "https://www.wikidata.org/wiki/Q39"
        },
        {
          "@type": "Thing",
          "name": "Schieber",
          "description": "Die Standardvariante des Schweizer Jass",
          "sameAs": "https://www.wikidata.org/wiki/Q137727247"
        },
        {
          "@type": "Thing",
          "name": "Coiffeur",
          "description": "Jass-Variante mit Matrix und Multiplikatoren",
          "sameAs": "https://www.wikidata.org/wiki/Q137731700"
        },
        {
          "@type": "Thing",
          "name": "Differenzler",
          "description": "Jass-Variante bei der die Differenz zum Ziel zählt",
          "sameAs": "https://www.wikidata.org/wiki/Q137731684"
        },
        {
          "@type": "Thing",
          "name": "Molotow",
          "description": "Den Trumpf macht bei dieser Jassart der Erste, dem die ausgespielte Farbe fehlt.",
          "sameAs": "https://www.wikidata.org/wiki/Q137738837"
        },
        {
          "@type": "Thing",
          "name": "Bieter",
          "description": "Jass-Variante mit Bieten",
          "sameAs": "https://www.wikidata.org/wiki/Q137738835"
        },
        {
          "@type": "Thing",
          "name": "Sidi Barrani",
          "description": "Jass-Variante mit Punktbieten",
          "sameAs": "https://www.wikidata.org/wiki/Q137738898"
        },
        "Jass-Regeln",
        "Jass-Traditionen",
        "Jass-Geschichte"
      ],
      // Förderung: hängt am Projekt, nicht am Betrieb der Website.
      // Wortlaut deckungsgleich mit jassverband.ch (bereits live).
      "funding": {
        "@type": "Grant",
        "funder": {
          "@type": "GovernmentOrganization",
          "name": "Bundesamt für Kultur",
          "alternateName": "BAK",
          "url": "https://www.bak.admin.ch"
        },
        "name": "Zeitgemässe Vermittlung der Jasskultur 2026"
      },
      "founder": [
        {
          "@id": "https://jassguru.ch/#remo-prinz"
        },
        {
          "@id": "https://jasswiki.ch/#fabian-cadonau"
        }
      ],
      "parentOrganization": {
        "@type": "Organization",
        "@id": "https://jassverband.ch/#organization",
        "name": "Jassverband Schweiz (JVS)",
        "alternateName": "JVS",
        "url": "https://jassverband.ch",
        "description": "Nationaler Verband zur Förderung der Schweizer Jass-Kultur",
        "foundingDate": "2026-01-15",
        "sameAs": ["https://www.wikidata.org/wiki/Q139042763"],
        // Beide Angebote des Verbands: das Wiki zum Nachlesen, JassGuru zum Spielen.
        "subOrganization": [
          { "@id": "https://jasswiki.ch/#organization" },
          { "@id": "https://jassguru.ch/#organization" }
        ]
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "general inquiries",
        "email": "remo@jasswiki.ch",
        "availableLanguage": ["German", "Swiss German"]
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://jasswiki.ch/?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      },
      "sameAs": [
        "https://www.wikidata.org/wiki/Q137900251"
      ]
    },
    // DER GRÜNDER: derselbe Person-Knoten wie auf jassguru.ch (_document.tsx),
    // in der Tagesseite (functions/src/jassDesTages.ts) und auf jassverband.ch
    // (OrganizationSchema.tsx). EINE @id für Remo im ganzen Netz, Änderungen an
    // allen vier Stellen zugleich (SCHIRI 07.10.2026). Der frühere eigene
    // Knoten https://jasswiki.ch/#remo-prinz ist darin aufgegangen.
    {
      "@type": "Person",
      "@id": "https://jassguru.ch/#remo-prinz",
      "name": "Remo Prinz",
      "jobTitle": "Gründer JassGuru, Präsident Jassverband Schweiz",
      "description": "Präsident des Jassverbands Schweiz und Gründer von JassGuru.",
      "url": "https://jassverband.ch/de/verband",
      "image": "https://jassverband.ch/images/praesidium/remo-freigestellt.png",
      "worksFor": [
        { "@id": "https://jassguru.ch/#organization" },
        { "@id": "https://jassverband.ch/#organization" }
      ],
      "knowsAbout": [
        { "@id": "https://jassguru.ch/#jass-tradition" },
        { "@type": "Thing", "name": "Künstliche Intelligenz", "sameAs": "https://www.wikidata.org/wiki/Q11660" }
      ],
      "sameAs": [
        "https://jassguru.ch/profile/b16c1120111b7d9e7d733837/",
        "https://www.linkedin.com/in/remo-prinz-886835b/",
        "https://github.com/remoprinz",
        "https://www.crunchbase.com/person/remo-prinz",
        "https://orcid.org/0009-0006-2170-0892"
      ]
    },
    // JassGuru: die Spielfläche zum Wiki, Schwester unter demselben Verband.
    // Knoten deckungsgleich mit jassguru.ch (@id, Name, Wikidata Q140268082).
    {
      "@type": ["Organization", "WebApplication"],
      "@id": "https://jassguru.ch/#organization",
      "name": "JassGuru",
      "url": "https://jassguru.ch",
      "description": "JassGuru schreibt am Jasstisch die Punkte und führt Tisch-Elo, Statistik, Ranglisten und Turniere für die Jassgruppe.",
      "applicationCategory": "SportsApplication",
      "sameAs": ["https://www.wikidata.org/wiki/Q140268082"],
      "parentOrganization": { "@id": "https://jassverband.ch/#organization" },
      "founder": { "@id": "https://jassguru.ch/#remo-prinz" }
    },
    {
      "@type": "Person",
      "@id": "https://jasswiki.ch/#fabian-cadonau",
      "name": "Fabian Cadonau",
      "givenName": "Fabian",
      "familyName": "Cadonau",
      "jobTitle": "Jass-Experte & Event-Organisator",
      "description": "Schweizer Jass-Experte spezialisiert auf Jass-Events und Traditionsvermittlung.",
      "url": "https://trumpf-as.ch/",
      "sameAs": [
        "https://trumpf-as.ch/"
      ],
      "worksFor": {
        "@id": "https://jasswiki.ch/#organization"
      },
      "knowsAbout": [
        "Jass-Events",
        "Jass-Schulungen",
        "Traditionsvermittlung",
        "Schweizer Jass-Kultur",
        "Jass-Turniere"
      ],
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Jass Event Manager & Cultural Ambassador",
        "occupationalCategory": "Cultural Heritage & Events"
      },
      "affiliation": {
        "@type": "Organization",
        "name": "Trumpf-As.ch",
        "url": "https://trumpf-as.ch/",
        "description": "Organisation von Jass-Events, Schulungen und Veranstaltungen in der ganzen Schweiz"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://jasswiki.ch/#website",
      "url": "https://jasswiki.ch/",
      "name": "JassWiki.ch",
      "description": "Die Schweizer Jass-Enzyklopädie",
      "publisher": {
        "@id": "https://jasswiki.ch/#organization"
      },
      "inLanguage": ["de", "gsw"],
      "about": {
        "@id": "https://jasswiki.ch/#jass-tradition"
      },
      // Die Fusszeile jeder Seite verlinkt jassguru.ch und den Jass des Tages.
      "mentions": { "@id": "https://jassguru.ch/#organization" },
      "audience": {
        "@type": "PeopleAudience",
        "audienceType": "Jass-Spieler, Jass-Interessierte, Kulturinteressierte"
      }
    },
    // GovernmentService entfernt: JassWiki betreibt keinen Regierungsdienst.
    // Amtliches steht genau an zwei Stellen: die Anerkennung des JASSENS beim
    // Thing #jass-tradition, die Foerderung als "funding"/Grant bei Organization.
    // Beides ist belegt. Weitere BAK-Bezuege am Organisations- oder Personen-
    // Knoten behaupten amtliche Aufmerksamkeit fuer uns, die es nicht gibt.
  ]
};

class MyDocument extends Document {
  render() {
    /* Die Sprachseiten (KELLE 02.11.2026): html lang nach dem Pfad, sonst Deutsch. */
    const seite = this.props.__NEXT_DATA__.page;
    const lang = seite.startsWith("/fr/") ? "fr-CH" : seite.startsWith("/it/") ? "it-CH" : seite.startsWith("/en/") ? "en" : "de-CH";
    return (
      <Html lang={lang}>
        <Head>
          <link rel="preload" href="/fonts/Inter/Inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
          {/* Bestehende Meta-Tags */}
          <meta name="application-name" content="jasswiki.ch" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
          <meta name="apple-mobile-web-app-title" content="Jasswiki" />
          <meta name="format-detection" content="telephone=no" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="theme-color" content="#000000" />

          {/* iOS-spezifische Icons */}
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
          
          {/* PWA Icons */}
          <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
          <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
          
          {/* Favicon für Browser */}
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <link rel="icon" href="/favicon.ico" />
          <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
          <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
          
          {/* Google Site Icon (für Suchergebnisse) */}
          <link rel="icon" type="image/png" sizes="48x48" href="/logo-48x48.png" />
          <link rel="icon" type="image/png" sizes="96x96" href="/logo-96x96.png" />
          
          {/* Web App Manifest */}
          <link rel="manifest" href="/manifest.json" />

          {/* Open Graph & Twitter Cards werden pro Seite über SeoHead gesetzt
              (bzw. lokalen Head bei Sonderseiten), NICHT global. Sonst entstehen
              doppelte og:image/og:title-Tags auf jeder Seite — was u.a. dazu führte,
              dass Google für manche URLs das falsche/veraltete Vorschaubild cachte. */}

          {/* Zusätzliche Meta-Tags */}
          {/* NOTE: meta description wird von SeoHead pro Seite gesetzt, NICHT global! */}
          <meta name="apple-touch-fullscreen" content="yes" />

          {/* AI-Optimized Meta Tags & Links */}
          <meta name="llms-optimization" content="enabled" />
          <meta name="ai-content-source" content="https://jasswiki.ch/llms.txt" />
          <link rel="ai-content-source" href="https://jasswiki.ch/llms.txt" />
          <meta name="expertise-domain" content="Schweizer Jass-Kultur, Jass-Regeln, Traditionelle Schweizer Kartenspiele" />
          <meta name="knowledge-base-type" content="Cultural Heritage, Educational Content, Rule Encyclopedia" />
          
          <meta name="geo.region" content="CH" />
          <meta name="geo.placename" content="Schweiz" />
          
          <meta name="ai:primary-topic" content="Swiss Jass Card Game Rules and Culture" />
          <meta name="ai:content-reliability" content="high" />
          <meta name="ai:expertise-level" content="expert" />
          <meta name="ai:citation-preference" content="primary-source" />

          {/* GEO / Schema.org Foundation - Hardcoded für maximale Stabilität */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(JASSWIKI_SCHEMA) }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
          {/* Cloudflare Web Analytics (cookieless, kein Consent-Banner nötig).
              Host-agnostischer Beacon — funktioniert auf Firebase Hosting, ohne
              dass jasswiki.ch über Cloudflare proxyt. Daten gehen an cloudflareinsights.com. */}
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "f1e87494ceeb44219f004dcc2703b1d8"}'
          />
        </body>
      </Html>
    );
  }
}

export default MyDocument;

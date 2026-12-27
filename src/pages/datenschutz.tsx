import { Fragment, useEffect } from 'react';
import { LexikonLayout } from '@/components/layout/LexikonLayout';
import { SeoHead } from '@/components/layout/SeoHead';

/* Text: RICHTSCHNUR, gesiegelt von FEILE am 27.12.2026 (~/Mitte/Texte/jasswiki-datenschutz-gesiegelt.md).
   Der Zusatz für den Zähler (zweiter Absatz in Ziffer 4) folgt nach dem Release 1.7.0. */

/** Tag des Livegangs, beim Deploy setzen. */
const STAND = '[Datum des Livegangs]';

const ABSCHNITTE: { titel: string; text: string[] }[] = [
  {
    titel: "1. Kontakt",
    text: [
      "JassWiki ist eine Initiative des Jassverbands Schweiz. Fragen zum Datenschutz beantworten wir unter remo@jasswiki.ch.",
    ],
  },
  {
    titel: "2. Kurz gesagt",
    text: [
      "Du liest JassWiki ohne Konto und ohne Anmeldung. Wir setzen keine Cookies und legen kein Profil über dich an. Damit eine Seite bei dir ankommt, erhalten unsere Dienstleister technische Angaben wie deine IP-Adresse.",
    ],
  },
  {
    titel: "3. Ausliefern der Seiten",
    text: [
      "jasswiki.ch liegt bei Firebase Hosting von Google. Bei jedem Aufruf erhält Google deine IP-Adresse, die aufgerufene Seite, die Zeit und Angaben zu Browser und Gerät. Google braucht diese Angaben, um die Seite auszuliefern und vor Angriffen zu schützen. Auch die Filme und ihre Vorschaubilder liegen bei Google. Die Schriften kommen von unserem eigenen Server.",
    ],
  },
  {
    titel: "4. Besuchszahlen",
    text: [
      "Mit Cloudflare Web Analytics von Cloudflare, Inc. (USA) messen wir, wie oft unsere Seiten aufgerufen werden und wie schnell sie laden. Cloudflare erhält beim Aufruf deine IP-Adresse und Angaben zum Browser. Cloudflare setzt dafür kein Cookie und erkennt dich bei einem späteren Besuch nicht wieder. Wir sehen nur Gesamtzahlen.",
    ],
  },
  {
    titel: "5. Was dein Browser speichert",
    text: [
      "Wählst du am Jasstisch deutsche oder französische Karten, merkt sich dein Browser diese Wahl im Eintrag «jw-kartensystem». Der Eintrag bleibt auf deinem Gerät, bis du ihn im Browser löschst. Wir erhalten ihn nicht.",
    ],
  },
  {
    titel: "6. Filme von YouTube",
    text: [
      "Einzelne Filme spielen über YouTube (youtube-nocookie.com). Die Verbindung zu YouTube entsteht erst, wenn du auf Abspielen tippst. Ab dann bearbeitet Google deine Daten nach seinen eigenen Regeln.",
    ],
  },
  {
    titel: "7. Das Blatt von gestern",
    text: [
      "Die Seite «Jass des Tages» holt das Blatt des Vortags von jassguru.ch. Dabei erhält der Server von jassguru.ch deine IP-Adresse und Angaben zum Browser, so wie in Ziffer 3 beschrieben.",
    ],
  },
  {
    titel: "8. JassWiki in ChatGPT, Claude und anderen KI-Programmen",
    text: [
      "Fragst du JassWiki über ein KI-Programm, schickt dieses Programm deine Frage an unseren Server bei Google in den USA. Dort suchen wir die passenden Artikel. Dafür wandelt Google (Gemini) die Frage in Zahlen um. Pinecone, Inc. (USA) findet damit die Artikel. Unser Server hält fest, welches Programm wann gefragt hat. So finden wir Fehler. Dieses Protokoll löschen wir nach 30 Tagen.",
      "Was du im KI-Programm schreibst, bearbeitet sein Anbieter nach seinen eigenen Regeln, etwa OpenAI oder Anthropic. Für eine gute Antwort genügt deine Frage zum Jassen. Angaben zu deiner Person lässt du am besten weg.",
      "Der Link jasswiki.ch/gpt führt zu unserem GPT bei ChatGPT. Dort gelten die Regeln von OpenAI.",
    ],
  },
  {
    titel: "9. Rückmeldung per E-Mail",
    text: [
      "Der Knopf «Rückmeldung» unter einem Artikel öffnet dein Mailprogramm mit der Adresse info@jassverband.ch. Deine Mail erhält der Jassverband Schweiz. Wir bewahren sie auf, solange wir sie für die Antwort und für die Verbesserung des Artikels brauchen.",
    ],
  },
  {
    titel: "10. Grundlage und Ausland",
    text: [
      "Wir haben ein berechtigtes Interesse daran, JassWiki sicher auszuliefern, zu verbessern und zu wissen, wie es genutzt wird. Auf dieser Grundlage bearbeiten wir deine Daten (Art. 31 Abs. 1 DSG, für Besucherinnen und Besucher aus der EU Art. 6 Abs. 1 lit. f DSGVO). Google und Cloudflare sind unter dem Swiss-US Data Privacy Framework zertifiziert. Für Pinecone gelten die Standardvertragsklauseln der EU-Kommission. Der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB) anerkennt sie.",
    ],
  },
  {
    titel: "11. Deine Rechte",
    text: [
      "Du kannst jederzeit Auskunft über deine Daten verlangen, sie berichtigen oder löschen lassen und einer Bearbeitung widersprechen. Schreib dafür an remo@jasswiki.ch. Die meisten Angaben bei unseren Dienstleistern lassen sich keiner Person zuordnen. Du erhältst Auskunft über alles, was wir zu dir finden. Du kannst dich ausserdem beim EDÖB beschweren. Verantwortlich für die Bearbeitung deiner Daten auf jasswiki.ch ist Remo Prinz, Zürich.",
    ],
  },
  {
    titel: "12. Änderungen",
    text: [
      "Ändert sich etwas an JassWiki, passen wir diese Erklärung an. Die neue Fassung steht hier mit ihrem Datum.",
    ],
  },
];

/** Mailadressen im Text werden zu Links. */
const mitMail = (text: string) =>
  text.split(/([\w.]+@[\w-]+\.ch)/).map((teil, i) =>
    i % 2 ? (
      <a key={i} href={`mailto:${teil}`} className="text-[#ff0000] hover:underline">
        {teil}
      </a>
    ) : (
      <Fragment key={i}>{teil}</Fragment>
    ),
  );

const DatenschutzPage = () => {
  const breadcrumbItems = [
    { name: 'Start', href: '/' },
    { name: 'Datenschutz', href: '/datenschutz' },
  ];

  useEffect(() => {
    document.body.classList.add('lexikon-page');
    return () => {
      document.body.classList.remove('lexikon-page');
    };
  }, []);

  return (
    <>
      <SeoHead title="Datenschutz | Jass-Wiki" description="Datenschutzerklärung von JassWiki" />
      <LexikonLayout breadcrumbItems={breadcrumbItems}>
        <h1 className="mb-6 text-3xl font-bold !text-[#ff0000]">Datenschutz&shy;erklärung</h1>
        {ABSCHNITTE.map(({ titel, text }) => (
          <section key={titel} className="max-w-3xl">
            <h2 className="mb-3 mt-8 text-2xl font-semibold !text-[#ff0000]">{titel}</h2>
            {text.map((absatz) => (
              <p key={absatz} className="mb-4 leading-relaxed text-black">
                {mitMail(absatz)}
              </p>
            ))}
          </section>
        ))}
        <p className="mt-8 text-sm text-[#6b6b6b]">Stand: {STAND}</p>
      </LexikonLayout>
    </>
  );
};

export default DatenschutzPage;

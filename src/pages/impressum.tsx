import Link from 'next/link';
import { useEffect } from 'react';
import { LexikonLayout } from '@/components/layout/LexikonLayout';
import { SeoHead } from '@/components/layout/SeoHead';

/** Tag des Livegangs, beim Deploy setzen. */
const STAND = '[Datum des Livegangs]';

const ImpressumPage = () => {
  const breadcrumbItems = [
    { name: 'Start', href: '/' },
    { name: 'Impressum', href: '/impressum' }
  ];

  // Enable scrolling for lexikon pages
  useEffect(() => {
    // Add class to enable scrolling
    document.body.classList.add('lexikon-page');
    
    // Cleanup: Remove class when component unmounts
    return () => {
      document.body.classList.remove('lexikon-page');
    };
  }, []);

  return (
    <>
      <SeoHead
        title="Impressum | Jass-Wiki"
        description="Impressum und Kontaktinformationen von JassWiki"
      />
      <LexikonLayout breadcrumbItems={breadcrumbItems}>
        <h1 className="text-3xl font-bold mb-6 !text-[#ff0000]">Impressum</h1>
        
        <p className="mb-4 text-black">
          JassWiki ist eine Initiative des{' '}
          <a href="https://jassverband.ch" target="_blank" rel="noopener noreferrer" className="text-[#274823] underline hover:text-[#ff0000]">Jassverbands Schweiz</a>.
        </p>
        <p className="mb-4 text-black">
          Fragen und Korrekturen: <a href="mailto:remo@jasswiki.ch" className="text-[#274823] underline hover:text-[#ff0000]">remo@jasswiki.ch</a>
        </p>
        <p className="mb-4 text-black">
          An den Inhalten arbeitet Fabian Cadonau von{' '}
          <a href="https://trumpf-as.ch" target="_blank" rel="noopener noreferrer" className="text-[#274823] underline hover:text-[#ff0000]">Trumpf-As.ch</a>{' '}
          mit.
        </p>

        <h2 className="text-2xl font-semibold mb-3 !text-[#ff0000] mt-8">Anerkennung</h2>
        <p className="mb-4 text-black">
          Jassen ist vom Bundesamt für Kultur (BAK) als{' '}
          <a href="https://www.lebendige-traditionen.ch/de/jassen" target="_blank" rel="noopener noreferrer" className="text-[#274823] underline hover:text-[#ff0000]">
            lebendige Tradition der Schweiz
          </a>{' '}
          anerkannt. JassWiki führt das offizielle Logo «Lebendige Traditionen» mit Genehmigung des BAK.
        </p>

        <h2 className="text-2xl font-semibold mb-3 !text-[#ff0000] mt-8">Haftungsausschluss</h2>
        <p className="mb-4 text-black">
          <strong>Inhalt:</strong> Die Inhalte dieser Webseite wurden mit grösster Sorgfalt erstellt. 
          Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
        </p>
        <p className="mb-4 text-black">
          <strong>Links:</strong> Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. 
          Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
        </p>

        <h2 className="text-2xl font-semibold mb-3 !text-[#ff0000] mt-8">Urheberrecht und Quellen</h2>
        <p className="mb-4 text-black">
          JassWiki.ch ist eine <strong>gemeinnützige Wissensdatenbank</strong> zum Schweizer Jass. 
          Die Inhalte basieren auf verschiedenen öffentlichen Quellen, Regelbüchern, historischen Dokumenten und Expertenwissen.
        </p>
        <p className="mb-4 text-black">
          Wo immer möglich, werden Quellen angegeben (siehe <Link href="/quellen" className="text-[#274823] underline hover:text-[#ff0000]">Quellenverzeichnis</Link>). 
          Die redaktionelle Zusammenstellung, Strukturierung und Aufbereitung der Inhalte auf JassWiki.ch ist urheberrechtlich geschützt.
        </p>
        <p className="mb-4 text-black">
          Die Inhalte von JassWiki.ch dienen der Dokumentation und Weitergabe von Jass-Wissen als Teil des kulturellen Erbes der Schweiz. 
          Eine nichtkommerzielle Nutzung zu Bildungszwecken ist ausdrücklich erwünscht.
        </p>

        <p className="mt-8 text-sm text-[#6b6b6b]">Stand: {STAND}</p>
      </LexikonLayout>
    </>
  );
};

export default ImpressumPage;


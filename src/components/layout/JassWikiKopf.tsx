import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { SearchBar } from '@/components/wissen/SearchBar';
import { JassWikiMarke } from './JassWikiMarke';
import { ZeichenAuf, ZeichenMenue, ZeichenSchliessen, ZeichenSuchen } from './JassWikiZeichen';
import { bereichFuer, hauptbereiche } from './LexikonSidebar';
import { adresseLesen } from '@/lib/sprachen';
import { useRahmen } from '@/lib/rahmen';

/* ---------------------------------------------------------------------------
   KOPF · JassWiki (Figma Komponentensatz 2280:2000, Jens, Update 1.5)

   Art:   Desktop 1440 × 72, Telefon 390 × 60, Menü offen mit dem Knopf zum
          Schliessen. Alle Masse und Farben stehen als .jw-kopf-* in globals.css.
   Aktiv: Keiner, Thema, Begriffe A bis Z, Jass des Tages. Der Zustand entsteht
          aus dem Pfad, steht also schon im statischen HTML.
   --------------------------------------------------------------------------- */

export type KopfAktiv = 'keiner' | 'thema' | 'begriffe' | 'jass-des-tages';

const STANDARD_THEMA = 'Themen';

/**
 * Aktiver Bereich und Beschriftung des Themen-Knopfs (Figma «Thema#2647:7»). Gerechnet wird mit dem deutschen Pfad: Eine
 * Sprachseite (/fr/regeln/…) steht im selben Bereich wie ihr deutscher Artikel. Die Namen hier sind die deutschen aus
 * der Gliederung, der Kopf zeigt sie in der Sprache der Seite (lib/rahmen).
 */
export const kopfZustand = (asPath: string): { aktiv: KopfAktiv; thema: string } => {
  const deutsch = adresseLesen(asPath).pfad;
  const erstes = deutsch.split('/')[1] ?? '';
  if (erstes === 'jass-des-tages') return { aktiv: 'jass-des-tages', thema: STANDARD_THEMA };
  if (erstes === 'begriffe') return { aktiv: 'begriffe', thema: STANDARD_THEMA };
  const bereich = bereichFuer(deutsch);
  return bereich ? { aktiv: 'thema', thema: bereich.name } : { aktiv: 'keiner', thema: STANDARD_THEMA };
};

const ThemenWahl: React.FC<{ aktiv: boolean; thema: string; pfad: string }> = ({ aktiv, thema, pfad }) => {
  const { g } = useRahmen();
  const [offen, setOffen] = useState(false);
  const huelle = useRef<HTMLDivElement | null>(null);

  useEffect(() => setOffen(false), [pfad]);

  useEffect(() => {
    if (!offen) return;
    const daneben = (e: MouseEvent) => {
      if (!huelle.current?.contains(e.target as Node)) setOffen(false);
    };
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOffen(false);
    };
    document.addEventListener('mousedown', daneben);
    document.addEventListener('keydown', taste);
    return () => {
      document.removeEventListener('mousedown', daneben);
      document.removeEventListener('keydown', taste);
    };
  }, [offen]);

  return (
    <div ref={huelle} className="jw-kopf-themen">
      <button
        type="button"
        className={`jw-kopf-nav${aktiv ? ' ist-aktiv' : ''}`}
        aria-expanded={offen}
        aria-haspopup="true"
        aria-current={aktiv ? 'true' : undefined}
        onClick={() => setOffen((alt) => !alt)}
      >
        <span>{thema}</span>
        <span className="jw-kopf-nav-zeichen">
          <ZeichenAuf />
        </span>
      </button>
      {offen && (
        <div className="jw-kopf-themen-liste jw-nav">
          {hauptbereiche().map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="jw-nav-haupt"
              aria-current={pfad.startsWith(b.href) ? 'true' : undefined}
              onClick={() => setOffen(false)}
            >
              {g(b.name)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

/** Der Weg an den Tisch: ein Knopf, ein Ziel, im Kopf Desktop und im Kopf Telefon. */
const ONLINE_JASSEN = 'https://jassguru.ch/online-jassen/';

const KnopfOnline: React.FC = () => {
  const { t } = useRahmen();
  return (
    <a href={ONLINE_JASSEN} target="_blank" rel="noopener noreferrer" className="jw-kopf-online">
      {t('kopf.online_jassen')} ↗
    </a>
  );
};

/** Kopf Desktop, Figma 2280:1955 und Varianten: 72 hoch, Inhalt 1200 ab x 120. */
export const KopfDesktop: React.FC = () => {
  const router = useRouter();
  const { t, g, pfad } = useRahmen();
  const { aktiv, thema } = kopfZustand(router.asPath);

  return (
    <header className="jw-kopf jw-kopf-desktop">
      <JassWikiMarke />
      <nav className="jw-kopf-navigation" aria-label={t('kopf.bereiche')}>
        <ThemenWahl aktiv={aktiv === 'thema'} thema={aktiv === 'thema' ? g(thema) : t('kopf.themen')} pfad={pfad} />
        <Link
          href="/begriffe/"
          className={`jw-kopf-nav${aktiv === 'begriffe' ? ' ist-aktiv' : ''}`}
          aria-current={aktiv === 'begriffe' ? 'true' : undefined}
        >
          {t('kopf.begriffe')}
        </Link>
        <Link
          href="/jass-des-tages/"
          className={`jw-kopf-nav${aktiv === 'jass-des-tages' ? ' ist-aktiv' : ''}`}
          aria-current={aktiv === 'jass-des-tages' ? 'true' : undefined}
        >
          {t('kopf.jass_des_tages')}
        </Link>
      </nav>
      <div className="jw-kopf-platz" />
      <div className="jw-kopf-suche">
        <SearchBar variante="kopf" />
      </div>
      <KnopfOnline />
    </header>
  );
};

/** Kopf Telefon, Figma 2299:3341: Zeile 60 mit Knöpfen 44, darunter Suche 44.
 *  Seit 06.12.2026 trägt er den Knopf «Online jassen ↗» (Remo: am Handy fehlte
 *  der Weg zu JassGuru). Unter 480 steht er in eigener Zeile unter der Suche:
 *  Die Logo-Zeile fasst ihn bei 360 neben Lupe und Menü nicht, frei sind 74, der
 *  Knopf misst 144. Ab 480 steht er in der Logo-Zeile. Welcher der beiden zeigt,
 *  entscheidet globals.css (.jw-kopf-telefon-online). */
export const KopfTelefon = React.forwardRef<
  HTMLButtonElement,
  { menueOffen: boolean; onMenue: () => void }
>(({ menueOffen, onMenue }, menueKnopf) => {
  const { t } = useRahmen();
  const suchfeld = useRef<HTMLInputElement | null>(null);
  return (
    <header className="jw-kopf-telefon">
      <div className="jw-kopf jw-kopf-zeile">
        <JassWikiMarke />
        <div className="jw-kopf-platz" />
        <KnopfOnline />
        <button
          type="button"
          className="jw-kopf-knopf"
          aria-label={t('kopf.suchen')}
          onClick={() => suchfeld.current?.focus()}
        >
          <ZeichenSuchen groesse={12} />
        </button>
        <button
          ref={menueKnopf}
          type="button"
          className="jw-kopf-knopf"
          aria-label={t('kopf.menue_oeffnen')}
          aria-expanded={menueOffen}
          onClick={onMenue}
        >
          <ZeichenMenue />
        </button>
      </div>
      <div className="jw-kopf-telefon-suche">
        <SearchBar variante="telefon" eingabeRef={suchfeld} />
      </div>
      <div className="jw-kopf jw-kopf-telefon-online">
        <KnopfOnline />
      </div>
    </header>
  );
});
KopfTelefon.displayName = 'KopfTelefon';

/** Kopf im offenen Menü, Figma 2280:1990: Logo und Knopf zum Schliessen. */
export const KopfMenueOffen: React.FC<{ onSchliessen: () => void }> = ({ onSchliessen }) => {
  const { t } = useRahmen();
  return (
    <div className="jw-kopf jw-kopf-zeile">
      <JassWikiMarke />
      <div className="jw-kopf-platz" />
      <button type="button" className="jw-kopf-knopf" aria-label={t('kopf.themen_schliessen')} onClick={onSchliessen}>
        <ZeichenSchliessen />
      </button>
    </div>
  );
};

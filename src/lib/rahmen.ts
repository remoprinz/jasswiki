/**
 * DER RAHMEN IN DER SPRACHE DER SEITE (KELLE 22.12.2026, Auftrag SCHIRI nach Remos Wort «französisch und italienisch
 * live stellen»).
 *
 * Kopf, Suche, Seitenleiste und «Teilen» stehen um jeden Artikel. Auf einer Sprachseite (/fr/…, /it/…, /en/…) sprechen
 * sie die Sprache des Artikels. Die Wörter liegen in src/data/i18n/rahmen.json, DOLMETSCHER führt die Fassungen fr, it
 * und en, FEILE siegelt sie. Fehlt ein Wort in einer Sprache, steht das deutsche: So geht der Bau jederzeit durch, und
 * `node i18n-status.mjs` zeigt, was noch fehlt.
 *
 * Die Titel der Artikel in der Seitenleiste kommen von der Sprachseite selbst (RahmenTitel), damit deutsche Seiten keine
 * Übersetzung mittragen.
 */
import { createContext, useContext } from 'react';
import { useRouter } from 'next/router';
import rahmen from '@/data/i18n/rahmen.json';
import { adresseLesen, type Sprache } from '@/lib/sprachen';

type Worte = Record<string, string>;
interface Fassung {
  worte: Worte;
  gliederung: Worte;
}

const buch = rahmen as unknown as Record<'de' | Sprache, Fassung>;

export type RahmenSchluessel = keyof typeof rahmen.de.worte;

/** Ein Wort des Rahmens. `{name}` und andere Platzhalter füllt `werte`. */
export function rahmenWort(sprache: Sprache | null, schluessel: RahmenSchluessel, werte?: Record<string, string>): string {
  const roh = (sprache ? buch[sprache]?.worte?.[schluessel] : '') || buch.de.worte[schluessel];
  return werte ? roh.replace(/\{(\w+)\}/g, (ganz, k: string) => werte[k] ?? ganz) : roh;
}

/** Der Name einer Rubrik oder eines Kapitels, nachgeschlagen unter dem deutschen Namen aus gliederung.json. */
export function gliederungsName(sprache: Sprache | null, name: string): string {
  return (sprache ? buch[sprache]?.gliederung?.[name] : '') || name;
}

/** Die Titel der übersetzten Artikel dieser Sprache, Kennung → Titel. Leer auf deutschen Seiten. */
export const RahmenTitel = createContext<Record<string, string>>({});

export interface Rahmen {
  sprache: Sprache | null;
  /** Der deutsche Pfad der Seite, ohne Sprache davor. */
  pfad: string;
  t: (schluessel: RahmenSchluessel, werte?: Record<string, string>) => string;
  g: (name: string) => string;
  titel: Record<string, string>;
}

/** Sprache und Wörter des Rahmens aus der Adresse der Seite. Steht so schon im statischen HTML. */
export function useRahmen(): Rahmen {
  const { asPath } = useRouter();
  const { sprache, pfad } = adresseLesen(asPath);
  const titel = useContext(RahmenTitel);
  return {
    sprache,
    pfad,
    t: (schluessel, werte) => rahmenWort(sprache, schluessel, werte),
    g: (name) => gliederungsName(sprache, name),
    titel,
  };
}

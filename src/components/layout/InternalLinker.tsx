import React, { useEffect, useMemo } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { ArtikelTabelle } from '@/components/wissen/ArtikelTabelle';
import { JassKartenReihe } from '@/components/wissen/JassKartenReihe';
import { JassTisch } from '@/components/wissen/JassTisch';
import { textInStuecke } from '@/components/wissen/kartenMarke';
import { verweiseZuLinks } from '@/components/wissen/verweise';
import { farbwoerterFr } from '@/components/wissen/farbwoerter';
import { kartensystemAusSpeicherHolen, useKartensystem } from '@/components/wissen/kartensystem';
import { toSlug } from '@/lib/utils';

interface InternalLinkerProps {
  text: string;
  /**
   * Der Artikel lässt den Wortwechsel zu (metadata.farbwechsel === true):
   * steht das Kartensystem des Lesers auf «Französisch», wechseln im
   * sichtbaren Text und in den Kartenbeschriftungen die Farb- und Kartenwörter
   * (Rosen → Herz, Under → Bube …). Server-HTML und erster Render bleiben
   * Deutsch; der Wechsel kommt aus dem gespeicherten Kartensystem, wie bei
   * den Kartenreihen. Ohne Kennzeichen bleibt der Text Zeichen für Zeichen.
   */
  farbwechsel?: boolean;
}

interface MarkdownStueckProps {
  text: string;
}

/**
 * Zählt die Spalten einer Tabelle aus dem gerenderten Baum (erste Zeile).
 * Die Zahl bestimmt auf schmalen Geräten die Mindestbreite der Tabelle.
 */
interface BaumKnoten {
  tagName?: string;
  children?: BaumKnoten[];
}

function spaltenZaehlen(node: unknown): number {
  const zellenDerErstenZeile = (n: BaumKnoten | undefined): number => {
    if (!n || typeof n !== 'object') return 0;
    const kinder: BaumKnoten[] = Array.isArray(n.children) ? n.children : [];
    if (n.tagName === 'tr') {
      return kinder.filter((c) => c.tagName === 'th' || c.tagName === 'td').length;
    }
    for (const kind of kinder) {
      const treffer = zellenDerErstenZeile(kind);
      if (treffer > 0) return treffer;
    }
    return 0;
  };
  return zellenDerErstenZeile(node as BaumKnoten) || 3;
}

/** Sichtbarer Text einer Überschrift, auch wenn er in Links oder Fettdruck steckt. */
function textAusKindern(kinder: React.ReactNode): string {
  return React.Children.toArray(kinder)
    .map((k) => {
      if (typeof k === 'string' || typeof k === 'number') return String(k);
      if (React.isValidElement<{ children?: React.ReactNode }>(k)) return textAusKindern(k.props.children);
      return '';
    })
    .join('');
}

/** Anker einer Überschrift: «Bieter zu fünft» → «bieter-zu-fuenft». */
function ankerAusKindern(kinder: React.ReactNode): string | undefined {
  const anker = toSlug(textAusKindern(kinder));
  return anker.length > 0 ? anker : undefined;
}

/**
 * Rendert ein Textstück als Markdown (Links, Listen, Überschriften, Tabellen).
 */
const MarkdownStueck: React.FC<MarkdownStueckProps> = ({ text }) => {
  // Pre-Process 1: Konvertiere technische Verweise zu Markdown-Links
  const processedText = verweiseZuLinks(text);

  // Pre-Process 2: Konvertiere • (Unicode Bullet) zu - (Markdown Bullet)
  // Damit ReactMarkdown die Listen korrekt als <ul> rendert
  const markdownText = processedText.replace(/^•\s/gm, '- ');

  return (
    <div className="prose prose-invert prose-lg max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          // Custom renderer für Links
          a: ({ node, href, children, ...props }) => {
            // Prüfe ob es ein externer Link ist
            if (href?.startsWith('http')) {
              return (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 underline" {...props}>
                  {children}
                </a>
              );
            }
            
            // Interner Link
            return (
              <Link href={href || '#'} className="text-green-400 hover:text-green-300 underline">
                {children}
              </Link>
            );
          },
          // Formatiere Listen besser
          ul: ({ node, children, ...props }) => (
            <ul className="list-disc list-inside space-y-2 my-4" {...props}>
              {children}
            </ul>
          ),
          ol: ({ node, children, ...props }) => (
            <ol className="list-decimal list-inside space-y-2 my-4" {...props}>
              {children}
            </ol>
          ),
          // Formatiere Überschriften. Jede trägt einen Anker aus ihrem Text
          // (SCHIEDSRICHTER, 17.08.2026): Damit lassen sich Abschnitte verlinken,
          // etwa «/varianten/bieter/#bieter-zu-fuenft» als Ziel der alten Adressen.
          h2: ({ node, children, ...props }) => (
            <h2 id={ankerAusKindern(children)} className="font-capita text-[22px] sm:text-[26px] font-bold !text-[#ff0000] mt-8 mb-3 leading-[1.2] scroll-mt-24" {...props}>
              {children}
            </h2>
          ),
          h3: ({ node, children, ...props }) => (
            <h3 id={ankerAusKindern(children)} className="font-capita text-[18px] sm:text-[20px] font-bold !text-[#ff0000] mt-6 mb-2 leading-[1.25] scroll-mt-24" {...props}>
              {children}
            </h3>
          ),
          // Bild im Artikel: ![Bildbeschreibung](/bilder/…  "Legende"). Steht als eigener
          // Absatz; die Legende kommt aus dem Titel (SCHIRI, 13.12.2026, Jassbuch von 1891).
          // span statt figure, weil Markdown das Bild in einen Absatz setzt.
          img: ({ src, alt, title }) => (
            <span className="not-prose my-6 block" data-artikelbild="">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[640px] rounded-[12px]" />
              {title && <span className="mx-auto mt-2 block max-w-[640px] text-center font-inter text-[14px] leading-[1.5] text-black">{title}</span>}
            </span>
          ),
          // Tabellen: eigener Rahmen, der auf schmalen Geräten waagrecht rollt.
          table: ({ node, children }) => (
            <ArtikelTabelle spalten={spaltenZaehlen(node)}>{children}</ArtikelTabelle>
          ),
        }}
      >
        {markdownText}
      </ReactMarkdown>
    </div>
  );
};

/**
 * Rendert den Artikeltext: Markdown mit internen Links – und löst die
 * Karten-Marke [[karten: …]] in eine Reihe echter Jasskarten auf.
 * Ohne Marke bleibt genau ein Markdown-Block wie bisher.
 */
export const InternalLinker: React.FC<InternalLinkerProps> = ({ text, farbwechsel = false }) => {
  const system = useKartensystem();
  const wechseln = farbwechsel && system === 'fr';

  // Die gespeicherte Wahl gilt auch für Text ohne Kartenreihe; das Holen ist
  // einmalig und läuft erst nach dem Einhängen (kein Unterschied zum Server-HTML).
  useEffect(() => {
    if (farbwechsel) kartensystemAusSpeicherHolen();
  }, [farbwechsel]);

  // Die Wörter wechseln vor dem Markdown und nur in den Textstücken und
  // Beschriftungen — die Karten-Slugs der Marke sind klein geschrieben und
  // liegen ohnehin ausserhalb der Stücke.
  const roh = useMemo(() => textInStuecke(text), [text]);

  /**
   * Sprungziel je Abbildung, gebildet aus ihrer Aufschrift: «Fünfblatt» wird zu
   * `#bild-fuenfblatt`. Damit ist jede Kartenreihe anspringbar und zitierbar —
   * bis zum 23.08.2026 trug keine einzige eine Adresse (LEUCHTTURM).
   *
   * Gebildet wird der Anker aus dem DEUTSCHEN Wortlaut, auch wenn der Leser das
   * französische Blatt gewählt hat: Eine Adresse, die mit dem Kartenbild
   * wechselt, wäre keine.
   *
   * Kommt dieselbe Aufschrift mehrmals vor, zählt der zweite Anker hoch
   * (`…-2`). Die Zählung läuft über den ganzen Text eines Renders.
   */
  const anker = useMemo(() => {
    const gezaehlt = new Map<string, number>();
    return roh.map((s) => {
      if (s.art === 'text') return undefined;
      const wort = s.art === 'tisch' ? 'Jasstisch' : s.aufschrift?.trim() || 'Jasskarten';
      const stamm = `bild-${toSlug(wort)}`;
      const male = (gezaehlt.get(stamm) ?? 0) + 1;
      gezaehlt.set(stamm, male);
      return male === 1 ? stamm : `${stamm}-${male}`;
    });
  }, [roh]);

  const stuecke = useMemo(() => {
    if (!wechseln) return roh;
    return roh.map((s) => {
      if (s.art === 'text') return { ...s, text: farbwoerterFr(s.text) };
      const beschriftung = s.beschriftung ? farbwoerterFr(s.beschriftung) : s.beschriftung;
      // Die Aufschrift über der Reihe ist sichtbarer Text und wechselt mit.
      if (s.art !== 'tisch')
        return {
          ...s,
          beschriftung,
          aufschrift: s.aufschrift ? farbwoerterFr(s.aufschrift) : s.aufschrift,
        };
      // Am Tisch wechseln auch die Bemerkungen an den Plätzen — sie sind
      // sichtbarer Text; die Karten-Slugs bleiben, wie sie geschrieben stehen.
      return {
        ...s,
        beschriftung,
        titel: s.titel ? farbwoerterFr(s.titel) : s.titel,
        blattAufschrift: s.blattAufschrift ? farbwoerterFr(s.blattAufschrift) : s.blattAufschrift,
        sitze: s.sitze.map((sitz) =>
          sitz.notiz ? { ...sitz, notiz: farbwoerterFr(sitz.notiz) } : sitz
        ),
      };
    });
  }, [roh, wechseln]);

  if (stuecke.length === 1 && stuecke[0].art === 'text') {
    return <MarkdownStueck text={stuecke[0].text} />;
  }

  // Der Umschalter Deutsch/Französisch steht einmal je Artikel, über der
  // ersten Kartenreihe; die Wahl gilt für alle Reihen der Seite.
  const ersteReihe = stuecke.findIndex((s) => s.art !== 'text');

  return (
    <>
      {stuecke.map((stueck, i) => {
        if (stueck.art === 'text') return <MarkdownStueck key={`t${i}`} text={stueck.text} />;
        if (stueck.art === 'tisch')
          return (
            <JassTisch
              key={`s${i}`}
              sitze={stueck.sitze}
              trumpf={stueck.trumpf}
              sicht={stueck.sicht}
              titel={stueck.titel}
              zug={stueck.zug}
              blatt={stueck.blatt}
              blattHervor={stueck.blattHervor}
              blattAufschrift={stueck.blattAufschrift}
              beschriftung={stueck.beschriftung}
              mitWahl={i === ersteReihe}
              anker={anker[i]}
            />
          );
        return (
          <JassKartenReihe
            key={`k${i}`}
            slugs={stueck.slugs}
            hervor={stueck.hervor}
            beschriftung={stueck.beschriftung}
            aufschrift={stueck.aufschrift}
            mitWahl={i === ersteReihe}
            anker={anker[i]}
          />
        );
      })}
    </>
  );
};


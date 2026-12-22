/**
 * RIEGEL · DER RAHMEN IN DER SPRACHE DER SEITE (KELLE 22.12.2026, src/lib/rahmen.ts).
 *
 * src/data/i18n/rahmen.json trägt die Wörter von Kopf, Suche, Seitenleiste und «Teilen» und die Namen der Gliederung,
 * deutsch als Quelle, fr, it und en als Fassungen von DOLMETSCHER. Dieser Riegel hält die Datei in Ordnung:
 *
 *   Gliederung   jeder Name aus src/data/gliederung.json (Einstieg, Rubriken, Kapitel) hat seinen deutschen Eintrag,
 *                und kein Eintrag steht für einen Namen, den es nicht mehr gibt
 *   Fassungen    fr, it und en führen allein Schlüssel, die es auf Deutsch gibt, und kein Wert ist leer
 *   Platzhalter  eine Fassung trägt dieselben Platzhalter wie das deutsche Wort ({name})
 *
 * Fehlende Fassungen sind erlaubt: Dann steht das deutsche Wort, `node i18n-status.mjs` zählt sie.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const rahmen = JSON.parse(fs.readFileSync(new URL("./src/data/i18n/rahmen.json", import.meta.url), "utf8"));
const gliederung = JSON.parse(fs.readFileSync(new URL("./src/data/gliederung.json", import.meta.url), "utf8"));
const SPRACHEN = ["fr", "it", "en"];
const platzhalter = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join(" ");

test("jeder Name der Gliederung hat seinen deutschen Eintrag, und nur diese", () => {
  const namen = new Set(["Jassen", gliederung.einstieg.name]);
  for (const r of gliederung.rubriken) {
    namen.add(r.name);
    for (const t of r.eintraege) if (t && typeof t === "object" && "kapitel" in t) namen.add(t.kapitel);
  }
  const eintraege = new Set(Object.keys(rahmen.de.gliederung));
  assert.deepEqual([...namen].filter((n) => !eintraege.has(n)), [], "Namen ohne Eintrag in rahmen.json de.gliederung");
  assert.deepEqual([...eintraege].filter((n) => !namen.has(n)), [], "Einträge ohne Namen in gliederung.json");
  for (const [name, wert] of Object.entries(rahmen.de.gliederung)) assert.equal(wert, name, "der deutsche Eintrag ist der Name selbst");
});

test("die deutschen Wörter des Rahmens stehen alle da", () => {
  for (const [schluessel, wert] of Object.entries(rahmen.de.worte)) {
    assert.equal(typeof wert, "string", schluessel);
    assert.ok(wert.trim().length > 0, schluessel);
  }
});

test("jede Fassung führt allein bekannte Schlüssel, ohne leere Werte, mit denselben Platzhaltern", () => {
  for (const sprache of SPRACHEN) {
    const f = rahmen[sprache];
    assert.ok(f && typeof f.worte === "object" && typeof f.gliederung === "object", `${sprache}: worte und gliederung`);
    for (const [schluessel, wert] of Object.entries(f.worte)) {
      assert.ok(schluessel in rahmen.de.worte, `${sprache}: unbekanntes Wort ${schluessel}`);
      assert.ok(typeof wert === "string" && wert.trim().length > 0, `${sprache}: leeres Wort ${schluessel}`);
      assert.equal(platzhalter(wert), platzhalter(rahmen.de.worte[schluessel]), `${sprache}: Platzhalter in ${schluessel}`);
    }
    for (const [name, wert] of Object.entries(f.gliederung)) {
      assert.ok(name in rahmen.de.gliederung, `${sprache}: unbekannter Name ${name}`);
      assert.ok(typeof wert === "string" && wert.trim().length > 0, `${sprache}: leerer Name ${name}`);
    }
  }
});

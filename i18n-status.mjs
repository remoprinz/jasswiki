#!/usr/bin/env node
/**
 * STAND DER ÜBERSETZUNGEN (DOLMETSCHER, Spezifikation Charta).
 * Liest src/data/i18n/manifest.json und vergleicht den Hash jedes Artikels mit dem
 * heutigen deutschen Text. Eine Zeile für den Deployer, mit --liste jeder Artikel.
 * Zieht eine Sprache früher nach als die anderen, trägt sie ihren eigenen deHash im Spracheintrag; er geht vor.
 * Ende 0: nur Bericht. Mit --streng Ende 1, sobald etwas fehlt oder veraltet ist.
 */
import crypto from "node:crypto";
import fs from "node:fs";

const de = JSON.parse(fs.readFileSync("src/data/jass-content-v2.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("src/data/i18n/manifest.json", "utf8"));
const hash = (id) =>
  crypto.createHash("sha256").update(`${JSON.stringify({ text: de[id].text, faqs: de[id].faqs })}\n`).digest("hex");

const zeilen = [];
const zaehler = { fr: { veraltet: 0, fehlt: 0 }, it: { veraltet: 0, fehlt: 0 }, en: { veraltet: 0, fehlt: 0 } };
for (const id of Object.keys(de)) {
  const eintrag = manifest[id];
  for (const sprache of ["fr", "it", "en"]) {
    if (!eintrag?.[sprache]) {
      zaehler[sprache].fehlt += 1;
      zeilen.push(`${sprache} fehlt ${id}`);
    } else if ((eintrag[sprache].deHash ?? eintrag.deHash) !== hash(id) || eintrag[sprache].neu) {
      zaehler[sprache].veraltet += 1;
      zeilen.push(`${sprache} veraltet ${id}`);
    }
  }
}
const { fr, it, en } = zaehler;
console.log(`FR: ${fr.veraltet} veraltet, ${fr.fehlt} ohne Übersetzung · IT: ${it.veraltet} veraltet, ${it.fehlt} ohne Übersetzung · EN: ${en.veraltet} veraltet, ${en.fehlt} ohne Übersetzung · ${Object.keys(de).length} Artikel`);
/* DER RAHMEN (KELLE 22.12.2026): Kopf, Suche, Seitenleiste und «Teilen» in src/data/i18n/rahmen.json. Fehlt ein Wort in
   einer Sprache, zeigt die Seite das deutsche. Der Bericht zählt je Sprache, was noch fehlt. */
const rahmen = JSON.parse(fs.readFileSync("src/data/i18n/rahmen.json", "utf8"));
const rahmenFehlt = {};
for (const sprache of ["fr", "it", "en"]) {
  const fehlt = [
    ...Object.keys(rahmen.de.worte).filter((k) => !rahmen[sprache]?.worte?.[k]).map((k) => `worte ${k}`),
    ...Object.keys(rahmen.de.gliederung).filter((k) => !rahmen[sprache]?.gliederung?.[k]).map((k) => `gliederung ${k}`),
  ];
  rahmenFehlt[sprache] = fehlt.length;
  for (const f of fehlt) zeilen.push(`${sprache} rahmen fehlt ${f}`);
}
console.log(`Rahmen: FR ${rahmenFehlt.fr} offen · IT ${rahmenFehlt.it} offen · EN ${rahmenFehlt.en} offen (von ${Object.keys(rahmen.de.worte).length + Object.keys(rahmen.de.gliederung).length})`);
if (process.argv.includes("--liste")) for (const z of zeilen) console.log(z);
if (process.argv.includes("--streng") && zeilen.length > 0) process.exit(1);

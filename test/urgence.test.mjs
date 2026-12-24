// Accès rapide en urgence : 114 par SMS, aucune question à l'ouverture, raccourci vers le massage cardiaque.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lire = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
globalThis.window = globalThis;
for (const f of ['app/fiches.js', 'app/parcours.js']) (0, eval)(lire(f));

test('le 114 ouvre un SMS et jamais un appel vocal', () => {
  assert.ok(lire('app/index.html').includes('href="sms:114"'));
  for (const f of ['app/index.html', 'app/app.js', 'app/pas.js']) assert.ok(!lire(f).includes('tel:114'), f);
});

test('l’appli s’ouvre sur les situations, sans choix de profil', () => {
  assert.match(lire('app/app.js'), /memo\.lire\('profil', 'grand'\)/);
});

test('le raccourci mène aux étapes officielles : alerte, puis RCP avec le rythme', () => {
  const { parcours } = window.compilerParcours(window.FICHES);
  const debut = 'Si la victime ne respire pas ou si la respiration est anormale';
  assert.ok(lire('app/pas.js').includes(debut));
  const trouver = (etapes) => { for (const e of etapes) for (const o of e.options || []) { if (o.t.startsWith(debut)) return o; const r = trouver(o.etapes); if (r) return r; } return null; };
  const o = trouver(parcours.arret.etapes);
  assert.equal(o.etapes[0].type, 'groupe');
  assert.ok(o.etapes[0].items.some((x) => x.appel));
  assert.ok(o.etapes[1].metronome);
});

test('aucun dossier de présentation n’est proposé au téléchargement', () => {
  assert.ok(!/\.pdf/.test(lire('index.html')));
});

test('la page de présentation garde les numéros d’urgence et ses propres fichiers', () => {
  const html = lire('index.html');
  for (const n of ['tel:15', 'tel:18', 'tel:112', 'sms:114']) assert.ok(html.includes(n), n);
  for (const m of html.matchAll(/(?:src|poster)="(presentation\/[^"]+)"/g)) readFileSync(new URL('../' + m[1], import.meta.url));
});

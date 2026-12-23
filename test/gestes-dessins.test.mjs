// Dessins des gestes : chacun illustre une phrase réelle de la fiche officielle, et rien n'est affiché comme validé sans l'être.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lire = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
globalThis.window = globalThis;
for (const f of ['app/fiches.js', 'app/gestes-dessins.js']) (0, eval)(lire(f));
const fiche = (id) => window.FICHES.find((f) => f.id === id);

test('chaque dessin de geste illustre une phrase officielle de sa fiche', () => {
  for (const [id, dessins] of Object.entries(window.GESTES_DESSINS)) {
    assert.ok(fiche(id), id);
    for (const d of dessins) assert.ok(fiche(id).blocks.some((b) => b.t.startsWith(d.p)), `${id} : ${d.p}`);
  }
});

test('chaque dessin a une description et un titre', () => {
  for (const d of Object.values(window.GESTES_DESSINS).flat()) { assert.ok(d.alt.length > 40); assert.ok(d.titre); assert.ok(d.svg.includes('aria-label')); }
});

test('un dessin non validé porte la mention « à valider »', () => {
  for (const [id, l] of Object.entries(window.GESTES_DESSINS)) assert.equal(/à valider/.test(window.plancheGeste(id)), l.some((d) => !d.valide));
});

test('les dessins sont disponibles hors ligne et sans service extérieur', () => {
  assert.ok(lire('app/sw.js').includes("'gestes-dessins.js'"));
  assert.ok(!/https?:\/\/(?!www\.w3\.org)/.test(lire('app/gestes-dessins.js')));
});

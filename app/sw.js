// Mode hors ligne : toutes les fiches sont disponibles sans connexion.
// Règle : ce qui est déjà sur le téléphone s'affiche tout de suite, sans attendre le réseau.
// En intervention, un réseau faible ne doit jamais retarder l'affichage d'un geste.
// À chaque ouverture avec du réseau, le navigateur compare ce fichier à celui du site : si le
// numéro ci-dessous a changé, tous les fichiers sont repris d'un bloc et l'appli propose d'actualiser.
const CACHE = 'aegis-v27';
// Voix : le nom de chaque fichier est l'empreinte de sa phrase, il ne change donc jamais de contenu.
// Elles sont gardées à part pour ne pas être perdues à chaque mise à jour.
const VOIX = 'aegis-voix';
const FICHIERS = ['./', 'index.html', 'style.css', 'app.js', 'fiches.js', 'nouveautes.js', 'oreille.js', 'voix.js', 'situations.js', 'jeune.js', 'dessins.js', 'gestes-dessins.js', 'icon-180.png', 'icon-512.png', 'questions.js', 'formation.js', 'parcours.js', 'pas.js', 'bilan.js', 'lib/qrcode.js', 'relais.js', 'relais-vue.js', 'legal.js', 'recu.html', 'manifest.webmanifest', 'icon.svg', 'lib/leaflet/leaflet.js', 'lib/leaflet/leaflet.css', 'lib/leaflet/images/marker-icon.png', 'lib/leaflet/images/marker-icon-2x.png', 'lib/leaflet/images/marker-shadow.png'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('aegis-') && x !== CACHE && x !== VOIX).map((x) => caches.delete(x)))).then(() => self.clients.claim())));

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/voix\/[0-9a-f]+\.mp3$/.test(u.pathname)) { e.respondWith(voix(e.request, u)); return; }
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((n) => {
    if (n.status === 200) { const copie = n.clone(); e.waitUntil(c.put(e.request, copie).catch(() => {})); }
    return n;
  }))));
});

// Lecteurs audio : ils demandent le fichier par morceaux (Range). Une réponse partielle ne peut pas
// être gardée en cache : on prend donc le fichier entier une fois, puis on sert les morceaux nous-mêmes.
async function voix(requete, u) {
  const c = await caches.open(VOIX), cle = u.origin + u.pathname;
  let r = await c.match(cle);
  if (!r) {
    r = await fetch(cle);
    if (r.status !== 200) return r;
    try { await c.put(cle, r.clone()); } catch { /* stockage plein : la lecture marche quand même */ }
  }
  const m = /^bytes=(\d+)-(\d*)$/.exec(requete.headers.get('range') || '');
  if (!m) return r;
  const b = await r.arrayBuffer(), debut = +m[1], fin = Math.min(m[2] ? +m[2] : b.byteLength - 1, b.byteLength - 1);
  if (debut > fin) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.byteLength}` } });
  return new Response(b.slice(debut, fin + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': String(fin - debut + 1), 'Content-Range': `bytes ${debut}-${fin}/${b.byteLength}` } });
}

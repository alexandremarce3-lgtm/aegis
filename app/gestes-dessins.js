/* Dessins des gestes pour les 10 ans et plus : compressions thoraciques, position latérale de sécurité, garrot.
   Chaque dessin illustre UNE phrase de la fiche officielle, désignée par ses premiers mots (champ « p »).
   Le test test/gestes-dessins.test.mjs vérifie que cette phrase existe bien dans la fiche.
   Un dessin n'est PAS un contenu officiel : tant que « valide » vaut false, il porte la mention « à valider ».
   Les 9 dessins ont été validés le 25/12/2026 par Alexandre Marcé, formateur PSC (docs/revue-dessins.md). */
(() => {
  const T = '#26262e', PEAU = '#f2c9a6', V = '#8db4dc', VP = '#4c6a92', S = '#2f8f83', SP = '#39424e', R = '#c8102e', CHEV = '#5b4030';
  const ligne = (pts, l, c) => { const d = 'M' + pts.map((p) => p.join(' ')).join('L'); return `<path d="${d}" fill="none" stroke="${T}" stroke-width="${l + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const rond = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${T}" stroke-width="2.5"/>`;
  const main = (x, y, r = 7) => rond(x, y, r, PEAU);
  const fleche = (d) => `<path d="${d}" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#gd-f)"/>`;
  const texte = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" font-weight="700" fill="${o.c || T}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif">${t}</text>`;
  const cadre = (alt, dedans) => `<svg class="dessin geste-dessin" viewBox="0 0 320 200" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="gd-f" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${R}"/></marker></defs><rect width="320" height="200" rx="14" fill="#eef2f6"/>${dedans}</svg>`;
  const sol = `<path d="M12 178h296" stroke="${T}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;

  /* ----- Vue de profil : victime allongée sur le dos, tête à gauche ----- */
  const victimeDos = `${ligne([[196, 160], [252, 163], [300, 165]], 17, VP)}${ligne([[98, 154], [186, 157]], 30, V)}
    ${rond(58, 154, 18, PEAU)}<path d="M41 160a18 18 0 0 0 12 11q-6 -14 -2 -33a18 18 0 0 0 -10 22z" fill="${CHEV}" stroke="${T}" stroke-width="2"/><path d="M62 146h6" stroke="${T}" stroke-width="2.5" stroke-linecap="round"/>`;

  /* ----- Vue de dessus : victime, tête à gauche ; le secouriste est en bas ----- */
  const teteDessus = (x, y) => `${rond(x, y, 20, PEAU)}<path d="M${x - 4} ${y - 20}a20 20 0 0 0 0 40q-8 -20 0 -40z" fill="${CHEV}" stroke="${T}" stroke-width="2"/><circle cx="${x + 5}" cy="${y - 7}" r="2" fill="${T}"/><circle cx="${x + 5}" cy="${y + 7}" r="2" fill="${T}"/><path d="M${x + 13} ${y - 4}v8" stroke="${T}" stroke-width="2.2" stroke-linecap="round"/>`;
  const troncDessus = `<rect x="86" y="50" width="98" height="56" rx="20" fill="${V}" stroke="${T}" stroke-width="2.5"/>`;

  const G = {
    'compressions-thoraciques': [
      { p: 'placer le talon d’une main au centre de la poitrine', titre: 'Adulte : où appuyer', alt: 'Vue de face : le talon de la main est posé au centre de la poitrine, sur la moitié inférieure du sternum.',
        svg: `<path d="M92 200v-86q0 -34 34 -40l20 -6v-22h28v22l20 6q34 6 34 40v86z" fill="${PEAU}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M150 88q-26 -8 -46 2M170 88q26 -8 46 2" fill="none" stroke="${T}" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
          <rect x="152" y="92" width="16" height="74" rx="7" fill="#fff" stroke="${T}" stroke-width="2"/><path d="M152 129h16v30a7 7 0 0 1 -7 7h-2a7 7 0 0 1 -7 -7z" fill="${R}"/>
          <path d="M152 129h16" stroke="${T}" stroke-width="2"/><path d="M146 166q-10 14 -34 20M174 166q10 14 34 20" fill="none" stroke="${T}" stroke-width="2" opacity=".45"/>
          <circle cx="160" cy="146" r="25" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="7 6"/>
          <path d="M188 146h44" stroke="${R}" stroke-width="3"/>${texte(238, 141, 'moitié', { a: 'start', s: 14 })}${texte(238, 158, 'inférieure', { a: 'start', s: 14 })}${texte(238, 175, 'du sternum', { a: 'start', s: 14 })}` },
      { p: 'tendre les bras et verrouiller les coudes', titre: 'Adulte : bras tendus, à la verticale', alt: 'Vue de profil : le secouriste est à genoux contre la victime, les épaules au-dessus des mains, les bras tendus. Il appuie verticalement, d’environ 5 centimètres, 6 au plus.',
        svg: `${sol}${ligne([[214, 108], [186, 168], [238, 170]], 19, SP)}${victimeDos}${ligne([[146, 62], [214, 106]], 30, S)}
          ${ligne([[142, 60], [130, 44]], 12, PEAU)}${rond(124, 34, 17, PEAU)}<path d="M110 27a17 17 0 0 1 31 6q-14 2 -20 -9q-4 5 -11 3z" fill="${CHEV}" stroke="${T}" stroke-width="2"/>
          ${ligne([[140, 64], [138, 124]], 13, S)}${ligne([[138, 112], [138, 130]], 11, PEAU)}<rect x="124" y="129" width="28" height="11" rx="5" fill="${PEAU}" stroke="${T}" stroke-width="2.5"/>
          ${fleche('M100 82V122')}${texte(56, 98, 'environ', { s: 14 })}${texte(56, 116, '5 cm', { s: 18, c: R })}${texte(56, 132, '(6 au plus)', { s: 13 })}` },
    ],
    'position-laterale-de-securite-pls': [
      { p: 'placer le bras de la victime, situé du côté secouriste', titre: '1. Le bras de votre côté', alt: 'Vue de dessus : le bras de la victime situé côté secouriste est à angle droit du corps, coude plié, paume vers le haut.',
        svg: `${ligne([[176, 66], [236, 68], [292, 70]], 18, VP)}${ligne([[176, 90], [236, 88], [292, 86]], 18, VP)}${ligne([[106, 58], [140, 38], [182, 40]], 13, V)}${main(188, 40)}
          ${ligne([[106, 100], [106, 146], [64, 146]], 13, V)}${main(56, 146, 9)}<path d="M50 142h8M50 147h8" stroke="${T}" stroke-width="1.6"/>${troncDessus}${teteDessus(58, 78)}
          <path d="M118 122h12v-12" fill="none" stroke="${R}" stroke-width="3.5"/>${texte(34, 176, 'paume vers le haut', { a: 'start', s: 14 })}
          ${texte(228, 150, 'vous êtes de ce côté', { s: 14, c: S })}<path d="M170 160h116" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` },
      { p: 'maintenir le dos de la main de la victime pressée contre son oreille', titre: '2. La main sur l’oreille, le genou relevé', alt: 'Vue de dessus : le dos de l’autre main de la victime est contre son oreille, côté secouriste. Le secouriste relève la jambe opposée en la tenant derrière le genou.',
        svg: `${ligne([[176, 90], [236, 90], [294, 90]], 18, VP)}${ligne([[106, 100], [106, 146], [64, 146]], 13, V)}${main(56, 146, 9)}${troncDessus}${teteDessus(58, 78)}
          ${ligne([[176, 64], [226, 36], [262, 66]], 18, VP)}${ligne([[110, 60], [108, 92], [78, 106]], 13, V)}${main(68, 104, 9)}
          ${ligne([[158, 196], [112, 150], [76, 116]], 13, S)}${main(70, 112, 7)}${ligne([[186, 196], [220, 120], [224, 60]], 13, S)}${main(225, 50, 9)}
          <circle cx="66" cy="107" r="19" fill="none" stroke="${R}" stroke-width="3.5"/><circle cx="226" cy="44" r="21" fill="none" stroke="${R}" stroke-width="3.5"/>${texte(262, 180, 'secouriste', { s: 14, c: S })}` },
      { p: 'tirer sur la jambe relevée de la victime', titre: '3. Tirer le genou vers vous', alt: 'Vue de dessus : une main du secouriste reste contre l’oreille de la victime, l’autre tire la jambe relevée vers lui. La victime pivote d’un seul bloc jusqu’à ce que le genou touche le sol.',
        svg: `${ligne([[176, 86], [236, 90], [294, 92]], 18, VP)}${ligne([[104, 98], [104, 146], [62, 146]], 13, V)}${main(54, 146, 9)}<rect x="86" y="58" width="98" height="46" rx="20" fill="${V}" stroke="${T}" stroke-width="2.5"/>${teteDessus(58, 84)}
          ${ligne([[178, 80], [232, 104], [262, 88]], 18, VP)}${ligne([[114, 72], [104, 104], [78, 114]], 13, V)}${main(68, 110, 9)}
          ${ligne([[150, 198], [110, 156], [78, 122]], 13, S)}${main(72, 118, 7)}${ligne([[196, 198], [222, 152], [230, 118]], 13, S)}${main(231, 110, 9)}${fleche('M262 112Q270 146 250 168')}${fleche('M150 34Q190 26 186 50')}` },
      { p: 'ajuster la jambe de la victime située au-dessus', titre: '4. Stable, hanche et genou à angle droit, bouche ouverte', alt: 'Vue de dessus : la victime est sur le côté, tournée vers le secouriste. Hanche et genou de la jambe du dessus sont à angle droit. La main est sous la joue, la bouche est ouverte.',
        svg: `${ligne([[180, 74], [240, 80], [298, 84]], 18, VP)}${ligne([[104, 78], [104, 132], [58, 132]], 13, V)}${main(50, 132, 9)}<rect x="88" y="50" width="100" height="40" rx="19" fill="${V}" stroke="${T}" stroke-width="2.5"/>
          ${ligne([[180, 76], [184, 142], [244, 142]], 18, VP)}<path d="M196 90v40h40" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="6 5"/>
          ${ligne([[112, 66], [94, 104], [52, 104]], 13, V)}${main(42, 101, 9)}${rond(58, 72, 20, PEAU)}<path d="M50 90a20 20 0 1 1 27 -23q-14 -4 -22 4q-8 6 -5 19z" fill="${CHEV}" stroke="${T}" stroke-width="2" stroke-linejoin="round"/><path d="M57 82h6" stroke="${T}" stroke-width="2.4" stroke-linecap="round"/><path d="M64 91q3 6 7 -2" fill="${PEAU}" stroke="${T}" stroke-width="2"/><ellipse cx="74" cy="83" rx="4" ry="4.6" fill="#7a2030" stroke="${T}" stroke-width="1.5"/>
          <path d="M77 76L84 38" stroke="${R}" stroke-width="3"/>${texte(12, 32, 'bouche ouverte', { a: 'start', s: 14 })}${texte(216, 176, 'angle droit', { s: 14 })}` },
    ],
    garrot: [
      { p: 'à quelques centimètres de la plaie', titre: '1. Entre la plaie et la racine du membre', alt: 'Une jambe : le garrot est placé 5 à 7 centimètres au-dessus de la plaie, du côté du corps, jamais sur le genou.',
        svg: `CUISSE<rect x="98" y="62" width="24" height="70" rx="5" fill="#d8b25a" stroke="${T}" stroke-width="2.5"/>PLAIE
          <path d="M124 44h48M124 38v12M172 38v12" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/>${texte(148, 30, '5 à 7 cm', { c: R, s: 17 })}
          ${texte(14, 166, '← côté cœur', { a: 'start', s: 14 })}<path d="M231 78l34 38M265 78l-34 38" stroke="${R}" stroke-width="5" stroke-linecap="round"/>${texte(248, 166, 'jamais sur', { s: 14 })}${texte(248, 183, 'une articulation', { s: 14 })}` },
      { p: 'placer au-dessus du nœud la barre', titre: '2. Deux tours, un nœud, la barre, deux nœuds', alt: 'Le lien large fait deux tours autour du membre. La barre est posée sur le premier nœud et maintenue par deux nœuds.',
        svg: `CUISSE<rect x="96" y="60" width="22" height="74" rx="5" fill="#d8b25a" stroke="${T}" stroke-width="2.5"/><rect x="116" y="60" width="22" height="74" rx="5" fill="#d8b25a" stroke="${T}" stroke-width="2.5"/>PLAIE
          ${ligne([[64, 90], [160, 90]], 11, '#8a6a4a')}<path d="M104 78q13 -8 26 0v24q-13 8 -26 0z" fill="#e9c873" stroke="${T}" stroke-width="2.5"/><path d="M108 80l18 20M126 80l-18 20" stroke="${T}" stroke-width="2"/>
          <path d="M108 102l-16 26M126 102l14 28" stroke="${T}" stroke-width="10" stroke-linecap="round"/><path d="M108 102l-16 26M126 102l14 28" stroke="#d8b25a" stroke-width="6" stroke-linecap="round"/>
          <path d="M74 80V44" stroke="${R}" stroke-width="3"/>${texte(74, 36, 'barre 10 à 20 cm', { s: 14 })}${texte(180, 166, 'lien large 3 à 5 cm', { s: 14 })}` },
      { p: 'tourner la barre de façon à serrer le garrot', titre: '3. Tourner jusqu’à l’arrêt du saignement, noter l’heure', alt: 'La barre est tournée pour serrer le garrot jusqu’à l’arrêt du saignement. L’heure de pose est notée.',
        svg: `CUISSE<rect x="102" y="66" width="30" height="62" rx="5" fill="#d8b25a" stroke="${T}" stroke-width="2.5"/>PLAIE_SECHE
          ${ligne([[84, 128], [150, 66]], 11, '#8a6a4a')}<path d="M104 86q13 -8 26 0v22q-13 8 -26 0z" fill="#e9c873" stroke="${T}" stroke-width="2.5"/>
          ${fleche('M74 108A46 46 0 0 1 128 50')}${fleche('M160 100A44 44 0 0 1 106 142')}
          <circle cx="250" cy="42" r="24" fill="#fff" stroke="${T}" stroke-width="3"/><path d="M250 42V27M250 42l11 7" stroke="${T}" stroke-width="3.5" stroke-linecap="round"/>${texte(306, 172, 'Noter l’heure de pose', { s: 14, c: R, a: 'end' })}` },
    ],
  };
  // Décor commun du garrot : cuisse à gauche (côté corps), genou, jambe à droite, plaie sur la cuisse.
  const cuisse = `<path d="M-6 56q90 2 176 14q40 -10 78 2q42 8 78 10v36q-40 2 -78 4q-40 14 -78 2q-86 12 -176 14z" fill="${PEAU}" stroke="${T}" stroke-width="3"/><path d="M232 84q16 -8 32 0M234 112q14 8 28 0" fill="none" stroke="${T}" stroke-width="2.2" opacity=".5"/>`;
  const plaie = `<path d="M176 92q14 -8 28 2q-14 10 -28 -2z" fill="${R}" stroke="${T}" stroke-width="2"/>`;
  const gouttes = `<path d="M186 104q8 12 0 16q-8 -4 0 -16zM200 106q7 11 0 15q-7 -4 0 -15z" fill="${R}"/>`;
  for (const l of Object.values(G)) for (const d of l) { d.valide = true; d.svg = cadre(d.alt, d.svg.replace('CUISSE', cuisse).replace('PLAIE_SECHE', plaie).replace('PLAIE', plaie + gouttes)); }

  window.GESTES_DESSINS = G;
  // Planche à insérer dans une fiche ou un geste du pas à pas.
  window.plancheGeste = (id) => (G[id] ? `<div class="planche-geste" tabindex="0" role="group" aria-label="Dessins du geste">${G[id].map((d) => `<figure>${d.svg}<figcaption>${d.titre}</figcaption></figure>`).join('')}</div>${G[id].some((d) => !d.valide) ? '<p class="meta dessin-avalider">Dessins de l’appli, à valider par un formateur. Le texte de la fiche fait foi.</p>' : ''}` : '');
})();

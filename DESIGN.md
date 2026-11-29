---
version: 1
name: Aegis
description: Aide-mémoire premiers secours (PSC). Interface sobre, calme et lisible en situation de stress, avec un seul rouge de marque réservé à l'action et à l'urgence, des cartes blanches sur fond ivoire et de grosses cibles tactiles. Le mode moins de 10 ans reprend le même système avec un habillage « jeu ».
source: app/style.css (ce fichier décrit l'existant ; en cas d'écart, le CSS fait foi et ce fichier est à corriger)

colors:
  rouge: "#c8102e"          # marque, action, urgence : fonds pleins (texte blanc dessus)
  rouge-texte: "#c8102e"    # rouge utilisé en texte ou en bordure (éclairci en sombre)
  fond: "#f6f5f2"           # fond de page, ivoire
  carte: "#ffffff"          # surfaces : tuiles, listes, cartes
  texte: "#1b1b1f"
  doux: "#5d5f66"           # texte secondaire, légendes, onglets inactifs
  trait: "#e2e0da"          # bordures, séparateurs, barres vides
  note: "#f1ede4"           # encadrés « avant », repères, notes
  lien: "#0b5cad"
  succes: "#1a7f37"         # bonne réponse, « ok »
  or: "#f1b90f"             # étoiles, jeton, gains
  or-texte: "#3b2a00"       # texte posé sur l'or
  progression-jeune: "#3aa76d"
  dark:
    fond: "#121316"
    carte: "#1c1e23"
    texte: "#f1f1f3"
    doux: "#a6a9b1"
    trait: "#2e3138"
    note: "#25272d"
    lien: "#7db8f5"
    rouge-texte: "#ff5a6e"
    succes: "#4cc27a"
  jeune:
    fond: "#fff6ea"
    fond-dark: "#17151c"

typography:
  famille: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
  base: { size: 17px, lineHeight: 1.5 }
  etape-pas-a-pas: { size: 26px, weight: 750, lineHeight: 1.25 }
  etape-jeune: { size: 27px, weight: 750 }
  geste-jeune: { size: 24px, weight: 700, lineHeight: 1.3 }
  option: { size: 21px, weight: 700, lineHeight: 1.25 }
  question: { size: 20px, weight: 700, lineHeight: 1.3 }
  fiche-h2: { size: 20px }
  fiche-h3: { size: 18px, color: rouge }
  agir: { size: 18.5px }
  titre-barre: { size: 18px }
  section: { size: 14px, transform: uppercase, letterSpacing: .05em, color: doux }
  meta: { size: 13px, color: doux }

rounded:
  petit: 8px       # encadrés, notes, logo
  moyen: 12px      # boutons, champs, choix
  carte: 14px      # tuiles, listes, carte DAE
  grand: 16px      # options pas à pas, encadré jeune
  jeune: 18px      # tuiles et niveau en mode jeune
  pilule: 999px    # gestes liés, bouton Accueil, gains

spacing:
  page: 16px                 # marge latérale et haut du contenu
  gouttiere: 10px            # entre tuiles
  interieur-carte: 14px
  largeur-max: 720px

layout:
  barre-haut: sticky, fond rouge, texte blanc
  appels: fixe au-dessus des onglets (15, 18, 112, 114), toujours visibles
  onglets: fixe en bas
  safe-area: env(safe-area-inset-*) partout en haut et en bas
---

# Aegis : charte graphique

## Vue d'ensemble

Aegis est consulté **en urgence, d'une main, sous le stress**. Chaque choix de design sert trois objectifs :

1. **Trouver la bonne fiche en quelques secondes** : tuiles, recherche texte, micro.
2. **Lire sans effort** : texte à 17 px minimum, étapes en 26 px, une idée par écran en pas à pas.
3. **Pouvoir appeler les secours à tout moment** : barre d'appels fixe, toujours visible.

Le ton visuel est sobre et calme. Il n'y a ni dégradé, ni ombre décorative, ni photo. Le seul effet visuel côté adulte est le rouge, et il signifie toujours « agir » ou « appeler ».

## Couleurs

### Le rouge (`--rouge` #c8102e)
- Réservé à : barre du haut, boutons d'appel, bouton « Suivant », titres d'action (`h3` des fiches), bordures des options et des gestes liés, onglet actif, barre de progression.
- Jamais pour décorer. Si tout est rouge, plus rien n'est urgent.
- **Interdit : croix rouge sur fond blanc** (emblème protégé). Le logo est un bouclier rouge avec une croix blanche.

### Surfaces et texte
- Fond ivoire `--fond`, surfaces blanches `--carte` bordées de `--trait`. On sépare les éléments par une bordure fine, pas par une ombre.
- `--note` pour les encadrés d'information (« avant d'agir », repères), avec une bordure gauche rouge de 4 px pour l'encadré `.avant`.
- `--doux` pour tout ce qui est secondaire : légendes, références, onglets inactifs.

### Couleurs de retour
- Succès `--succes` vert, erreur = rouge, toujours **accompagnés d'un fond teinté** (12 % / 10 %) et d'une bordure, jamais signalés par la couleur seule.
- L'or (`#f1b90f`) est réservé aux récompenses : étoiles, jeton, gains.

### Mode sombre
Il suit `prefers-color-scheme`. Seules les variables changent, jamais les composants. Le rouge reste identique.

## Typographie

- **Police système uniquement** : chargement instantané, hors ligne, rendu natif. Aucune police web.
- Hiérarchie par la **taille et la graisse**, pas par la couleur (sauf `h3` d'action en rouge).
- Plus le moment est critique, plus le texte est gros : liste 17 px → fiche 18,5 px → option 21 px → étape 26 px → étape enfant 27 px.
- Titres de section : 14 px, majuscules, espacement .05em, couleur `--doux`.
- Pas de ponctuation finale dans les choix de quiz.

## Mise en page

- Une colonne, largeur max 720 px, marges de 16 px.
- Grille de tuiles : `repeat(auto-fill, minmax(150px, 1fr))`, gouttière de 10 px.
- Empilement fixe en bas, de haut en bas : contenu, **barre d'appels** (avec la ligne de rappel `.rappel`), **onglets**. Le `padding-bottom` du body (156 px + safe-area) garantit que rien n'est masqué.
- Le haut et le bas respectent toujours `env(safe-area-inset-*)` (encoche, barre d'accueil iPhone).

## Formes

Coins arrondis partout, de plus en plus ronds pour les éléments plus importants ou plus « ludiques » : 8 → 12 → 14 → 16 → 18 px, puis pilule pour les gestes liés et les badges.

## Composants

| Composant | Classe | Règle |
|---|---|---|
| Barre du haut | `.top` | Fond rouge, sticky, retour ‹, logo, titre, Accueil, ⓘ |
| Appels | `.appels a` | 15 / 18 / 112 pleins rouges ; 114 en contour (`.discret`) car c'est un SMS ou une visio |
| Onglets | `.onglets a` | Actif = rouge, gras, trait de 3 px en haut |
| Tuile situation | `.tuile` | Carte blanche, 96 px de haut minimum, emoji 28 px + nom |
| Liste | `.liste` | Bloc arrondi unique, lignes séparées par `--trait` |
| Fiche | `.fiche` | `h2` séparé par un trait, `h3` d'action en rouge, « Comprendre » replié (`details.comprendre`) |
| Gestes liés | `.gestes a` | Pilules en contour rouge |
| Option pas à pas | `.option` | 21 px gras, contour rouge 2,5 px, rayon 16 |
| Navigation pas à pas | `.nav-pas` | « Suivant » rouge et deux fois plus large que « Précédent » |
| Bouton | `.btn` | Plein foncé (inversé en sombre) ; `.clair` en contour ; `.outil` pleine largeur |
| Choix de quiz | `.choix` | Bordure 2 px, `.bon` vert / `.faux` rouge avec fond teinté |
| Métronome | `.battement` | Rond rouge qui pulse à 110/min |
| Source | `.source` | En bas de chaque fiche, 13 px, `--doux` |
| Logigramme de bilan | `.bilan-etapes` | Étapes numérotées dans des cartes (pastille rouge pleine), flèche ↓ entre chaque |
| Passage modifié en 2026 | `.nouveau`, `.badge-2026`, `.maj-2026` | Surligné jaune `#fff3a8` (`#5a4d00` en sombre), texte toujours foncé dessus |
| Fiche relais | `.relais`, `.champ`, `.radios`, `.zones` | Champs bordés 2 px, cibles de 40 px minimum, focus = contour `--lien` 3 px ; zone du corps choisie en `--rouge-texte` |
| Encadré exercice | `.exercice` | Fond bleu pâle, bordure gauche `--lien` : distingue l'entraînement du réel |
| Pages légales | `.legal` | Texte simple, liens en bas séparés par un trait |

## Mode moins de 10 ans (`.mode-jeune`)

Le système de base est conservé, seul l'habillage « jeu vidéo » change :
- Fond pêche `#fff6ea`.
- Tuiles, choix et boutons « en relief » : ombre pleine de 4 px vers le bas, qui s'écrase au toucher (`:active`).
- Rayons plus grands (16-18 px), textes plus gros, niveau bordé d'or, barre de progression en dégradé or vers orange.
- Dessins maison : doux, non choquants, aucun geste pouvant passer pour un salut.
- Gros bouton « Écouter » pleine largeur.

## Mouvement

- Les animations sont **des retours d'état**, jamais de la décoration : micro qui écoute (pouls), métronome, bonne réponse, gain, passage de niveau (jeton, confettis).
- Côté adulte : sobre. Côté enfant : ludique.
- On gagne en réussissant, **jamais en allant vite** : aucun chrono de score.
- `prefers-reduced-motion` coupe les animations de fête, de gain et les confettis. Toute nouvelle animation doit y être ajoutée.

## Accessibilité

- Cibles tactiles larges : boutons de 44 px de haut au minimum, options pas à pas de 18 px de marge intérieure.
- Libellés `aria-label` sur les icônes seules (retour, ⓘ, micro) et sur les `nav`.
- La couleur n'est jamais le seul signal.
- Contrastes mesurés (WCAG, seuil 4,5:1 pour le texte normal, 3:1 pour le gros texte) :

| Paire | Ratio | Verdict |
|---|---|---|
| Blanc sur rouge | 5,88 | OK |
| Rouge sur carte (clair) | 5,88 | OK |
| `--doux` sur fond (clair) | 5,85 | OK |
| Lien sur carte (clair) | 6,67 | OK |
| Vert succès sur carte (clair) | 5,08 | OK |
| `--doux` sur fond (sombre) | 7,90 | OK |
| `--rouge-texte` sur carte (sombre, `#ff5a6e`) | 5,51 | OK |
| `--rouge-texte` sur fond (sombre) | 6,14 | OK |
| `--succes` sur carte (sombre, `#4cc27a`) | 7,39 | OK |

### Deux rouges : `--rouge` et `--rouge-texte`
- `--rouge` (`#c8102e` partout) sert aux **fonds pleins** avec du texte blanc : barre du haut, boutons d'appel, « Suivant », onglet de geste actif.
- `--rouge-texte` sert au **rouge posé sur une surface** : texte et bordures (`h3` des fiches, gestes liés, onglet actif, 114, options, encadrés). En clair il vaut `#c8102e` ; en sombre `#ff5a6e`, car `#c8102e` tombait à 2,83:1 sur les cartes sombres.
- Même logique pour `--succes` : `#1a7f37` en clair, `#4cc27a` en sombre.
- Corrigé le 29/11/2026 et vérifié dans le navigateur en clair et en sombre.

## À faire / à ne pas faire

### À faire
- Partir des variables CSS existantes ; toute nouvelle couleur devient une variable, avec sa valeur sombre.
- Garder une action principale par écran, en rouge.
- Tester chaque nouvel écran à 375 px de large, en clair et en sombre, avec la barre d'appels visible.

### À ne pas faire
- Réécrire un texte de secourisme : le contenu vient mot pour mot des documents officiels, seul l'habillage est libre.
- Masquer ou déplacer la barre d'appels.
- Ajouter une police web, des ombres décoratives ou des dégradés côté adulte.
- Utiliser le rouge pour décorer.
- Utiliser `--rouge` pour du texte ou une bordure : c'est `--rouge-texte`.
- Poser une croix rouge sur fond blanc.
- Modifier `index.html` à la racine (page d'accueil gérée à part) : toute modification se propose d'abord.

# Relevé des artboards Framer — Brio Drinks (`#range`)

- **URL relevée** : `https://brio-drinks.framer.website/#range`
- **Seuils de rupture (breakpoints Framer)** :
  - **Desktop** : `>= 1200px`
  - **Tablette** : `810px` – `1199.98px`
  - **Mobile** : `<= 809.98px`

## Captures de référence

- [desktop-full.png](captures/desktop-full.png) — Page complète Desktop (`1440×900`, DPR `1`, hauteur document `12867px`)
- [desktop-hero.png](captures/desktop-hero.png) — Vue Hero Desktop au repos (`1440×900`)
- [mobile-full.png](captures/mobile-full.png) — Page complète Mobile (`390×844`, DPR `2`, hauteur document `11836px`)
- [mobile-hero.png](captures/mobile-hero.png) — Vue Hero Mobile au repos (`390×844`)

---

## 1. Artboard Desktop (`1440 × 12867 px`, viewport `1440 × 900`, DPR `1`)

- `innerWidth` : `1440px` · largeur utile du document : `1425px` (barre de défilement `15px`).

### Structure et coordonnées mesurées

| Section / Élément | `x` | `y` | Largeur | Hauteur | Position | Padding (`T R B L`) | Gap / Grille | Rayon |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Header (`Nav bar` / `Bar`)** | `24` | `16` | `1377` | `60` | `fixed` (conteneur `1425×76`, `pad: 16 24 0 24`) | `0 8 0 28` | `flex` | `999px` |
| **Hero (`Range` + `Pin`)** | `0` | `0` | `1425` | `6750` (`Pin`: `900`) | `relative` (`Pin`: `sticky`, `top: 0`) | `0` | — | `0` |
| **Why Brio (`#why`)** | `0` | `6750` | `1425` | `900` | `relative` | `0` | `flex` | `0` |
| **Statement (`#1D1A16`)** | `0` | `7650` | `1425` | `990` | `relative` | `0` | `flex` | `0` |
| **Full range (`#range`)** | `0` | `8640` | `1425` | `1478` | `relative` | `128 40 128 40` | `flex` | `0` |
| ↳ *Grille `Flavours list`* | `40` | `9010` | `1345` | `980` | `relative` | `0` | `grid` `435px × 3`, `gap: 20px` | `0` |
| ↳ *Carte `Flavour card`* | `40` | `9010` | `435` | `480` | `relative` | `28 28 28 28` | `flex` | `28px` |
| **FAQ (`#faq`)** | `0` | `10118` | `1425` | `855` | `relative` | `128 40 128 40` | `flex` (2 cols) | `0` |
| ↳ *Colonne gauche `Title`* | `40` | `10246` | `538` | `599` | `relative` | `0` | `gap: 18px` | `0` |
| ↳ *Colonne droite `FAQ list`* | `642` | `10246` | `743` | `480` | `relative` | `0` | `item: 743×80` | `0` |
| **Newsletter (`#newsletter`)** | `0` | `10972` | `1425` | `687` | `relative` | `140 40 140 40` | `flex` | `0` |
| ↳ *Formulaire pilule (`Form`)* | `453` | `11404` | `520` | `72` | `relative` | `8 8 8 8` | `gap: 10px` | `999px` |
| **Footer (`Desktop`)** | `0` | `11659` | `1425` | `1209` | `relative` | `88 40 28 40` | `gap: 56px` | `0` |

### Règles de mise en page & contenu Desktop
- **Header fixe** : flotte à `16px` du haut, largeur max `1377px` (marge latérale `24px`), liens texte à gauche + logo centré + bouton `Primary` (`128×44px`) à droite.
- **Hero scroll-driven (`6750px`)** : piste verticale de défilement contenant une scène `Pin` (`sticky`, `1425×900px`) qui bascule entre les 6 saveurs au scroll ou via les contrôles (`48×48px`).
- **Grille `#range`** : largeur utile `1345px` (padding `40px`), 3 colonnes égales (`435px`, `gap: 20px`). Dans chaque carte (`435×480px`), l'image de canette (`194×349px`, `object-fit: cover`) est centrée au-dessus du titre (`30px`) et du sous-titre (`16px`).
  - *Adaptation Shoot Fruité (8 parfums)* : grille **4 colonnes** (`321px × 4`) ou **2 rangées de 4** sur desktop, conservant `gap: 20px` et `border-radius: 28px`.
- **FAQ** : disposition 2 colonnes asymétriques (`538px` titre + visuel à gauche, `743px` liste d'accordéons à droite, espace `64px`).

---

## 2. Artboard Tablette (`1024 × 13684 px`, viewport `1024 × 900`, DPR `1`)

- `innerWidth` : `1024px` · largeur utile : `1009px`.
- **Changements structurels entre `810px` et `1199.98px`** :
  - **Header (`Bar`)** : largeur `985px`, hauteur réduite à `56px` (`pad: 0 8 0 22`).
  - **Full range (`#range`)** : padding réduit à `96px 28px` (`w: 1009px`, `h: 1880px`) ; grille `Flavours list` (`953×1480px`) passe à **2 colonnes** (`466.5px × 2`, `gap: 20px`), cartes à `467×480px`.
  - **FAQ (`#faq`)** : passe en **1 colonne empilée** (`Title` `953×467px` au-dessus de `FAQ list` `953×480px`).

---

## 3. Artboard Mobile (`390 × 11836 px`, viewport `390 × 844`, DPR `2`)

- `innerWidth` : `390px` · largeur utile : `390px`.

| Section / Élément | `x` | `y` | Largeur | Hauteur | Padding (`T R B L`) | Gap / Grille | Rayon |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Header (`Bar`)** | `12` | `12` | `366` | `56` | `0 8 0 22` | `flex` | `999px` |
| **Hero (`Range`)** | `0` | `0` | `390` | `6330` | `0` | — | `0` |
| **Why Brio (`#why`)** | `0` | `6330` | `390` | `844` | `0` | `flex` | `0` |
| **Statement (`#1D1A16`)** | `0` | `7174` | `390` | `844` | `0` | `flex` | `0` |
| **Full range (`#range`)** | `0` | `8018` | `390` | `1395` | `72 16 72 16` | `flex` | `0` |
| ↳ *Grille `Flavours list`* | `16` | `8297` | `358` | `1044` | `0` | `grid` `173px × 2`, `gap: 12px` | `0` |
| ↳ *Carte `Flavour card`* | `16` | `8297` | `173` | `340` | `18 14 18 14` | `flex` | `22px` |
| **FAQ (`#faq`)** | `0` | `9413` | `390` | `801` | `72 16 72 16` | `flex` (1 col) | `0` |
| ↳ *Liste `FAQ list`* | `16` | `9662` | `358` | `480` | `0` | `flex` | `0` |
| **Newsletter (`#newsletter`)** | `0` | `10214` | `390` | `569` | `88 16 96 16` | `flex` | `0` |
| ↳ *Formulaire empilé (`Form`)* | `16` | `10503` | `358` | `142` | `10 10 10 10` | `gap: 10px` (colonne) | `28px` |
| **Footer (`Mobile`)** | `0` | `10783` | `390` | `1053` | — | empilé | `0` |

### Règles d'adaptation Mobile
- **Header** : marges réduites à `12px`, hauteur `56px`, liens masqués derrière le bouton Menu.
- **Grille `#range`** : 2 colonnes (`173×340px`, `gap: 12px`, `border-radius: 22px`), image canette `136×244px` (`object-fit: cover`). Pour 8 parfums Shoot Fruité : **2 colonnes × 4 rangées**.
- **Formulaire / Action** : passe d'une pilule horizontale (`72px`, `radius: 999px`) à un bloc vertical empilé (`358×142px`, `radius: 28px`) avec champ au-dessus et bouton pleine largeur en dessous.

# Relevé des animations — Brio Drinks (`#range`) & adaptation Shoot Fruité

- **URL observée** : `https://brio-drinks.framer.website/#range`
- **Largeurs observées** : `1440px` (Desktop), `1024px` (Tablette), `390px` (Mobile), plus test `prefers-reduced-motion: reduce`.
- **Méthode** : inspection Chrome DevTools (`getAnimations()`, `getComputedStyle()`, extraction `@keyframes` et parcours haut → bas → haut).

---

## 1. Courbes, ressorts et transitions mesurés en navigateur

| Nom / Rôle | Type | Propriétés | Durée | Courbe / Keyframes mesurés |
| --- | --- | --- | --- | --- |
| **`brioUp`** (apparition initiale) | `@keyframes` CSS | `opacity` (`0 → 1`), `transform` (`translateY(28px) → none`) | `700ms` | `linear` (piloté par Framer/CSS au chargement) |
| **`td-spark`** (bulles / étincelles d'ambiance) | `@keyframes` CSS | `opacity` (`0 → 1` à `15%` → `0`), `transform` (`translate(-50%,-50%) scale(0.4) → translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1)`) | `2800ms` | `linear`, boucle continue (`running`) |
| **Ressort WAAPI standard** (révélations / layout) | WAAPI | `opacity`, `transform` | `450ms` (`449.89ms`) | `linear(0 0%, 0.06 2.6%, 0.23 5.6%, 0.85 16%, 1.02 21.5%, 1.06 25%, 1.06 29%, 1.03 35%, 1.005 45%, 0.997 58%, 1 100%)` *(overshoot ~6 %)* |
| **Ressort bouton / lien (`transform`)** | Transition CSS | `transform` | `0.55s` | `linear(0 0%, 0.009 1.05%, 0.035 2.1%, 0.141 4.4%, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017 19.4%, 1.077 22.1%, 1.121 25.3%, 1.141 28.3%, 1.139 31.6%, 1.111 35.9%, 1.034 46.4%, 1.006 52.9%, 0.992 60.6%, 1.001 79.8%, 1 100%)` *(overshoot ~14 %)* |
| **Ressort bouton (`padding`, `gap`, `min-height`)** | Transition CSS | `padding`, `gap`, `min-height` | `0.45s` | `linear(0 0%, 0.06 2.6%, 0.23 5.6%, 0.85 16%, 1.02 21.5%, 1.06 25%, 1.06 29%, 1.03 35%, 1.005 45%, 0.997 58%, 1 100%)` |
| **Transition douce couleur / rayon** | Transition CSS | `background-color`, `border-radius` | `0.3s` | `ease` |

---

## 2. Séquences par section et comportement au défilement

### A. Header flottant (`Nav bar` / `Bar`)
- **État de repos** : fixe en haut (`position: fixed`, `top: 16px` desktop / `12px` mobile), `opacity: 1`, toujours visible pendant toute la navigation.
- **1er passage / Retour haut & bas** : reste immobile en haut du viewport sans disparition ni réapparition.
- **Mobile (`<= 809.98px`)** : liens remplacés par le bouton Menu ; l'ouverture du menu est à vérifier lors de l'intégration (non déclenchée par simple sélecteur `button` dans le DOM Framer).

### B. Hero interactif lié au scroll (`Range` + `Pin` / `Brio Stage`) — Paramètres exacts publiés par Framer
- **Piste verticale (`Range`)** : **`6750px`** desktop (`6330px` mobile) pour 6 saveurs (**`1125px` desktop / `1055px` mobile par saveur**) — *adaptation Shoot Fruité (8 saveurs) : `9000px` desktop / `8440px` mobile*.
- **Showcase Mobile (`390×844`)** : carte photo fruit en haut (`left: 18px; right: 18px; top: 86px; height: 320px; radius: 22px`), canette active chevauchant le bas droit de la carte (`rotate(-5deg)` + rotation `rotateY`), texte en bas (`bottom: 58px`) et points de navigation horizontaux en bas (`bottom: 20px`).
- **Mécanisme de rotation de la canette sur Brio (mesuré dans le DOM)** :
  - Brio n'utilise ni `<canvas>` ni WebGL, mais une **sprite sheet 24 frames (`6 colonnes × 4 rangées`)** :
    - `background-size: 600% 400%`
    - `background-position` pas à pas selon le scroll (`0%–100%` horizontal par paliers de `20%`, vertical par paliers de `33.33%`)
    - `width: 345.6px` (`24%` de `1440px`), `height: 720px` (`80%` de `900px`)
    - `left: 669.75px` (`47%`), `top: 486px` (`54%`)
    - `transform: translate(-50%, -50%) rotate(-5deg)`
    - `z-index: 6` (conteneur `z-index: 12`)
    - `filter: drop-shadow(rgba(0, 0, 0, 0.2) 0px 32.4px 36px)`
  - *Limite visuelle Shoot Fruité* : les 8 fichiers `can-*-cutout.png` sont des **photos frontales uniques** (pas des sprite sheets `6×4` multi-angles). Pour afficher réellement le **côté et le dos** des canettes Shoot Fruité comme Brio, il faudra fournir ou générer une **sprite sheet 24 frames** (ou modèle 3D `.glb` / vues côté + dos) par parfum. En attendant, le site applique une rotation 3D continue (`rotateY` + `rotate`) amortie par `lerp` + reflet cylindrique glissant au défilement.
- **Carte photo du fruit à droite (valeurs exactes publiées)** :
  - `left: 790.875px` (`55.5%`), `top: 135px` (`15%`), `width: 506px` (`35.5%`), `height: 630px` (`70%`), `border-radius: 28px`, `z-index: 4`, `overflow: hidden`.
  - **Révélation rideau** : `clip-path` interpolé en continu de `inset(100% 0px 0px round 28px)` à `inset(0% 0px 0px round 28px)`.
  - **Zoom photo interne** : `object-fit: cover`, `transform-origin: 50% 60%`, `transform: scale(1.08)` → `scale(1.0)`.
- **Colonne texte gauche (valeurs exactes publiées)** :
  - `left: 64.125px` (`4.5%`), `width: 404.825px` (`28.4%`), `top: 486px` (`54%`), `transform: translateY(-50%)`, `z-index: 8`.
  - Eyebrow : `13px`, `font-weight: 600`, `letter-spacing: 0.08em`, `uppercase`, `opacity: 0.8`, `margin-bottom: 18px`.
  - Titre `h2` : **`144px`**, `font-weight: 800`, `line-height: 0.88`, `letter-spacing: -0.045em`.
  - Paragraphe : `margin-top: 22px`.
  - 3 badges pilules + indicateur `Faites défiler pour goûter`.
- **État 1 — Éventail (`scrollY = 0`)** : 5 canettes (3 sur mobile) en arc, **autoplay toutes les `3.2s`** (mesuré sur Brio : `~3.0–3.2s`), mis en pause au survol/interaction manuelle ou en mode Showcase, et repris automatiquement en remontant en haut (`scrollY = 0`). Désactivé sous `prefers-reduced-motion: reduce`.
- **Défilement haut → bas / bas → haut** : **réversible en continu** dans les deux sens selon `scrollY`, avec amortissement (`lerp`) pour garder exactement le rythme posé de Brio.

### C. Sections narratives et blocs (`#why`, `Statement`, `#range`, `#faq`, `#newsletter`, `Footer`)
- **1er passage (descente)** :
  - `Why Brio` (`#why`) : entrée WAAPI (`300ms ease`) + `brioUp` (`700ms`, `translateY(28px) → 0`, `opacity: 0 → 1`).
  - `Statement` (`#1D1A16`, `990px`) :
    - Ligne 1 (`le fruit`, `z-index: 1`) : glissement horizontal continu au scroll (`translateX(+80px)` → `translateX(-100px)`).
    - Ligne 2 (`& rien d'autre.`, `z-index: 1`) : glissement horizontal opposé (`translateX(-80px)` → `translateX(+100px)`).
    - Canette centrale (`z-index: 3`) : inclinaison continue (`rotate(-4deg)` → `rotate(+5deg)`) + parallax vertical (`+20px` → `-20px`).
  - `Full range` (`#range`) : cartes de gamme déjà à `opacity: 1, transform: none` une fois la zone atteinte ; pas de masquage persistant.
  - `Newsletter` (`#newsletter`) : entrée WAAPI ressort (`450ms`, overshoot ~6 %) sur les éléments du bloc.
- **Retour par le bas (remontée) et retour par le haut** :
  - Mesuré sur `#range` et `#why` lors du retour vers le haut (`scrollY = 8640` puis `6750`) : les éléments restent à **`opacity: 1, transform: none`** (`once: true` — **pas de rejeu** ni de disparition en remontant).
- **Adaptation Shoot Fruité** : conserver ce comportement `once: true` (pas de rejeu destructif en remontant, contenu toujours lisible).

### D. Effet continu (`td-spark`)
- **Comportement** : animation ambiante continue (`2800ms linear`, boucle infinie) sur les particules décoratives (`scale(0.4) → scale(1)`, `opacity: 0 → 1 → 0` avec dérive `--dx`, `--dy`).

---

## 3. Interactions & `prefers-reduced-motion`

- **Boutons pilules (`Primary`, `Secondary`)** : au survol / focus, transition ressort sur `transform` (`0.55s`, overshoot ~14 %) et sur `padding`/`gap` (`0.45s`, overshoot ~6 %).
- **Boutons icônes & pastilles** : transition `background-color` `0.3s ease` ; croix fermeture (`.td-x:hover`) `rotate(90deg)`.
- **Accordéon FAQ (`#faq`)** : clic sur une ligne (`FAQ Item`) bascule l'état ouvert/fermé et la rotation du `+` *(note : le déclencheur Framer interne nécessite un clic sur le nœud texte/icône interne plutôt que le conteneur externe)*. En HTML/CSS, prévoir une transition `grid-template-rows` / `height` `0.3s` + rotation `+` (`45deg`) `0.25s ease`.
- **`prefers-reduced-motion: reduce`** :
  - **Mesuré en navigateur** : sous `prefers-reduced-motion: reduce`, toutes les animations continues (`td-spark`) et ressorts WAAPI sont supprimés (`totalAnimsUnderReducedMotion: 3`, uniquement `brioUp` à l'état `finished`).
  - **Règle à reproduire** : désactiver les animations ambiantes, les ressorts d'entrée et le défilement animé lorsque `prefers-reduced-motion: reduce` est actif, tout en gardant le changement d'état instantané sur les contrôles interactifs.

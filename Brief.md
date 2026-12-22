# Brief du site — Shoot Fruité

## Objectif, public et action principale

- **Projet** : Refonte complète du site **Shoot Fruité** en reproduisant la structure, l'esthétique et les interactions de la référence Framer (`https://brio-drinks.framer.website/#range`). Les informations métier (parfums, promesses, contacts, boutique) proviennent de l'ancien site (`https://shoot-fruite.vercel.app/?final`), sans reprendre son ancien design.
- **Public cible** : Consommateurs au Bénin (Cotonou / Akpakpa, événements, bureaux, déplacements) à la recherche de jus naturels en canette sans sucre ajouté ni conservateur.
- **Action principale** : **Commander** directement sur **WhatsApp** (`01 90 56 29 46`) ou par **appel** (`01 53 27 27 42`).
- **Action secondaire** : Découvrir les 8 parfums (`#range`) et localiser la boutique à **Akpakpa, Cotonou (Bénin)**.

## Pages, sections et destinations des liens

Page unique (**Home**), calquée sur l'architecture de `https://brio-drinks.framer.website/#range` :

1. **Header flottant (`Nav bar`)** : liens d'ancrage (`La gamme` → `#range`, `Pourquoi Shoot Fruité` → `#why`, `FAQ` → `#faq`, `Commander` → `#commander`), logo `Shoot Fruité` centré, bouton CTA `Commander` (→ `#commander` ou WhatsApp). Sur mobile : bouton Menu ouvrant l'overlay plein écran.
2. **Hero interactif (`#flavours`)** : scène sticky avec sélecteur des **8 parfums** (`01 / 08` à `08 / 08`), flèches précédent/suivant, pastilles couleur, nom du parfum, courte note de dégustation, visuel canette HD et CTA `Découvrir la gamme` (`#range`).
3. **Pourquoi Shoot Fruité (`#why`)** : 4 points clés (`01 / 04` à `04 / 04`) : `0 g` de sucre ajouté, `0` conservateur, canette transparente (« rien à cacher »), `100 %` naturel produit au Bénin.
4. **Statement (`#1D1A16`)** : « Le fruit. Rien d'autre. » — jus pressés naturels, sans sucre ajouté ni conservateur, à boire bien frais.
5. **La gamme (`#range`)** : grille des **8 parfums** (*Ananas au Gingembre, Fruit de la Passion, Bissap, Pastèque, Ananas, Eau de Coco, Orange, Tamarin*) en cartes colorées arrondies (`28px` desktop / `22px` mobile) avec photo HD isolée, titre, sous-titre et action de commande WhatsApp.
6. **FAQ (`#faq`)** : accordéon des questions essentielles (sucre ajouté, conservateurs, conservation au frais, allergènes, où acheter à Akpakpa / Cotonou, stands événements).
7. **Bloc Action (`#commander`, équivalent `#newsletter` sur fond `#F7A41D`)** : « Une envie de fruit ? Commandez en un message. » avec envoi direct sur WhatsApp (`01 90 56 29 46`), appel (`01 53 27 27 42`) et repère boutique Akpakpa, Cotonou.
8. **Footer sombre (`#1D1A16`)** : liens de navigation, réseaux sociaux (`Instagram @shootfruite`, `TikTok @shoot.fruit4`), adresse boutique (`Akpakpa, Cotonou, Bénin`), contacts et copyright.

## Textes et éléments de marque

- **Marque** : Shoot Fruité — Produit du Bénin, 100 % naturel, sans sucre ajouté, sans conservateur.
- **Contacts & réseaux** : WhatsApp `01 90 56 29 46` · Appel `01 53 27 27 42` · Boutique : Akpakpa, Cotonou, Bénin · Instagram `@shootfruite` · TikTok `@shoot.fruit4`.
- **Typographie retenue** : `Bricolage Grotesque` (`400`–`800`), fidèle à la référence Framer (cf. [design/reference/design-system.md](design/reference/design-system.md)).

### Ressources de marque

| Usage prévu | Fichier ou lien retenu | État |
| --- | --- | --- |
| Logo principal (header, footer, favicon) | `design/assets/logo-shoot-fruite.png` | confirmé |
| Visuel d'ensemble (8 canettes alignées) | `image.png` | confirmé |
| Canette HD — Ananas au Gingembre | `design/assets/can-ananas-gingembre.png` | confirmé |
| Canette HD — Fruit de la Passion | `design/assets/can-passion.png` | confirmé |
| Canette HD — Bissap | `design/assets/can-bissap.png` | confirmé |
| Canette HD — Pastèque | `design/assets/can-pasteque.png` | confirmé |
| Canette HD — Ananas | `design/assets/can-ananas.png` | confirmé |
| Canette HD — Eau de Coco | `design/assets/can-coco.png` | confirmé |
| Canette HD — Orange | `design/assets/can-orange.png` | confirmé |
| Canette HD — Tamarin | `design/assets/can-tamarin.png` | confirmé |

## Références Framer, desktop et mobile

- **Référence unique** : `https://brio-drinks.framer.website/#range`
- **Système de design** : [design/reference/design-system.md](design/reference/design-system.md)
- **Artboards mesurés** : [design/reference/artboards.md](design/reference/artboards.md) (`1440px` Desktop, `1024px` Tablette, `390px` Mobile)
- **Animations relevées** : [design/reference/animations.md](design/reference/animations.md)

## Interactions et adaptations

- Conserver le Hero sticky à défilement réversible, les entrées `brioUp` / ressorts (`once: true`), les transitions ressort des boutons pilules, l'accordéon FAQ et le respect de `prefers-reduced-motion: reduce`.
- Adapter le nombre de parfums de 6 à **8** dans le Hero et la grille `#range` (4 colonnes × 2 rangées sur grand desktop, 2 colonnes sur tablette et mobile).
- Remplacer le bloc Newsletter par le bloc **Commander** (WhatsApp / Appel / Boutique Akpakpa) dans le même format visuel `#F7A41D` + pilule `#FBF5EA`.

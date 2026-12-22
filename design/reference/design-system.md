# Système de design — Référence Brio Drinks & adaptation Shoot Fruité

- **Référence Framer relevée** : `https://brio-drinks.framer.website/#range` (mesurée à `1440px` desktop et `<= 500px` mobile après chargement des polices).
- **Site existant / Marque** : [Brief.md](../../Brief.md) — **Shoot Fruité** (`https://shoot-fruite.vercel.app/?final`), jus 100 % naturels sans sucre ajouté ni conservateur, produits au Bénin.

---

## 1. Contenu, visuels disponibles et éléments à obtenir

### Visuels identifiés
- **Visuel de gamme local** : [image.png](../../image.png) (vue d'ensemble des 8 canettes alignées sur fond rouge/sombre).
- **Visuels produits sur le site actuel** (`https://shoot-fruite.vercel.app/?final`) :
  - 8 packs individuels (`480×640` `.webp`) : `pack-ananas-gingembre.webp`, `pack-passion.webp`, `pack-bissap.webp`, `pack-pasteque.webp`, `pack-ananas.webp`, `pack-coco.webp`, `pack-orange.webp`, `pack-tamarin.webp`.
  - 8 visuels larges (`1600×900` `.webp`) : `l-hero.webp`, `l-gamme.webp`, `l-fruit.webp`, `l-open.webp`, `l-serve.webp`, `l-can.webp`, et `l-f-*.webp` par parfum.

### Éléments à obtenir ou trancher avant publication
- **Logos** : fichier vectoriel/HD du logo **Shoot Fruité** (variante fond clair `#FBF5EA` et variante fond foncé `#1D1A16`) + **favicon**.
- **Arbitrage typographique** : valider le passage à `Bricolage Grotesque` (fidélité Brio) ou le maintien de `Baloo 2` + `Manrope` (site actuel).
- **Périmètre des sections** : confirmer la conservation ou le remplacement de l'étiquette interactive (*Transparence totale*), l'ajout d'une *FAQ* et la présence ou non d'une *Newsletter* (CTA principal : commande WhatsApp `01 90 56 29 46` & boutique Akpakpa, Cotonou).

---

## 2. Typographie (Desktop & Mobile)

### Famille relevée vs marque
- **Référence Framer (Brio)** : `"Bricolage Grotesque", system-ui, sans-serif` (graisses chargées : `400`, `500`, `600`, `700`, `800`).
- **Adaptation Shoot Fruité proposée** : adopter **`Bricolage Grotesque`** pour les titres, cartes et interface afin de préserver les proportions exactes de la maquette Brio (avec fallback `system-ui, sans-serif`). *Alternative marque* : `Baloo 2` (800) pour les titres display + `Manrope` (400–800) pour le corps.

### Échelle typographique mesurée

| Rôle | Balise / Élément | Desktop (`1440px`) | Mobile (`<= 500px`) | Graisse | Interligne (D / M) | Approche (`letter-spacing`) |
| --- | --- | --- | --- | --- | --- | --- |
| **Display Section** | `h2` (`Six flavours…`, `Good questions…`) | `88px` | `44px` | `800` | `80.96px` (`0.92`) / `40.48px` | `-3.96px` (`-0.045em`) / `-1.98px` |
| **Display Hero Saveur** | `h2` (`pineapple`, etc.) | `87.45px` | `50.4px` | `800` | `76.95px` (`0.88`) / `44.35px` | `-3.94px` (`-0.045em`) / `-2.27px` |
| **Sub-display Statement** | `h2` (`added sugar`) | `48.45px` | `34px` | `800` | `46.03px` (`0.95`) / `32.3px` | `-1.94px` (`-0.04em`) / `-1.36px` |
| **Titre Carte Parfum / Footer** | `h3` (`Blood Orange`, `Sparkling…`) | `30px` | `24px` | `800` | `31.5px` (`1.05`) / `25.2px` | `-0.9px` (`-0.03em`) / `-0.72px` |
| **Wordmark Header** | `p` (`brio` → `Shoot Fruité`) | `32px` | — *(à vérifier)* | `800` | `32px` (`1.0`) | `-1.6px` (`-0.05em`) |
| **Corps Lead / FAQ Question** | `p` | `20px` | ~`18px` *(à vérifier)* | `500` | `27px` (`1.35`) | `-0.2px` (`-0.01em`) |
| **Corps Hero Saveur** | `p` | `19px` | ~`17px` *(à vérifier)* | `500` | `25.65px` (`1.35`) | `0` |
| **Corps sur fond sombre** | `p` | `18px` | ~`16px` *(à vérifier)* | `500` | `25.2px` (`1.4`) | `0` |
| **Champ Formulaire** | `input` | `17px` | `16px` | `400–500` | `normal` | `0` |
| **Sous-titre Carte / Lien Footer** | `p` (`& ginger`, `TikTok`) | `16px` | ~`15px` | `500` | `23.2px` (`1.45`) | `-0.08px` |
| **Navigation / Bouton CTA** | `a`, `button` | `15px` | `15px` | `600` (nav) / `700` (CTA) | `15px` (`1.0`) | `-0.075px` / `-0.15px` |
| **Eyebrow / Surtitre** | `p` (`FAQ`, `NEWSLETTER`, `SOCIAL`) | `13px` | `13px` | `600` | `15.6px` (`1.2`) | `+1.04px` (`+0.08em`, uppercase) |

---

## 3. Palette de couleurs par rôle & adaptation à la marque

### Couleurs système et surfaces (relevées sur Brio)

| Rôle | Valeur HEX / RGBA | Usage sur la référence | Adaptation Shoot Fruité & contraste |
| --- | --- | --- | --- |
| **Fond courant (Page)** | `#FBF5EA` | Fond crème chaleureux du `body` et de la barre de nav flottante (`Bar`) | Conservé (`#FBF5EA`) : contraste élevé (`> 14:1`) avec l'encre `#1D1A16`. |
| **Surface sombre / Encre principale** | `#1D1A16` | Fond des sections `Statement` et `Footer`, texte principal, bouton `Primary`, icône `+` FAQ | Conservé (`#1D1A16`) : remplace le noir rougeâtre `#14020A` de l'ancien site tout en gardant la chaleur organique. |
| **Texte principal sur clair** | `#1D1A16` | Titres `h2`, questions FAQ, liens de navigation, texte input | Contraste AAA sur `#FBF5EA`. |
| **Texte secondaire sur clair** | `rgba(29, 26, 22, 0.62)` (`#1D1A16` à 62 %) | Eyebrows (`FAQ`), sous-titres de section | Contraste > 5.5:1 sur `#FBF5EA` (conforme AA). |
| **Texte principal sur sombre** | `#FBF5EA` | Titres, paragraphes et wordmark dans `Statement` et `Footer`, texte des CTA `#1D1A16` | Contraste AAA sur `#1D1A16`. |
| **Texte atténué sur sombre** | `rgba(251, 245, 234, 0.50)` (`#FBF5EA` à 50 %) | Eyebrow `SOCIAL`, mention footer (`Made in…` / copyright) | Contraste ~6.5:1 sur `#1D1A16` (conforme AA). |
| **Surface d'accent (Bandeau CTA)** | `#F7A41D` | Fond de section `Newsletter` (avec formulaire `#FBF5EA` et bouton `#1D1A16`) | Conservé ou substituable par le jaune marque `#FFD21F` pour le bloc **Commander / Boutique**. |
| **Bordures & contrôles subtils** | `2px solid #1D1A16` / `rgba(29, 26, 22, 0.07)` | Boutons flèches outline (`48×48`), pastilles inactives du sélecteur hero | Conservé. |
| **Accent marque historique** | `#C4121F` (rouge) / `#FFD21F` (jaune) / `#25D366` (WhatsApp) | Identité actuelle Shoot Fruité (`--brand`, `--y`, `--wa`) | Utiliser `#C4121F` / `#FFD21F` dans les touches d'identité (badge, survol ou logo) et `#25D366` optionnel sur le lien WhatsApp si besoin de repère. |

### Palette des cartes de gamme (`#range`) — Adaptation aux 8 parfums Shoot Fruité

Chaque carte (`border-radius: 28px`, sans bordure ni ombre portée) associe un fond saturé fruité et une encre contrastée dédiée :

| Saveur Brio (réf.) | Fond carte (réf.) | Texte carte (réf.) | Équivalent Shoot Fruité (8 parfums) | Fond adapté proposé | Texte adapté (contraste vérifié) |
| --- | --- | --- | --- | --- | --- |
| Pineapple & yuzu | `#F4D23C` | `#3D2F00` | **Ananas** | `#F4D23C` | `#3D2F00` |
| Mango & passion fruit | `#F7A41D` | `#4A2600` | **Fruit de la Passion** | `#F7A41D` | `#4A2600` |
| Blood Orange & ginger | `#E8562F` | `#FFF6EA` | **Orange** | `#E8562F` | `#FFF6EA` |
| Pink Grapefruit & rosemary | `#F07C8E` | `#5E1424` | **Pastèque** | `#F07C8E` (ou `#E84A5F`) | `#5E1424` (ou `#FFF6EA` si `#E84A5F`) |
| Wild Blueberry & lemon | `#4F5FC4` | `#FFF6EA` | **Bissap** *(hibiscus)* | `#9E1B32` (bordeaux bissap) | `#FFF6EA` |
| Lime & garden mint | `#5DB35A` | `#0F3D17` | **Ananas au Gingembre** | `#D9B611` (or gingembre) | `#3D2F00` |
| *(Extension Shoot Fruité #7)* | — | — | **Eau de Coco** | `#5DB35A` (vert coco frais) | `#0F3D17` |
| *(Extension Shoot Fruité #8)* | — | — | **Tamarin** | `#6B4226` (brun tamarin) | `#FFF6EA` |

---

## 4. Composants réutilisables (anatomie, variantes & états)

### 1. Barre de navigation flottante (`Header / Bar`)
- **Anatomie** : pilule centrée (`background: #FBF5EA`, `border-radius: 999px`, `height: 60px` desktop), contenant les liens à gauche (`15px`, `600`, `#1D1A16`), le wordmark/logo centré (`32px`, `800`), et un bouton `Primary` à droite (`Find a store` → `Commander`).
- **Desktop vs Mobile** : sur mobile (`<= 500px`), les liens texte disparaissent au profit d'un bouton Menu ouvrant un tiroir/overlay plein écran.

### 2. Boutons et contrôles (`Primary`, `Secondary`, `Icon Button`)
- **Primary** : pilule `border-radius: 999px`, fond `#1D1A16`, texte `#FBF5EA` (`15px`, `700`), hauteur `44px` (header) ou `56px` (formulaire `200px` de large). Survol : légère atténuation d'opacité ou échelle.
- **Secondary** (sur fond sombre) : pilule `border-radius: 999px`, fond `#FBF5EA`, texte `#1D1A16` (`15px`, `700`), hauteur `48px`.
- **Contrôles circulaires (`48×48px`, `border-radius: 999px`)** :
  - *Flèches précédent/suivant* : fond transparent, bordure `2px solid #1D1A16`.
  - *Pastilles de saveur (Hero)* : actif = couleur de la saveur (ex. `#E8562F`), inactif = `rgba(29, 26, 22, 0.07)`.

### 3. Carte Parfum (`Flavour card` dans `#range`)
- **Anatomie** : conteneur `border-radius: 28px`, padding interne (~`28px`), image de canette centrée (`object-fit: cover`, proportion ~`194×349` desktop / `136×244` mobile), suivie en bas du titre `h3` (`30px` / `24px`, `800`) et du sous-titre `p` (`16px`, `500`, ex. `& gingembre` ou note de dégustation).
- **Variantes & adaptation** :
  - *Référence Brio* : grille 3 colonnes × 2 rangées (`435×480px` desktop, `1345px` de large), 2 colonnes sur mobile.
  - *Adaptation Shoot Fruité (8 parfums)* : grille **4 colonnes × 2 rangées** sur grand desktop (ou **3 colonnes** avec mise en avant/carrousel, à confirmer dans `$framer-mesurer-artboards`), et **2 colonnes × 4 rangées** sur mobile.
  - *Interaction* : clic / survol ouvre la fiche ou pré-remplit la commande WhatsApp du parfum choisi.

### 4. Accordéon FAQ (`FAQ Item`)
- **Anatomie** : ligne pleine largeur avec question à gauche (`20px`, `500`, `#1D1A16`) et bouton circulaire `+` à droite (`background: #1D1A16`, `+` en `#FBF5EA` `20px` `700`, `border-radius: 999px`).
- **États** : fermé (réponse masquée, `+`) / ouvert (réponse affichée sous la question, rotation du `+` en `×`).

### 5. Bandeau Action / Formulaire (`Newsletter` → `Commander / Boutique`)
- **Anatomie** : section pleine largeur (`#F7A41D`), surtitre `13px` uppercase, grand titre `88px` / `44px`, texte `20px`, et barre pilule `#FBF5EA` (`height: 72px`, `border-radius: 999px`) intégrant champ (`17px`) + bouton `Primary` (`height: 56px`).

### 6. Footer sombre (`Desktop / Footer`)
- **Anatomie** : fond `#1D1A16`, colonnes de liens (`#FBF5EA`, `16px` `500`), titres de colonnes (`13px` `600`, `rgba(251,245,234,0.5)`), grand wordmark/accroche (`30px` / `24px`, `800`, `#FBF5EA`) et mentions légales / boutique Akpakpa en bas.

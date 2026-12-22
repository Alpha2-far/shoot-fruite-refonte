# Plan Paper — Shoot Fruité

- **Fichier Paper** : `Shoot Fruité` ([https://app.paper.design/file/01MAEE9WERZF7JMRA8BEQS8Z00/Pa1](https://app.paper.design/file/01MAEE9WERZF7JMRA8BEQS8Z00/Pa1))
- **Page** : `Page 1` (`Pa1`)
- **Date / Révision** : 2026-12-22

---

## Artboards maquetés et vérifiés

### 1. `Home — Desktop (1440px)` (`nodeId: a1`)
- **Dimensions** : `1440px × fit-content`
- **Fichiers sauvegardés** :
  - [design/paper/home-desktop.jsx](paper/home-desktop.jsx)
  - [design/paper/tokens.json](paper/tokens.json)
  - [design/paper/computed-styles.json](paper/computed-styles.json)
- **Sections vérifiées par `get_screenshot`** :
  - **Header flottant (`Bar`, `a3L`)** : pilule `#FBF5EA`, `60px` de haut, `border-radius: 999px`, 4 liens à gauche (`La gamme`, `Pourquoi Shoot Fruité`, `FAQ`, `Boutique`), logo **centré** (`logo-shoot-fruite.png`), CTA `Commander` à droite (`#1D1A16`).
  - **Hero (`Hero (#flavours)`, `aL`)** : `900px` de haut, fond `#F4D23C`, 5 canettes détourées en arc (`can-*-cutout.png`), accroche gauche (`Jus 100 % naturel. Rien d'autre.`), sélecteur central (`← ananas 01 / 08 · au gingembre →` + 8 pastilles), CTA droit `Découvrir la gamme ↓`.
  - **Pourquoi Shoot Fruité (`#why`, `a1U`)** : 2 colonnes (`0 g sucre ajouté`, 4 pastilles interactives `01`–`04`, visuel `can-passion-cutout.png` sur carte `#F7A41D`).
  - **Statement (`a20`)** : fond `#1D1A16`, titre `Le fruit. Rien d'autre.`, CTA `Commander sur WhatsApp →`.
  - **La gamme (`#range`, `a26`)** : en-tête horizontal (`Huit parfums, zéro sucre ajouté.`) + grille 4 colonnes × 2 rangées (`325×480px`, `border-radius: 28px`, `gap: 20px`) avec les 8 canettes détourées (`can-*-cutout.png`).
  - **FAQ (`#faq`, `a5X`)** : 2 colonnes (`Vos questions.` + carte `#5DB35A` `can-coco-cutout.png` à gauche, 5 questions en accordéon dont 1 ouverte à droite).
  - **Commander (`#commander`, `a65`)** : fond `#F7A41D`, titre `Une envie de fruit ? Commandez en un message.`, pilule blanche `#FBF5EA` + CTA `WhatsApp →`.
  - **Footer (`a6U`)** : fond `#1D1A16`, logo + accroche, 3 colonnes (`NAVIGATION`, `BOUTIQUE`, `SOCIAL`), mentions Akpakpa / Cotonou / Bénin.

### 2. `Hero 02 — Fruit de la Passion (1440px)` (`nodeId: a6V`)
- **Dimensions** : `1440px × 900px`
- **Fichier sauvegardé** : [design/paper/hero-02-passion.jsx](paper/hero-02-passion.jsx)
- **État vérifié par `get_screenshot`** : fond `#F7A41D`, encre `#4A2600`, canette centrale `can-passion-cutout.png`, titre `passion`, sous-titre `02 / 08 · acidulé & intense`, 2e pastille active, logo centré dans la barre flottante.

### 3. `Home — Mobile (390px)` (`nodeId: a80`)
- **Dimensions** : `390px × fit-content`
- **Fichier sauvegardé** : [design/paper/home-mobile.jsx](paper/home-mobile.jsx)
- **Sections vérifiées par `get_screenshot`** :
  - **Header Mobile (`Bar Mobile`)** : pilule `#FBF5EA` (`366×56px`, marge `12px`, `border-radius: 999px`), logo à gauche, bouton pilule `Menu` `#1D1A16` à droite.
  - **Hero Mobile (`390×844px`)** : fond `#F4D23C`, 3 canettes détourées (`can-bissap-cutout.png`, `can-ananas-gingembre-cutout.png`, `can-orange-cutout.png`), titre `ananas` (`50.4px`), tagline centrée, contrôles `← 01 / 08 · au gingembre →` + 8 pastilles, CTA `Découvrir la gamme ↓`.
  - **Pourquoi Shoot Fruité (`#why`)** : empilé, titre `44px`, 4 pastilles, visuel `can-passion-cutout.png` sur carte `#F7A41D` (`radius: 22px`).
  - **Statement (`#1D1A16`)** : titre `Le fruit. Rien d'autre.` (`44px`), CTA `Commander sur WhatsApp →`.
  - **La gamme (`#range`)** : padding `72px 16px`, grille **2 colonnes × 4 rangées** (`173×340px`, `gap: 12px`, `border-radius: 22px`) avec les 8 canettes détourées.
  - **FAQ (`#faq`)** : empilé, carte `#5DB35A` (`can-coco-cutout.png`) + accordéon.
  - **Commander (`#commander`)** : fond `#F7A41D`, pilule empilée (`border-radius: 28px`, bouton `Commander sur WhatsApp →` pleine largeur).
  - **Footer Mobile (`#1D1A16`)** : logo, accroche, contacts Akpakpa / Cotonou, réseaux sociaux et copyright.

---

## Prochaine étape
- Intégration HTML/CSS/JS complète via `/html-integrer-site`.

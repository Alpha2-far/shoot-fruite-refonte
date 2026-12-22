# Guide du site — Shoot Fruité

## Chemins et livrables du projet

| Étape ou ressource | Emplacement retenu | État |
| --- | --- | --- |
| Brief et liens Framer par page | `Brief.md` | Existant |
| Textes détaillés par page, si déjà séparés | À créer si nécessaire (aucun document séparé pour l'instant) | Prévu |
| Système de design et adaptation à la marque | `design/reference/design-system.md` | Prévu |
| Artboards mesurés et captures de référence | `design/reference/artboards.md` et `design/reference/captures/` | Prévu |
| Relevé des animations | `design/reference/animations.md` | Prévu |
| Liens, états et couverture des artboards Paper | `design/PAPER-PLAN.md` | Prévu |
| JSX, CSS calculé, tokens et visuels extraits de Paper | `design/paper/` | Prévu |
| Ressources web | `design/assets/` (visuel initial `image.png` à la racine) | Prévu |
| Site | `design/index.html`, `design/styles.css` et le JavaScript chargé par le site si nécessaire | Prévu |

## Aperçu local

- **Point d'entrée** : `design/index.html` (prévu)
- **Commande d'aperçu** : `python3 -m http.server 4173 --bind 127.0.0.1 --directory design`
- **URL locale** : `http://127.0.0.1:4173/`

## Ordre des compétences

1. `$site-preparer-brief`
2. `$framer-relever-design`
3. `$framer-mesurer-artboards`
4. `$framer-relever-animations`
5. `$paper-maquetter-site`
6. `$html-integrer-site`

# redacted.blog

Blog sur l'actualité tech, la vie privée et les libertés numériques, écrit en HTML et CSS.

Projet pédagogique réalisé par Lorenzo Loconsole au CNAM (DSP DevOps 2026-2027), cours HTML/CSS de M. EDEL.

**Site en ligne :** <https://lorenzo.ct.ws>

## Lancer en local

Aucune installation ni compilation : ouvrir `index.html` dans un navigateur.

La page « Bootstrap » (`bootstrap.html`) utilise Bootstrap 5.3, hébergé dans le projet (`assets/vendor/bootstrap/`). Elle affiche aussi une carte [Leaflet](https://leafletjs.com/) 1.9.4 (`assets/vendor/leaflet/`) centrée sur le CNAM. Les bibliothèques sont dans le projet, mais le fond de carte OpenStreetMap a besoin d'Internet. La galerie et la carte ont besoin de JavaScript.

Les articles et le guide chargent `js/lecture.js` : barre de progression de lecture et bouton « retour en haut ». Sans JavaScript, ils restent lisibles normalement.

## Pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : derniers articles et vidéo |
| `article-1.html` à `article-4.html` | Articles |
| `guide.html` | Guide des applis respectueuses de la vie privée |
| `bootstrap.html` | Thèmes du blog : galerie et cartes Bootstrap, carte Leaflet du CNAM |
| `contact.html` | Formulaire de contact |
| `mentions.html` | Mentions légales et crédits |
| `404.html` | Page d'erreur (activée par `.htaccess`) |

## Crédits

- Photos de la page Bootstrap : [Unsplash](https://unsplash.com/license)
- [Bootstrap](https://getbootstrap.com/) 5.3 : licence MIT
- [Leaflet](https://leafletjs.com/) 1.9.4 : licence BSD 2-Clause
- Fond de carte : © contributeurs [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL)
- Polices Arimo et Libre Caslon Condensed : SIL Open Font License

## Dépôts

Le dépôt principal est sur [Gitea](https://git.legaragenumerique.fr/enzo/redacted-blog), l'instance du Garage Numérique. [GitHub](https://github.com/suntan6z/redacted-blog) n'est qu'un miroir mis à jour automatiquement : ne rien modifier directement dessus.

## Déploiement

Le site est envoyé automatiquement sur InfinityFree (dossier `htdocs`) par GitHub Actions, à chaque mise à jour du miroir GitHub : voir `.github/workflows/deploiement.yml`. Les identifiants FTP sont stockés dans les secrets du dépôt GitHub (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`), jamais dans le code. L'envoi peut aussi être lancé à la main depuis l'onglet **Actions** de GitHub.

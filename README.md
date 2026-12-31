# CHEIKH HIGH-TECH PLUS

Application du studio : https://khoumach.github.io/cheikh-high-tech-plus/

Interface en forme de messagerie d'assistant : discussion au centre, barre latérale avec l'historique, pages Vidéos, Affiches et Services et tarifs. L'assistant est automatique : ses réponses sont préparées par le studio, et les commandes partent sur WhatsApp.

| Fichier | Rôle |
| --- | --- |
| `data.js` | Vidéos, affiches, services, prix et astuces : c'est le fichier à modifier pour mettre à jour le contenu |
| `data.js`, bloc `PAIEMENT` | Lien ou numéro Wave et Orange Money ; la page « Payer en ligne » reste cachée tant qu'il est vide |
| `app.js` | Assistant, historique, navigation, lecteur |
| `app.css` | Style clair et sombre |
| `sw.js` | Ouverture hors ligne (changer `cht-v4` quand une image déjà publiée est remplacée) |
| `v/`, `p/` | Vidéos et leurs couvertures (même nom de fichier) |
| `aff/` | Affiches et leurs miniatures (`_t`) |

Aucune donnée n'est envoyée à un serveur : les discussions restent sur l'appareil du visiteur.

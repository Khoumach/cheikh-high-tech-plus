# CHEIKH HIGH-TECH PLUS

Application du studio : https://khoumach.github.io/cheikh-high-tech-plus/

Interface en forme de messagerie d'assistant : discussion au centre, barre latérale avec l'historique, pages Portfolio, Vidéos et Services et tarifs. L'assistant est automatique : ses réponses sont préparées par le studio, et les commandes partent sur WhatsApp.

| Fichier | Rôle |
| --- | --- |
| `data.js` | Portfolio, vidéos, services, prix et astuces : c'est le fichier à modifier pour mettre à jour le contenu |
| `data.js`, bloc `PAIEMENT` | Lien ou numéro Wave et Orange Money ; la page « Payer en ligne » reste cachée tant qu'il est vide |
| `app.js` | Assistant, historique, navigation, lecteur |
| `app.css` | Style clair et sombre |
| `sw.js` | Ouverture hors ligne (changer `cht-v4` quand une image déjà publiée est remplacée) |
| `v/`, `p/` | Vidéos et leurs couvertures (même nom de fichier) |
| `data.js`, blocs `ETAPES` et `QUESTIONS` | Page « Le studio » : comment ça marche et questions fréquentes |
| `porto/`, `aff/` | Images du portfolio |
| `img/partage.jpg` | Image montrée quand on envoie le lien (WhatsApp, Facebook) |
| `guide/` | Extraits du guide payant. Le PDF complet ne doit jamais être ajouté à ce dépôt public |

Aucune donnée n'est envoyée à un serveur : les discussions restent sur l'appareil du visiteur.

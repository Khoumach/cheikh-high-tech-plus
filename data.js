'use strict';
/* Contenu de l'application : c'est ici qu'on ajoute une vidéo, une affiche ou un prix. */
const WHATSAPP = '221781866197';

/* Paiement en ligne. Tant qu'une ligne est vide, ce moyen reste cache ; si tout est vide, la page Payer est cachee.
   lien   : lien de paiement marchand (Wave Business : https://pay.wave.com/m/.../c/sn/). L'application y ajoute le montant.
   numero : numero qui recoit l'argent, si vous n'avez pas de lien marchand.
   nom    : nom que le client doit voir avant de valider.
   Ne jamais mettre ici un code secret, un mot de passe ou une cle API : ce fichier est public. */
const PAIEMENT = [
  { id: 'wave', nom_moyen: 'Wave', lien: '', numero: '', nom: '' },
  { id: 'om', nom_moyen: 'Orange Money', lien: '', numero: '', nom: '' }
];

const SERIES = {
  pub: 'Nos pubs', demo: 'Exemples de pubs', myth: 'Mythe ou vérité', loc: 'Communes et maires',
  tuto: 'Tutos', hip: 'Hip-hop Galsen', hist: 'Personnalités', rel: 'Guides religieux'
};

/* [fichier dans v/ et p/, série, titre] */
const VIDEOS = [
  ['services3d', 'pub', 'Une idée ? On la dessine et elle prend vie'],
  ['bissap', 'demo', 'Exemple : pub 3D « Bissap Royal » (marque fictive)'],
  ['mcl', 'myth', 'Mame Coumba Lamb : mythe ou vérité ?'],
  ['aerelao', 'loc', 'Aéré Lao, portrait de commune'],
  ['tiktak', 'tuto', 'Prêt Tik Tak sur Max it'],
  ['sangalkam', 'loc', 'Bilan du maire de Sangalkam'],
  ['revelation', 'pub', 'Révélation de la marque (15 s)'],
  ['intro', 'pub', 'Intro « Allumage »'],
  ['teaser', 'pub', 'Teaser mystère'],
  ['outro', 'pub', 'Outro de la chaîne'],
  ['galsen', 'hip', 'Galsen Versuz #3 : la finale'],
  ['sonko', 'hist', 'Ousmane Sonko'],
  ['dia', 'hist', 'Mamadou Dia'],
  ['maghana', 'hist', 'Maghana Birane Khouma'],
  ['bamba', 'rel', 'Cheikh Ahmadou Bamba'],
  ['ifall', 'rel', 'Cheikh Ibrahima Fall'],
  ['msy', 'rel', 'El Hadj Malick Sy'],
  ['omar', 'rel', 'El Hadj Omar'],
  ['maktoum', 'rel', 'Cheikh Ahmed Tidiane Sy Al Maktoum'],
  ['babacar', 'rel', 'Serigne Babacar Sy'],
  ['mouhidine', 'rel', 'Cheikh Mouhidine Samba Diallo'],
  ['almamy', 'rel', 'Almamy Abdoul Kader Kane']
];

/* [fichier dans aff/, titre, 1 si l'image est en largeur] */
const AFFICHES = [
  ['grille', 'Grille tarifaire officielle'], ['modele2', 'Offre du moment : vidéo pub'],
  ['modele3', 'Conseil business : une affiche qui vend'], ['concours', 'Concours : une affiche offerte'],
  ['j3', 'Compte à rebours J-3'], ['j1', 'Compte à rebours J-1'], ['facebook', 'Couverture Facebook', 1]
];

const SERVICES = [
  { id: 'video', nom: 'Vidéo pub', prix: 20000, txt: 'Montage, musique, effets, formats réseaux.' },
  { id: 'affiche', nom: 'Affiche', prix: 10000, txt: 'Affiche ou flyer prêt à publier ou à imprimer.' },
  { id: 'branding', nom: 'Branding', prix: 5000, txt: 'Un logo ou une étiquette pour votre produit.' },
  { id: 'dessin', nom: 'Dessin', prix: 2000, txt: 'Votre idée ou votre produit en dessin.' },
  { id: 'lancement', nom: 'Pack Lancement', prix: 30000, avant: 35000, txt: 'Pour lancer votre activité ou votre produit.', pack: ['Un logo ou une étiquette', 'Une affiche', 'Une vidéo pub'] },
  { id: 'visibilite', nom: 'Pack Visibilité', prix: 25000, avant: 30000, txt: 'Pour vous faire voir sur les réseaux.', pack: ['3 affiches professionnelles'] }
];

const ASTUCES = [
  'Filmez votre produit à la lumière du jour, près d\'une fenêtre : les couleurs sont plus belles et l\'image plus nette.',
  'Sur TikTok, tout se joue dans les 3 premières secondes : montrez tout de suite le produit ou posez une question.',
  'Une affiche qui vend : un seul message, un prix bien visible et votre numéro WhatsApp.',
  'Filmez toujours à la verticale (9:16) pour TikTok, les statuts WhatsApp et les Reels.',
  'Publiez régulièrement, même une fois tous les deux jours : la régularité compte plus que la perfection.',
  'Gardez les mêmes couleurs et le même logo sur toutes vos publications : vos clients vous reconnaissent plus vite.',
  'Mettez votre numéro WhatsApp dans la bio TikTok et sur chaque affiche : un client intéressé doit pouvoir vous écrire en un clic.',
  'Pour une photo produit, posez l\'objet sur un fond uni (drap blanc, mur clair) : il ressort beaucoup mieux.'
];

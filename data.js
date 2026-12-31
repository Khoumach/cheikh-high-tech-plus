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
  { id: 'om', nom_moyen: 'Orange Money', lien: '', numero: '78 186 61 97', nom: '' }
];

/* Guide payant. Le fichier PDF n'est PAS dans ce depot public : Cheikh l'envoie sur WhatsApp apres avoir verifie le paiement. */
const GUIDE = {
  id: 'guide', nom: 'Guide Prêt Tik Tak', prix: 5000, pages: 12,
  gratuit: ['Pour vérifier : ouvrez Max it, puis Banque, puis Tik Tak. Ou composez #144*33#.', 'Il faut 18 ans et au moins 6 mois d\'usage régulier d\'Orange Money.', 'Un prêt impayé bloque toute nouvelle demande. Remboursez-le d\'abord.'],
  dedans: ['Les conditions à réunir, à cocher une par une', 'Les réglages à vérifier dans Max it et en agence', 'Les causes d\'un refus et quoi faire pour chacune', 'Un suivi sur 6 mois à remplir', 'Une fiche pour calculer le vrai coût du prêt', 'Quoi faire après un retard, avec un message prêt pour la banque'],
  apercu: ['guide/1.webp', 'guide/2.webp', 'guide/3.webp', 'guide/4.webp']
};

const SERIES = {
  pub: 'Nos pubs', demo: 'Exemples de pubs', d3: 'Animation 3D', myth: 'Mythe ou vérité', loc: 'Communes et maires',
  tuto: 'Tutos', hip: 'Hip-hop Galsen', hist: 'Personnalités', rel: 'Guides religieux'
};

/* [fichier dans v/ et p/, série, titre, date de sortie facultative : avant elle, la vidéo reste cachée] */
const VIDEOS = [
  ['services3d', 'pub', 'Une idée ? On la dessine et elle prend vie'],
  ['wolof', 'pub', 'Nos services en wolof'],
  ['bissap', 'demo', 'Exemple : pub 3D « Bissap Royal » (marque fictive)'],
  ['mcl', 'myth', 'Mame Coumba Lamb : mythe ou vérité ?'],
  ['miniature', 'd3', 'Le Sénégal en miniature', '2026-12-31T20:00:00Z'],
  ['bonneannee', 'd3', 'Bonne année 2027', '2027-01-01T00:00:00Z'],
  ['aerelao', 'loc', 'Aéré Lao, portrait de commune'],
  ['tiktak', 'tuto', 'Prêt Tik Tak sur Max it'],
  ['demain', 'loc', 'Darou Thioub, demain'],
  ['sangalkam', 'loc', 'Bilan du maire de Sangalkam'],
  ['revelation', 'pub', 'Révélation de la marque (15 s)'],
  ['intro', 'pub', 'Intro « Allumage »'],
  ['teaser', 'pub', 'Teaser mystère'],
  ['outro', 'pub', 'Outro de la chaîne'],
  ['galsen', 'hip', 'Galsen Versuz #3 : la finale'],
  ['sonko', 'hist', 'Ousmane Sonko'],
  ['dia', 'hist', 'Mamadou Dia'],
  ['maghana', 'hist', 'Maghana Birane Khouma'],
  ['saliou', 'rel', 'Serigne Saliou Mbacké, 19 ans déjà'],
  ['bamba', 'rel', 'Cheikh Ahmadou Bamba'],
  ['ifall', 'rel', 'Cheikh Ibrahima Fall'],
  ['msy', 'rel', 'El Hadj Malick Sy'],
  ['omar', 'rel', 'El Hadj Omar'],
  ['maktoum', 'rel', 'Cheikh Ahmed Tidiane Sy Al Maktoum'],
  ['babacar', 'rel', 'Serigne Babacar Sy'],
  ['mouhidine', 'rel', 'Cheikh Mouhidine Samba Diallo'],
  ['almamy', 'rel', 'Almamy Abdoul Kader Kane']
];

/* Portfolio : la premiere creation est affichee en grand.
   id    : nom unique
   img   : image a montrer ; r : hauteur divisee par largeur (9:16 = 1.78, affiche 4:5 = 1.25)
   cat   : categories, voir CATEGORIES
   v     : video a lire (fichier dans v/), sinon l'image s'ouvre en grand
   bientot : 1 si la creation n'est pas encore sortie (seule la couverture est visible) */
const CATEGORIES = { affiche: 'Affiches', logo: 'Logos et identité', '3d': '3D', pub: 'Pubs vidéo', doc: 'Documentaires', tuto: 'Tutos' };

const PORTFOLIO = [
  { id: 'lacrose', img: 'porto/lacrose.webp', r: .5625, cat: ['3d'], t: 'Le lac qui avait perdu son rose', d: 'Premier épisode du Sénégal en 3D, notre série sur les régions du pays.', bientot: 1 },
  { id: 'omzo', img: 'porto/omzo.webp', r: 1.157, cat: ['affiche'], t: 'Omzo & Frère', d: 'Affiche pour une vente de poulets de chair.' },
  { id: 'services3d', img: 'p/services3d.webp', r: 1.778, cat: ['pub', '3d'], t: 'Une idée ? On la dessine et elle prend vie', d: 'Pub 3D de nos services. Le parfum est une marque fictive.', v: 'services3d' },
  { id: 'kane', img: 'porto/kane.webp', r: .842, cat: ['logo'], t: 'Kane Business', d: 'Logo en relief pour les cérémonies, baptêmes et mariages.' },
  { id: 'miniature', img: 'p/miniature.webp', r: 1.778, cat: ['3d'], t: 'Le Sénégal en miniature', d: 'La carte du Sénégal en 3D, région par région, avec une voix en wolof.', v: 'miniature' },
  { id: 'oeufs', img: 'porto/oeufs.webp', r: 1.142, cat: ['affiche'], t: 'Cheikh Ti Volaille', d: 'Affiche pour une vente d\'œufs en gros et en détail.' },
  { id: 'keurmassar', img: 'porto/keurmassar.webp', r: 1.777, cat: ['3d'], t: 'Keur Massar : y\'a tout !', d: 'Dessin animé 3D humoristique. Personnages inventés.', bientot: 1 },
  { id: 'bissap', img: 'p/bissap.webp', r: 1.778, cat: ['pub', '3d'], t: 'Bissap Royal', d: 'Exemple de pub 3D pour une boisson. Marque fictive.', v: 'bissap' },
  { id: 'kedougou', img: 'porto/kedougou.webp', r: 1.777, cat: ['3d'], t: 'Les chimpanzés à la lance', d: 'Le Sénégal en 3D : Kédougou.', bientot: 1 },
  { id: 'dangote', img: 'porto/dangote.webp', r: .98, cat: ['affiche'], t: 'Dangote', d: 'Affiche de combat de lutte.' },
  { id: 'pull', img: 'porto/pull.webp', r: 1.777, cat: ['3d'], t: 'Un pull pour lui', d: 'Un monde tout en laine, pour penser aux enfants qui ont froid.', bientot: 1 },
  { id: 'mcl', img: 'p/mcl.webp', r: 1.778, cat: ['doc'], t: 'Mame Coumba Lamb', d: 'Mythe ou vérité ? Récit illustré sur le génie de Rufisque.', v: 'mcl' },
  { id: 'fouta', img: 'porto/fouta.webp', r: 1.777, cat: ['3d'], t: 'Des éléphants au Sénégal ?', d: 'Le Sénégal en 3D : le Fouta et l\'île à Morphil.', bientot: 1 },
  { id: 'identite', img: 'porto/identite.webp', r: .625, cat: ['logo'], t: 'Identité CHEIKH HIGH-TECH PLUS', d: 'Couleurs, lettres et règles pour que toutes les créations se reconnaissent.' },
  { id: 'saintlouis', img: 'porto/saintlouis.webp', r: 1.777, cat: ['3d'], t: 'Ce pont tourne !', d: 'Le Sénégal en 3D : le pont Faidherbe à Saint-Louis.', bientot: 1 },
  { id: 'wolof', img: 'p/wolof.webp', r: 1.778, cat: ['pub'], t: 'Sa liggéey, gën a fés ?', d: 'Pub de nos services en wolof, avec les vraies créations du studio.', v: 'wolof' },
  { id: 'sinesaloum', img: 'porto/sinesaloum.webp', r: 1.777, cat: ['3d'], t: 'L\'île en coquillages', d: 'Le Sénégal en 3D : le Sine-Saloum.', bientot: 1 },
  { id: 'tiktak', img: 'p/tiktak.webp', r: 1.778, cat: ['tuto', '3d'], t: 'Prêt Tik Tak sur Max it', d: 'Tuto avec un téléphone en 3D. Vidéo indépendante d\'Orange.', v: 'tiktak' },
  { id: 'casamance', img: 'porto/casamance.webp', r: 1.777, cat: ['3d'], t: 'Cette maison boit la pluie !', d: 'Le Sénégal en 3D : la case à impluvium de Casamance.', bientot: 1 },
  { id: 'bonneannee', img: 'p/bonneannee.webp', r: 1.778, cat: ['3d'], t: 'Bonne année 2027', d: 'Carte de vœux animée en 3D.', v: 'bonneannee' },
  { id: 'goree', img: 'porto/goree.webp', r: 1.777, cat: ['3d'], t: 'L\'île qui n\'oublie pas', d: 'Le Sénégal en 3D : l\'île de Gorée.', bientot: 1 },
  { id: 'saliou', img: 'p/saliou.webp', r: 1.778, cat: ['doc', '3d'], t: 'Serigne Saliou Mbacké, 19 ans déjà', d: 'Vidéo hommage en 3D.', v: 'saliou' },
  { id: 'demain', img: 'p/demain.webp', r: 1.778, cat: ['doc', '3d'], t: 'Darou Thioub, demain', d: 'Un quartier d\'aujourd\'hui et ses solutions, montrés en 3D et en wolof.', v: 'demain' },
  { id: 'bamba', img: 'p/bamba.webp', r: 1.778, cat: ['doc'], t: 'Cheikh Ahmadou Bamba', d: 'High-Tech Documentary : son histoire en 1 minute.', v: 'bamba' },
  { id: 'aerelao', img: 'p/aerelao.webp', r: 1.778, cat: ['doc'], t: 'Aéré Lao', d: 'Portrait animé d\'une commune.', v: 'aerelao' },
  { id: 'galsen', img: 'p/galsen.webp', r: 1.778, cat: ['doc'], t: 'Galsen Versuz #3', d: 'Montage sur la finale hip-hop.', v: 'galsen' },
  { id: 'msy', img: 'p/msy.webp', r: 1.778, cat: ['doc'], t: 'El Hadj Malick Sy', d: 'High-Tech Documentary : son histoire en 1 minute.', v: 'msy' },
  { id: 'departements', img: 'porto/departements.webp', r: .625, cat: ['logo'], t: 'Les départements du studio', d: 'Une seule marque, une étiquette par métier.' },
  { id: 'revelation', img: 'p/revelation.webp', r: 1.778, cat: ['logo', 'pub'], t: 'Révélation de la marque', d: 'Le logo prend vie en 15 secondes.', v: 'revelation' },
  { id: 'facebook', img: 'aff/facebook.webp', r: .38, cat: ['affiche'], t: 'Couverture Facebook', d: 'Bannière de la page du studio.' },
  { id: 'modele3', img: 'aff/modele3.webp', r: 1.25, cat: ['affiche'], t: 'Une affiche qui vend', d: 'Visuel conseil pour les réseaux.' },
  { id: 'concours', img: 'aff/concours.webp', r: 1.25, cat: ['affiche'], t: 'Gagne ton affiche pro', d: 'Visuel de concours.' },
  { id: 'j3', img: 'aff/j3.webp', r: 1.778, cat: ['affiche'], t: 'Compte à rebours', d: 'Visuel d\'annonce pour les statuts.' }
];

const SERVICES = [
  { id: 'video', nom: 'Vidéo pub', prix: 20000, txt: 'Montage, musique, effets, formats réseaux.' },
  { id: 'affiche', nom: 'Affiche', prix: 10000, txt: 'Affiche ou flyer prêt à publier ou à imprimer.' },
  { id: 'branding', nom: 'Branding', prix: 5000, txt: 'Un logo ou une étiquette pour votre produit.' },
  { id: 'dessin', nom: 'Dessin', prix: 2000, txt: 'Votre idée ou votre produit en dessin.' },
  { id: 'lancement', nom: 'Pack Lancement', prix: 30000, avant: 35000, txt: 'Pour lancer votre activité ou votre produit.', pack: ['Un logo ou une étiquette', 'Une affiche', 'Une vidéo pub'] },
  { id: 'visibilite', nom: 'Pack Visibilité', prix: 25000, avant: 30000, txt: 'Pour vous faire voir sur les réseaux.', pack: ['3 affiches professionnelles'] }
];

/* Page « Le studio » */
const ETAPES = [
  ['Vous décrivez votre projet', 'Dans la discussion ou directement sur WhatsApp.'],
  ['Cheikh confirme', 'Le prix final et le délai, avant de commencer.'],
  ['Vous versez l\'acompte', '50 % par Wave ou Orange Money.'],
  ['Vous recevez votre création', 'Sur votre téléphone, avec 2 séries de modifications incluses.']
];

const QUESTIONS = [
  ['Combien ça coûte ?', 'Les prix sont dans « Services et tarifs ». Une vidéo en 3D se fait sur demande : son prix dépend du projet.'],
  ['En combien de temps ?', 'Le délai dépend du projet. Cheikh vous le donne avant de commencer.'],
  ['Je n\'ai pas de belles photos. C\'est grave ?', 'Non. Envoyez ce que vous avez sur WhatsApp. Cheikh vous dit ce qui peut servir et ce qu\'il faut refaire.'],
  ['Et si le résultat ne me plaît pas ?', '2 séries de modifications sont incluses dans le prix. Dites précisément ce que vous voulez changer.'],
  ['Comment être sûr de payer la bonne personne ?', 'Payez seulement sur le numéro confirmé par Cheikh au 78 186 61 97. Ne donnez jamais votre code secret.'],
  ['Que deviennent mes messages ici ?', 'Ils restent sur votre appareil. Cheikh ne les reçoit que si vous les envoyez sur WhatsApp.']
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

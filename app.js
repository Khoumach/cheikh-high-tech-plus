'use strict';
{
/* ---------- outils ---------- */
const $ = id => document.getElementById(id);
const wa = t => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t);
const cfa = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0F';
const svc = id => SERVICES.find(s => s.id === id);
const BONJOUR = 'Bonjour CHEIKH HIGH-TECH PLUS, ';
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const doigt = matchMedia('(pointer: coarse)').matches;
const NS = 'http://www.w3.org/2000/svg';
const ico = n => { const s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use'); u.setAttribute('href', '#i-' + n); s.append(u); return s; };
/* cree un element : el('p', {class:'x'}, 'texte', autreElement) */
const el = (tag, at = {}, ...enf) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== undefined && v !== false) e.setAttribute(k, v);
  e.append(...enf.filter(x => x !== null && x !== undefined)); return e;
};
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage refuse : l'application marche quand meme */ } };

/* ---------- vignettes et lecteur ---------- */
const vignette = v => el('button', { class: 'vig', 'data-v': v[0], 'aria-label': 'Regarder : ' + v[2] }, el('i', {}, el('img', { src: 'p/' + v[0] + '.webp', alt: '', loading: 'lazy' }), ico('video-plein')), el('span', {}, v[2]));
const SORTIES = VIDEOS.filter(v => !v[3] || Date.now() >= Date.parse(v[3]));
const lisible = o => o.v && SORTIES.some(v => v[0] === o.v), attente = o => o.bientot || (o.v && !lisible(o));
const oeuvre = id => PORTFOLIO.find(o => o.id === id);
const tuile = (o, avecTexte = true) => el('button', { class: 'oeu', 'data-o': o.id, 'aria-label': (lisible(o) ? 'Regarder : ' : 'Agrandir : ') + o.t, style: '--r:' + o.r },
  el('i', {}, el('img', { src: o.img, alt: '', loading: 'lazy' }), attente(o) ? el('em', {}, 'Bientôt') : lisible(o) ? ico('video-plein') : null), avecTexte ? el('span', {}, o.t.replace(/ ([!?:])/g, '\u00a0$1')) : null);
const dlg = $('dlg');
const montrer = (media, serie, titre, msg, large, texte = '') => {
  $('dd').textContent = texte; $('dd').hidden = !texte; $('dpas').hidden = true;
  $('media').replaceChildren(media); $('ds').textContent = serie; $('dt').textContent = titre; $('dwa').href = wa(BONJOUR + msg);
  dlg.classList.toggle('paysage', !!large); if (!dlg.open) dlg.showModal();
};
const film = k => el('video', { src: 'v/' + k + '.mp4', poster: 'p/' + k + '.webp', controls: '', playsinline: '', preload: 'none' });
/* ouvre une creation du portfolio ; L : creations a parcourir avec Precedent et Suivant */
const ouvrir = (o, L) => {
  const lire = lisible(o), m = lire ? film(o.v) : el('img', { src: o.img, alt: o.t }), i = L.indexOf(o);
  montrer(m, o.cat.map(k => CATEGORIES[k]).join(' · ') + (attente(o) ? ' · Bientôt' : ''), o.t, 'j\'ai vu « ' + o.t + ' » dans votre portfolio. Je voudrais une création de ce style.', o.r < 1, o.d);
  if (lire) m.play().catch(() => {});
  if (L.length > 1) { $('dpas').hidden = false; $('dnum').textContent = (i + 1) + ' / ' + L.length; $('dprec').onclick = () => ouvrir(L[(i - 1 + L.length) % L.length], L); $('dsuiv').onclick = () => ouvrir(L[(i + 1) % L.length], L); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-v].vig'), c = e.target.closest('[data-o]');
  if (b) {
    const v = VIDEOS.find(x => x[0] === b.dataset.v);
    const f = film(v[0]);
    montrer(f, SERIES[v[1]], v[2], 'j\'ai vu « ' + v[2] + ' » dans votre application. Je voudrais une vidéo de ce style.');
    f.play().catch(() => {});
  } else if (c) {
    const mur = c.closest('#mur, #phare'); ouvrir(oeuvre(c.dataset.o), mur ? choix() : [...c.parentNode.querySelectorAll('[data-o]')].map(x => oeuvre(x.dataset.o)));
  }
});
dlg.addEventListener('close', () => $('media').replaceChildren());
$('dx').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ---------- pages Videos, Affiches, Tarifs ---------- */
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ');
let serie = 'tout';
const dessinerVideos = () => {
  const mots = plat($('cherche').value).split(/\s+/).filter(Boolean);
  const L = SORTIES.filter(v => (serie === 'tout' || v[1] === serie) && mots.every(m => plat(v[2] + ' ' + SERIES[v[1]]).includes(m)));
  $('grille').replaceChildren(...L.map(vignette)); $('rien').hidden = L.length > 0;
  $('series').replaceChildren(...[['tout', 'Tout'], ...Object.entries(SERIES)].map(([k, n]) => el('button', { 'aria-pressed': String(k === serie), onclick: () => { serie = k; dessinerVideos(); } }, n)));
};
$('cherche').addEventListener('input', dessinerVideos); dessinerVideos();
let categorie = 'tout';
const choix = () => PORTFOLIO.filter(o => categorie === 'tout' || o.cat.includes(categorie));
/* mur d'images : chaque creation va dans la colonne la plus courte, l'ordre du portfolio est garde */
const dessinerMur = () => {
  $('cats').replaceChildren(...[['tout', 'Tout'], ...Object.entries(CATEGORIES)].map(([k, n]) => el('button', { 'aria-pressed': String(k === categorie), onclick: () => { categorie = k; dessinerMur(); } }, n)));
  const n = innerWidth < 640 ? 2 : innerWidth < 1100 ? 3 : 4, cols = Array.from({ length: n }, () => ({ h: 0, e: el('div', { class: 'col' }) }));
  $('phare').hidden = categorie !== 'tout';
  for (const o of choix().slice(categorie === 'tout' ? 1 : 0)) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a); c.e.append(tuile(o)); c.h += o.r + .22; }
  $('mur').replaceChildren(...cols.map(c => c.e));
};
$('phare').replaceChildren(tuile(PORTFOLIO[0])); dessinerMur();
let largeur = innerWidth; addEventListener('resize', () => { if (innerWidth !== largeur) { largeur = innerWidth; dessinerMur(); } });
$('une').replaceChildren(...['services3d', 'omzo', 'miniature', 'kane', 'keurmassar', 'oeufs', 'bissap', 'fouta'].map(k => tuile(oeuvre(k), false)));
const lienCommande = s => wa(BONJOUR + 'je suis intéressé(e) par : ' + s.nom + ' (' + cfa(s.prix).replace(/\u00a0/g, ' ') + ').');
const commander = s => el('a', { class: 'btn', href: lienCommande(s), target: '_blank', rel: 'noopener', 'aria-label': 'Commander : ' + s.nom }, 'Commander');
$('packs').replaceChildren(...SERVICES.filter(s => s.pack).map(s => el('article', {}, el('h2', {}, s.nom, el('em', {}, '− ' + cfa(s.avant - s.prix))),
  el('div', { class: 'px' }, el('b', {}, cfa(s.prix)), el('s', {}, cfa(s.avant))), el('p', {}, s.txt), commander(s), el('ul', {}, ...s.pack.map(x => el('li', {}, ico('ok'), x))))));
$('services').replaceChildren(...SERVICES.filter(s => !s.pack).map(s => el('article', {}, el('h2', {}, s.nom), el('b', {}, cfa(s.prix)), commander(s), el('p', {}, s.txt))));
document.querySelectorAll('.regles li').forEach(li => li.prepend(ico('ok')));

/* ---------- paiement en ligne ---------- */
const MOYENS = PAIEMENT.filter(m => m.lien || m.numero), paieOk = MOYENS.length > 0;
document.querySelectorAll('[data-paie]').forEach(e => { e.hidden = !paieOk; });
const lienMontant = (m, n) => { const u = new URL(m.lien); if (u.hostname === 'pay.wave.com') u.searchParams.set('amount', n); return u.href; };
const paie = { part: 'acompte', moyen: '' };
const produit = id => id === GUIDE.id ? GUIDE : svc(id);
const calculPaie = () => {
  const s = produit($('pserv').value), saisi = parseInt($('pmont').value.replace(/\D/g, ''), 10) || 0;
  return { s, n: s ? (paie.part === 'acompte' ? s.prix / 2 : s.prix) : saisi };
};
const dessinerPaie = () => {
  const guide = $('pserv').value === GUIDE.id; if (guide) paie.part = 'total';
  const { s, n } = calculPaie(), bon = n >= 100 && n <= 2000000, attend = guide && !$('pok').checked;
  $('pautre').hidden = !!s; $('ppart').hidden = !s || guide; $('paccord').hidden = !guide; $('pmoyens').hidden = $('pfini').hidden = attend;
  $('psuite').textContent = 'Joignez la capture du reçu. Cheikh vérifie que l\'argent est arrivé, puis ' + (guide ? 'vous envoie le guide en PDF sur WhatsApp.' : 'commence.');
  for (const b of $('ppart').children) b.setAttribute('aria-checked', String(b.dataset.p === paie.part));
  $('plib').textContent = s ? (paie.part === 'acompte' ? 'Acompte à payer' : 'Total à payer') : 'À payer'; $('psomme').textContent = bon ? cfa(n) : '…';
  $('pmoyens').replaceChildren(...MOYENS.map(m => {
    const pris = () => { paie.moyen = m.nom_moyen; dessinerFini(); };
    const qui = m.nom ? el('small', {}, 'Nom à vérifier : ', el('b', {}, m.nom)) : null;
    if (m.lien) return el('div', { class: 'moyen' }, el('a', { class: 'btn ' + m.id, target: '_blank', rel: 'noopener', onclick: pris, ...(bon ? { href: lienMontant(m, n) } : { 'aria-disabled': 'true' }) }, 'Payer avec ' + m.nom_moyen), qui);
    return el('div', { class: 'moyen num' }, el('p', {}, 'Avec ', el('b', {}, m.nom_moyen), ' : envoyez ', el('b', {}, bon ? cfa(n) : 'le montant'), ' au'), el('div', {}, el('strong', {}, m.numero), el('button', { type: 'button', class: 'btn ' + m.id, onclick: () => { pris(); const d = m.numero.replace(/\s/g, ''); (navigator.clipboard ? navigator.clipboard.writeText(d) : Promise.reject()).then(() => dire('Numéro copié')).catch(() => dire('Copie impossible : notez le numéro')); } }, 'Copier')), qui);
  }));
  dessinerFini();
};
const dessinerFini = () => {
  const { s, n } = calculPaie();
  $('pfini').href = wa(BONJOUR + 'je viens de payer ' + (n ? cfa(n).replace(/\u00a0/g, ' ') : '') + (paie.moyen ? ' par ' + paie.moyen : '') + '.\nPour : ' + (s ? s.nom + (s === GUIDE ? ' en PDF' : paie.part === 'acompte' ? ' (acompte de 50 %)' : ' (total)') : 'montant convenu ensemble') + '\nJe vous envoie la capture du reçu.');
};
$('pserv').replaceChildren(...SERVICES.map(s => el('option', { value: s.id }, s.nom + ' : ' + cfa(s.prix))), el('option', { value: GUIDE.id }, GUIDE.nom + ' : ' + cfa(GUIDE.prix)), el('option', { value: 'autre' }, 'Autre montant'));
$('pserv').addEventListener('change', () => { if ($('pserv').value !== GUIDE.id) paie.part = 'acompte'; dessinerPaie(); }); $('pok').addEventListener('change', dessinerPaie); $('pmont').addEventListener('input', dessinerPaie);
$('ppart').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { paie.part = b.dataset.p; dessinerPaie(); } });
if (paieOk) dessinerPaie();
const allerPayer = id => { $('pserv').value = id || SERVICES[0].id; paie.part = 'acompte'; dessinerPaie(); location.hash = 'payer'; };

/* ---------- guide payant ---------- */
const coches = L => L.map(x => el('li', {}, ico('ok'), x));
$('ggratuit').replaceChildren(...coches(GUIDE.gratuit)); $('gdedans').replaceChildren(...coches(GUIDE.dedans)); $('gprix').textContent = $('promoPrix').textContent = cfa(GUIDE.prix);
$('gpages').textContent = 'Un PDF de ' + GUIDE.pages + ' pages, fait pour être lu sur téléphone. Dedans :';
$('gapercu').replaceChildren(...GUIDE.apercu.map((u, i) => el('img', { src: u, alt: i ? 'Extrait du guide' : 'Couverture du guide', loading: 'lazy' })));
$('gtuto').addEventListener('click', () => ouvrir(oeuvre('tiktak'), [oeuvre('tiktak')]));
$('gachat').addEventListener('click', () => { if (paieOk) allerPayer(GUIDE.id); else window.open(wa(BONJOUR + 'je voudrais acheter le ' + GUIDE.nom + '.'), '_blank', 'noopener'); });

/* ---------- l'assistant : reponses preparees ---------- */
const IDEES = [['Guide Tik Tak', 'idee'], ['Voir les tarifs', 'prix'], ['Commander', 'panier'], ['Voir le portfolio', 'image'], ['Voir des vidéos', 'video'], ['Une astuce', 'bulle']];
const SUITE = ['Commander', 'Voir les tarifs', 'Une astuce', 'Parler à Cheikh'];
let astuce = lire('cht.astuce', 0);
/* petites fautes de frappe acceptees : une lettre de difference pour les mots de 5 lettres et plus */
const proche = (a, b) => {
  if (a === b) return true; if (b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, f = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++f > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } } }
  return f + (a.length - i) + (b.length - j) <= 1;
};
const contient = (t, liste) => { const m = t.split(/[^a-z0-9]+/).filter(Boolean); return liste.split(' ').some(k => k.includes('_') ? t.includes(k.replace(/_/g, ' ')) : m.some(x => proche(x, k) || (k.length > 4 && x.startsWith(k)))); };
const CLES = [['lancement', 'lancement lancer demarrer'], ['visibilite', 'visibilite'], ['dessin', 'dessin dessiner dessins croquis portrait'], ['affiche', 'affiche affiches flyer visuel poster depliant'], ['branding', 'branding logo logos etiquette etiquettes marque identite'], ['video', 'video videos pub pubs publicite clip spot film']];
const trouver = t => { const k = CLES.find(([, m]) => contient(t, m)); return k && svc(k[0]); };
const AFF = PORTFOLIO.filter(o => o.cat.includes('affiche')).map(o => o.id);
const T = t => ({ t }), WAB = (nom, msg) => ({ wa: [nom, BONJOUR + msg] });
const fiche = s => T('**' + s.nom + ' : ' + cfa(s.prix) + '**' + (s.avant ? ' au lieu de ' + cfa(s.avant) : '') + '\n' + s.txt + (s.pack ? '\nDedans : ' + s.pack.map(x => x[0].toLowerCase() + x.slice(1)).join(', ') + '.' : ''));
const ouvrirCommande = (c, s) => {
  if (s) { c.cmd = { pas: 2, s: s.nom }; return { b: [T('C\'est noté : **' + s.nom + '**, ' + cfa(s.prix) + '.\n\nDécrivez votre projet en quelques mots : le produit, le message, la date souhaitée.')], s: ['Annuler'] }; }
  c.cmd = { pas: 1 }; return { b: [T('Avec plaisir ! Quel service voulez-vous ?'), { prix: 1 }], s: ['Autre demande', 'Annuler'] };
};
const contact = () => ({ b: [T('Vous pouvez écrire directement à Cheikh sur WhatsApp au **78 186 61 97**.'), WAB('Ouvrir WhatsApp', 'je viens de votre application.')], s: SUITE.slice(0, 3) });
const repondre = (c, brut) => {
  const t = plat(brut).trim(), s = trouver(t);
  if (c.cmd) {
    if (contient(t, 'annuler annule stop')) { c.cmd = null; return { b: [T('D\'accord, j\'annule. Que puis-je faire d\'autre pour vous ?')], s: SUITE }; }
    if (c.cmd.pas === 1) { if (s) return ouvrirCommande(c, s); c.cmd = null; const autre = t !== 'autre demande' && repondre(c, brut); if (autre && !autre.inconnu) return autre; c.cmd = { pas: 2, s: brut }; return { b: [T('C\'est noté.\n\nDécrivez votre projet en quelques mots : le produit, le message, la date souhaitée.')], s: ['Annuler'] }; }
    if (c.cmd.pas === 2) { c.cmd.d = brut; c.cmd.pas = 3; return { b: [T('Dernière question : quel est votre nom, ou celui de votre entreprise ?')], s: ['Annuler'] }; }
    const m = 'je souhaite commander.\nNom : ' + brut + '\nService : ' + c.cmd.s + '\nProjet : ' + c.cmd.d, r = c.cmd; c.cmd = null;
    return { b: [T('Merci ' + brut + ' ! Votre demande est prête :\n\n**Service** : ' + r.s + '\n**Projet** : ' + r.d + '\n\nTouchez le bouton pour l\'envoyer à Cheikh. Vous pourrez ajouter vos photos dans WhatsApp.'), WAB('Envoyer sur WhatsApp', m), ...(paieOk && SERVICES.some(x => x.nom === r.s) ? [T('Quand Cheikh a confirmé, vous pouvez payer l\'acompte ici.'), { payer: SERVICES.find(x => x.nom === r.s).id }] : [])], s: ['Voir les tarifs', 'Voir des vidéos'] };
  }
  if (/\btik ?tak\b|\beligib|\bguide\b(?! relig)|\bprets?\b.*\b(orange|argent|max ?it|banque)\b/.test(t)) return { b: [T('Voici l\'essentiel sur le prêt Tik Tak, gratuit\u00a0:\n\n' + GUIDE.gratuit.map(x => '• ' + x).join('\n') + '\n\nC\'est la banque qui décide. Nous n\'avons aucun lien avec Orange.'), { vid: ['tiktak'] }, T('Pour aller plus loin, le **guide complet** en PDF coûte **' + cfa(GUIDE.prix) + '**. Il ne garantit pas un prêt.'), { aller: ['guide', 'Voir le guide'] }], s: ['Parler à Cheikh', 'Voir les tarifs'] };
  const salut = contient(t, 'salam bonjour bonsoir salut hello coucou nanga_def asalamalekum assalamu'), bienvenue = { b: [T('Bonjour et bienvenue ! Je peux vous donner les tarifs, préparer votre commande ou vous montrer nos créations. Que voulez-vous ?')], s: IDEES.map(i => i[0]) };
  if (salut && t.split(/\s+/).length < 4 && !s) return bienvenue;
  if (contient(t, 'parler appeler contacter humain whatsapp numero telephone')) return contact();
  if (contient(t, 'chatgpt gpt robot ia intelligence_artificielle')) return { b: [T('Non, je ne suis pas ChatGPT. Je suis l\'assistant automatique de CHEIKH HIGH-TECH PLUS : mes réponses sont préparées par le studio. Pour une vraie discussion, Cheikh vous répond sur WhatsApp.'), WAB('Écrire à Cheikh', 'je viens de votre application.')], s: SUITE };
  if (contient(t, 'astuce astuces conseil conseils idee idees')) { const a = ASTUCES[astuce % ASTUCES.length]; garder('cht.astuce', ++astuce); return { b: [T(a)], s: ['Une autre astuce', 'Commander', 'Voir les tarifs'] }; }
  if (contient(t, 'paiement payer paye acompte avance wave orange_money virement')) return { b: [T('Pour démarrer, vous versez un **acompte de 50 %** par Wave ou Orange Money. Le reste se règle avec Cheikh.' + (paieOk ? '' : '\n\nNe payez que sur le numéro confirmé par Cheikh au 78 186 61 97.')), paieOk ? { payer: s ? s.id : SERVICES[0].id } : null].filter(Boolean), s: ['Commander', 'Voir les tarifs', 'Parler à Cheikh'] };
  if (contient(t, 'modification modifications modifier retouche retouches corriger changer')) return { b: [T('Oui : **2 séries de modifications** sont incluses dans le prix.')], s: ['Commander', 'Voir les tarifs'] };
  if (contient(t, 'delai delais quand combien_de_temps urgent urgence')) return { b: [T('Le délai dépend du projet. Cheikh vous le confirme sur WhatsApp avant de commencer.'), WAB('Demander le délai', 'quel est le délai pour mon projet ?')], s: ['Commander', 'Voir les tarifs'] };
  if (contient(t, 'livraison livrer livrez ville region dakar thies touba adresse situe ou_etes ou_se_trouve distance')) return { b: [T('Le studio travaille **à distance, partout au Sénégal**. Vous recevez vos fichiers sur votre téléphone : pas besoin de vous déplacer.')], s: ['Commander', 'Voir les tarifs'] };
  if (contient(t, '3d') && contient(t, 'prix tarif tarifs combien cout coute niata nata')) return { b: [T('Le prix d\'une vidéo en 3D dépend du projet. Demandez-le directement à Cheikh.'), WAB('Demander un prix 3D', 'je voudrais connaître le prix d\'une vidéo en 3D.')], s: ['Voir les tarifs', 'Voir des vidéos'] };
  if (contient(t, 'commander commande devis voudrais veux besoin acheter')) return ouvrirCommande(c, s);
  if (contient(t, 'prix tarif tarifs combien cout coute cher budget niata nata')) return s ? { b: [fiche(s)], s: ['Commander : ' + s.nom, 'Voir les tarifs', 'Paiement'] } : { b: [T('Voici nos tarifs. Touchez un service pour le commander.'), { prix: 1 }, T('Acompte de 50 % pour démarrer, 2 séries de modifications incluses.')], s: ['Paiement', 'Délais', 'Parler à Cheikh'] };
  if (contient(t, 'installer installation telecharger ecran_d_accueil')) return { b: [T('Pour garder l\'application sur votre téléphone :\n\n**iPhone** : dans Safari, touchez Partager (le carré avec une flèche), puis « Sur l\'écran d\'accueil », puis « Ajouter ».\n\n**Android** : dans Chrome, touchez le menu ⋮, puis « Ajouter à l\'écran d\'accueil ».\n\nSi le lien s\'est ouvert dans TikTok ou Facebook, ouvrez-le d\'abord dans Safari ou Chrome.')], s: SUITE };
  if (contient(t, 'partager partage')) return { b: [T('Merci ! Envoyez l\'application à un ami ou à un client.'), { partage: 1 }], s: SUITE };
  const voir = contient(t, 'voir montre montrer regarder exemple exemples realisation realisations portfolio travaux');
  if (contient(t, 'portfolio porto_folio porto realisation realisations travaux creation creations') || (voir && contient(t, 'logo logos exemple exemples')) || (contient(t, '3d') && !s)) {
    const k = contient(t, 'logo logos') ? 'logo' : contient(t, '3d') ? '3d' : contient(t, 'affiche affiches') ? 'affiche' : '';
    return { b: [T('Voici des créations du studio. Touchez pour ouvrir.'), { porto: PORTFOLIO.slice(1).filter(o => !k || o.cat.includes(k)).slice(0, 9).map(o => o.id) }, { aller: ['portfolio', 'Ouvrir tout le portfolio'] }], s: ['Commander', 'Voir les tarifs', 'Voir des vidéos'] };
  }
  if (contient(t, 'affiche affiches flyer visuel visuels') && voir) return { b: [T('Voici des affiches du studio. Touchez pour agrandir.'), { porto: AFF }], s: ['Commander : Affiche', 'Voir le portfolio'] };
  const ser = [['rel', 'religieux religieuse religieuses religion serigne cheikh_ahmadou bamba tidjane touba mouride'], ['tuto', 'tuto tutos tutoriel'], ['hip', 'rap hip_hop hiphop galsen'], ['loc', 'commune communes maire maires'], ['myth', 'mythe legende'], ['hist', 'histoire personnalite personnalites documentaire documentaires sonko']].find(([, m]) => contient(t, m));
  if (voir || ser) { const L = ser ? SORTIES.filter(v => v[1] === ser[0]) : SORTIES.slice(0, 7); return { b: [T(ser ? 'Voici la série **' + SERIES[ser[0]] + '**.' : 'Voici quelques vidéos du studio. Touchez pour regarder.'), { vid: L.map(v => v[0]) }], s: ['Toutes les vidéos', 'Commander : Vidéo pub', 'Voir le portfolio'] }; }
  if (s) return { b: [fiche(s), s.id === 'video' ? { vid: SORTIES.filter(v => v[1] === 'pub' || v[1] === 'demo').map(v => v[0]) } : s.id === 'affiche' || s.id === 'visibilite' ? { porto: AFF } : s.id === 'branding' ? { porto: PORTFOLIO.filter(o => o.cat.includes('logo')).map(o => o.id) } : null].filter(Boolean), s: ['Commander : ' + s.nom, 'Voir les tarifs'] };
  if (contient(t, 'cheikh contact')) return contact();
  if (contient(t, 'studio fondateur qui_etes qui_es presentation service services')) return { b: [T('**CHEIKH HIGH-TECH PLUS** est un studio créatif digital qui travaille à distance depuis le Sénégal. Fondateur et directeur créatif : Cheikh High-Tech.\n\nVidéos pub, affiches, logos, étiquettes, dessins et documentaires animés.'), { aller: ['studio', 'Voir le studio'] }], s: SUITE };
  if (contient(t, 'merci jerejef jarajef')) return { b: [T('Avec plaisir ! Je reste là si vous avez une autre question.')], s: SUITE };
  if (salut) return bienvenue;
  return { inconnu: 1, b: [T('Je n\'ai pas de réponse prête pour cette question. Cheikh peut vous répondre directement.'), WAB('Poser la question à Cheikh', 'j\'ai une question : ' + brut)], s: SUITE };
};

/* ---------- discussions ---------- */
let convs = lire('cht.conv', []); if (!Array.isArray(convs)) convs = [];
let c = null, frappe = null;
const fil = $('fil'), log = $('log'), q = $('q');
const sauver = () => garder('cht.conv', convs = convs.slice(0, 40));
const nouvelle = () => { fin(); c = { id: Date.now(), nom: '', m: [], s: null, cmd: null }; afficher(); };
const texte = (p, t) => { p.replaceChildren(...t.split(/(\*\*[^*]+\*\*)/).map(x => x.startsWith('**') && x.endsWith('**') ? el('b', {}, x.slice(2, -2)) : x)); };
const bloc = b => {
  if (b.t !== undefined) { const p = el('p'); texte(p, b.t); return p; }
  if (b.prix) return el('div', { class: 'liste' }, ...SERVICES.map(s => el('button', { onclick: () => envoyer('Commander : ' + s.nom) }, el('b', {}, s.nom), el('small', {}, s.pack ? s.pack.map((x, i) => i ? x[0].toLowerCase() + x.slice(1) : x).join(' + ') : s.txt), el('i', {}, cfa(s.prix)))));
  if (b.vid) return el('div', { class: 'bande' }, ...b.vid.map(k => VIDEOS.find(v => v[0] === k)).filter(Boolean).map(vignette));
  if (b.porto || b.aff) return el('div', { class: 'bande' }, ...(b.porto || b.aff).map(oeuvre).filter(Boolean).map(o => tuile(o)));
  if (b.aller) return el('a', { class: 'btn', href: '#' + b.aller[0] }, b.aller[1]);
  if (b.payer) return paieOk ? el('button', { class: 'btn', onclick: () => allerPayer(b.payer) }, ico('carte'), 'Payer en ligne') : el('span');
  if (b.partage) return el('button', { class: 'btn', onclick: () => partager() }, ico('partage'), 'Partager l\'application');
  if (b.wa) return el('a', { class: 'btn wa', href: wa(b.wa[1]), target: '_blank', rel: 'noopener' }, ico('wa'), b.wa[0]);
  return el('span');
};
const copier = (btn, blocs) => {
  const t = blocs.map(b => b.t !== undefined ? b.t.replace(/\*\*/g, '') : b.prix ? SERVICES.map(s => s.nom + ' : ' + cfa(s.prix)).join('\n') : '').filter(Boolean).join('\n\n');
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { btn.replaceChildren(ico('ok')); setTimeout(() => btn.replaceChildren(ico('copie')), 1500); }).catch(() => dire('Copie impossible sur cet appareil'));
};
const outils = blocs => { const b = el('button', { class: 'ic', 'aria-label': 'Copier la réponse' }, ico('copie')); b.addEventListener('click', () => copier(b, blocs)); return el('div', { class: 'outils' }, b); };
const bulle = m => m.u !== undefined ? el('div', { class: 'moi' }, m.u) : el('div', { class: 'bot' }, el('img', { src: 'img/avatar.webp', width: 30, height: 30, alt: '' }), el('div', { class: 'corps' }, ...m.b.map(bloc), outils(m.b)));
const enBas = () => { fil.scrollTop = fil.scrollHeight; };
const suggerer = L => $('idees').replaceChildren(...L.map(([t, i]) => el('button', { onclick: () => envoyer(t) }, i ? ico(i) : null, t)));
const afficher = () => {
  const v = !c.m.length; $('vide').hidden = !v; log.replaceChildren(...c.m.map(bulle)); suggerer(v ? IDEES : (c.s || []).map(x => [x])); if (v) fil.scrollTop = 0; else enBas(); historique();
};
/* ecrit la reponse mot a mot ; fin() montre tout de suite le reste */
const fin = () => { if (frappe) { const f = frappe; frappe = null; f(); } };
const bouton = () => { const b = $('envoi'); b.disabled = !frappe && !q.value.trim(); b.replaceChildren(ico(frappe ? 'stop' : 'haut')); b.setAttribute('aria-label', frappe ? 'Afficher toute la réponse' : 'Envoyer'); };
const ecrire = r => {
  const m = { b: r.b }, corps = el('div', { class: 'corps' }); let boite = el('div', { class: 'bot' }, el('img', { src: 'img/avatar.webp', width: 30, height: 30, alt: '' }), corps);
  c.m.push(m); c.s = r.s; sauver(); log.append(boite); log.setAttribute('aria-busy', 'true'); $('idees').replaceChildren();
  let h = 0; const conv = c;
  const terminer = () => { clearTimeout(h); const nouv = bulle(m); boite.replaceWith(nouv); log.setAttribute('aria-busy', 'false'); if (c === conv) { suggerer(r.s.map(x => [x])); boite = nouv; suivre(); } bouton(); };
  let colle = true; const suivre = () => { if (colle) fil.scrollTop = Math.min(fil.scrollHeight - fil.clientHeight, (boite.previousElementSibling?.offsetTop ?? 1e9) - log.offsetTop); };
  const lacher = () => { colle = false; }; for (const g of ['wheel', 'touchmove']) fil.addEventListener(g, lacher, { passive: true });
  frappe = () => { for (const g of ['wheel', 'touchmove']) fil.removeEventListener(g, lacher); terminer(); };
  if (calme) return fin();
  let i = 0, k = 0, p = el('p', { class: 'curseur' }), mots = null; corps.append(p); suivre(); bouton();
  const pas = () => {
    if (!frappe) return;
    const b = r.b[i]; if (!b) return fin();
    if (b.t === undefined) { p?.classList.remove('curseur'); const e = bloc(b); e.classList.add('arrive'); corps.append(e); p = null; i++; suivre(); h = setTimeout(pas, 180); return; }
    if (!p) { p = el('p', { class: 'curseur' }); corps.append(p); }
    mots ??= b.t.split(/(?<=\s)/); k++;
    let t = mots.slice(0, k).join(''); if ((t.match(/\*\*/g) || []).length % 2) t += '**';
    texte(p, t.replace(/\*\*\*\*/g, '')); suivre();
    if (k >= mots.length) { p.classList.remove('curseur'); p = null; mots = null; k = 0; i++; }
    h = setTimeout(pas, 34);
  };
  h = setTimeout(pas, 420);
};
const envoyer = brut => {
  const t = brut.trim(); if (!t) return; fin();
  if (location.hash && location.hash !== '#accueil') location.hash = 'accueil';
  if (t === 'Toutes les vidéos') { location.hash = 'videos'; return; }
  if (!c.m.length) { c.nom = t.length > 38 ? t.slice(0, 37).trimEnd() + '…' : t; convs.unshift(c); }
  c.d = Date.now(); convs = [c, ...convs.filter(x => x !== c)];
  c.m.push({ u: t }); $('vide').hidden = true; log.append(bulle({ u: t }));
  const x = t.match(/^Commander : (.+)$/), s = x && SERVICES.find(z => z.nom === x[1]);
  ecrire(s ? ouvrirCommande(c, s) : repondre(c, t)); historique();
};
$('saisie').addEventListener('submit', e => { e.preventDefault(); if (frappe) return fin(); const t = q.value; q.value = ''; taille(); envoyer(t); if (doigt) q.blur(); });
const taille = () => { q.style.height = 'auto'; q.style.height = Math.min(q.scrollHeight, 160) + 'px'; bouton(); };
q.addEventListener('input', taille);
q.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!frappe) $('saisie').requestSubmit(); } });
fil.addEventListener('scroll', () => { $('descend').hidden = !c.m.length || fil.scrollHeight - fil.scrollTop - fil.clientHeight < 160; }, { passive: true });
$('descend').addEventListener('click', enBas);

/* ---------- barre laterale ---------- */
const jour = d => { const a = new Date(), b = new Date(d); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); const n = Math.round((a - b) / 864e5); return n <= 0 ? 'Aujourd\'hui' : n === 1 ? 'Hier' : n < 8 ? '7 derniers jours' : 'Plus ancien'; };
const historique = () => {
  const out = []; let g = '';
  for (const x of convs) { const j = jour(x.d); if (j !== g) out.push(el('h2', {}, g = j));
    out.push(el('div', { class: 'conv' + (x === c && page === 'accueil' ? ' on' : '') }, el('button', { class: 'li', onclick: () => { fin(); c = x; aller('accueil'); afficher(); } }, x.nom), el('button', { class: 'ic', 'aria-label': 'Supprimer : ' + x.nom, onclick: () => supprimer(x) }, ico('poubelle')))); }
  if (!out.length) out.push(el('h2', {}, 'Discussions'), el('p', { class: 'rien' }, 'Vos discussions restent sur cet appareil.'));
  $('histo').replaceChildren(...out);
};
const supprimer = x => { const i = convs.indexOf(x); fin(); convs.splice(i, 1); sauver(); if (x === c) nouvelle(); else historique(); dire('Discussion supprimée', 'Annuler', () => { convs.splice(i, 0, x); sauver(); historique(); }); };
let minut = 0;
const dire = (t, b, f) => { const z = $('toast'); z.replaceChildren(t); if (b) z.append(el('button', { onclick: () => { z.hidden = true; f(); } }, b)); else z.append(el('span', { style: 'width:10px;height:40px' })); z.hidden = false; clearTimeout(minut); minut = setTimeout(() => { z.hidden = true; }, 5000); };
const etroit = matchMedia('(max-width: 899px)');
const menu = o => { const m = etroit.matches; document.body.classList.toggle('menu', o && m); $('voile').hidden = !(o && m); $('page').inert = o && m; $('ouvre').setAttribute('aria-expanded', String(o)); if (!m) document.body.classList.toggle('replie', !o); if (o) $('ferme').focus({ preventScroll: true }); else if (m) $('ouvre').focus({ preventScroll: true }); };
$('ouvre').addEventListener('click', () => menu(true)); $('ferme').addEventListener('click', () => menu(false)); $('voile').addEventListener('click', () => menu(false));
etroit.addEventListener('change', () => { document.body.classList.remove('menu'); $('voile').hidden = true; $('page').inert = false; });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('plusmenu').hidden) plusMenu(false); else if (document.body.classList.contains('menu')) menu(false); } });
for (const id of ['nouv', 'nouv2']) $(id).addEventListener('click', () => { nouvelle(); aller('accueil'); if (!doigt) q.focus(); });

const plusMenu = o => { $('plusmenu').hidden = !o; $('plus').setAttribute('aria-expanded', String(o)); if (o) $('plusmenu').firstChild.focus(); };
$('plusmenu').replaceChildren(...SERVICES.map(s => el('button', { type: 'button', role: 'menuitem', onclick: () => { plusMenu(false); envoyer('Commander : ' + s.nom); } }, s.nom, el('i', {}, cfa(s.prix)))));
$('plus').addEventListener('click', e => { e.stopPropagation(); plusMenu($('plusmenu').hidden); });
document.addEventListener('click', e => { if (!$('plusmenu').hidden && !e.target.closest('#plusmenu')) plusMenu(false); });

/* apparence : automatique, claire, sombre */
const THEMES = { '': 'automatique', light: 'claire', dark: 'sombre' }; let th = lire('cht.theme', ''); if (!(th in THEMES)) th = '';
const mettreTheme = () => { if (th) document.documentElement.dataset.theme = th; else delete document.documentElement.dataset.theme; $('themeN').textContent = THEMES[th]; document.querySelectorAll('meta[name=theme-color]').forEach((m, i) => { m.content = (th ? th === 'dark' : i === 1) ? '#212121' : '#ffffff'; }); };
mettreTheme();
$('theme').addEventListener('click', () => { const k = Object.keys(THEMES); th = k[(k.indexOf(th) + 1) % 3]; garder('cht.theme', th); mettreTheme(); });

/* ---------- le studio : etapes, questions, installation, partage ---------- */
$('setapes').replaceChildren(...ETAPES.map(([a, b]) => el('li', {}, el('b', {}, a), el('span', {}, b))));
$('sfaq').replaceChildren(...QUESTIONS.map(([a, b]) => el('details', {}, el('summary', {}, a.replace(/ ([!?:])/g, '\u00a0$1')), el('p', {}, b.replace(/ ([!?:])/g, '\u00a0$1')))));
const installee = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let invite = null; const cacherInst = () => { $('sinst').hidden = $('minst').hidden = true; }; if (installee) cacherInst();
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; });
addEventListener('appinstalled', () => { invite = null; cacherInst(); dire('Application installée'); });
/* Android propose l'installation ; ailleurs, l'assistant explique comment faire */
const installer = () => { if (invite) { const i = invite; invite = null; i.prompt(); } else envoyer('Comment installer l\'application ?'); };
const partager = () => {
  const url = location.origin + location.pathname, copie = () => (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => dire('Lien copié')).catch(() => dire(url.replace('https://', '')));
  if (navigator.share) navigator.share({ title: 'CHEIKH HIGH-TECH PLUS', text: 'Vidéos pub, affiches, logos et dessins :', url }).catch(e => { if (e.name !== 'AbortError') copie(); }); else copie();
};
$('sinst').addEventListener('click', installer); $('minst').addEventListener('click', () => { if (document.body.classList.contains('menu')) menu(false); if (!invite) { nouvelle(); aller('accueil'); } installer(); }); $('spart').addEventListener('click', partager);

/* ---------- navigation ---------- */
let page = 'accueil';
const PAGES = ['accueil', 'portfolio', 'videos', 'tarifs', 'guide', 'studio', ...(paieOk ? ['payer'] : [])];
const aller = p => { if (p === 'accueil' && !location.hash) router(); else if (location.hash === '#' + p) router(); else location.hash = p; };
const router = () => {
  const h = location.hash.slice(1).replace(/^affiches$/, 'portfolio'); page = PAGES.includes(h) ? h : 'accueil';
  document.querySelectorAll('main[data-v]').forEach(m => { m.hidden = m.dataset.v !== page; });
  document.querySelectorAll('nav [data-n]').forEach(a => { a.classList.toggle('on', a.dataset.n === page); if (a.dataset.n === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (document.body.classList.contains('menu')) menu(false); historique(); if (page === 'accueil' && c.m.length) enBas();
};
for (const id of ['waCote', 'waHaut', 'swa']) $(id).href = wa(BONJOUR + 'je viens de votre application.');
nouvelle(); addEventListener('hashchange', router); router();

/* le clavier du telephone reduit la hauteur visible : le champ reste au-dessus */
if (window.visualViewport) { const f = () => { if (visualViewport.scale > 1.01) return; document.documentElement.style.setProperty('--haut', visualViewport.height + 'px'); if (document.activeElement === q) scrollTo(0, 0); }; visualViewport.addEventListener('resize', f); f(); }
try { if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* sans hors-ligne */ }
}

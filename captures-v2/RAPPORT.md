# Rapport de captures — refonte du portfolio

Date des relevés : 9 décembre 2026. Outil : Playwright + Chromium headless (158), `curl` pour les codes HTTP.
Bureau = 1440×900 @2x ; mobile = 390×844 @3x, `isMobile`. Contextes en `fr-FR`. Lecture seule : aucun formulaire soumis, aucune connexion, ni `/admin` ni `/logs` ouverts.

## À lire d'abord

1. **Deux sites n'ont pas pu être capturés** : `shotnotif.com` et `fouzi-dev.fr`. Le domaine nu répond, mais redirige vers `www.` et l'hôte `www.` est refusé par le proxy de l'environnement (403). Conséquence : **la mesure de poids de fouzi-dev.fr (B.2) n'a pas pu être faite**.
2. **Six captures sont dégradées par le proxy, pas par les sites** : des ressources tierces (CDN, API) sont refusées dans cet environnement. Ces captures ne reflètent pas ce que voit un visiteur réel et sont à refaire depuis un réseau ouvert avant usage dans le portfolio : `annonceo-bureau.png` (sans CSS), `nx-bureau.png`, `kekave-bureau.png`, `parimis-bureau.png`, `devinelejeu-bureau.png`, et dans une moindre mesure `qvgdm-bureau.png`. Détail en section 4.
3. **Site de Nikita** : dans Chromium, les deux fichiers JS dont le chemin contient `(frontend)` reçoivent une redirection 307 vers eux-mêmes en boucle, et la page affiche « This page couldn't load ». Les mêmes URL renvoient 200 avec `curl` et avec le client HTTP Node. Les captures ont été faites en servant ces deux fichiers à la page via le client Node. Je n'ai pas pu établir si la boucle vient du proxy de cet environnement ou du site (règle Cloudflare) : **à vérifier dans un vrai navigateur**. Détail en section 4.
4. **Noms de personnes réelles** : aucune capture prono n'en contient. `/score` affiche seulement « Résultats à venir après le match. ».

## 1. Tableau des liens

Code HTTP et URL finale relevés avec `curl -L` ; titre lu dans Chromium après chargement. Chaque capture a été regardée.

| URL | Code final | URL finale | `<title>` | Remarque |
|---|---|---|---|---|
| https://www.nikitabroux-dieteticienne.be/ | 200 | identique | Nikita Broux — Diététicienne micronutritionniste à Waterloo et Uccle | Rendu correct avec le contournement (point 3 ci-dessus). Sans lui : « This page couldn't load », titre vide. |
| https://www.nikitabroux-dieteticienne.be/specialites/sopk | 200 | identique | SOPK et alimentation — Diététicienne à Waterloo — Nikita Broux | Idem |
| https://www.nikitabroux-dieteticienne.be/recettes/crunchy-granola | 200 | identique | Crunchy granola — Nikita Broux | Idem |
| https://www.nikitabroux-dieteticienne.be/contact | 200 | identique | Contact — Nikita Broux | Idem. Formulaire non rempli. |
| https://prono-qr-code.vercel.app/ | 200 | identique | Prono France - Espagne | OK. Sélecteur FR / EN / ES / DE / IT fonctionnel. « 133 pronos déjà joués ». |
| https://prono-qr-code.vercel.app/affiche | 200 | identique | Affiche · Prono | OK (affiche « Club Med · Pragelato » avec QR code). |
| https://prono-qr-code.vercel.app/score | 200 | identique | Score · Prono France - Espagne | OK, page presque vide : « Résultats à venir après le match. » Aucun nom. |
| https://shotnotif.com | **non vérifiable** | 307 → https://www.shotnotif.com/ (refusé par le proxy) | — | Pas de capture. |
| https://mercilille.com/ | 200 | identique | Merci Lille | OK. Contenu chargé après quelques secondes (« Chargement des événements… » au début). |
| https://blind-test-brown.vercel.app/ | 200 | identique | Blind Test Musical | OK. |
| https://1jour1jeu.vercel.app/ | 200 | identique | Devine le jeu | Interface affichée mais indices à « ??? » : `api.rawg.io` refusé par le proxy. Non concluant sur l'état réel. |
| https://pokelille.vercel.app/ | 200 | identique | PokeLille | OK. |
| https://qvgdm-two.vercel.app/ | 200 | identique | Trivia Game | Écran d'accueil OK. WebSocket vers `web-production-9f7c.up.railway.app` refusé par le proxy : état du backend non vérifié. |
| https://twitch-planning-sandy.vercel.app/ | 200 | identique | Twitch Planning | OK (écran « Se connecter avec Twitch », non cliqué). |
| https://sabacc-kessel-v2-sandy.vercel.app/ | 200 | identique | Sabacc Kessel | OK. |
| https://nx.fouzi-dev.fr/ | 200 | identique | NX Creative - Accueil | Capture dégradée par le proxy (Bootstrap, jQuery, Font Awesome, drapeaux refusés). Non concluant. |
| https://kekaveshop.fouzi-dev.fr/ | 200 | identique | Blog - KekaveShop | Capture dégradée par le proxy (`c0.wp.com` refusé : CSS/JS WordPress et WooCommerce). Une image « logo kekaveshop » apparaît cassée, cause non établie. |
| https://annonceophp.fouzi-dev.fr/ | 200 | identique | Annonceo | Capture **sans CSS** (Bootstrap sur `cdn.jsdelivr.net` refusé par le proxy). Non concluant. |
| https://parimis.fouzi-dev.fr/ | 200 | identique | PARIMIS - HomePage | Capture dégradée par le proxy (Bootstrap, jQuery refusés). |
| https://tafraout.fouzi-dev.fr/ | 200 | identique | Tafraout | OK. |
| https://handsupelectro.fr | 200 | https://handsupelectro.fr/ | Accueil - Hands UP ElectroHands UP Electro | OK. Le titre répète le nom du site (« …ElectroHands UP Electro »). |
| https://gameroom.fouzi-dev.fr/ | 200 | identique | Hop Hop Hop \| Le party game qui s'adapte à votre façon de jouer | Page d'accueil OK. `api.fouzi-dev.fr` refusé par le proxy : état de l'API non vérifié. |
| https://fouzi-dev.fr/ | **non vérifiable** | 308 → https://www.fouzi-dev.fr/ (refusé par le proxy) | — | Pas de chargement possible. |

Aucun certificat invalide, aucune page « project paused », aucune erreur d'application Vercel observés sur les sites joignables.

Bandeaux cookies : un seul rencontré, sur l'accueil de Nikita (consentement Google Maps, apparaît en faisant défiler) ; « Refuser » a été cliqué avant capture. Les cartes s'affichent donc en version « Afficher la carte » dans la capture page entière.

## 2. Poids de https://fouzi-dev.fr/

**Non mesuré.** `https://fouzi-dev.fr/` répond `308` vers `https://www.fouzi-dev.fr/`, et cet hôte est refusé par le proxy :

- Chromium : `page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://fouzi-dev.fr/`
- curl : `curl: (56) CONNECT tunnel failed, response 403`

Aucun nombre de requêtes, aucun poids, aucune liste de ressources, aucune erreur de console (CSP, `blob:`, WebGL, `.glb`) n'ont donc été relevés. Pour refaire la mesure, il faut autoriser `www.fouzi-dev.fr` dans l'accès réseau de l'environnement (et prévoir que les hôtes tiers appelés par la page peuvent aussi être refusés, ce qui fausserait le total).

## 3. Site de Nikita

**Entrées du menu (en-tête bureau)** : Spécialités · Consultations · Téléconsultation · Qui suis-je · Recettes · Contact, plus le bouton « Prendre rendez-vous » (lien externe vers doctoranytime.be). Bandeau supérieur : « Waterloo · Uccle · Téléconsultation partout en Belgique » et le numéro de téléphone. Sur mobile, le menu est replié derrière un bouton hamburger (non ouvert).

| Entrée | URL |
|---|---|
| Spécialités | /specialites |
| Consultations | /consultations |
| Téléconsultation | /teleconsultation |
| Qui suis-je | /a-propos |
| Recettes | /recettes |
| Contact | /contact |

Pied de page : Mentions légales (`/mentions-legales`), Confidentialité (`/confidentialite`).

**Titres de la page d'accueil, dans l'ordre :**

1. H1 — Quand vos hormones bloquent tout, le poids résiste
2. Votre créneau, en deux clics. (bloc de réservation Doctoranytime)
3. Pas de régime. Pas de culpabilité. Des réponses.
4. De l'écoute à l'autonomie, en quatre temps — Écouter · Construire · Ajuster · Autonomie
5. Ce que j'accompagne au quotidien. — Relance du métabolisme · SOPK · Ménopause · Insulinorésistance · Endométriose · Hypothyroïdie · Nutrition intuitive · Troubles digestifs · Transition végétale · « Votre situation n'est pas listée ? »
6. Un accompagnement sur mesure, à votre rythme.
7. Leurs mots, pas les miens. (avis ; badges Google 5/5 et Doctoranytime 9,8/10)
8. Des recettes simples, qui vous font du bien. — Courgette farcie veggie · Crunchy granola · Salade de couscous perlé au saumon fumé, tomates & concombre
9. Avant de commencer, parlons pratique. (FAQ)
10. Me trouver à Waterloo.
11. Me trouver à Uccle.

Hauteur de la page d'accueil en bureau : 9 802 px CSS.

**Pages capturées :**

| Fichier | URL exacte | H1 |
|---|---|---|
| `nikita-specialite-bureau.png` | https://www.nikitabroux-dieteticienne.be/specialites/sopk | SOPK — accompagnement diététique |
| `nikita-recette-bureau.png` | https://www.nikitabroux-dieteticienne.be/recettes/crunchy-granola | Crunchy granola |
| `nikita-contact-bureau.png` | https://www.nikitabroux-dieteticienne.be/contact | Une question ? Écrivez-moi. |

La spécialité et la recette ne sont pas des entrées directes du menu : leurs liens ont été relevés sur la page d'accueil (sections « Ce que j'accompagne au quotidien » et « Des recettes simples »), qui prolongent les entrées « Spécialités » et « Recettes » du menu. Champs du formulaire de contact : Votre nom, Votre e-mail, Votre message (plus un champ piège anti-spam masqué).

## 4. Échecs et anomalies

**Sites non capturés (hôte refusé par le proxy)**

| Fichier attendu | Message exact |
|---|---|
| `shotnotif-bureau.png`, `shotnotif-mobile.png` | `page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://shotnotif.com/` — curl : `HTTP/2 307`, `location: https://www.shotnotif.com/`, puis `curl: (56) CONNECT tunnel failed, response 403` |
| Mesure de poids fouzi-dev.fr | `page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://fouzi-dev.fr/` — curl : `HTTP/2 308`, `location: https://www.fouzi-dev.fr/`, puis `curl: (56) CONNECT tunnel failed, response 403` |

**Site de Nikita : boucle de redirection sur deux fichiers JS (Chromium uniquement)**

- `net::ERR_TOO_MANY_REDIRECTS` sur `/_next/static/chunks/app/(frontend)/page-e81b1387ae3bed73.js` et `/_next/static/chunks/app/(frontend)/layout-0e8a8e02cadd7cd9.js` : chaque réponse est un `307` dont `location` est la même URL.
- Erreur de page qui en découle : `Loading chunk 6676 failed.` puis écran « This page couldn't load — Reload to try again, or go back. »
- Avec `curl`, l'URL à parenthèses littérales renvoie `200` (`cf-cache-status: HIT`) ; la forme encodée `%28frontend%29` renvoie `307` vers la forme littérale.
- Autre requête en échec, sans effet visible : `https://static.cloudflareinsights.com/beacon.min.js/…` → `net::ERR_TUNNEL_CONNECTION_FAILED` (proxy).

**Ressources tierces refusées par le proxy** (`net::ERR_TUNNEL_CONNECTION_FAILED`), par site :

- annonceo : `cdn.jsdelivr.net` (Bootstrap CSS/JS), `cdnjs.cloudflare.com` (Font Awesome)
- nx : `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, `netdna.bootstrapcdn.com`, `cdn3.iconfinder.com`, `client.crisp.chat`, `www.google.com/maps/embed` ; erreurs de page induites : `jQuery is not defined`, `Cannot read properties of null (reading 'className')` ; `net::ERR_BLOCKED_BY_ORB` sur `s3-us-west-2.amazonaws.com/s.cdpn.io/1462889/unicons.css` et `pat.svg`
- kekave : `c0.wp.com`, `stats.wp.com`, `www.googletagmanager.com`, `static.addtoany.com`, `chimpstatic.com` ; erreur induite : `jQuery is not defined`
- parimis : `cdnjs.cloudflare.com`, `code.jquery.com` ; erreur induite : `$ is not defined` ; `net::ERR_BLOCKED_BY_ORB` sur `https://fonts.googleapis.com/css?%20%20family=Lopsa:400,400i,700,700i` (l'URL contient des espaces encodés : possible faute dans le code du site, à vérifier)
- devinelejeu : `api.rawg.io` ; console : `Erreur lors de l'initialisation du jeu: TypeError: Failed to fetch`
- qvgdm : `WebSocket connection to 'wss://web-production-9f7c.up.railway.app/' failed: Establishing a tunnel via proxy server failed.`
- twitchplanning : `pagead2.googlesyndication.com`
- tafraout : `www.google.com/maps/embed`
- mercilille : `www.googletagmanager.com`, `www.youtube.com/embed/…` ; `net::ERR_BLOCKED_BY_ORB` sur `s3-us-west-2.amazonaws.com/s.cdpn.io/1462889/pat.svg`
- handsupelectro : `stats.wp.com`, `connect.facebook.net`, `pagead2.googlesyndication.com`, `www.googletagmanager.com`, `cdn.onesignal.com`, `www.google.com/recaptcha`, `www.youtube.com/embed/…`
- gameroom : `api.fouzi-dev.fr` (`/api/content/total`, `/api/auth/get-session`, `/api/methods`)

**Réponse d'erreur venant d'un site (pas du proxy)**

- mercilille : `HTTP 401 https://api.mercilille.com/api/auth/verify` — console : `Failed to load resource: the server responded with a status of 401 (Unauthorized)`. Vérification de session d'un visiteur non connecté ; sans effet visible.

## 5. Fichiers produits

Captures PNG (25) : `nikita-accueil-bureau.png`, `nikita-accueil-bureau-entier.png` (2880×19604), `nikita-accueil-mobile.png`, `nikita-specialite-bureau.png`, `nikita-recette-bureau.png`, `nikita-contact-bureau.png`, `prono-accueil-mobile.png`, `prono-accueil-bureau.png`, `prono-accueil-mobile-en.png`, `prono-accueil-mobile-it.png`, `prono-affiche-bureau.png`, `prono-score-mobile.png`, `mercilille-bureau.png`, `mercilille-mobile.png`, `blindtest-bureau.png`, `devinelejeu-bureau.png`, `pokelille-bureau.png`, `qvgdm-bureau.png`, `twitchplanning-bureau.png`, `sabacc-bureau.png`, `nx-bureau.png`, `kekave-bureau.png`, `annonceo-bureau.png`, `parimis-bureau.png`, `tafraout-bureau.png`.

Miniatures YouTube (`maxresdefault` disponible pour les deux, vérifiées avec `file`) :

| Fichier | Type | Dimensions |
|---|---|---|
| `yt-Eh2lKlefjns.jpg` | JPEG | 1280×720 |
| `yt--hhUaTf12rg.jpg` | JPEG | 1280×720 |

Total des PNG : 59,5 Mo, sous le seuil de 60 Mo ; la capture « page entière » est donc restée en PNG.

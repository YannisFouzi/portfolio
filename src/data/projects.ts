import type { ImageMetadata } from 'astro';

import hopSalle from '../assets/projects/hophophop-tv-salle.png';
import hopAscension from '../assets/projects/hophophop-tv-ascension.png';
import hopRoue from '../assets/projects/hophophop-roue.png';
import hopRoueMise from '../assets/projects/hophophop-roue-mise.png';
import hopTelephone from '../assets/projects/hophophop-tel-question.png';
import nikitaAccueil from '../assets/projects/nikita-accueil.jpg';
import nikitaRecette from '../assets/projects/nikita-recette.jpg';
import pronoFr from '../assets/projects/prono-fr.png';
import pronoAdmin from '../assets/projects/prono-admin.png';
import shotnotif from '../assets/projects/shotnotif.png';
import steam1 from '../assets/projects/steam-actu-1.png';
import steam2 from '../assets/projects/steam-actu-2.png';
import merciLille from '../assets/projects/merci-lille.jpg';
import blindtest from '../assets/projects/blindtest.png';
import devineLeJeu from '../assets/projects/devinelejeu.png';
import pokelille from '../assets/projects/pokelille.png';
import qvgdm from '../assets/projects/qvgdm.png';
import twitch from '../assets/projects/twitch.png';
import sabacc from '../assets/projects/sabacc-kessel2.png';
import nx from '../assets/projects/nx.png';
import kekave from '../assets/projects/kekave.png';
import annonceo from '../assets/projects/annonceo.png';
import parimis from '../assets/projects/parimis.png';
import tafraout from '../assets/projects/tafraout.png';

export interface Shot {
  src: ImageMetadata;
  alt: string;
  /** « phone » : capture verticale de téléphone ; « wide » : capture d'écran large. */
  kind: 'wide' | 'phone';
  caption?: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  tag: string;
  period: string;
  /** Le projet mêle numérique et événementiel. */
  hybrid?: boolean;
  pitch: string;
  role: string;
  result: string;
  points: string[];
  stack: string[];
  links: Link[];
  shots: Shot[];
}

/** Le projet phare, présenté à part en tête des projets. */
export const hopHopHop = {
  title: 'Hop Hop Hop',
  tag: 'Projet phare',
  period: 'En bêta depuis décembre 2024',
  pitch:
    "Un jeu de soirée multijoueur en ligne. Les invités scannent un QR code et jouent depuis leur téléphone, sans compte ni installation. La télé sert d'écran commun.",
  role: 'Conception du produit, architecture, pilotage du développement et mise en production.',
  facts: [
    { value: '11', label: 'jeux, du quiz à élimination au jeu de bluff' },
    { value: '8 983', label: 'questions et défis en ligne' },
    { value: '342', label: 'scénarios de test rejoués à chaque évolution' },
  ],
  points: [
    "Temps réel sur Cloudflare : chaque partie est une salle isolée, le serveur fait autorité et les téléphones affichent.",
    "Pensé pour le terrain : avec ou sans télé, un téléphone par joueur ou un seul pour tous, avec ou sans présentateur.",
    "Un mode hors ligne : sans Internet, la partie tourne sur le Wi-Fi local.",
    'Connexion sans mot de passe, par un lien reçu par e-mail. Abonnement géré avec Stripe.',
  ],
  stack: ['TypeScript', 'Next.js', 'React', 'Cloudflare Workers', 'Durable Objects', 'D1 + Drizzle', 'Stripe', 'Playwright', 'Vercel'],
  links: [{ label: 'Jouer à Hop Hop Hop', href: 'https://gameroom.fouzi-dev.fr/' }],
  shots: {
    ascension: hopAscension,
    telephone: hopTelephone,
    salle: hopSalle,
    roue: hopRoue,
    roueMise: hopRoueMise,
  },
} as const;

export const caseStudies: CaseStudy[] = [
  {
    id: 'pronos',
    title: 'Pronostics France–Espagne',
    tag: 'Club Med',
    period: 'Juillet 2026',
    hybrid: true,
    pitch:
      'Un jeu de pronostics pour les clients du Club Med, conçu et mis en ligne la veille de la demi-finale. Une affiche, un QR code, un score à donner depuis son téléphone.',
    role: "Idée, conception, mise en ligne et exploitation le soir du match.",
    result: '133 pronostics enregistrés en une soirée.',
    points: [
      'Cinq langues pour une clientèle internationale : français, anglais, espagnol, allemand, italien.',
      "Anti-fraude : chaque pronostic est rapproché de la liste des clients de l'hôtel, une participation par personne et par téléphone.",
      "Tableau de bord pour l'équipe : ouverture et fermeture des paris, suivi en direct, tirage au sort des gagnants.",
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Zod', 'Vercel'],
    links: [{ label: 'Voir le jeu', href: 'https://prono-qr-code.vercel.app/' }],
    shots: [
      { src: pronoAdmin, alt: "Tableau de bord du jeu de pronostics : paris ouverts, compteur de participants, validation par la liste des présents (données de démonstration)", kind: 'wide' },
      { src: pronoFr, alt: 'Le jeu sur téléphone : choix du score France–Espagne et lots à gagner', kind: 'phone' },
    ],
  },
  {
    id: 'nikita-broux',
    title: 'Site de Nikita Broux, diététicienne',
    tag: 'Site client',
    period: '2026',
    pitch:
      "La refonte du site d'une diététicienne installée en Belgique. Son ancien site Wix laisse place à un site rapide, avec un outil de gestion de contenu construit pour elle.",
    role: 'Interlocuteur unique de la cliente : audit, devis, maquettes, réalisation, mise en ligne.',
    result: "Affichage sur mobile passé de 31,5 secondes à moins de 2,5. Les 31 contenus existants repris sans perte de référencement.",
    points: [
      'Audit du site existant, cahier des charges et trois maquettes avant la première ligne de code.',
      'Une redirection pour chaque ancienne adresse, des données structurées pour Google.',
      "Un outil de gestion sur mesure, construit avec Payload CMS : aussi simple qu'un WordPress, mais taillé pour son activité. Elle modifie ses textes et publie ses articles et ses recettes sans moi.",
    ],
    stack: ['Next.js', 'Payload CMS', 'React', 'TypeScript', 'SQLite', 'Cloudflare R2'],
    links: [{ label: 'Voir le site', href: 'https://www.nikitabroux-dieteticienne.be/' }],
    shots: [
      { src: nikitaAccueil, alt: "Page d'accueil du site de Nikita Broux : « Quand vos hormones bloquent tout, le poids résiste »", kind: 'wide' },
      { src: nikitaRecette, alt: 'Page de recette « Crunchy granola » sur le site de Nikita Broux', kind: 'wide' },
    ],
  },
  {
    id: 'shotnotif',
    title: 'ShotNotif',
    tag: 'Automatisation',
    period: '2026',
    hybrid: true,
    pitch:
      "Un service qui prévient l'organisateur d'une soirée sur Telegram à chaque billet vendu sur la billetterie Shotgun.",
    role: 'Conception, pilotage du développement et mise en ligne.',
    result: 'En service sur shotnotif.com.',
    points: [
      "L'organisateur connecte sa billetterie, choisit son salon Telegram et rédige son propre message.",
      'Un worker Cloudflare surveille les ventes et envoie une alerte par billet.',
    ],
    stack: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'D1 (SQLite)', 'API Shotgun', 'API Telegram'],
    links: [
      { label: 'Voir ShotNotif', href: 'https://shotnotif.com' },
      { label: 'Code', href: 'https://github.com/YannisFouzi/shotgun-notifier' },
    ],
    shots: [{ src: shotnotif, alt: "Page d'accueil de ShotNotif : « Recevez un message sur Telegram à chaque vente Shotgun »", kind: 'wide' }],
  },
  {
    id: 'steam-actu',
    title: 'Steam Actu',
    tag: 'Application mobile',
    period: '2026 · en développement',
    pitch:
      "Une application mobile qui suit l'actualité des jeux d'un joueur Steam et lui envoie une notification à chaque nouveauté.",
    role: 'Conception, pilotage du développement, hébergement.',
    result: "L'API tourne en production sur mon serveur.",
    points: [
      "L'application et son API sont deux projets distincts, déployés séparément.",
      'Surveillance planifiée des actualités côté serveur, notifications push sur le téléphone.',
    ],
    stack: ['React Native', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'API Steam'],
    links: [
      { label: "Code de l'application", href: 'https://github.com/YannisFouzi/SteamActu-Front' },
      { label: "Code de l'API", href: 'https://github.com/YannisFouzi/SteamActu-Back' },
    ],
    shots: [
      { src: steam1, alt: "Steam Actu : fil d'actualité des jeux suivis", kind: 'phone' },
      { src: steam2, alt: 'Steam Actu : bibliothèque de jeux avec les alertes activées', kind: 'phone' },
    ],
  },
  {
    id: 'site-merci-lille',
    title: 'Site de Merci Lille',
    tag: 'Association',
    period: 'Depuis 2024',
    hybrid: true,
    pitch:
      "Le site de mon association de soirées électroniques, avec un espace d'administration pour publier les événements et les photos.",
    role: 'Conception, pilotage du développement, hébergement et maintenance.',
    result: "En ligne depuis 2024. L'API a été rapatriée sur mon serveur sans interruption de service.",
    points: [
      'Le site et son API sont séparés ; les photos sont servies par Cloudinary.',
      "Images de l'API construites par GitHub Actions et déployées sur mon infrastructure.",
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    links: [
      { label: 'Voir mercilille.com', href: 'https://mercilille.com/' },
      { label: 'Code', href: 'https://github.com/YannisFouzi/Merci-Lille' },
    ],
    shots: [{ src: merciLille, alt: "Page d'accueil du site Merci Lille, avec les photos des soirées", kind: 'wide' }],
  },
];

export interface SmallProject {
  title: string;
  year: string;
  text: string;
  stack: string;
  href: string;
  image: ImageMetadata;
}

export const smallProjects: SmallProject[] = [
  {
    title: 'Blind test Pop Culture',
    year: '2025',
    text: 'Blind test multijoueur sur des musiques de films, séries et jeux vidéo.',
    stack: 'Next.js, Firebase, PartyKit',
    href: 'https://blind-test-brown.vercel.app/',
    image: blindtest,
  },
  {
    title: 'Devine le jeu vidéo',
    year: '2025',
    text: 'Un jeu mystère par jour, avec des indices qui se dévoilent à chaque essai.',
    stack: 'React, API RAWG',
    href: 'https://1jour1jeu.vercel.app/',
    image: devineLeJeu,
  },
  {
    title: 'Cartes Pokémon Merci Lille',
    year: '2025',
    text: "Ouverture de boosters de cartes aux couleurs de l'association, avec effets holographiques.",
    stack: 'React, TypeScript, Vite',
    href: 'https://pokelille.vercel.app/',
    image: pokelille,
  },
  {
    title: 'Qui veut gagner des millions ?',
    year: '2024',
    text: 'Le jeu télévisé rejoué en soirée : gains, jokers, chrono, téléphones en télécommande.',
    stack: 'React, Node.js',
    href: 'https://qvgdm-two.vercel.app/',
    image: qvgdm,
  },
  {
    title: 'Planning Twitch',
    year: '2024',
    text: 'Le planning des directs de ses streamers préférés, sur une seule frise.',
    stack: 'React, API Twitch',
    href: 'https://twitch-planning-sandy.vercel.app/',
    image: twitch,
  },
  {
    title: 'Sabacc de Kessel',
    year: '2024',
    text: "Le jeu de cartes de l'univers Star Wars, jouable dans le navigateur.",
    stack: 'React, Tailwind CSS',
    href: 'https://sabacc-kessel-v2-sandy.vercel.app/',
    image: sabacc,
  },
  {
    title: 'NX Creative',
    year: '2022',
    text: "Page d'accueil de l'agence marketing où j'étais chef de projet IT en alternance.",
    stack: 'React',
    href: 'https://nx.fouzi-dev.fr/',
    image: nx,
  },
  {
    title: 'Kekave Shop',
    year: '2021',
    text: 'Boutique en ligne, produits de pop culture.',
    stack: 'WordPress, WooCommerce',
    href: 'https://kekaveshop.fouzi-dev.fr/',
    image: kekave,
  },
  {
    title: 'Annonceo',
    year: '2020',
    text: 'Site de petites annonces entre particuliers.',
    stack: 'PHP, MySQL',
    href: 'https://annonceophp.fouzi-dev.fr/',
    image: annonceo,
  },
  {
    title: 'Parimis',
    year: '2020',
    text: "Site vitrine d'un hôtel.",
    stack: 'HTML, CSS, JavaScript',
    href: 'https://parimis.fouzi-dev.fr/',
    image: parimis,
  },
  {
    title: 'Tafraout',
    year: '2020',
    text: "Site vitrine livré à un restaurant.",
    stack: 'HTML, CSS, JavaScript',
    href: 'https://tafraout.fouzi-dev.fr/',
    image: tafraout,
  },
];

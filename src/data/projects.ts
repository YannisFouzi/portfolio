import type { ImageMetadata } from 'astro';

import hopAccueil from '../assets/projects/hophophop-accueil.png';
import hopMobile from '../assets/projects/hophophop-mobile.png';
import hopSalle from '../assets/projects/hophophop-tv-salle.png';
import hopAscension from '../assets/projects/hophophop-tv-ascension.jpg';
import hopPanel from '../assets/projects/hophophop-tv-panel.jpg';
import nikitaAccueil from '../assets/projects/nikita-accueil.jpg';
import nikitaRecette from '../assets/projects/nikita-recette.jpg';
import pronoFr from '../assets/projects/prono-fr.png';
import pronoIt from '../assets/projects/prono-it.png';
import shotnotif from '../assets/projects/shotnotif.png';
import steam1 from '../assets/projects/steam-actu-1.png';
import steam2 from '../assets/projects/steam-actu-2.png';
import merciLille from '../assets/projects/merci-lille.png';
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
  pitch: string;
  points: string[];
  stack: string[];
  links: Link[];
  shots: Shot[];
}

/** Le projet phare, présenté à part en haut de la page. */
export const hopHopHop = {
  title: 'Hop Hop Hop',
  tag: 'Projet phare',
  period: 'Depuis 2025, en bêta',
  pitch:
    "Un jeu de soirée multijoueur. Les invités scannent un QR code et jouent depuis le navigateur de leur téléphone, sans compte ni installation. Une télé peut servir d'écran commun, et l'un des joueurs peut prendre le rôle de présentateur.",
  facts: [
    { value: '11', label: 'jeux, du quiz à élimination au jeu de bluff' },
    { value: '8 983', label: 'questions et défis en ligne' },
    { value: '342', label: 'scénarios de test rejoués dans un vrai navigateur' },
  ],
  points: [
    "Temps réel : chaque partie est une salle hébergée sur Cloudflare (Durable Objects et WebSockets). Le serveur décide de tout, les téléphones ne font qu'afficher et répondre.",
    "S'adapte à la soirée : seul ou à plusieurs, un téléphone par joueur ou un seul qui passe de main en main, avec ou sans télé, avec ou sans présentateur.",
    'Fonctionne aussi sans Internet : un ordinateur peut héberger la partie sur le réseau local.',
    'Comptes par lien magique, abonnement géré avec Stripe, contenus relus et validés par des scripts avant publication.',
  ],
  stack: [
    'TypeScript',
    'Next.js',
    'React',
    'Tailwind CSS',
    'Cloudflare Workers',
    'Durable Objects',
    'D1 + Drizzle',
    'Stripe',
    'Playwright',
    'Vercel',
  ],
  links: [{ label: 'Jouer à Hop Hop Hop', href: 'https://gameroom.fouzi-dev.fr/' }],
  shots: {
    accueil: hopAccueil,
    mobile: hopMobile,
    salle: hopSalle,
    ascension: hopAscension,
    panel: hopPanel,
  },
} as const;

export const caseStudies: CaseStudy[] = [
  {
    id: 'nikita-broux',
    title: 'Site de Nikita Broux, diététicienne',
    tag: 'Site client',
    period: '2026',
    pitch:
      "La refonte du site d'une diététicienne installée en Belgique. Son ancien site Wix est remplacé par un site rapide, qu'elle met à jour elle-même.",
    points: [
      "Audit avant de commencer : sur mobile, l'ancien site mettait 31,5 secondes à afficher son contenu principal. Le nouveau le fait en 0,7 à 2,2 secondes selon les pages.",
      'Cahier des charges, devis, puis trois maquettes : la cliente en a choisi une et je l\'ai développée.',
      'Ses 31 articles et recettes ont été repris, avec une redirection pour chaque ancienne adresse afin de garder le référencement acquis.',
      'Un espace de gestion en français pour publier articles et recettes sans passer par moi.',
      'Formulaire de contact, prise de rendez-vous par Doctoranytime, données structurées pour Google.',
    ],
    stack: ['Next.js', 'Payload CMS', 'React', 'TypeScript', 'SQLite', 'Cloudflare R2', 'Resend'],
    links: [{ label: 'Voir le site', href: 'https://www.nikitabroux-dieteticienne.be/' }],
    shots: [
      { src: nikitaAccueil, alt: "Page d'accueil du site de Nikita Broux : « Quand vos hormones bloquent tout, le poids résiste »", kind: 'wide' },
      { src: nikitaRecette, alt: 'Page de recette « Crunchy granola » sur le site de Nikita Broux', kind: 'wide' },
    ],
  },
  {
    id: 'pronos',
    title: 'Pronostics France–Espagne',
    tag: 'Club Med',
    period: 'Juillet 2026',
    pitch:
      "La veille de la demi-finale France–Espagne, j'ai monté un jeu de pronostics pour les clients du Club Med où je travaillais. Une affiche, un QR code, et chacun donnait son score depuis son téléphone.",
    points: [
      'En français, anglais, espagnol, allemand et italien, pour une clientèle internationale.',
      "Contre la triche : chaque pronostic est rapproché de la liste des clients de l'hôtel, avec une seule participation par personne et par téléphone.",
      "Un tableau de bord pour l'équipe : ouverture et fermeture des paris, liste en direct, score final, tirage au sort des trois gagnants.",
      "Affiche avec QR code générée par l'application, prête à imprimer.",
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Zod', 'Tailwind CSS', 'Vercel'],
    links: [{ label: 'Voir le jeu', href: 'https://prono-qr-code.vercel.app/' }],
    shots: [
      { src: pronoFr, alt: 'Jeu de pronostics sur téléphone, en français : choix du score France–Espagne et lots à gagner', kind: 'phone' },
      { src: pronoIt, alt: 'Le même écran en italien', kind: 'phone' },
    ],
  },
  {
    id: 'shotnotif',
    title: 'ShotNotif',
    tag: 'Automatisation',
    period: '2026',
    pitch:
      "Un service qui prévient l'organisateur d'une soirée sur Telegram à chaque billet vendu sur la billetterie Shotgun.",
    points: [
      "L'organisateur colle sa clé Shotgun, choisit son bot et son salon Telegram, puis écrit son propre message de notification.",
      'Un worker Cloudflare interroge les ventes et envoie une alerte pour chaque billet vendu.',
      'Interface en plusieurs langues.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'D1 (SQLite)', 'API Shotgun', 'API Telegram'],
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
    period: '2026, en développement',
    pitch:
      "Une application mobile qui suit l'actualité des jeux d'un joueur Steam : il connecte son compte, l'application récupère sa bibliothèque et lui envoie une notification à chaque nouveauté.",
    points: [
      "L'application et son API sont deux projets distincts. L'API tourne sur mon propre serveur.",
      'Tâches planifiées côté serveur pour surveiller les actualités, notifications push sur le téléphone.',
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
    id: 'merci-lille',
    title: 'Site de Merci Lille',
    tag: 'Association',
    period: 'Depuis 2024',
    pitch:
      "Le site de mon association d'événements musicaux, avec un espace d'administration pour publier les soirées et les photos.",
    points: [
      'Le site et son API sont séparés ; les photos sont servies par Cloudinary.',
      "L'API a d'abord tourné chez un hébergeur, puis je l'ai rapatriée sur mon serveur, sans interruption de service.",
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    links: [
      { label: 'Voir mercilille.com', href: 'https://mercilille.com/' },
      { label: 'Code', href: 'https://github.com/YannisFouzi/Merci-Lille' },
    ],
    shots: [{ src: merciLille, alt: "Page d'accueil du site Merci Lille", kind: 'wide' }],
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
    text: "Page d'accueil réalisée pendant mon alternance dans cette agence marketing.",
    stack: 'React',
    href: 'https://nx.fouzi-dev.fr/',
    image: nx,
  },
  {
    title: 'Kekave Shop',
    year: '2021',
    text: 'Boutique en ligne de démonstration, produits de pop culture.',
    stack: 'WordPress, WooCommerce',
    href: 'https://kekaveshop.fouzi-dev.fr/',
    image: kekave,
  },
  {
    title: 'Annonceo',
    year: '2020',
    text: 'Site de petites annonces entre particuliers, projet de formation.',
    stack: 'PHP, MySQL',
    href: 'https://annonceophp.fouzi-dev.fr/',
    image: annonceo,
  },
  {
    title: 'Parimis',
    year: '2020',
    text: "Site vitrine d'un hôtel, projet de formation.",
    stack: 'HTML, CSS, JavaScript',
    href: 'https://parimis.fouzi-dev.fr/',
    image: parimis,
  },
  {
    title: 'Tafraout',
    year: '2020',
    text: "Mon premier site livré à un client, un restaurant, pendant mon stage.",
    stack: 'HTML, CSS, JavaScript',
    href: 'https://tafraout.fouzi-dev.fr/',
    image: tafraout,
  },
];

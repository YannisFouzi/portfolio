export const site = {
  name: 'Yannis Fouzi',
  url: 'https://www.fouzi-dev.fr',
  email: 'contact@fouzi-dev.fr',
  linkedin: 'https://www.linkedin.com/in/yannis-fouzi-b48140aa/',
  github: 'https://github.com/YannisFouzi',
  gaId: 'G-Z8QS08ZWBQ',
  cv: {
    numerique: '/cv/Yannis-Fouzi-CV-numerique.pdf',
    evenementiel: '/cv/Yannis-Fouzi-CV-evenementiel.pdf',
  },
} as const;

export type Facet = 'accueil' | 'numerique' | 'evenementiel';

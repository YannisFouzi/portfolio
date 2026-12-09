# Portfolio de Yannis Fouzi

Site personnel : [fouzi-dev.fr](https://www.fouzi-dev.fr/). Une seule page et deux facettes,
créateur de solutions numériques et organisateur d'événements, entre lesquelles une bascule
en haut de page permet de choisir.

## Technique

- [Astro](https://astro.build/) et TypeScript, site statique hébergé sur Vercel.
- Aucune bibliothèque d'interface : HTML, CSS et quelques scripts chargés à la demande.
- La facette affichée suit l'adresse (`/#numerique`, `/#evenementiel`, ou l'ancre d'une section).
- Images converties en AVIF et WebP à la construction, avec leurs dimensions réservées dans la page.
- Vidéos lues seulement quand elles sont à l'écran ; lecteurs YouTube et SoundCloud chargés au clic.
- Objet 3D (three.js) téléchargé à l'approche du bloc, rendu mis en pause hors écran.

## Commandes

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` vérifie les types puis génère le site dans `dist/`. `npm run preview` sert ce dossier en local.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/pages/` | La page unique et la page 404 |
| `src/components/sections/` | Le contenu de chaque facette : `Numerique.astro`, `Evenementiel.astro` |
| `src/scripts/` | Bascule entre facettes et visionneuse d'images (`facet.ts`), mesure d'audience, objet 3D |
| `src/data/` | Textes et liens des projets (`projects.ts`), coordonnées (`site.ts`) |
| `src/components/` | Barre de navigation, pied de page, vidéo, lecteur externe, objet 3D, étude de cas, capture agrandissable |
| `src/assets/` | Images sources, optimisées par Astro à la construction |
| `public/` | Fichiers servis tels quels : vidéos, modèle 3D, CV, icônes |
| `media-src/` | Vidéos d'origine, avant compression |

## Ajouter un projet

Ajouter une entrée dans `src/data/projects.ts` et déposer ses captures dans `src/assets/projects/`.

## Remplacer une vidéo

Déposer le fichier d'origine dans `media-src/`, puis lancer `npm run videos` (nécessite `ffmpeg`).
Le script produit la version compressée et son image d'attente dans `public/videos/`.

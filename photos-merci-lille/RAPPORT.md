# Photos Merci Lille — présélection pour la page « Organisateur d'événements »

Présélection de 30 photos, à affiner. Récupération faite uniquement par les URL publiques de diffusion Cloudinary (`res.cloudinary.com/dkopgsetb`) et par `GET https://api.mercilille.com/api/gallery`.

## À savoir avant de choisir : la résolution

**Les 300 photos du photo wall n'existent sur Cloudinary qu'en 420 px de grand côté** (420×280, 336×420 ou 280×420). Demander `w_2000` renvoie la même image : `c_limit` n'agrandit pas. Elles conviennent en vignette ou en mosaïque, **pas en bandeau large**.

Seules les photos de la galerie sont plus grandes : 1000×667 pour 20 d'entre elles, 1600×1067 pour les 6 du dossier `mercilille-gallery-migration`. Quand une photo retenue existait dans les deux sources, c'est la version galerie qui est livrée.

Pour de vrais bandeaux, il faudra les fichiers d'origine des photographes : 23 des 30 photos retenues sont en 420 px.

## Photos vues

| Source | Photos | Téléchargées | Planches |
|---|---|---|---|
| Photo wall (`src/data/photoWallImages.ts`) | 300 | 300 | `planches/photo-wall-01.jpg` à `-10.jpg` |
| Galerie (`api.mercilille.com/api/gallery`) | 26 | 26 | `planches/galerie-01.jpg` |
| **Total** | **326** | **326** | |

Le photo wall compte 200 photos en portrait et 100 en paysage. Une grande partie des 26 photos de la galerie sont aussi dans le photo wall (en plus petit).

Les 3 planches composites de `photoWallComposites.ts` (mobile 980×6974, tablette 1500×7136, bureau 2200×5788) sont des mosaïques déjà assemblées des mêmes photos. Elles sont inventoriées mais ni téléchargées ni retenues.

Sur les planches, les étiquettes reprennent la fin du `publicId` : `w059` = `photo-wall-059`, `wslalom-048` = `photo-wall-slalom-048`, `g26` = 26ᵉ photo de la galerie dans l'ordre de l'API.

## Catégories du photo wall

Le champ `category` n'est documenté nulle part ; ce qui suit est déduit des images.

| Catégorie | Photos | Ce qu'elle semble désigner |
|---|---|---|
| `merci-lille` | 64 | Lot sans préfixe. Grande salle sombre, écran LED (« KODE »), logo orange sur la régie. Beaucoup de portraits serrés d'artistes et de public. |
| `final` | 47 | Soirée au Slalom (régie marquée « SLALOM »). Rendu couleur chaud ou bleu, probablement un même photographe. |
| `heliu` | 45 | Plusieurs lieux et soirées, dont une avec projections « WELCOME TO… » et une au Slalom. Probablement le nom ou pseudo d'un photographe. |
| `mathis` | 40 | Grande salle avec écran LED (« ECSTATIC », « KODE », « BANANA SMOOTHIE »), vues larges et lumières. Probablement le prénom d'un photographe. |
| `slalom` | 104 | Soirées au Slalom (néon « SLALOM », colonnes), en grande partie en noir et blanc. |

`merci-lille` et `mathis` semblent couvrir la même salle, `final` et `slalom` le même club.

## Sélection

Planche d'ensemble : `planches/selection.jpg`.

| N° | publicId | Dimensions | Ce qu'elle montre | Usage conseillé |
|---|---|---|---|---|
| ml-01 | `mercilille-photo-wall/photo-wall-final-044` | 420×280 | Deux personnes de dos en t-shirt Merci Lille à la régie, face à la salle pleine. | Vignette (la plus parlante sur l'organisation ; à redemander en grand) |
| ml-02 | `mercilille-gallery-migration/gallery/DSC04970` | 1600×1067 | Vue d'ensemble du Slalom en noir et blanc, foule et tubes lumineux. | Bandeau large |
| ml-03 | `mercilille-photo-wall/photo-wall-slalom-048` | 420×280 | Salle du Slalom, colonnes, lasers bleus, foule en silhouette. | Vignette |
| ml-04 | `mercilille-photo-wall/photo-wall-slalom-047` | 420×280 | Même vue, lasers bleus et rouges. | Vignette |
| ml-05 | `mercilille-photo-wall/photo-wall-slalom-040` | 420×280 | Foule bras levés sous un faisceau turquoise. | Vignette |
| ml-06 | `mercilille-photo-wall/photo-wall-slalom-092` | 420×280 | Scène du Slalom vue du public, bannière à fleur de lys Merci Lille sur la régie. | Vignette |
| ml-07 | `mercilille-photo-wall/photo-wall-slalom-029` | 420×280 | Scène et néon Slalom en noir et blanc, public au premier plan. | Vignette |
| ml-08 | `mercilille-photo-wall/photo-wall-slalom-053` | 420×280 | Scène vue de loin, lumière violette. | Vignette |
| ml-09 | `mercilille-photo-wall/photo-wall-mathis-006` | 420×280 | DJ de dos aux platines, salle éclairée en rouge. | Vignette |
| ml-10 | `mercilille-photo-wall/photo-wall-mathis-023` | 420×280 | Foule vue de dos sous des projecteurs bleus. | Vignette |
| ml-11 | `mercilille-gallery/gallery_1750105520785` | 1000×667 | Scène vue du public, trois artistes aux platines, lumière chaude. | Bandeau moyen, vignette |
| ml-12 | `mercilille-gallery/gallery_1750105520388` | 1000×667 | DJ aux platines devant une projection « WELCOME TO… ». | Bandeau moyen, vignette (VJing) |
| ml-13 | `mercilille-gallery/gallery_1750105518763` | 1000×667 | DJ en veste rouge devant une projection. | Vignette |
| ml-14 | `mercilille-gallery/gallery_1750105520781` | 1000×667 | DJ devant un visuel à son nom, noir et blanc. | Vignette (VJing) |
| ml-15 | `mercilille-gallery-migration/gallery/DSC06784` | 1600×1067 | Artistes de dos aux platines, poing levé, noir et blanc. | Bandeau large |
| ml-16 | `mercilille-photo-wall/photo-wall-final-047` | 420×280 | Duo d'artistes sur scène, bras levés, vu du public. | Vignette |
| ml-17 | `mercilille-photo-wall/photo-wall-final-035` | 420×280 | Scène vue de loin, lumière ambrée, public en silhouette. | Vignette |
| ml-18 | `mercilille-photo-wall/photo-wall-final-022` | 420×280 | Platines et DJ de dos, salle pleine en face. | Vignette |
| ml-19 | `mercilille-photo-wall/photo-wall-slalom-056` | 420×280 | DJ sous le néon Slalom. | Vignette |
| ml-20 | `mercilille-photo-wall/photo-wall-059` | 336×420 | DJ de dos bras ouverts face à la foule, projecteurs. | Portrait |
| ml-21 | `mercilille-photo-wall/photo-wall-045` | 336×420 | Silhouette de dos devant des faisceaux bleus. | Portrait |
| ml-22 | `mercilille-photo-wall/photo-wall-014` | 336×420 | Silhouette de dos en t-shirt Merci Lille sous un éclat de lumière. | Portrait |
| ml-23 | `mercilille-photo-wall/photo-wall-027` | 336×420 | Écran LED et deux faisceaux croisés au-dessus de la régie. | Portrait |
| ml-24 | `mercilille-photo-wall/photo-wall-slalom-093` | 280×420 | Personne de dos en t-shirt Merci Lille dans la foule, face à la scène. | Portrait |
| ml-25 | `mercilille-photo-wall/photo-wall-mathis-005` | 336×420 | DJ de dos, salle en rouge (cadrage vertical de ml-09). | Portrait |
| ml-26 | `mercilille-photo-wall/photo-wall-mathis-015` | 336×420 | Lasers en triangle au-dessus de l'écran « ECSTATIC ». | Portrait |
| ml-27 | `mercilille-photo-wall/photo-wall-mathis-020` | 336×420 | Grand écran LED blanc dominant la foule. | Portrait |
| ml-28 | `mercilille-photo-wall/photo-wall-mathis-027` | 336×420 | Deux artistes aux platines sous l'écran « KODE ». | Portrait |
| ml-29 | `mercilille-photo-wall/photo-wall-mathis-037` | 336×420 | Vue depuis la scène : artistes de dos, faisceaux blancs, foule. | Portrait |
| ml-30 | `mercilille-gallery/gallery_1750105519147` | 667×1000 | DJ en veste rouge devant un écran de projection. | Portrait |

Répartition : 19 paysages, 11 portraits ; trois ambiances de lieu (Slalom, grande salle à écran LED, salle à projections).

### Yannis sur les photos : incertain

Aucune photo ne porte de légende ni de nom, et je ne peux pas reconnaître quelqu'un à son visage. Les personnes en t-shirt Merci Lille (ml-01, ml-22, ml-24) sont vraisemblablement des membres de l'association, sans que je puisse dire lesquels. Si Yannis est sur l'une d'elles, ou aux platines sur une autre, c'est à lui de le confirmer.

## Ce qui manque

Aucune des 326 photos ne montre de montage, d'installation technique, de coulisses ou d'affiche. Tout est pris pendant les soirées. Pour illustrer l'organisation elle-même, il faudra d'autres sources.

## Ce qui a été écarté

- **Gros plans de participants reconnaissables** : la catégorie la plus nombreuse, surtout dans `merci-lille`, `slalom` et `heliu`.
- **Portraits serrés d'artistes** : très nombreux et souvent en série ; seuls quelques-uns où l'on voit la scène, la régie ou les visuels ont été gardés.
- **Tenues très dénudées, torses nus, accessoires fétichistes, couples qui s'embrassent ou s'enlacent** : écartés d'office.
- **Gestes déplacés et expressions peu flatteuses** (doigt d'honneur, grimaces, personnes visiblement éméchées).
- **Photos avec verres ou canettes au premier plan**.
- **Photos de soirée déguisée** (galerie) : maquillage et costumes, hors sujet pour un portfolio.
- **Photos trop sombres, floues ou vides** : plusieurs vues larges de `mathis` presque noires, flous de mouvement.
- **Doublons et quasi-doublons** : séries de la même scène, versions couleur et noir et blanc ; une seule gardée.
- **Logo orange seul en gros plan** : net mais sans contexte.

Je n'ai repéré de drogue ni de mineur évident sur aucune photo, mais des vignettes de 480 px ne permettent pas de l'exclure dans les plans de foule : à revérifier sur les photos finalement retenues.

## Échecs

Aucun téléchargement n'a échoué : 326 vignettes sur 326 et 30 grandes tailles sur 30, toutes en HTTP 200.

Un seul écart par rapport à la demande : les grandes tailles demandées en `w_2000` sont revenues aux dimensions du tableau ci-dessus, parce que les originaux stockés sont plus petits.

# Carte des mots-clés — un mot-clé principal par page

Règle : une requête = une seule page. Avant de créer une page ou un article, vérifier ici que son mot-clé n'est pas déjà pris.
Sources : Search Console (90 j, déc. 2026), Google Keyword Planner (France, volumes mensuels moyens, déc. 2025 – nov. 2026), Google Trends.

| Page | Mot-clé principal (volume/mois) | Variantes autorisées sur la page |
|---|---|---|
| `/` | biographe familiale (140), biographe (880) | écrivain biographe (70), Île-de-France. **Pas** de ville dans le title : elles ont leur page |
| `/qui-suis-je` | Delphine de Lapeyrière | parcours, Plume Académie. **Pas** de lieu dans le title |
| `/pourquoi-ecrire-ses-memoires` | écrire ses mémoires (210) | raconter sa vie (70), transmettre son histoire |
| `/offrir-une-biographie` | offrir une biographie (10) | cadeau grands-parents (2 900), cadeau original grand-mère (140) |
| `/faire-ecrire-sa-biographie` | faire écrire sa biographie (40) | récit de vie (320), biographe à domicile |
| `/tarif-biographe` | tarif écrivain biographe (GSC : 1re requête) | tarif biographe (30), prix d'une biographie, combien coûte une biographie, tarif écrivain privé, écrivain public tarif (50) |
| `/biographe-versailles-yvelines` | biographe Versailles, biographe Yvelines (volume non mesurable, demande locale) | villes des Yvelines |
| `/biographe-paris` | biographe Paris (210) | Hauts-de-Seine, 92 |
| `/exemple-biographie-familiale` | exemple de biographie (140), exemple biographie (50) | extrait de biographie, exemple de biographie familiale |
| `/avis` | avis biographe | témoignages |
| `/contact` | (marque, navigation) | — |
| `/conseils` | (hub des articles) | conseils écrire, transmettre son histoire |
| `/conseils/questions-a-poser-a-ses-grands-parents` | questions à poser à ses grands-parents (10) | questions à poser à ses parents (20) |
| `/conseils/ecrire-sa-biographie` | écrire sa biographie (90) | seul ou avec un biographe. Répond à « lequel choisir », jamais à « comment écrire » |
| `/conseils/cadeau-grands-parents` | cadeau grands-parents (2 900) | cadeau personnalisé grands-parents (210), cadeau original grand-mère / grand-père |
| `/conseils/comment-ecrire-ses-memoires` | comment écrire ses mémoires (40) | comment écrire un livre sur sa vie (110), écrire un livre sur sa vie (90), raconter sa vie dans un livre (70), écrire son autobiographie (50). Même intention : **ne pas** créer de page séparée |
| `/conseils/biographe-prete-plume-ecrivain-public` | écrivain public (3 600) | prête-plume (210), écrivain fantôme (170), nègre littéraire (90) |
| `/conseils/biographie-autobiographie-memoires` | biographie définition (880) | autobiographie (4 400, surtout scolaire), récit de vie, mémoires |
| `/conseils/cadeau-noces-d-or-parents` | cadeau noces d'or (260), cadeau noces d'or parents (110) | noces de diamant (70) |
| `/conseils/ecrire-l-histoire-de-sa-famille` | écrire son histoire familiale (30), écrire l'histoire de sa famille (10) | livre histoire de famille (110) |

## Mots-clés réservés (aucune page ne les cible aujourd'hui)

- livre de vie (260), livre de famille (320) : écartés le 23/12/2026, les requêtes proches sont des titres de romans
- autobiographie exemple (320) : écarté, recherche scolaire
- biographie d'un proche disparu, parent qui perd la mémoire : seulement si Delphine accepte ces projets
- biographie hospitalière (880) : seulement si Delphine propose ce service
- autres villes : pas de page par ville (pages satellites, contraires aux règles antispam de Google)

## Saisonnalité (Google Trends)

« biographe » est stable toute l'année, avec des pointes en novembre et fin août. « autobiographie » suit
le calendrier scolaire (rentrée, révisions) : trafic peu qualifié, à capter par l'article de définitions seulement.

## Maillage interne

Chaque page se termine par un bloc « À lire aussi » (`components/RelatedLinks.tsx`) dont les liens
portent le mot-clé principal de la page cible. Garder ce principe pour les futurs articles :
un article qui parle de prix renvoie vers `/tarif-biographe` avec « tarif d'un écrivain biographe », etc.

Contrôle automatique : `npm run build && npm run check:seo` (canoniques, titres uniques, liens cassés,
au moins 3 pages entrantes par page).

# Carte des mots-clés — un mot-clé principal par page

Règle : une requête = une seule page. Avant de créer une page ou un article, vérifier ici que son mot-clé n'est pas déjà pris.
Sources : Search Console (90 j, déc. 2026), Google Keyword Planner (France, volumes mensuels moyens, déc. 2025 – nov. 2026), Google Trends.

| Page | Mot-clé principal (volume/mois) | Variantes autorisées sur la page |
|---|---|---|
| `/` | biographe familiale (140), biographe (880) | biographe Versailles, biographe Paris (210), écrivain biographe (70) |
| `/qui-suis-je` | Delphine de Lapeyrière | biographe familiale Yvelines, parcours, Plume Académie |
| `/pourquoi-ecrire-ses-memoires` | écrire ses mémoires (210) | histoire de famille (1 900), raconter sa vie (70), transmettre son histoire |
| `/offrir-une-biographie` | offrir une biographie (10) | cadeau grands-parents (2 900), cadeau original grand-mère (140) |
| `/faire-ecrire-sa-biographie` | faire écrire sa biographie (40) | récit de vie (320), biographe à domicile |
| `/tarif-biographe` | tarif écrivain biographe (GSC : 1re requête) | tarif biographe (30), prix d'une biographie, combien coûte une biographie, tarif écrivain privé, écrivain public tarif (50) |
| `/avis` | avis biographe | témoignages |
| `/contact` | (marque, navigation) | — |
| `/conseils` | (hub des articles) | conseils écrire, transmettre son histoire |
| `/conseils/questions-a-poser-a-ses-grands-parents` | questions à poser à ses grands-parents (10) | questions à poser à ses parents (20) |
| `/conseils/ecrire-sa-biographie` | écrire sa biographie (90) | seul ou avec un biographe, écrire sa biographie gratuitement (70) |
| `/conseils/cadeau-grands-parents` | cadeau grands-parents (2 900) | cadeau personnalisé grands-parents (210), cadeau original grand-mère / grand-père |
| `/conseils/comment-ecrire-ses-memoires` | comment écrire ses mémoires | rédiger ses mémoires, écrire sa vie (140), raconter sa vie |
| `/conseils/biographe-prete-plume-ecrivain-public` | écrivain public (3 600) | prête-plume (210), écrivain fantôme (170), nègre littéraire (90) |
| `/conseils/biographie-autobiographie-memoires` | biographie définition (880) | autobiographie (4 400, surtout scolaire), récit de vie, mémoires |

## Mots-clés réservés (aucune page ne les cible aujourd'hui)

- livre de vie (260), livre de famille (320), généalogie livre (590) : article possible « faire un livre de famille »
- biographie hospitalière (880) : seulement si Delphine propose ce service
- biographe Yvelines, écrivain biographe Paris : pages locales (lot 4)

## Saisonnalité (Google Trends)

« biographe » est stable toute l'année, avec des pointes en novembre et fin août. « autobiographie » suit
le calendrier scolaire (rentrée, révisions) : trafic peu qualifié, à capter par l'article de définitions seulement.

## Maillage interne

Chaque page se termine par un bloc « À lire aussi » (`components/RelatedLinks.tsx`) dont les liens
portent le mot-clé principal de la page cible. Garder ce principe pour les futurs articles :
un article qui parle de prix renvoie vers `/tarif-biographe` avec « tarif d'un écrivain biographe », etc.

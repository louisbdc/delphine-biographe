# Carte des mots-clés — un mot-clé principal par page

Règle : une requête = une seule page. Avant de créer une page ou un article, vérifier ici que son mot-clé n'est pas déjà pris.
`npm run check:seo` échoue si deux pages réservent le même mot-clé, ou si une page du sitemap n'est pas dans ce tableau.
Sources : Search Console (90 j, déc. 2026), Google Keyword Planner (France, volumes mensuels moyens, déc. 2025 – nov. 2026), Google Trends, BotSEO (31/12/2026).

| Page | Mot-clé principal (volume/mois) | Variantes autorisées sur la page |
|---|---|---|
| `/` | biographe familiale (140), biographe (880) | écrivain biographe (70), Île-de-France. **Pas** de ville dans le title : elles ont leur page |
| `/qui-suis-je` | Delphine de Lapeyrière | parcours, Plume Académie. **Pas** de lieu dans le title |
| `/pourquoi-ecrire-ses-memoires` | écrire ses mémoires (210) | raconter sa vie (70), transmettre son histoire |
| `/offrir-une-biographie` | offrir une biographie (10) | bon cadeau biographie. Cadeau grands-parents : voir l'article |
| `/faire-ecrire-sa-biographie` | faire écrire sa biographie (40) | biographe à domicile |
| `/tarif-biographe` | tarif écrivain biographe (GSC : 1re requête) | tarif biographe (30), prix d'une biographie, combien coûte une biographie, tarif écrivain privé |
| `/biographe-versailles-yvelines` | biographe Versailles, biographe Yvelines (volume non mesurable, demande locale) | villes des Yvelines |
| `/biographe-paris` | biographe Paris (210) | Hauts-de-Seine, 92 |
| `/biographe-a-distance` | biographe à distance, en visio (non mesuré) | faire écrire sa biographie + ville hors Île-de-France, biographe France. Remplace toute page par ville |
| `/exemple-biographie-familiale` | exemple de biographie (140), exemple biographie (50) | extrait de biographie, exemple de biographie familiale |
| `/avis` | avis biographe | témoignages |
| `/contact` | (marque, navigation) | — |
| `/conseils` | (hub des articles) | conseils pour écrire |
| `/conseils/questions-a-poser-a-ses-grands-parents` | questions à poser à ses grands-parents (10) | questions à poser à ses parents (20) |
| `/conseils/ecrire-sa-biographie` | écrire sa biographie (90) | seul ou avec un biographe. Répond à « lequel choisir », jamais à « comment écrire » |
| `/conseils/cadeau-grands-parents` | cadeau grands-parents (2 900) | cadeau personnalisé grands-parents (210) |
| `/conseils/comment-ecrire-ses-memoires` | comment écrire ses mémoires (40) | comment écrire un livre sur sa vie (110), écrire un livre sur sa vie (90), raconter sa vie dans un livre (70), écrire son autobiographie (50). Même intention : **ne pas** créer de page séparée |
| `/conseils/biographe-prete-plume-ecrivain-public` | écrivain public (3 600) | prête-plume (210), écrivain fantôme (170), nègre littéraire (90), tarif prête-plume, écrivain public tarif (50). **Pas** « biographe familiale » : c’est l’accueil |
| `/conseils/ecrivain-prive` | écrivain privé (GSC) | biographe privé, biographe pour particulier. **Aucun prix** dans le titre, la description ni les H2 : c’est `/tarif-biographe` |
| `/conseils/raconter-son-histoire-personnelle` | raconter son histoire personnelle, exemple (GSC) | raconter son histoire de vie, écrire son histoire de vie |
| `/conseils/biographie-autobiographie-memoires` | biographie définition (880) | autobiographie (4 400, surtout scolaire), mémoires définition |
| `/conseils/cadeau-noces-d-or-parents` | cadeau noces d'or (260), cadeau noces d'or parents (110) | — |
| `/conseils/ecrire-l-histoire-de-sa-famille` | écrire son histoire familiale (30), écrire l'histoire de sa famille (10) | livre histoire de famille (110) |
| `/conseils/recit-de-vie` | récit de vie (320) | récit de vie définition (30-40), récit de vie exemples (50) |
| `/conseils/commencer-une-autobiographie` | comment commencer une autobiographie (30) | première phrase d'un livre (70), comment commencer un livre sur sa vie |
| `/conseils/titre-autobiographie` | titre autobiographie (50) | titre pour un livre sur sa vie |
| `/conseils/plan-livre-de-vie` | plan d'un livre (40), plan autobiographie (10) | sommaire d'autobiographie |
| `/conseils/ecrire-souvenirs-d-enfance` | écrire ses souvenirs d'enfance (10) | raconter un souvenir d'enfance (10) |
| `/conseils/ecrire-un-temoignage` | écrire un témoignage (70) | livre témoignage (590) |
| `/conseils/ecriture-therapeutique` | écriture thérapeutique (210) | écrire pour se libérer (20) |
| `/conseils/tenir-un-journal-intime` | journal intime adulte (590) | tenir un journal (70) |
| `/conseils/ecrire-un-recit-de-voyage` | récit de voyage (590) | écrire un récit de voyage (10) |
| `/conseils/parler-de-ses-proches-dans-un-livre` | parler de quelqu'un dans un livre (non mesuré) | secret de famille, vie privée |
| `/conseils/livre-raconte-moi-ton-histoire` | raconte-moi ton histoire (1 900) | mamie raconte-moi (90), papi raconte-moi (20), livre à remplir grand-mère (10) |
| `/conseils/enregistrer-retranscrire-entretien` | transcription audio (3 600) | retranscription entretien (260), interviewer ses grands-parents (10) |
| `/conseils/boite-a-souvenirs` | boîte à souvenirs (1 900) | — |
| `/conseils/capsule-temporelle-famille` | capsule temporelle (2 900) | — |
| `/conseils/album-photo-souvenir` | album photo souvenir (320) | livre photo famille (50), numériser photos anciennes (30), légende album photo |
| `/conseils/archives-familiales` | archives familiales (50) | lire une écriture ancienne |
| `/conseils/frise-chronologique-de-vie` | ligne de vie (4 400, sens multiples) | frise chronologique vie (20), frise chronologique de sa vie |
| `/conseils/livre-genealogique` | livre arbre généalogique (140) | livre de généalogie (50), livre généalogique à imprimer (30) |
| `/conseils/transmission-familiale` | transmission intergénérationnelle (170) | transmission familiale (90), mémoire familiale (70), transmettre ses souvenirs (GSC) |
| `/conseils/recettes-de-famille-livre` | recette de famille livre (20) | livre de recettes de famille |
| `/conseils/retrouver-parcours-militaire` | retrouver parcours militaire (non mesuré, suggestion Google) | parcours militaire de mon grand-père |
| `/conseils/lettre-a-ses-enfants` | lettre à mon fils (210) | lettre à ma fille |
| `/conseils/atelier-reminiscence` | atelier mémoire EHPAD (210) | atelier réminiscence (110) |
| `/conseils/cadeau-grand-mere` | cadeau mamie (6 600), cadeau grand-mère (5 400) | cadeau original grand-mère (140) |
| `/conseils/cadeau-grand-pere` | cadeau grand-père (2 400) | cadeau papi (880) |
| `/conseils/cadeau-fete-des-grands-meres` | cadeau fête des grands-mères (1 600) | — |
| `/conseils/cadeau-depart-retraite` | cadeau départ retraite (1 300) | cadeau retraite homme (1 600), femme (1 600) |
| `/conseils/cadeau-80-ans` | cadeau 80 ans (non mesuré, suggestion Google) | cadeau 70 ans, 90 ans |
| `/conseils/cadeau-personne-agee` | cadeau personne âgée (590) | cadeau maison de retraite (10) |
| `/conseils/cadeau-noces-de-diamant` | cadeau noces de diamant (70) | noces d'émeraude (70), noces de platine |
| `/conseils/cadeau-fete-des-meres` | cadeau fête des mères original (2 900) | — |
| `/conseils/cadeau-fete-des-peres` | cadeau fête des pères original (2 400) | — |
| `/conseils/cadeau-parents-qui-ont-tout` | cadeau pour ses parents (260) | cadeau commun parents (170), parents qui ont tout (10) |
| `/conseils/cadeau-noel-grands-parents` | cadeau Noël grands-parents (480) | idée cadeau Noël grands-parents (320) |
| `/conseils/eloge-funebre` | éloge funèbre (720) | discours d’enterrement. Les textes par lien de parenté ont leur page |
| `/conseils/texte-hommage-personne-decedee` | texte court pour rendre hommage à une personne décédée (4 400) | texte pour rendre hommage à quelqu’un (390) |
| `/conseils/texte-hommage-pere` | texte hommage à mon père décédé (720) | hommage à mon papa (170) |
| `/conseils/texte-hommage-mere` | texte hommage à ma mère décédée (480) | texte hommage maman décédée (170) |
| `/conseils/texte-hommage-grand-mere` | texte hommage à ma grand-mère décédée (390) | grand-père (70) |
| `/conseils/texte-hommage-frere-soeur` | texte hommage à ma sœur décédée (390) | frère (210) |
| `/conseils/texte-hommage-mari-femme` | texte hommage à mon mari décédé (320) | épouse |
| `/conseils/texte-hommage-oncle-tante` | texte hommage à ma tante décédée (480) | ami (140), oncle, belle-mère, beau-père (110 chacun) |
| `/conseils/biographe-definition` | biographe définition (880) | qu’est-ce qu’un biographe (40) |
| `/conseils/ecrire-sa-biographie-gratuitement` | écrire sa biographie gratuitement (70) | logiciel gratuit pour écrire un livre (320) |
| `/conseils/lettre-a-ma-mere-a-mon-pere` | lettre à ma mère (170) | lettre à mon père (90), lettre à ma mère décédée (40) |
| `/conseils/choisir-son-biographe` | trouver un biographe (GSC), comment choisir un biographe (GSC) | recherche biographe. **Aucun prix** dans le titre ni la description |
| `/conseils/combien-de-temps-ecrire-une-biographie` | combien de temps pour écrire une biographie (non mesuré) | durée d'une biographie |
| `/conseils/imprimer-sa-biographie` | imprimer sa biographie (non mesuré) | faire imprimer un livre de famille. Coût d'impression seulement, jamais le tarif de la biographe |
| `/conseils/discours-depart-retraite` | discours départ retraite (590) | — |
| `/conseils/discours-anniversaire-80-ans` | discours 80 ans (non mesuré, suggestion Google) | discours noces d'or (30) |
| `/conseils/mise-en-page-livre` | mise en page livre (320) | — |
| `/conseils/autoedition-ou-tirage-prive` | autoédition (590) | faire éditer son livre (50), publier ses mémoires (10) |
| `/conseils/relier-un-livre` | reliure livre (1 300) | faire relier un livre (140) |

## Mots-clés réservés (aucune page ne les cible aujourd'hui)

- livre de vie (260), livre de famille (320) : écartés le 23/12/2026, les requêtes proches sont des titres de romans
- autobiographie exemple (320) : écarté, recherche scolaire
- biographie d'un proche disparu, parent qui perd la mémoire : seulement si Delphine accepte ces projets
- biographie hospitalière (880) : seulement si Delphine propose ce service
- hagiographie (9 900), autofiction (4 400), saga familiale (320) : recherches scolaires ou titres de romans
- devenir biographe (70), formation biographe (110) : attire des consœurs, non des clients
- passeur de mémoire (210) : noms d'associations
- autres villes : pas de page par ville (pages satellites, contraires aux règles antispam de Google)

## Saisonnalité (Google Trends)

« biographe » est stable toute l'année, avec des pointes en novembre et fin août. « autobiographie » suit
le calendrier scolaire (rentrée, révisions) : trafic peu qualifié, à capter par l'article de définitions seulement.

## Maillage interne

Chaque page se termine par un bloc « À lire aussi » (`components/RelatedLinks.tsx`) dont les liens
portent le mot-clé principal de la page cible. Garder ce principe pour les futurs articles :
un article qui parle de prix renvoie vers `/tarif-biographe` avec « tarif d'un écrivain biographe », etc.

Les articles sont répartis en rubriques (`ARTICLE_GROUPS`). `components/ArticleList.tsx` relie chaque article
à tous ceux de sa rubrique, et quatre pages principales listent la rubrique qui leur correspond.
La carte des pages mères et filles est dans `docs/cocons.json`.

Contrôle automatique : `npm run build && npm run check:seo` (canoniques, titres uniques, liens cassés,
au moins 3 pages entrantes par page).

# Carte des mots-clés — un mot-clé principal par page

Règle : une requête = une seule page. Avant de créer une page ou un article, vérifier ici que son mot-clé n'est pas déjà pris.
Sources : Search Console (déc. 2026) et suggestions Google.

| Page | Mot-clé principal | Variantes autorisées sur la page |
|---|---|---|
| `/` | biographe familiale (Versailles) | écrivain biographe privé, région parisienne |
| `/qui-suis-je` | Delphine de Lapeyrière | parcours, formation Plume Académie |
| `/pour-quoi-faire` | pourquoi écrire sa biographie | pourquoi écrire sa vie |
| `/pour-qui` | offrir une biographie | biographie cadeau, parents, grands-parents |
| `/comment` | faire écrire sa biographie | déroulement, entretiens, étapes |
| `/combien` | tarif écrivain biographe | tarif biographe, tarif horaire, prix d'une biographie |
| `/avis` | avis biographe | témoignages |
| `/contact` | (marque, navigation) | — |
| `/conseils` | (hub des articles) | conseils écrire, transmettre son histoire |
| `/conseils/questions-a-poser-a-ses-grands-parents` | questions à poser à ses grands-parents | souvenirs, entretien |
| `/conseils/ecrire-sa-biographie` | écrire sa biographie | seul ou avec un biographe, par où commencer |

## Mots-clés réservés (aucune page ne les cible aujourd'hui)

**Blog (articles écrits par Delphine)**
- écrire ses mémoires / transmettre son histoire
- récit de vie (exemples, livre)
- comment écrire la biographie de quelqu'un
- biographie familiale exemple

**Pages locales (lot 4)**
- biographe Yvelines
- écrivain biographe Paris

## Maillage interne

Chaque page se termine par un bloc « À lire aussi » (`components/RelatedLinks.tsx`) dont les liens
portent le mot-clé principal de la page cible. Garder ce principe pour les futurs articles :
un article qui parle de prix renvoie vers `/combien` avec « tarif d'un écrivain biographe », etc.

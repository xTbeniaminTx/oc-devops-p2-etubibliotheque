# Plan de tests

Objectif : vérifier le fonctionnement nominal de l'application, du back-end jusqu'aux parcours utilisateur, avec au moins 80 % de couverture sur chaque partie.

## Principes

- Pyramide des tests : beaucoup de tests unitaires (rapides, une seule pièce), moins de tests d'intégration (plusieurs pièces ensemble, vraie base), quelques tests E2E (parcours complets dans le navigateur).
- Ordre : du plus simple au plus complexe, dans chaque partie.
- Un test = un cas précis, écrit en trois temps : GIVEN (situation), WHEN (action), THEN (résultat attendu).
- Cas nominaux : on vérifie que chaque fonctionnalité fait ce qui est attendu. Les cas d'erreur ne sont pas dans le périmètre, sauf ceux des tests fournis, conservés.
- Tests indépendants : chaque test prépare ses données et ne dépend pas du précédent.

## Outils et rapports

| Partie | Outils | Commande | Rapport |
|---|---|---|---|
| Back-end | JUnit 5, Mockito, MockMvc, Testcontainers (MySQL 9.7) | `./mvnw test` dans `back/` | `back/target/site/jacoco/index.html` |
| Front-end | Jest | `npm test` dans `front/` | `front/coverage/index.html` et tableau dans le terminal |
| E2E | Cypress, appels d'API simulés avec `cy.intercept` | à définir | à définir |

Seuil : 80 % minimum de couverture des lignes, vérifié automatiquement à chaque lancement des tests.

## Back-end : tests unitaires

Les dépendances (repository, encodeur, service JWT) sont remplacées par des doublures Mockito.

| N° | Classe | Cas | Entrée | Sortie attendue |
|---|---|---|---|---|
| BU1 | `JwtService` | générer un token | un agent `login` | un token non vide |
| BU2 | `JwtService` | lire un token | le token généré en BU1 | `login` |
| BU3 | `CustomUserDetailService` | charger un agent | `login` existant | un `UserDetails` avec le login `login` |
| BU4 | `StudentService` | lister | 2 étudiants en base | une liste de 2 étudiants |
| BU5 | `StudentService` | consulter | id 1 existant | l'étudiant 1 |
| BU6 | `StudentService` | ajouter | prénom, nom, email libre | l'étudiant enregistré, avec son id |
| BU7 | `StudentService` | modifier | id 1, nouveau nom | l'étudiant 1 avec le nouveau nom |
| BU8 | `StudentService` | supprimer | id 1 existant | suppression demandée au repository |
| BU9 | `UserService` | se connecter | login et mot de passe corrects | un token |
| BU10 | `User` | compte d'un agent | un agent neuf | compte actif, aucun rôle |
| BU11 | `StudentService` | ajouter, email déjà pris | email existant | `IllegalArgumentException` |

Fournis et conservés (`UserServiceTest`) : inscription réussie, inscription d'un utilisateur `null`, inscription d'un login déjà pris.

## Back-end : tests d'intégration

Modèle : `UserControllerTest`. Application démarrée en entier, vraie base MySQL 9.7 dans Docker, requêtes envoyées avec MockMvc.

| N° | Route | Cas | Entrée | Sortie attendue |
|---|---|---|---|---|
| BI1 | `POST /api/login` | se connecter | agent inscrit, bon mot de passe | 200 et un token |
| BI2 | `GET /api/students` | lister | token valide, 2 étudiants en base | 200 et 2 étudiants |
| BI3 | `POST /api/students` | ajouter | token valide, étudiant valide | 201 et l'étudiant avec son id |
| BI4 | `GET /api/students/{id}` | consulter | token valide, id existant | 200 et l'étudiant |
| BI5 | `PUT /api/students/{id}` | modifier | token valide, id existant, nouveau nom | 200 et l'étudiant modifié |
| BI6 | `DELETE /api/students/{id}` | supprimer | token valide, id existant | 204, l'étudiant n'est plus en base |
| BI7 | `GET /api/students/{id}` | consulter un id inexistant | token valide, id 999 | 404 |

Fournis et conservés (`UserControllerTest`) : inscription réussie (201), inscription sans données (400), inscription d'un login déjà pris (400).

## Front-end : tests unitaires (Jest)

Les appels HTTP sont simulés avec `HttpTestingController` : aucun appel réseau pendant les tests.

| N° | Élément | Cas | Entrée | Sortie attendue |
|---|---|---|---|---|
| FU1 | `UserService` | inscrire | un agent | `POST /api/register` avec l'agent |
| FU2 | `UserService` | se connecter | login et mot de passe | `POST /api/login`, token rangé dans le `sessionStorage` |
| FU3 | `UserService` | savoir si connecté | un token dans le `sessionStorage` | `isLoggedIn()` vaut `true` |
| FU4 | `StudentService` | lister | aucune | `GET /api/students` |
| FU5 | `StudentService` | consulter | id 1 | `GET /api/students/1` |
| FU6 | `StudentService` | ajouter | un étudiant | `POST /api/students` avec l'étudiant |
| FU7 | `StudentService` | modifier | id 1, un étudiant | `PUT /api/students/1` avec l'étudiant |
| FU8 | `StudentService` | supprimer | id 1 | `DELETE /api/students/1` |
| FU9 | `authInterceptor` | ajouter le token | un token rangé | en-tête `Authorization: Bearer <token>` |
| FU10 | `authGuard` | laisser passer | agent connecté | accès autorisé |
| FU11 | `LoginComponent` | se connecter | formulaire rempli | `login()` appelé, redirection vers `/students` |
| FU12 | `RegisterComponent` | s'inscrire | formulaire rempli | `register()` appelé avec les 4 champs |
| FU13 | `StudentsComponent` | afficher la liste | 2 étudiants renvoyés | 2 lignes dans le tableau |
| FU14 | `StudentsComponent` | supprimer | suppression confirmée | `delete()` appelé, liste rechargée |
| FU15 | `StudentFormComponent` | ajouter | `/students/new`, formulaire rempli | `create()` appelé, redirection vers `/students` |
| FU16 | `StudentFormComponent` | modifier | `/students/1/edit` | formulaire pré-rempli, `update()` appelé, redirection |
| FU17 | `StudentDetailComponent` | afficher le détail | `/students/1` | prénom, nom et email affichés |
| FU18 | `RegisterComponent` | réinitialiser | formulaire rempli | champs vidés |

## E2E (Cypress)

Les appels au back-end sont simulés avec `cy.intercept` : les tests ne dépendent ni de la base ni du back démarré. On commence par les formulaires simples.

| N° | Parcours | Étapes | Résultat attendu |
|---|---|---|---|
| E1 | inscription | remplir le formulaire, valider | message de confirmation |
| E2 | connexion | remplir login et mot de passe, valider | page de la liste des étudiants |
| E3 | accès protégé | ouvrir `/students` sans être connecté | retour à la page de connexion |
| E4 | liste | connecté, ouvrir `/students` | les étudiants simulés sont affichés |
| E5 | ajout | cliquer sur Ajouter, remplir, enregistrer | retour à la liste |
| E6 | détail | cliquer sur Détail | prénom, nom et email affichés |
| E7 | modification | cliquer sur Modifier, changer le nom, enregistrer | retour à la liste |
| E8 | suppression | cliquer sur Supprimer, confirmer | l'étudiant disparaît de la liste |

## Couverture de départ

Mesurée avant l'écriture des nouveaux tests :

| Partie | Tests | Couverture (Total du rapport) |
|---|---|---|
| Back-end | 6 | 39 % |
| Front-end | 10 | 73 % |
| E2E | 0 | 0 % |

## Couverture obtenue

Ligne Total du rapport, après `./mvnw clean test` pour le back, `npm test` pour le front et `npm run e2e:coverage` pour les tests E2E :

| Partie | Tests | Couverture (Total du rapport) |
|---|---|---|
| Back-end | 24 | 88 % |
| Front-end | 28 | 93 % |
| E2E | 8 | 91 % |

BU10, BU11 et BI7 ont été ajoutés après les cas nominaux, pour couvrir des méthodes que ces derniers ne déclenchaient pas. De même pour FU18 côté front.

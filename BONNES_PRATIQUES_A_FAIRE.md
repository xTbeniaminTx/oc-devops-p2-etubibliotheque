# Bonnes pratiques à mettre en place

Améliorations repérées, non demandées par l'énoncé, prévues pour une prochaine version.

## Sécurité

- Token JWT dans un cookie `HttpOnly` plutôt que dans le `sessionStorage`.
- Mauvais identifiants : répondre 401 au lieu de 400.
- Formulaire register : masquer le mot de passe (`type="password"`).
- Règles de longueur et de complexité du mot de passe.
- Port MySQL limité à la machine locale dans `compose.yaml`.
- Mise à jour des dépendances vulnérables signalées par GitHub.

## Front-end

- Register : vider le formulaire et rediriger vers le login après succès.
- Bundle initial à 628 kB pour un seuil de 500 kB : à réduire.
- En-tête commun : logo qui ramène à l'accueil, menu de navigation, nom de l'agent connecté.
- Guard : vérifier aussi la date d'expiration du token, pas seulement sa présence.
- Bouton de déconnexion qui efface le token et renvoie au login.
- Token expiré : sur une réponse 401, effacer le token et renvoyer au login.
- Icône et titre de l'onglet propres à l'application : aujourd'hui, logo Angular et titre "EtudiantFrontend" générés par défaut.

## Parcours utilisateur

- Page d'accueil qui présente l'application et mène à la connexion ou à l'inscription : aujourd'hui, la racine du site affiche une page blanche.
- Page 404 pour une adresse inconnue : aujourd'hui, page blanche aussi.
- Profil de l'agent : consulter et modifier ses informations, changer son mot de passe.
- Après la connexion, retour à la page demandée au départ plutôt qu'à la liste.
- Messages de succès discrets après un ajout, une modification ou une suppression, à la place des `alert` du navigateur.
- Recherche, tri et pagination dans la liste des étudiants.

## Design et accessibilité

- Une seule bibliothèque d'interface : aujourd'hui, Angular Material et Bootstrap 4 sont mélangés, Bootstrap est chargé depuis un CDN et n'est plus maintenu depuis janvier 2023.
- Charte graphique commune : couleurs, logo, typographie.
- Affichage adapté au mobile.
- Accessibilité : libellés reliés aux champs (aujourd'hui, les `<label>` n'ont pas d'attribut `for`), contrastes suffisants, navigation au clavier.

## Livraison et maintenance

- Chaîne CI/CD (GitHub Actions ou GitLab CI) : build, tests et contrôle de couverture à chaque modification, puis déploiement automatique une fois la branche principale au vert.
- Plan de mise à jour des technologies : versions suivies, dates de fin de support surveillées, montées de version planifiées avant la fin du support. Aujourd'hui, Angular 19 et Spring Boot 3.5 ne reçoivent plus de correctifs depuis mi-2026.
- Mises à jour des dépendances proposées automatiquement (Dependabot ou Renovate), validées par la CI. Aujourd'hui, GitHub signale 183 vulnérabilités connues dans les dépendances, dont 9 critiques.
- README : décrire la cible de production (hébergement, conteneurs, base, configuration) à côté de la stack de développement, déjà décrite.
- Supervision en production : métriques exposées par l'application (Actuator et Micrometer côté Spring Boot), collectées par Prometheus, tableaux de bord Grafana et alertes sur les erreurs, les temps de réponse et la disponibilité. Actuator est déjà présent dans le back.

## Travail en équipe

- Formateur de code commun (Prettier, `.editorconfig`) pour que les diffs ne contiennent que de vrais changements.

## Back-end

- Remplacer le code déprécié de `DaoAuthenticationProvider` dans `SpringSecurityConfig` (avertissement à la compilation et au démarrage).
- Email d'étudiant déjà pris : répondre 409 (conflit) au lieu de 400.
- Pas de code mort : un gestionnaire d'erreur que l'application ne déclenche jamais est relié au code ou retiré.

## Tests

- Lancer les tests et le contrôle de couverture à chaque push dans une CI, pas seulement sur le poste du développeur.
- Tests unitaires sans démarrer Spring (`MockitoExtension` plutôt que `SpringExtension`) : plus rapides et mieux isolés.
- Seuil de couverture aussi sur les branches, pas seulement sur les lignes : chaque chemin d'un `if` doit être testé.
- Mesurer la couverture de tous les fichiers du code, pas seulement ceux chargés par un test (`collectCoverageFrom` avec Jest).
- Vérifier qu'une doublure de test est bien appelée : une doublure mal déclarée laisse passer le test sans rien tester.

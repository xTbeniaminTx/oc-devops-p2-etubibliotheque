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
- Menu de navigation entre les écrans.
- Guard : vérifier aussi la date d'expiration du token, pas seulement sa présence.
- Bouton de déconnexion qui efface le token et renvoie au login.
- Token expiré : sur une réponse 401, effacer le token et renvoyer au login.
- Icône et titre de l'onglet propres à l'application, à la place de ceux générés par défaut par le framework.

## Livraison et maintenance

- Chaîne CI/CD (GitHub Actions ou GitLab CI) : build, tests et contrôle de couverture à chaque modification, puis déploiement automatique une fois la branche principale au vert.
- Plan de mise à jour des technologies : versions suivies, dates de fin de support surveillées, montées de version planifiées avant la fin du support.
- Mises à jour des dépendances proposées automatiquement (Dependabot ou Renovate), validées par la CI.
- README : décrire la cible de production (hébergement, conteneurs, base, configuration) à côté de la stack de développement.
- Supervision en production : métriques exposées par l'application (Actuator et Micrometer côté Spring Boot), collectées par Prometheus, tableaux de bord Grafana et alertes sur les erreurs, les temps de réponse et la disponibilité.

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

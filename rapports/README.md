# Rapports de tests et de couverture

Rapports générés le 6 décembre 2026 à partir de la branche `main`.

## Synthèse

| Tests | Outil | Nombre de tests | Résultat | Couverture | Seuil |
|---|---|---|---|---|---|
| Back-end, unitaires et intégration | JUnit, Mockito, JaCoCo | 24 | 24 au vert | 88 % | 80 % |
| Front-end, unitaires | Jest | 28 | 28 au vert | 93 % | 80 % |
| E2E | Cypress, nyc | 8 | 8 au vert | 91 % | 80 % |

Couverture lue dans chaque rapport :
- back-end : ligne Total du rapport JaCoCo, colonne des instructions ;
- front-end et E2E : ligne All files, colonne Statements.

Le seuil de 80 % est contrôlé à chaque lancement : la commande échoue si la couverture passe en dessous.

## Rapports de couverture

À ouvrir dans un navigateur, après avoir cloné le dépôt (sur le site de GitHub, seul le code HTML s'affiche) :

- [`couverture-back/index.html`](couverture-back/index.html)
- [`couverture-front/index.html`](couverture-front/index.html)
- [`couverture-e2e/index.html`](couverture-e2e/index.html)

## Résultats des tests

Captures du terminal à la fin de chaque lancement.

### Back-end

![Résultat des tests du back-end](captures/back-tests.png)

### Front-end

![Résultat des tests du front-end](captures/front-tests.png)

### E2E

![Résultat des tests E2E](captures/e2e-tests.png)

Les commandes pour relancer les tests et régénérer les rapports sont dans le [README du dépôt](../README.md#lancer-les-tests).
Le détail des cas testés est dans [`PLAN_DE_TESTS.md`](../PLAN_DE_TESTS.md).

import { defineConfig } from 'cypress';
import codeCoverageTask from '@cypress/code-coverage/task';

export default defineConfig({
  e2e: {
    // le front doit tourner (npm start), le back non : l'api est simulée avec cy.intercept
    baseUrl: 'http://localhost:4200',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    // couverture relevée seulement avec npm run e2e:coverage (front instrumenté sur le port 4201)
    env: { coverage: false },
    // fusionne les compteurs de chaque test et écrit le rapport de couverture
    setupNodeEvents(on, config) {
      codeCoverageTask(on, config);
      return config;
    },
  },
  // pas de vidéo, une capture seulement quand un test échoue
  video: false,
  screenshotOnRunFailure: true,
});

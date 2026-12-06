import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // le front doit tourner (npm start), le back non : l'api est simulée avec cy.intercept
    baseUrl: 'http://localhost:4200',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
  },
  // pas de vidéo, une capture seulement quand un test échoue
  video: false,
  screenshotOnRunFailure: true,
});

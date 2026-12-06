// E3 : sans être connecté, la liste des étudiants renvoie à la page de connexion
describe('Accès protégé', () => {
  it('should redirect to the login page when not logged in', () => {
    // WHEN : aucun token dans le sessionStorage
    cy.visit('/students');

    // THEN : le guard renvoie vers /login
    cy.url().should('include', '/login');
    cy.contains('button', 'Se connecter').should('be.visible');
  });
});

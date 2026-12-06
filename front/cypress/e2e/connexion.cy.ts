// E2 : connexion, l'agent arrive sur la liste des étudiants
describe('Connexion', () => {
  it('should log in and show the students page', () => {
    // GIVEN : l'api est simulée, le back renvoie le token en texte brut
    cy.intercept('POST', '/api/login', { body: 'fake-token' }).as('login');
    cy.intercept('GET', '/api/students', { body: [] });

    // WHEN
    cy.visit('/login');
    cy.get('input[formControlName="login"]').type('jdupont');
    cy.get('input[formControlName="password"]').type('secret');
    cy.contains('button', 'Se connecter').click();

    // THEN
    cy.wait('@login').its('request.body').should('deep.equal', { login: 'jdupont', password: 'secret' });
    cy.url().should('include', '/students');
    cy.window().its('sessionStorage').invoke('getItem', 'token').should('equal', 'fake-token');
  });
});

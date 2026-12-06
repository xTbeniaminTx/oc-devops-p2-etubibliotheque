// E1 : inscription d'un agent, message de confirmation
describe('Inscription', () => {
  it('should register the agent and show a confirmation', () => {
    // GIVEN : l'api est simulée, l'alerte est espionnée
    cy.intercept('POST', '/api/register', { statusCode: 201, body: {} }).as('register');
    const alert = cy.stub().as('alert');
    cy.on('window:alert', alert);

    // WHEN
    cy.visit('/register');
    cy.get('input[formControlName="firstName"]').type('Jean');
    cy.get('input[formControlName="lastName"]').type('Dupont');
    cy.get('input[formControlName="login"]').type('jdupont');
    cy.get('input[formControlName="password"]').type('secret');
    cy.contains('button', 'Register').click();

    // THEN
    cy.wait('@register').its('request.body').should('deep.equal', {
      firstName: 'Jean', lastName: 'Dupont', login: 'jdupont', password: 'secret'
    });
    cy.get('@alert').should('have.been.calledWith', 'SUCCESS!! :-)');
  });
});

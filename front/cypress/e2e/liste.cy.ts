// E4 : agent connecté, la liste des étudiants est affichée
describe('Liste des étudiants', () => {
  it('should display the students', () => {
    // GIVEN : l'api renvoie 2 étudiants
    cy.intercept('GET', '/api/students', {
      body: [
        { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' },
        { id: 2, firstName: 'Louis', lastName: 'Pasteur', email: 'louis.pasteur@test.fr' },
      ]
    }).as('list');

    // WHEN : un token est rangé avant le chargement de la page, l'agent est connecté
    cy.visit('/students', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('token', 'fake-token');
      },
    });

    // THEN : le token part dans l'en-tête et les 2 étudiants sont affichés
    cy.wait('@list').its('request.headers.authorization').should('equal', 'Bearer fake-token');
    cy.get('tbody tr').should('have.length', 2);
    cy.contains('td', 'Curie').should('be.visible');
    cy.contains('td', 'Pasteur').should('be.visible');
  });
});

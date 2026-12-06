// E5 : ajout d'un étudiant depuis la liste, retour à la liste
describe('Ajout d\'un étudiant', () => {
  it('should add a student and go back to the list', () => {
    // GIVEN : liste vide au départ
    const student = { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };
    cy.intercept('GET', '/api/students', { body: [] });
    cy.intercept('POST', '/api/students', { statusCode: 201, body: student }).as('create');
    cy.visit('/students', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('token', 'fake-token');
      },
    });

    // WHEN
    cy.contains('a', 'Ajouter un étudiant').click();
    cy.url().should('include', '/students/new');
    cy.get('input[formControlName="firstName"]').type('Marie');
    cy.get('input[formControlName="lastName"]').type('Curie');
    cy.get('input[formControlName="email"]').type('marie.curie@test.fr');
    // après l'ajout, la liste rechargée contient le nouvel étudiant
    cy.intercept('GET', '/api/students', { body: [student] });
    cy.contains('button', 'Enregistrer').click();

    // THEN
    cy.wait('@create').its('request.body').should('deep.equal', {
      firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr'
    });
    cy.url().should('match', /\/students$/);
    cy.contains('td', 'Curie').should('be.visible');
  });
});

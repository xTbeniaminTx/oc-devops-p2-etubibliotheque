// E7 : modification du nom d'un étudiant, retour à la liste
describe('Modification d\'un étudiant', () => {
  it('should update the student and go back to the list', () => {
    // GIVEN
    const student = { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };
    const updated = { ...student, lastName: 'Sklodowska' };
    cy.intercept('GET', '/api/students', { body: [student] });
    cy.intercept('GET', '/api/students/1', { body: student });
    cy.intercept('PUT', '/api/students/1', { body: updated }).as('update');
    cy.visit('/students', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('token', 'fake-token');
      },
    });

    // WHEN : le formulaire s'ouvre pré-rempli, on change le nom
    cy.contains('a', 'Modifier').click();
    cy.url().should('include', '/students/1/edit');
    cy.get('input[formControlName="lastName"]').should('have.value', 'Curie').clear().type('Sklodowska');
    cy.intercept('GET', '/api/students', { body: [updated] });
    cy.contains('button', 'Enregistrer').click();

    // THEN
    cy.wait('@update').its('request.body').should('deep.equal', {
      firstName: 'Marie', lastName: 'Sklodowska', email: 'marie.curie@test.fr'
    });
    cy.url().should('match', /\/students$/);
    cy.contains('td', 'Sklodowska').should('be.visible');
  });
});

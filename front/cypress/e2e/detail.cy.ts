// E6 : depuis la liste, le bouton Détail affiche la fiche de l'étudiant
describe('Détail d\'un étudiant', () => {
  it('should display the student details', () => {
    // GIVEN
    const student = { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };
    cy.intercept('GET', '/api/students', { body: [student] });
    cy.intercept('GET', '/api/students/1', { body: student });
    cy.visit('/students', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('token', 'fake-token');
      },
    });

    // WHEN
    cy.contains('a', 'Détail').click();

    // THEN
    cy.url().should('include', '/students/1');
    cy.contains('Marie').should('be.visible');
    cy.contains('Curie').should('be.visible');
    cy.contains('marie.curie@test.fr').should('be.visible');
  });
});

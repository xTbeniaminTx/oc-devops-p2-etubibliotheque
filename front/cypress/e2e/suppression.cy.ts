// E8 : suppression confirmée, l'étudiant disparaît de la liste
describe('Suppression d\'un étudiant', () => {
  it('should delete the student from the list', () => {
    // GIVEN : 2 étudiants
    const marie = { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };
    const louis = { id: 2, firstName: 'Louis', lastName: 'Pasteur', email: 'louis.pasteur@test.fr' };
    cy.intercept('GET', '/api/students', { body: [marie, louis] });
    cy.intercept('DELETE', '/api/students/1', { statusCode: 204 }).as('delete');
    cy.visit('/students', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('token', 'fake-token');
      },
    });
    cy.get('tbody tr').should('have.length', 2);

    // WHEN : l'agent confirme la suppression de Marie Curie
    cy.on('window:confirm', () => true);
    cy.intercept('GET', '/api/students', { body: [louis] });
    cy.contains('tr', 'Curie').contains('button', 'Supprimer').click();

    // THEN
    cy.wait('@delete');
    cy.get('tbody tr').should('have.length', 1);
    cy.contains('td', 'Curie').should('not.exist');
  });
});

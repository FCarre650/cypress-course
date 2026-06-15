/// <reference types="cypress" />

describe('Caesar Cypher', () => {
    beforeEach(() => {
        cy.visit('../../app/caesar/index.html');
    });

    it('should display the cypher result', () => {
        cy.dataCy('key')
            .type('6');
        cy.dataCy('text')
            .type('Hello World!');
        cy.dataCy('cypher').click();
        cy.dataCy('result').should('have.text', 'Nkrru Cuxrj!');
    });
});
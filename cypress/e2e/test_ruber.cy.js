describe('Ing. Software:  Automatización de pruebas ', () => {

    beforeEach(() => {
        cy.visit('index.html');
    });

    it('Flujo completo: Llenar y enviar formulario', () => {

        cy.get('input[name="nombre"]').type('Ruber');

        cy.get('input[name="email"]').type('ruber@gmail.com');

        cy.get('#mensaje').type('Hola, esta es una prueba de automatización - Ruber.');

        cy.get('[data-cy="boton-enviar"]').click();

        cy.get('.alerta-exito')
            .should('be.visible')
            .and('contain', 'Gracias por contactarnos');
    });
});
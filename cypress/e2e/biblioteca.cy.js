// Recorridos de un usuario por la app real (datos del backend mock con MSW)

describe('Lecturas para Todos · E2E', () => {
  it('1. Entra directo al inicio y muestra el resumen de préstamos (GraphQL)', () => {
    cy.visit('/');
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.contains('Títulos en el catálogo').parent().should('contain', '40');
    cy.contains('Copias prestadas').parent().should('contain', '34');
    cy.contains('Copias disponibles').parent().should('contain', '62');
    cy.contains('Préstamos atrasados').parent().should('contain', '9');

    cy.contains('a', 'Libros por género').click();
    cy.url().should('include', '/libros');
  });

  it('2. Filtra los libros por género (máximo 10) y muestra copias y usuarios', () => {
    cy.visit('/libros');
    cy.contains('Novela: mostrando 10 de 12 libros').should('be.visible');
    cy.get('article').should('have.length', 10);

    cy.get('article[aria-label="La casa de los espíritus"]').within(() => {
      cy.contains('Isabel Allende');
      cy.contains('978-956-');
      cy.contains('1 prestada');
      cy.contains('1 disponible');
      cy.contains('a', 'Camila Rojas');
    });

    cy.contains('button', 'Fantasía').click().should('have.attr', 'aria-pressed', 'true');
    cy.contains('Fantasía: mostrando 8 de 8 libros').should('be.visible');
    cy.get('article[aria-label="El Hobbit"]').within(() => {
      cy.contains('Sin copias');
      cy.contains('3 prestadas');
      cy.get('a').should('have.length', 3);
    });

    cy.contains('button', 'Ciencia ficción').click();
    cy.contains('Ciencia ficción: mostrando 7 de 7 libros').should('be.visible');
    cy.contains('button', 'Misterio').click();
    cy.contains('Misterio: mostrando 7 de 7 libros').should('be.visible');
    cy.contains('button', 'Infantil').click();
    cy.contains('Infantil: mostrando 6 de 6 libros').should('be.visible');
  });

  it('3. Desde un libro prestado llega al detalle del usuario con sus fechas', () => {
    cy.visit('/libros');
    cy.get('article[aria-label="La casa de los espíritus"]').contains('a', 'Camila Rojas').click();

    cy.url().should('include', '/usuarios/u1');
    cy.contains('h1', 'Camila Rojas').should('be.visible');
    cy.contains('4 en préstamo');
    cy.get('table').first().within(() => {
      cy.get('tbody tr').should('have.length', 4);
      cy.contains('tr', 'La casa de los espíritus').should('contain', 'Atrasado').and('contain', 'dic');
    });
  });

  it('4. Lista los usuarios con sus libros, busca y abre el historial', () => {
    cy.visit('/');
    cy.get('nav').contains('Usuarios').click();
    cy.get('ul[aria-label="Lista de usuarios"] > li').should('have.length', 10);
    cy.contains('li', 'Benjamín Soto').should('contain', '4 en préstamo').and('contain', 'Rayuela');

    cy.get('input[type="search"]').type('gonzalez');
    cy.get('ul[aria-label="Lista de usuarios"] > li').should('have.length', 1);
    cy.contains('a', 'Ver préstamos de Matías González').click();

    cy.contains('h1', 'Matías González').should('be.visible');
    cy.contains('h2', 'Historial de préstamos').should('be.visible');
    cy.contains('5 devueltos');

    cy.contains('nav a', 'Usuarios').click();
    cy.get('input[type="search"]').clear().type('nadie');
    cy.contains('No encontramos usuarios').should('be.visible');
  });

  it('5. Muestra mensajes claros para un usuario o una página que no existen', () => {
    cy.visit('/usuarios/u99');
    cy.contains('Usuario no encontrado').should('be.visible');
    cy.contains('El usuario "u99" no existe.').should('be.visible');

    cy.visit('/estante-perdido');
    cy.contains('Página no encontrada').should('be.visible');
    cy.contains('a', 'Ir al inicio').click();
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
  });

  it('6. Se adapta a la pantalla de un celular', () => {
    cy.viewport('iphone-x');
    cy.visit('/libros');
    cy.get('nav[aria-label="Menú principal"]').should('be.visible');
    cy.contains('Novela: mostrando 10 de 12 libros').should('be.visible');
    cy.get('article').first().invoke('outerWidth').should('be.lessThan', 400);
  });
});

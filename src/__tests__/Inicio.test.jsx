import { screen } from '@testing-library/react';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizarEnRuta } from '../test/renderizar';

describe('Página Inicio', () => {
  test('muestra el resumen de la biblioteca (GraphQL)', async () => {
    renderizarEnRuta('/');

    expect(await screen.findByText('Títulos en el catálogo')).toBeInTheDocument();
    expect(screen.getByText('96')).toBeInTheDocument();
    expect(screen.getByText('34')).toBeInTheDocument();
    expect(screen.getByText('62')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Libros por género/ })).toHaveAttribute('href', '/libros');
    expect(screen.getByRole('link', { name: /Usuarios y sus préstamos/ })).toHaveAttribute('href', '/usuarios');
  });

  test('si falla el resumen permite reintentar', async () => {
    server.use(graphql.query('ResumenBiblioteca', () => HttpResponse.json({ errors: [{ message: 'Sin servicio' }] })));
    const { usuario } = renderizarEnRuta('/');

    expect(await screen.findByRole('alert')).toHaveTextContent('Sin servicio');
    server.resetHandlers();
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByText('Títulos en el catálogo')).toBeInTheDocument();
  });
});

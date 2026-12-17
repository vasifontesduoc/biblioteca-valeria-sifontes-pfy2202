import { screen, within } from '@testing-library/react';
import { http, graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizarEnRuta } from '../test/renderizar';

const tarjeta = (titulo) => screen.getByRole('article', { name: titulo });

async function abrirLibros() {
  const resultado = renderizarEnRuta('/libros');
  await screen.findByText('Novela: mostrando 10 de 12 libros');
  await screen.findAllByText(/disponibles?$/);
  return resultado;
}

describe('Página Libros (Redux + REST + GraphQL)', () => {
  test('muestra el primer género con máximo 10 libros', async () => {
    const { store } = await abrirLibros();

    expect(screen.getByRole('button', { name: /Novela/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(10);
    expect(screen.queryByRole('article', { name: 'Don Quijote de la Mancha' })).not.toBeInTheDocument();
    expect(store.getState().catalogo.generoSeleccionado).toBe('novela');
  });

  test('cada libro muestra copias prestadas, disponibles y quién las tiene', async () => {
    await abrirLibros();

    const casa = tarjeta('La casa de los espíritus');
    expect(within(casa).getByText('Isabel Allende')).toBeInTheDocument();
    expect(within(casa).getByText('1 prestada')).toBeInTheDocument();
    expect(within(casa).getByText('1 disponible')).toBeInTheDocument();
    expect(within(casa).getByRole('link', { name: 'Camila Rojas' })).toBeInTheDocument();

    const pedro = tarjeta('Pedro Páramo');
    expect(within(pedro).getByText('Todas las copias están en la biblioteca.')).toBeInTheDocument();
  });

  test('filtrar por otro género actualiza la lista', async () => {
    const { usuario, store } = await abrirLibros();

    await usuario.click(screen.getByRole('button', { name: /Fantasía/ }));

    expect(await screen.findByText('Fantasía: mostrando 8 de 8 libros')).toBeInTheDocument();
    expect(store.getState().catalogo.generoSeleccionado).toBe('fantasia');
    const hobbit = await screen.findByRole('article', { name: 'El Hobbit' });
    expect(await within(hobbit).findByText('Sin copias')).toBeInTheDocument();
    expect(within(hobbit).getAllByRole('link')).toHaveLength(3);
  });

  test('desde un préstamo se puede ir al detalle del usuario', async () => {
    const { usuario } = await abrirLibros();

    await usuario.click(within(tarjeta('La casa de los espíritus')).getByRole('link', { name: 'Camila Rojas' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
  });

  test('si fallan los géneros permite reintentar', async () => {
    server.use(http.get('/api/generos', () => new HttpResponse(null, { status: 500 })));
    const { usuario } = renderizarEnRuta('/libros');

    expect(await screen.findByRole('alert')).toHaveTextContent('(500)');
    server.resetHandlers();
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByText('Novela: mostrando 10 de 12 libros')).toBeInTheDocument();
  });

  test('si fallan los libros permite reintentar', async () => {
    server.use(http.get('/api/libros', () => HttpResponse.json({ mensaje: 'Catálogo en mantención' }, { status: 503 })));
    const { usuario } = renderizarEnRuta('/libros');

    expect(await screen.findByRole('alert')).toHaveTextContent('Catálogo en mantención');
    server.resetHandlers();
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByText('Novela: mostrando 10 de 12 libros')).toBeInTheDocument();
  });

  test('si fallan los préstamos (GraphQL) igual muestra los libros y permite reintentar', async () => {
    server.use(graphql.query('PrestamosDeLibros', () => HttpResponse.json({ errors: [{ message: 'Préstamos caídos' }] })));
    const { usuario } = renderizarEnRuta('/libros');

    expect(await screen.findByText('Préstamos caídos')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(10);
    expect(screen.getAllByText('No se pudieron consultar los préstamos.')).toHaveLength(10);
    server.resetHandlers();
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await within(await screen.findByRole('article', { name: 'La casa de los espíritus' })).findByText('1 prestada')).toBeInTheDocument();
  });
});

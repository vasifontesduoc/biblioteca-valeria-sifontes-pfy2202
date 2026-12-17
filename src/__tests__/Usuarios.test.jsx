import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizarEnRuta } from '../test/renderizar';

async function abrirUsuarios() {
  const resultado = renderizarEnRuta('/usuarios');
  await screen.findByRole('list', { name: 'Lista de usuarios' });
  await screen.findAllByText(/en préstamo:/);
  return resultado;
}

describe('Página Usuarios', () => {
  test('lista los usuarios con los libros que tienen prestados', async () => {
    await abrirUsuarios();

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(10);
    const camila = items.find((li) => within(li).queryByRole('heading', { name: 'Camila Rojas' }));
    expect(within(camila).getByText(/4 en préstamo: .*El Hobbit/)).toBeInTheDocument();
  });

  test('busca por nombre sin importar tildes', async () => {
    const { usuario, store } = await abrirUsuarios();

    await usuario.type(screen.getByRole('searchbox', { name: 'Buscar usuarios' }), 'munoz');

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Fernanda Muñoz' })).toBeInTheDocument();
    expect(store.getState().usuarios.busqueda).toBe('munoz');
  });

  test('avisa si la búsqueda no encuentra a nadie', async () => {
    const { usuario } = await abrirUsuarios();

    await usuario.type(screen.getByRole('searchbox', { name: 'Buscar usuarios' }), 'zzz');

    expect(screen.getByText('No encontramos usuarios')).toBeInTheDocument();
  });

  test('lleva al detalle de un usuario', async () => {
    const { usuario } = await abrirUsuarios();

    await usuario.click(screen.getByRole('link', { name: /Ver préstamos de Josefa Contreras/ }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Josefa Contreras' })).toBeInTheDocument();
  });

  test('si falla la API REST permite reintentar', async () => {
    server.use(http.get('/api/usuarios', () => HttpResponse.error()));
    const { usuario } = renderizarEnRuta('/usuarios');

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar con el servidor');
    server.resetHandlers();
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('list', { name: 'Lista de usuarios' })).toBeInTheDocument();
  });
});

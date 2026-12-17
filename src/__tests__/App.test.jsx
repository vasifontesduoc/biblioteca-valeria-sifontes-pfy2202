import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { renderizarEnRuta } from '../test/renderizar';

describe('App y navegación', () => {
  test('entra directo a la página principal y navega con el menú', async () => {
    const usuario = userEvent.setup();
    render(<App />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Lecturas para Todos' })).toBeInTheDocument();
    await screen.findByText('Títulos en el catálogo');

    const menu = screen.getByRole('navigation', { name: 'Menú principal' });
    await usuario.click(screen.getByRole('link', { name: 'Libros' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Libros por género' })).toBeInTheDocument();
    expect(menu).toBeInTheDocument();
    await screen.findByText('Novela: mostrando 10 de 12 libros');
  });

  test('una ruta que no existe muestra la página 404', async () => {
    const { usuario } = renderizarEnRuta('/no-existe');

    expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Ir al inicio' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Lecturas para Todos' })).toBeInTheDocument();
    await screen.findByText('Títulos en el catálogo');
  });
});

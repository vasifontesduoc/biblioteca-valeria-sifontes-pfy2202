import { screen, within } from '@testing-library/react';
import { renderizarEnRuta } from '../test/renderizar';

describe('Página Detalle de usuario (GraphQL)', () => {
  test('muestra los libros prestados con sus fechas', async () => {
    renderizarEnRuta('/usuarios/u1');

    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByText('4 en préstamo')).toBeInTheDocument();
    expect(screen.getByText('1 atrasados')).toBeInTheDocument();

    const tabla = screen.getByRole('table', { name: 'Libros prestados actualmente' });
    expect(within(tabla).getAllByRole('row')).toHaveLength(5);
    expect(within(tabla).getByText('La casa de los espíritus')).toBeInTheDocument();
    expect(within(tabla).getByText('Isabel Allende')).toBeInTheDocument();
    expect(screen.queryByRole('table', { name: 'Historial de préstamos' })).not.toBeInTheDocument();
  });

  test('muestra el historial de libros devueltos', async () => {
    renderizarEnRuta('/usuarios/u2');

    const historial = await screen.findByRole('table', { name: 'Historial de préstamos' });
    expect(within(historial).getAllByRole('row')).toHaveLength(6);
    expect(screen.getByText('5 devueltos')).toBeInTheDocument();
  });

  test('un usuario que no existe muestra un error', async () => {
    renderizarEnRuta('/usuarios/u99');

    expect(await screen.findByRole('heading', { name: 'Usuario no encontrado' })).toBeInTheDocument();
    expect(screen.getByText('El usuario "u99" no existe.')).toBeInTheDocument();
  });
});

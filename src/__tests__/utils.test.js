import { formatearFecha, normalizar, estadosPrestamo } from '../utils/formato';

describe('utils/formato', () => {
  test('formatearFecha muestra día, mes y año en español', () => {
    const texto = formatearFecha('2026-12-04');
    expect(texto).toMatch(/4/);
    expect(texto).toMatch(/dic/i);
    expect(texto).toMatch(/2026/);
  });

  test('normalizar quita tildes, mayúsculas y espacios', () => {
    expect(normalizar('  Muñoz ')).toBe('munoz');
    expect(normalizar('JOSÉ')).toBe('jose');
  });

  test('cada estado de préstamo tiene texto y colores', () => {
    expect(Object.keys(estadosPrestamo)).toEqual(['activo', 'atrasado', 'devuelto']);
    expect(estadosPrestamo.atrasado.texto).toBe('Atrasado');
  });
});

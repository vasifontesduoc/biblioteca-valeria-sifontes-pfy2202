import { crearClienteApollo } from '../graphql/cliente';
import {
  RESUMEN_BIBLIOTECA,
  PRESTAMOS_DE_LIBROS,
  PRESTAMOS_ACTIVOS_POR_USUARIO,
  PRESTAMOS_DE_USUARIO,
  mensajeErrorGraphQL,
} from '../graphql/consultas';
import { libros } from '../mocks/datos';

const isbnDe = (titulo) => libros.find((l) => l.titulo === titulo).isbn;

describe('GraphQL (Apollo + MSW)', () => {
  test('ResumenBiblioteca calcula copias prestadas y disponibles', async () => {
    const { data } = await crearClienteApollo().query({ query: RESUMEN_BIBLIOTECA });
    expect(data.resumen).toEqual(
      expect.objectContaining({
        totalLibros: 40,
        totalCopias: 96,
        copiasPrestadas: 34,
        copiasDisponibles: 62,
        usuariosConPrestamos: 10,
        prestamosAtrasados: 9,
      })
    );
  });

  test('PrestamosDeLibros indica quién tiene cada copia', async () => {
    const { data } = await crearClienteApollo().query({
      query: PRESTAMOS_DE_LIBROS,
      variables: { isbns: [isbnDe('El Hobbit'), isbnDe('Un mago de Terramar')] },
    });
    const [hobbit, terramar] = data.prestamosDeLibros;

    expect(hobbit.prestamosActivos.map((p) => p.usuario.nombre)).toEqual([
      'Tomás Morales',
      'Camila Rojas',
      'Benjamín Soto',
    ]);
    expect(terramar.prestamosActivos).toEqual([]);
  });

  test('PrestamosActivosPorUsuario agrupa los libros de cada usuario', async () => {
    const { data } = await crearClienteApollo().query({ query: PRESTAMOS_ACTIVOS_POR_USUARIO });
    const camila = data.usuarios.find((u) => u.id === 'u1');
    expect(camila.prestamosActivos.map((p) => p.libro.titulo)).toContain('El Hobbit');
  });

  test('PrestamosDeUsuario trae libros (título, autor, ISBN) y fechas', async () => {
    const { data } = await crearClienteApollo().query({ query: PRESTAMOS_DE_USUARIO, variables: { id: 'u2' } });
    expect(data.usuario.nombre).toBe('Matías González');
    expect(data.usuario.prestamos).toHaveLength(8);
    expect(data.usuario.prestamos[0]).toEqual(
      expect.objectContaining({
        fechaPrestamo: '2026-12-04',
        fechaDevolucion: '2026-12-18',
        estado: 'activo',
        libro: expect.objectContaining({ titulo: 'Martín Rivas', autor: 'Alberto Blest Gana' }),
      })
    );
  });

  test('un usuario que no existe responde con un error GraphQL', async () => {
    await expect(
      crearClienteApollo().query({ query: PRESTAMOS_DE_USUARIO, variables: { id: 'u99' } })
    ).rejects.toThrow('El usuario "u99" no existe.');
  });
});

describe('mensajeErrorGraphQL', () => {
  test('usa los mensajes de graphQLErrors o de errors', () => {
    expect(mensajeErrorGraphQL({ graphQLErrors: [{ message: 'Uno.' }, { message: 'Dos.' }] })).toBe('Uno. Dos.');
    expect(mensajeErrorGraphQL({ errors: [{ message: 'Caído' }] })).toBe('Caído');
  });

  test('sin errores GraphQL muestra un mensaje de conexión', () => {
    expect(mensajeErrorGraphQL(new Error('Failed to fetch'))).toMatch(/No se pudo conectar/);
  });
});

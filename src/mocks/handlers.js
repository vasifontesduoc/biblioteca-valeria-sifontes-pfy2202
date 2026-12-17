import { http, graphql, HttpResponse, delay } from 'msw';
import { generos, libros, usuarios, prestamos } from './datos';

const MAXIMO_POR_GENERO = 10;

const prestamosActivos = () => prestamos.filter((p) => p.estado !== 'devuelto');

const comoUsuario = (u) => ({ __typename: 'Usuario', id: u.id, nombre: u.nombre });

export const handlers = [
  // REST: catálogo y usuarios
  http.get('/api/generos', async () => {
    await delay(300);
    return HttpResponse.json(
      generos.map((g) => ({ ...g, cantidad: libros.filter((l) => l.genero === g.id).length }))
    );
  }),

  http.get('/api/libros', async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);
    const genero = url.searchParams.get('genero');
    const limite = Math.min(Number(url.searchParams.get('limite')) || MAXIMO_POR_GENERO, MAXIMO_POR_GENERO);

    if (!generos.some((g) => g.id === genero)) {
      return HttpResponse.json({ mensaje: `El género "${genero}" no existe.` }, { status: 404 });
    }
    const delGenero = libros.filter((l) => l.genero === genero);
    return HttpResponse.json({ genero, total: delGenero.length, libros: delGenero.slice(0, limite) });
  }),

  http.get('/api/usuarios', async () => {
    await delay(400);
    return HttpResponse.json(usuarios);
  }),

  // GraphQL: préstamos
  graphql.query('ResumenBiblioteca', async () => {
    await delay(400);
    const activos = prestamosActivos();
    const totalCopias = libros.reduce((suma, l) => suma + l.copias, 0);
    return HttpResponse.json({
      data: {
        resumen: {
          __typename: 'Resumen',
          totalLibros: libros.length,
          totalCopias,
          copiasPrestadas: activos.length,
          copiasDisponibles: totalCopias - activos.length,
          usuariosConPrestamos: new Set(activos.map((p) => p.usuarioId)).size,
          prestamosAtrasados: activos.filter((p) => p.estado === 'atrasado').length,
        },
      },
    });
  }),

  graphql.query('PrestamosDeLibros', async ({ variables }) => {
    await delay(600);
    const activos = prestamosActivos();
    return HttpResponse.json({
      data: {
        prestamosDeLibros: variables.isbns.map((isbn) => ({
          __typename: 'PrestamosLibro',
          isbn,
          prestamosActivos: activos
            .filter((p) => p.isbn === isbn)
            .map((p) => ({
              __typename: 'Prestamo',
              id: p.id,
              fechaPrestamo: p.fechaPrestamo,
              fechaDevolucion: p.fechaDevolucion,
              estado: p.estado,
              usuario: comoUsuario(usuarios.find((u) => u.id === p.usuarioId)),
            })),
        })),
      },
    });
  }),

  graphql.query('PrestamosActivosPorUsuario', async () => {
    await delay(500);
    const activos = prestamosActivos();
    return HttpResponse.json({
      data: {
        usuarios: usuarios.map((u) => ({
          __typename: 'Usuario',
          id: u.id,
          prestamosActivos: activos
            .filter((p) => p.usuarioId === u.id)
            .map((p) => {
              const libro = libros.find((l) => l.isbn === p.isbn);
              return { __typename: 'Prestamo', id: p.id, estado: p.estado, libro: { __typename: 'Libro', isbn: libro.isbn, titulo: libro.titulo } };
            }),
        })),
      },
    });
  }),

  graphql.query('PrestamosDeUsuario', async ({ variables }) => {
    await delay(500);
    const usuario = usuarios.find((u) => u.id === variables.id);
    if (!usuario) {
      return HttpResponse.json({ errors: [{ message: `El usuario "${variables.id}" no existe.` }] });
    }
    return HttpResponse.json({
      data: {
        usuario: {
          __typename: 'Usuario',
          ...usuario,
          prestamos: prestamos
            .filter((p) => p.usuarioId === usuario.id)
            .map((p) => {
              const libro = libros.find((l) => l.isbn === p.isbn);
              return {
                __typename: 'Prestamo',
                id: p.id,
                fechaPrestamo: p.fechaPrestamo,
                fechaDevolucion: p.fechaDevolucion,
                estado: p.estado,
                libro: { __typename: 'Libro', isbn: libro.isbn, titulo: libro.titulo, autor: libro.autor },
              };
            }),
        },
      },
    });
  }),
];

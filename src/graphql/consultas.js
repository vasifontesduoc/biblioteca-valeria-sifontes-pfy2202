import { gql } from '@apollo/client';

export const RESUMEN_BIBLIOTECA = gql`
  query ResumenBiblioteca {
    resumen {
      totalLibros
      totalCopias
      copiasPrestadas
      copiasDisponibles
      usuariosConPrestamos
      prestamosAtrasados
    }
  }
`;

export const PRESTAMOS_DE_LIBROS = gql`
  query PrestamosDeLibros($isbns: [ID!]!) {
    prestamosDeLibros(isbns: $isbns) {
      isbn
      prestamosActivos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        usuario {
          id
          nombre
        }
      }
    }
  }
`;

export const PRESTAMOS_ACTIVOS_POR_USUARIO = gql`
  query PrestamosActivosPorUsuario {
    usuarios {
      id
      prestamosActivos {
        id
        estado
        libro {
          isbn
          titulo
        }
      }
    }
  }
`;

export const PRESTAMOS_DE_USUARIO = gql`
  query PrestamosDeUsuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      correo
      tipo
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          isbn
          titulo
          autor
        }
      }
    }
  }
`;

export function mensajeErrorGraphQL(error) {
  const errores = error?.graphQLErrors?.length ? error.graphQLErrors : error?.errors;
  if (errores?.length) return errores.map((e) => e.message).join(' ');
  return 'No se pudo conectar con el servicio de préstamos. Revisa tu conexión e inténtalo de nuevo.';
}

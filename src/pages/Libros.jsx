import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@apollo/client/react';
import { cargarGeneros, cargarLibros, seleccionarGenero } from '../store/catalogoSlice';
import { selectGeneros, selectGeneroSeleccionado, selectLibrosDelGenero } from '../store/selectores';
import { PRESTAMOS_DE_LIBROS, mensajeErrorGraphQL } from '../graphql/consultas';
import FiltroGeneros from '../components/FiltroGeneros';
import TarjetaLibro from '../components/TarjetaLibro';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';

function Libros() {
  const dispatch = useDispatch();
  const generos = useSelector(selectGeneros);
  const generoSeleccionado = useSelector(selectGeneroSeleccionado);
  const { libros, total, estado, error } = useSelector(selectLibrosDelGenero);

  useEffect(() => {
    if (generos.estado === 'inicial') dispatch(cargarGeneros());
  }, [dispatch, generos.estado]);

  useEffect(() => {
    if (generoSeleccionado) dispatch(cargarLibros(generoSeleccionado));
  }, [dispatch, generoSeleccionado]);

  // Los préstamos de los libros visibles llegan por GraphQL
  const isbns = libros.map((l) => l.isbn);
  const prestamos = useQuery(PRESTAMOS_DE_LIBROS, { variables: { isbns }, skip: isbns.length === 0 });
  const prestamosPorIsbn = new Map(
    (prestamos.data?.prestamosDeLibros ?? []).map((p) => [p.isbn, p.prestamosActivos])
  );
  const nombreGenero = generos.items.find((g) => g.id === generoSeleccionado)?.nombre;

  if (generos.estado === 'error') {
    return <MensajeError mensaje={generos.error} onReintentar={() => dispatch(cargarGeneros())} />;
  }

  return (
    <section>
      <h1 className="titulo-pagina mb-2">Libros por género</h1>
      <p className="mb-6 text-gris">Se muestran hasta 10 libros por género.</p>

      {generos.estado !== 'listo' ? (
        <Cargando texto="Cargando géneros..." />
      ) : (
        <>
          <div className="mb-6">
            <FiltroGeneros
              generos={generos.items}
              seleccionado={generoSeleccionado}
              onSeleccionar={(id) => dispatch(seleccionarGenero(id))}
            />
          </div>

          {estado === 'cargando' && <Cargando texto="Cargando libros..." />}

          {estado === 'error' && (
            <MensajeError mensaje={error} onReintentar={() => dispatch(cargarLibros(generoSeleccionado))} />
          )}

          {estado === 'listo' && (
            <>
              <p className="mb-4 text-sm text-gris" aria-live="polite">
                {nombreGenero}: mostrando {libros.length} de {total} libros
              </p>
              {prestamos.error && (
                <div className="mb-6">
                  <MensajeError
                    titulo="No pudimos cargar los préstamos"
                    mensaje={mensajeErrorGraphQL(prestamos.error)}
                    onReintentar={() => prestamos.refetch()}
                  />
                </div>
              )}
              <div className="grid gap-5 md:grid-cols-2">
                {libros.map((libro) => (
                  <TarjetaLibro
                    key={libro.isbn}
                    libro={libro}
                    prestamos={prestamosPorIsbn.get(libro.isbn)}
                    cargandoPrestamos={prestamos.loading}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}

export default Libros;

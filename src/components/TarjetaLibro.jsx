import { Link } from 'react-router';
import InsigniaEstado from './InsigniaEstado';
import { formatearFecha } from '../utils/formato';

function TarjetaLibro({ libro, prestamos, cargandoPrestamos }) {
  const prestadas = prestamos?.length ?? 0;
  const disponibles = libro.copias - prestadas;

  return (
    <article className="panel flex flex-col" aria-label={libro.titulo}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold leading-snug">{libro.titulo}</h3>
          <p className="text-gris">{libro.autor}</p>
        </div>
        {prestamos && disponibles === 0 && <span className="chip bg-red-100 text-red-800">Sin copias</span>}
      </div>

      <dl className="mb-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <dt className="text-gris">ISBN</dt>
        <dd className="font-mono">{libro.isbn}</dd>
        <dt className="text-gris">Año</dt>
        <dd>{libro.anio}</dd>
      </dl>

      {cargandoPrestamos && <p className="text-sm text-gris">Consultando préstamos...</p>}
      {!cargandoPrestamos && !prestamos && <p className="text-sm text-gris">No se pudieron consultar los préstamos.</p>}
      {!cargandoPrestamos && prestamos && (
        <>
          <div className="mb-2 flex justify-between text-sm font-semibold">
            <span>
              {prestadas} {prestadas === 1 ? 'prestada' : 'prestadas'}
            </span>
            <span>
              {disponibles} {disponibles === 1 ? 'disponible' : 'disponibles'}
            </span>
          </div>
          <div
            className="mb-4 h-2 overflow-hidden rounded-full bg-emerald-100"
            role="progressbar"
            aria-label={`Copias prestadas de ${libro.titulo}`}
            aria-valuemin={0}
            aria-valuemax={libro.copias}
            aria-valuenow={prestadas}
          >
            <div className="h-full bg-vino" style={{ width: `${(prestadas / libro.copias) * 100}%` }} />
          </div>

          {prestadas === 0 ? (
            <p className="text-sm text-emerald-800">Todas las copias están en la biblioteca.</p>
          ) : (
            <div>
              <p className="mb-2 text-sm font-semibold">Prestado a:</p>
              <ul className="space-y-2 text-sm">
                {prestamos.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-papel px-3 py-2">
                    <Link to={`/usuarios/${p.usuario.id}`} className="font-semibold text-tinta hover:underline">
                      {p.usuario.nombre}
                    </Link>
                    <span className="flex items-center gap-2 text-gris">
                      Devuelve el {formatearFecha(p.fechaDevolucion)}
                      <InsigniaEstado estado={p.estado} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </article>
  );
}

export default TarjetaLibro;

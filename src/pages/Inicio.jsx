import { Link } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { RESUMEN_BIBLIOTECA, mensajeErrorGraphQL } from '../graphql/consultas';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';

const indicadores = [
  { clave: 'totalLibros', texto: 'Títulos en el catálogo', icono: '📚' },
  { clave: 'totalCopias', texto: 'Copias en total', icono: '📦' },
  { clave: 'copiasPrestadas', texto: 'Copias prestadas', icono: '📤' },
  { clave: 'copiasDisponibles', texto: 'Copias disponibles', icono: '✅' },
  { clave: 'usuariosConPrestamos', texto: 'Usuarios con préstamos', icono: '👥' },
  { clave: 'prestamosAtrasados', texto: 'Préstamos atrasados', icono: '⏰' },
];

function Inicio() {
  const { data, loading, error, refetch } = useQuery(RESUMEN_BIBLIOTECA);

  return (
    <section>
      <div className="mb-10 rounded-3xl bg-tinta px-6 py-10 text-white sm:px-10">
        <p className="mb-2 font-semibold text-oro">Biblioteca comunitaria</p>
        <h1 className="mb-3 font-titulo text-3xl font-bold sm:text-5xl">Lecturas para Todos</h1>
        <p className="max-w-2xl text-white/80">
          Revisa qué libros hay en cada género, cuántas copias quedan disponibles y quién tiene cada préstamo.
        </p>
      </div>

      <h2 className="titulo-seccion mb-4">Resumen de préstamos</h2>
      {loading && <Cargando texto="Calculando resumen..." />}
      {error && <MensajeError mensaje={mensajeErrorGraphQL(error)} onReintentar={() => refetch()} />}
      {data && (
        <ul className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {indicadores.map(({ clave, texto, icono }) => (
            <li key={clave} className="panel flex items-center gap-4">
              <span className="text-3xl" aria-hidden="true">{icono}</span>
              <div>
                <p className="font-titulo text-3xl font-bold">{data.resumen[clave]}</p>
                <p className="text-sm text-gris">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Link to="/libros" className="panel group border-2 border-transparent transition hover:border-oro">
          <p className="mb-2 text-4xl">📖</p>
          <h3 className="mb-1 text-xl font-bold group-hover:underline">Libros por género</h3>
          <p className="text-gris">Copias prestadas y disponibles, y quién tiene cada copia.</p>
        </Link>
        <Link to="/usuarios" className="panel group border-2 border-transparent transition hover:border-oro">
          <p className="mb-2 text-4xl">🧑‍🤝‍🧑</p>
          <h3 className="mb-1 text-xl font-bold group-hover:underline">Usuarios y sus préstamos</h3>
          <p className="text-gris">Libros solicitados, fechas de préstamo y de devolución.</p>
        </Link>
      </div>
    </section>
  );
}

export default Inicio;

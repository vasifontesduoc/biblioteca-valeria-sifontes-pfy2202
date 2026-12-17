import { Link, useParams } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { PRESTAMOS_DE_USUARIO, mensajeErrorGraphQL } from '../graphql/consultas';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';
import EstadoVacio from '../components/EstadoVacio';
import TablaPrestamos from '../components/TablaPrestamos';

function UsuarioDetalle() {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(PRESTAMOS_DE_USUARIO, { variables: { id } });

  if (loading) return <Cargando texto="Cargando préstamos del usuario..." />;
  if (error) {
    return (
      <MensajeError titulo="Usuario no encontrado" mensaje={mensajeErrorGraphQL(error)} onReintentar={() => refetch()} />
    );
  }

  const { usuario } = data;
  const actuales = usuario.prestamos.filter((p) => p.estado !== 'devuelto');
  const historial = usuario.prestamos.filter((p) => p.estado === 'devuelto');
  const atrasados = actuales.filter((p) => p.estado === 'atrasado').length;

  return (
    <section>
      <nav className="mb-4 text-sm text-gris" aria-label="Ruta de navegación">
        <Link to="/usuarios" className="hover:underline">
          Usuarios
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-tinta">{usuario.nombre}</span>
      </nav>

      <div className="panel mb-8">
        <h1 className="titulo-pagina">{usuario.nombre}</h1>
        <p className="text-gris">
          {usuario.correo} · {usuario.tipo}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <span className="chip bg-papel text-tinta">{actuales.length} en préstamo</span>
          <span className="chip bg-red-100 text-red-800">{atrasados} atrasados</span>
          <span className="chip bg-gray-100 text-gray-700">{historial.length} devueltos</span>
        </div>
      </div>

      <div className="panel mb-8">
        <h2 className="titulo-seccion mb-4">Libros prestados actualmente</h2>
        {actuales.length === 0 ? (
          <EstadoVacio icono="📚" titulo="No tiene libros prestados" />
        ) : (
          <TablaPrestamos prestamos={actuales} titulo="Libros prestados actualmente" />
        )}
      </div>

      {historial.length > 0 && (
        <div className="panel">
          <h2 className="titulo-seccion mb-4">Historial de préstamos</h2>
          <TablaPrestamos prestamos={historial} titulo="Historial de préstamos" />
        </div>
      )}
    </section>
  );
}

export default UsuarioDetalle;

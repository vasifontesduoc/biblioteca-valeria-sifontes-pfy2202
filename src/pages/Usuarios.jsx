import { useEffect } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@apollo/client/react';
import { cambiarBusqueda, cargarUsuarios } from '../store/usuariosSlice';
import { selectUsuarios, selectUsuariosFiltrados } from '../store/selectores';
import { PRESTAMOS_ACTIVOS_POR_USUARIO } from '../graphql/consultas';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';
import EstadoVacio from '../components/EstadoVacio';

function Usuarios() {
  const dispatch = useDispatch();
  const { estado, error, busqueda } = useSelector(selectUsuarios);
  const usuarios = useSelector(selectUsuariosFiltrados);
  const prestamos = useQuery(PRESTAMOS_ACTIVOS_POR_USUARIO);

  useEffect(() => {
    dispatch(cargarUsuarios());
  }, [dispatch]);

  const prestamosDe = (id) => prestamos.data?.usuarios.find((u) => u.id === id)?.prestamosActivos ?? [];

  if (estado === 'error') {
    return <MensajeError mensaje={error} onReintentar={() => dispatch(cargarUsuarios())} />;
  }

  return (
    <section>
      <h1 className="titulo-pagina mb-6">Usuarios</h1>

      <input
        type="search"
        value={busqueda}
        onChange={(e) => dispatch(cambiarBusqueda(e.target.value))}
        placeholder="Busca por nombre o correo..."
        aria-label="Buscar usuarios"
        className="mb-6 w-full rounded-full border-2 border-borde bg-white px-5 py-3 focus:border-tinta focus:outline-none"
      />

      {estado !== 'listo' && <Cargando texto="Cargando usuarios..." />}

      {estado === 'listo' && usuarios.length === 0 && (
        <EstadoVacio icono="🔍" titulo="No encontramos usuarios" mensaje="Prueba con otro nombre o correo." />
      )}

      {estado === 'listo' && usuarios.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2" aria-label="Lista de usuarios">
          {usuarios.map((usuario) => {
            const activos = prestamosDe(usuario.id);
            return (
              <li key={usuario.id} className="panel">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold">{usuario.nombre}</h2>
                    <p className="text-sm text-gris">{usuario.correo}</p>
                  </div>
                  <span className="chip bg-papel text-tinta">{usuario.tipo}</span>
                </div>
                {prestamos.loading ? (
                  <p className="text-sm text-gris">Consultando préstamos...</p>
                ) : (
                  <p className="mb-3 text-sm">
                    {activos.length === 0
                      ? 'Sin libros prestados'
                      : `📚 ${activos.length} en préstamo: ${activos.map((p) => p.libro.titulo).join(', ')}`}
                  </p>
                )}
                <Link to={`/usuarios/${usuario.id}`} className="text-sm font-semibold text-vino hover:underline">
                  Ver préstamos de {usuario.nombre} →
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default Usuarios;

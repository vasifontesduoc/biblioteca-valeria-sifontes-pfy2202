import { estadosPrestamo } from '../utils/formato';

function InsigniaEstado({ estado }) {
  const { texto, clases } = estadosPrestamo[estado] ?? estadosPrestamo.activo;
  return <span className={`chip ${clases}`}>{texto}</span>;
}

export default InsigniaEstado;

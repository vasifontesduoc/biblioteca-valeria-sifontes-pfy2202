import InsigniaEstado from './InsigniaEstado';
import { formatearFecha } from '../utils/formato';

function TablaPrestamos({ prestamos, titulo }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{titulo}</caption>
        <thead>
          <tr className="border-b-2 border-borde text-gris">
            <th scope="col" className="py-2 pr-4">Libro</th>
            <th scope="col" className="py-2 pr-4">ISBN</th>
            <th scope="col" className="py-2 pr-4">Préstamo</th>
            <th scope="col" className="py-2 pr-4">Devolución</th>
            <th scope="col" className="py-2">Estado</th>
          </tr>
        </thead>
        <tbody>
          {prestamos.map((p) => (
            <tr key={p.id} className="border-b border-borde last:border-0">
              <td className="py-3 pr-4">
                <p className="font-semibold">{p.libro.titulo}</p>
                <p className="text-gris">{p.libro.autor}</p>
              </td>
              <td className="py-3 pr-4 font-mono">{p.libro.isbn}</td>
              <td className="py-3 pr-4">{formatearFecha(p.fechaPrestamo)}</td>
              <td className="py-3 pr-4">{formatearFecha(p.fechaDevolucion)}</td>
              <td className="py-3">
                <InsigniaEstado estado={p.estado} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPrestamos;

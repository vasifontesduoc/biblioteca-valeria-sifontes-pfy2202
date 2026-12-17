// "2026-12-04" → "4 dic 2026"
export function formatearFecha(fecha) {
  const [anio, mes, dia] = fecha.split('-').map(Number);
  return new Date(anio, mes - 1, dia).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export const estadosPrestamo = {
  activo: { texto: 'Activo', clases: 'bg-emerald-100 text-emerald-800' },
  atrasado: { texto: 'Atrasado', clases: 'bg-red-100 text-red-800' },
  devuelto: { texto: 'Devuelto', clases: 'bg-gray-100 text-gray-700' },
};

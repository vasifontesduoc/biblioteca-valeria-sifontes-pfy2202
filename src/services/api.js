// Llamadas REST al backend mock
export async function pedir(ruta) {
  let respuesta;
  try {
    respuesta = await fetch(new URL(`/api${ruta}`, window.location.origin));
  } catch {
    throw new Error('No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.');
  }

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    if (datos?.mensaje) throw new Error(datos.mensaje);
    throw new Error(`El servidor respondió con un error (${respuesta.status}). Intenta nuevamente.`);
  }
  return datos;
}

export const api = {
  generos: () => pedir('/generos'),
  libros: (genero) => pedir(`/libros?genero=${encodeURIComponent(genero)}&limite=10`),
  usuarios: () => pedir('/usuarios'),
};

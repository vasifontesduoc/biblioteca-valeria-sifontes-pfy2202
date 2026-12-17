function FiltroGeneros({ generos, seleccionado, onSeleccionar }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
      {generos.map((genero) => {
        const activo = genero.id === seleccionado;
        return (
          <button
            key={genero.id}
            type="button"
            aria-pressed={activo}
            onClick={() => onSeleccionar(genero.id)}
            className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-tinta-claro ${
              activo ? 'border-tinta bg-tinta text-white' : 'border-borde bg-white text-gris hover:border-tinta hover:text-tinta'
            }`}
          >
            {genero.nombre} <span className="opacity-70">({genero.cantidad})</span>
          </button>
        );
      })}
    </div>
  );
}

export default FiltroGeneros;

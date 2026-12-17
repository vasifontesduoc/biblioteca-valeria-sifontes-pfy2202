function EstadoVacio({ icono = '📭', titulo, mensaje }) {
  return (
    <div className="panel py-10 text-center">
      <p className="mb-3 text-5xl">{icono}</p>
      <h3 className="mb-2 text-xl font-bold">{titulo}</h3>
      {mensaje && <p className="text-gris">{mensaje}</p>}
    </div>
  );
}

export default EstadoVacio;

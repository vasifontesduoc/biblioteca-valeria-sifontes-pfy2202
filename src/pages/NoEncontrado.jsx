import { Link } from 'react-router';

function NoEncontrado() {
  return (
    <section className="panel py-16 text-center">
      <p className="mb-4 text-6xl">📕</p>
      <h1 className="titulo-pagina mb-3">Página no encontrada</h1>
      <p className="mb-8 text-gris">La página que buscas no está en nuestros estantes.</p>
      <Link to="/" className="btn btn-primario">
        Ir al inicio
      </Link>
    </section>
  );
}

export default NoEncontrado;

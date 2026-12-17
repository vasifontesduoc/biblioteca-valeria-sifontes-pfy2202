import { Suspense } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import Cargando from '../components/Cargando';

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/libros', texto: 'Libros' },
  { to: '/usuarios', texto: 'Usuarios' },
];

function Layout() {
  const { pathname } = useLocation();

  const estiloEnlace = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-oro text-tinta' : 'text-white/85 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-tinta text-white shadow-suave">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <NavLink to="/" className="font-titulo text-2xl font-bold">
            📚 Lecturas para Todos
          </NavLink>
          <nav className="flex gap-1" aria-label="Menú principal">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.to} to={enlace.to} end={enlace.to === '/'} className={estiloEnlace}>
                {enlace.texto}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <Suspense fallback={<Cargando />}>
          <div key={pathname} className="animate-aparecer">
            <Outlet />
          </div>
        </Suspense>
      </main>

      <footer className="border-t border-borde py-6 text-center text-sm text-gris">
        Biblioteca Lecturas para Todos · Catálogo por REST y préstamos por GraphQL (backend mock con MSW)
      </footer>
    </div>
  );
}

export default Layout;

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cargando from '../components/Cargando';
import EstadoVacio from '../components/EstadoVacio';
import MensajeError from '../components/MensajeError';
import InsigniaEstado from '../components/InsigniaEstado';
import FiltroGeneros from '../components/FiltroGeneros';
import TarjetaLibro from '../components/TarjetaLibro';
import TablaPrestamos from '../components/TablaPrestamos';
import { renderizarConRouter } from '../test/renderizar';

const libro = { isbn: '978-0-00-000000-1', titulo: 'Libro de prueba', autor: 'Autora Prueba', anio: 2000, copias: 2 };
const prestamo = (id, nombre, estado = 'activo') => ({
  id,
  fechaPrestamo: '2026-12-01',
  fechaDevolucion: '2026-12-15',
  estado,
  usuario: { id: `u-${id}`, nombre },
});

describe('Componentes simples', () => {
  test('Cargando, EstadoVacio e InsigniaEstado', () => {
    render(
      <>
        <Cargando />
        <EstadoVacio titulo="Nada por aquí" mensaje="Sin resultados" />
        <InsigniaEstado estado="atrasado" />
        <InsigniaEstado estado="desconocido" />
      </>
    );
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
    expect(screen.getByRole('heading', { name: 'Nada por aquí' })).toBeInTheDocument();
    expect(screen.getByText('Atrasado')).toBeInTheDocument();
    expect(screen.getByText('Activo')).toBeInTheDocument();
  });

  test('MensajeError llama a onReintentar', async () => {
    const onReintentar = jest.fn();
    const { usuario } = renderizarConRouter(<MensajeError mensaje="Falló" onReintentar={onReintentar} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Falló');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('MensajeError sin onReintentar solo ofrece volver al inicio', () => {
    renderizarConRouter(<MensajeError mensaje="Falló" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '/');
  });
});

describe('FiltroGeneros', () => {
  test('marca el género seleccionado y avisa al elegir otro', async () => {
    const onSeleccionar = jest.fn();
    const usuario = userEvent.setup();
    render(
      <FiltroGeneros
        generos={[
          { id: 'novela', nombre: 'Novela', cantidad: 12 },
          { id: 'misterio', nombre: 'Misterio', cantidad: 7 },
        ]}
        seleccionado="novela"
        onSeleccionar={onSeleccionar}
      />
    );

    expect(screen.getByRole('button', { name: /Novela/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /Misterio \(7\)/ })).toHaveAttribute('aria-pressed', 'false');
    await usuario.click(screen.getByRole('button', { name: /Misterio/ }));
    expect(onSeleccionar).toHaveBeenCalledWith('misterio');
  });
});

describe('TarjetaLibro', () => {
  test('muestra título, autor e ISBN mientras consulta los préstamos', () => {
    renderizarConRouter(<TarjetaLibro libro={libro} cargandoPrestamos />);
    expect(screen.getByRole('heading', { name: 'Libro de prueba' })).toBeInTheDocument();
    expect(screen.getByText('Autora Prueba')).toBeInTheDocument();
    expect(screen.getByText('978-0-00-000000-1')).toBeInTheDocument();
    expect(screen.getByText('Consultando préstamos...')).toBeInTheDocument();
  });

  test('avisa si no se pudieron consultar los préstamos', () => {
    renderizarConRouter(<TarjetaLibro libro={libro} />);
    expect(screen.getByText('No se pudieron consultar los préstamos.')).toBeInTheDocument();
  });

  test('sin préstamos todas las copias están disponibles', () => {
    renderizarConRouter(<TarjetaLibro libro={libro} prestamos={[]} />);
    expect(screen.getByText('0 prestadas')).toBeInTheDocument();
    expect(screen.getByText('2 disponibles')).toBeInTheDocument();
    expect(screen.getByText('Todas las copias están en la biblioteca.')).toBeInTheDocument();
  });

  test('con préstamos muestra quién tiene cada copia', () => {
    renderizarConRouter(<TarjetaLibro libro={libro} prestamos={[prestamo('p1', 'Ana Díaz', 'atrasado')]} />);
    expect(screen.getByText('1 prestada')).toBeInTheDocument();
    expect(screen.getByText('1 disponible')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ana Díaz' })).toHaveAttribute('href', '/usuarios/u-p1');
    expect(screen.getByText('Atrasado')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
  });

  test('avisa cuando no quedan copias', () => {
    renderizarConRouter(
      <TarjetaLibro libro={libro} prestamos={[prestamo('p1', 'Ana Díaz'), prestamo('p2', 'Luis Mora')]} />
    );
    expect(screen.getByText('Sin copias')).toBeInTheDocument();
    expect(screen.getByText('0 disponibles')).toBeInTheDocument();
  });
});

describe('TablaPrestamos', () => {
  test('muestra libro, ISBN, fechas y estado de cada préstamo', () => {
    render(
      <TablaPrestamos
        titulo="Préstamos"
        prestamos={[
          {
            id: 'p1',
            fechaPrestamo: '2026-12-01',
            fechaDevolucion: '2026-12-15',
            estado: 'devuelto',
            libro: { isbn: '978-1', titulo: 'Rayuela', autor: 'Julio Cortázar' },
          },
        ]}
      />
    );
    expect(screen.getAllByRole('row')).toHaveLength(2);
    expect(screen.getByText('Rayuela')).toBeInTheDocument();
    expect(screen.getByText('Julio Cortázar')).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '978-1' })).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });
});

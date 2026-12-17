import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { crearStore } from '../store';
import { cargarGeneros, cargarLibros, seleccionarGenero } from '../store/catalogoSlice';
import { cargarUsuarios, cambiarBusqueda } from '../store/usuariosSlice';
import { selectLibrosDelGenero, selectUsuariosFiltrados } from '../store/selectores';

describe('Redux: catálogo', () => {
  test('carga los géneros y selecciona el primero', async () => {
    const store = crearStore();
    await store.dispatch(cargarGeneros());

    const { generos, generoSeleccionado } = store.getState().catalogo;
    expect(generos.estado).toBe('listo');
    expect(generos.items.map((g) => g.id)).toContain('misterio');
    expect(generoSeleccionado).toBe('novela');
  });

  test('carga los libros del género seleccionado (máximo 10)', async () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero('novela'));
    await store.dispatch(cargarLibros('novela'));

    const { libros, total, estado } = selectLibrosDelGenero(store.getState());
    expect(estado).toBe('listo');
    expect(libros).toHaveLength(10);
    expect(total).toBe(12);
  });

  test('no vuelve a pedir un género que ya está cargado', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros('infantil'));
    const resultado = await store.dispatch(cargarLibros('infantil'));

    expect(resultado.meta.condition).toBe(true);
    expect(store.getState().catalogo.librosPorGenero.infantil.libros).toHaveLength(6);
  });

  test('sin género seleccionado no hay libros', () => {
    expect(selectLibrosDelGenero(crearStore().getState())).toEqual(
      expect.objectContaining({ libros: [], estado: 'inicial' })
    );
  });

  test('guarda el error si falla la carga', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros('poesia'));
    expect(store.getState().catalogo.librosPorGenero.poesia).toEqual(
      expect.objectContaining({ estado: 'error', error: 'El género "poesia" no existe.' })
    );

    server.use(http.get('/api/generos', () => HttpResponse.error()));
    await store.dispatch(cargarGeneros());
    expect(store.getState().catalogo.generos.estado).toBe('error');
  });
});

describe('Redux: usuarios', () => {
  test('carga los usuarios y filtra por nombre o correo', async () => {
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.items).toHaveLength(10);
    expect(selectUsuariosFiltrados(store.getState())).toHaveLength(10);

    store.dispatch(cambiarBusqueda('munoz'));
    expect(selectUsuariosFiltrados(store.getState()).map((u) => u.nombre)).toEqual(['Fernanda Muñoz']);

    store.dispatch(cambiarBusqueda('diego.castillo'));
    expect(selectUsuariosFiltrados(store.getState()).map((u) => u.nombre)).toEqual(['Diego Castillo']);
  });

  test('guarda el error si falla la carga', async () => {
    server.use(http.get('/api/usuarios', () => new HttpResponse(null, { status: 503 })));
    const store = crearStore();
    await store.dispatch(cargarUsuarios());

    expect(store.getState().usuarios.estado).toBe('error');
    expect(store.getState().usuarios.error).toMatch(/503/);
  });
});

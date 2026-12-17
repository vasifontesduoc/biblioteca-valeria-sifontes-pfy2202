import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { api } from '../services/api';

describe('services/api (REST)', () => {
  test('lista los géneros con la cantidad de libros de cada uno', async () => {
    const generos = await api.generos();
    expect(generos).toHaveLength(5);
    expect(generos[0]).toEqual({ id: 'novela', nombre: 'Novela', cantidad: 12 });
  });

  test('entrega como máximo 10 libros por género', async () => {
    const respuesta = await api.libros('novela');
    expect(respuesta.total).toBe(12);
    expect(respuesta.libros).toHaveLength(10);
    expect(respuesta.libros[0]).toEqual(
      expect.objectContaining({ titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: expect.any(String) })
    );
  });

  test('un género con menos de 10 libros los entrega todos', async () => {
    const respuesta = await api.libros('fantasia');
    expect(respuesta.libros).toHaveLength(8);
    expect(respuesta.libros.every((l) => l.genero === 'fantasia')).toBe(true);
  });

  test('un género que no existe responde 404 con mensaje', async () => {
    await expect(api.libros('poesia')).rejects.toThrow('El género "poesia" no existe.');
  });

  test('lista los usuarios de la biblioteca', async () => {
    const usuarios = await api.usuarios();
    expect(usuarios).toHaveLength(10);
    expect(usuarios[0]).toEqual(expect.objectContaining({ nombre: 'Camila Rojas', correo: expect.any(String) }));
  });

  test('un error sin mensaje muestra el código de estado', async () => {
    server.use(http.get('/api/usuarios', () => new HttpResponse(null, { status: 500 })));
    await expect(api.usuarios()).rejects.toThrow('El servidor respondió con un error (500)');
  });

  test('si no hay conexión muestra un error de red', async () => {
    server.use(http.get('/api/generos', () => HttpResponse.error()));
    await expect(api.generos()).rejects.toThrow('No se pudo conectar con el servidor');
  });
});

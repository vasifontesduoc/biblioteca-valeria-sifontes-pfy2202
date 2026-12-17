import { createSelector } from '@reduxjs/toolkit';
import { normalizar } from '../utils/formato';

const SIN_LIBROS = { libros: [], total: 0, estado: 'inicial', error: null };

export const selectGeneros = (state) => state.catalogo.generos;
export const selectGeneroSeleccionado = (state) => state.catalogo.generoSeleccionado;

export const selectLibrosDelGenero = (state) =>
  state.catalogo.librosPorGenero[state.catalogo.generoSeleccionado] ?? SIN_LIBROS;

export const selectUsuarios = (state) => state.usuarios;

export const selectUsuariosFiltrados = createSelector(
  [(state) => state.usuarios.items, (state) => state.usuarios.busqueda],
  (items, busqueda) => {
    const texto = normalizar(busqueda);
    if (!texto) return items;
    return items.filter((u) => normalizar(u.nombre).includes(texto) || normalizar(u.correo).includes(texto));
  }
);

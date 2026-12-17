import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../services/api';

export const cargarGeneros = createAsyncThunk('catalogo/cargarGeneros', () => api.generos(), {
  condition: (_, { getState }) => getState().catalogo.generos.estado !== 'cargando',
});

// Solo pide los libros de un género si no están ya en el store
export const cargarLibros = createAsyncThunk('catalogo/cargarLibros', (genero) => api.libros(genero), {
  condition: (genero, { getState }) => {
    const actual = getState().catalogo.librosPorGenero[genero];
    return !actual || actual.estado === 'error';
  },
});

const estadoInicial = {
  generoSeleccionado: null,
  generos: { items: [], estado: 'inicial', error: null },
  librosPorGenero: {},
};

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState: estadoInicial,
  reducers: {
    seleccionarGenero: (state, action) => {
      state.generoSeleccionado = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.pending, (state) => {
        state.generos.estado = 'cargando';
        state.generos.error = null;
      })
      .addCase(cargarGeneros.fulfilled, (state, action) => {
        state.generos = { items: action.payload, estado: 'listo', error: null };
        state.generoSeleccionado ??= action.payload[0]?.id ?? null;
      })
      .addCase(cargarGeneros.rejected, (state, action) => {
        state.generos.estado = 'error';
        state.generos.error = action.error.message;
      })
      .addCase(cargarLibros.pending, (state, action) => {
        state.librosPorGenero[action.meta.arg] = { libros: [], total: 0, estado: 'cargando', error: null };
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        const { libros, total } = action.payload;
        state.librosPorGenero[action.meta.arg] = { libros, total, estado: 'listo', error: null };
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        state.librosPorGenero[action.meta.arg] = { libros: [], total: 0, estado: 'error', error: action.error.message };
      });
  },
});

export const { seleccionarGenero } = catalogoSlice.actions;
export default catalogoSlice.reducer;

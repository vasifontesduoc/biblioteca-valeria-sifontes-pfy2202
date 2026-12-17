import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../services/api';

export const cargarUsuarios = createAsyncThunk('usuarios/cargar', () => api.usuarios(), {
  condition: (_, { getState }) => !['cargando', 'listo'].includes(getState().usuarios.estado),
});

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: { items: [], estado: 'inicial', error: null, busqueda: '' },
  reducers: {
    cambiarBusqueda: (state, action) => {
      state.busqueda = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuarios.pending, (state) => {
        state.estado = 'cargando';
        state.error = null;
      })
      .addCase(cargarUsuarios.fulfilled, (state, action) => {
        state.items = action.payload;
        state.estado = 'listo';
      })
      .addCase(cargarUsuarios.rejected, (state, action) => {
        state.estado = 'error';
        state.error = action.error.message;
      });
  },
});

export const { cambiarBusqueda } = usuariosSlice.actions;
export default usuariosSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import catalogo from './catalogoSlice';
import usuarios from './usuariosSlice';

export const crearStore = () => configureStore({ reducer: { catalogo, usuarios } });

export const store = crearStore();

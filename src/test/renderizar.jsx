import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client/react';
import { crearStore } from '../store';
import { crearClienteApollo } from '../graphql/cliente';
import AppRoutes from '../routes/AppRoutes';

// Cada prueba parte con un store de Redux y un cliente Apollo nuevos
export function renderizarEnRuta(ruta = '/') {
  const usuario = userEvent.setup();
  const store = crearStore();
  const resultado = render(
    <Provider store={store}>
      <ApolloProvider client={crearClienteApollo()}>
        <MemoryRouter initialEntries={[ruta]}>
          <AppRoutes />
        </MemoryRouter>
      </ApolloProvider>
    </Provider>
  );
  return { usuario, store, ...resultado };
}

export function renderizarConRouter(componente) {
  const usuario = userEvent.setup();
  return { usuario, ...render(<MemoryRouter>{componente}</MemoryRouter>) };
}

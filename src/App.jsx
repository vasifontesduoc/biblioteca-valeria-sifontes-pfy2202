import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client/react';
import { store } from './store';
import { clienteApollo } from './graphql/cliente';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Provider store={store}>
      <ApolloProvider client={clienteApollo}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppRoutes />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  );
}

export default App;

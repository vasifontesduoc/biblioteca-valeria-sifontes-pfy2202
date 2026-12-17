import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export function crearClienteApollo() {
  return new ApolloClient({
    link: new HttpLink({ uri: `${window.location.origin}/graphql` }),
    cache: new InMemoryCache(),
  });
}

export const clienteApollo = crearClienteApollo();

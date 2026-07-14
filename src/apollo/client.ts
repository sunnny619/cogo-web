import { ApolloClient, InMemoryCache } from '@apollo/client';

const defaultUri = import.meta.env.PROD ? '/api/graphql' : 'http://localhost:4000/graphql';

export const apolloClient = new ApolloClient({
  uri: import.meta.env.VITE_GRAPHQL_URL ?? defaultUri,
  cache: new InMemoryCache(),
});

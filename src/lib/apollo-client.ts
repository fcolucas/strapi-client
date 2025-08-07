import { ApolloClient, InMemoryCache } from "@apollo/client";
import * as dotenv from 'dotenv';
dotenv.config(); // ← carrega as variáveis do .env

const client = new ApolloClient({
  uri: `${process.env.NEXT_PUBLIC_API_URL}/graphql`,
  cache: new InMemoryCache(),
})

export default client;
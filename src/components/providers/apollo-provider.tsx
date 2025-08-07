'use client'

import client from "@/lib/apollo-client";
import { ApolloProvider as ApolloClientProvider } from "@apollo/client";
import { PropsWithChildren } from "react";

type ApolloProviderProps = PropsWithChildren;

export function ApolloProvider(props: ApolloProviderProps) {
  return (
    <ApolloClientProvider client={client}>
      {props.children}
    </ApolloClientProvider>
  )
}
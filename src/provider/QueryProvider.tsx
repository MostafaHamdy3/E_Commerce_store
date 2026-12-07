import React from "react";
import {
  type DehydratedState,
  HydrationBoundary,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

type QueryProviderProps = {
  children: React.ReactNode;
  dehydratedState?: DehydratedState;
};

export const QueryProvider = ({ children, dehydratedState }: QueryProviderProps) => (
  <QueryClientProvider client={queryClient}>
    <HydrationBoundary state={dehydratedState}>{children}</HydrationBoundary>
  </QueryClientProvider>
);

export { queryClient };

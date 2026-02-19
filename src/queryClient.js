// src/queryClient.js
import { QueryClient } from "@tanstack/react-query";

// Create a QueryClient instance
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Optional: retry failed queries 1 time
      retry: 1,
      // Optional: cache time
      cacheTime: 1000 * 60 * 5, // 5 minutes
      // Optional: stale time
      staleTime: 1000 * 60, // 1 minute
    },
  },
});

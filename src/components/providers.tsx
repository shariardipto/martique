"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { Hints } from "@/components/shared/hints";
import { ApiError } from "@/lib/api";
import { showCarriedMessage } from "@/lib/leave";

export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            // Asking again only helps when the server or the connection failed.
            retry: (count, error) => count < 2 && (!(error instanceof ApiError) || error.status === 0 || error.status >= 500),
          },
        },
      }),
  );
  useEffect(showCarriedMessage, []);
  return (
    <QueryClientProvider client={client}>
      {children}
      <Hints />
      <Toaster
        position="top-center"
        // On phones a message is as wide as the screen, so it stays below the bar with the bag and the menu.
        mobileOffset={{ top: 80 }}
        toastOptions={{
          classNames: {
            toast: "!rounded-lg !border-line !bg-surface !font-sans !text-ink !shadow-xl",
            description: "!text-dim",
            success: "[&_svg]:!text-success",
            error: "[&_svg]:!text-danger",
          },
        }}
      />
    </QueryClientProvider>
  );
}

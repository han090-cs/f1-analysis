import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";

// API layer already retries with backoff/deadline; React Query retrying on
// top hung loading skeletons for minutes (2026-12-25 audit).
const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

// Stale-chunk recovery: after a redeploy, a cached shell can reference a
// hashed chunk that no longer exists. Reload once to fetch the fresh
// index.html instead of sitting on a blank tab.
window.addEventListener("error", (e) => {
  const msg = String((e as ErrorEvent).message ?? "");
  if (/dynamically imported module|Loading chunk|Failed to fetch/i.test(msg)) {
    try {
      if (window.sessionStorage.getItem("f1-chunk-reloaded") === "1") return;
      window.sessionStorage.setItem("f1-chunk-reloaded", "1");
    } catch { /* ignore */ }
    window.location.reload();
  }
});
window.addEventListener("unhandledrejection", (e) => {
  const msg = String((e.reason as Error)?.message ?? e.reason ?? "");
  if (/dynamically imported module|Loading chunk/i.test(msg)) {
    try {
      if (window.sessionStorage.getItem("f1-chunk-reloaded") === "1") return;
      window.sessionStorage.setItem("f1-chunk-reloaded", "1");
    } catch { /* ignore */ }
    window.location.reload();
  }
});
const rootEl = document.querySelector<HTMLElement>("[data-app-root]");
if (!rootEl) throw new Error("missing app root element");

createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);

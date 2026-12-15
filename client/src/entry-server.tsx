import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes, preloadRouteForPath } from "./routes";

function ScrollToTopStub() {
  return null;
}

export async function render(url: string): Promise<string> {
  await preloadRouteForPath(url);
  const queryClient = new QueryClient();
  const helmetContext: Record<string, unknown> = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Router ssrPath={url}>
            <ScrollToTopStub />
            <AppRoutes />
          </Router>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
  return html;
}

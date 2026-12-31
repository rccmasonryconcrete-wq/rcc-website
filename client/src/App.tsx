import { useLocation } from "wouter";
import { AppRoutes } from "./routes";

export { AppRoutes };
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";

function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  return mounted ? <>{children}</> : null;
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [location]);
  return null;
}
import MobileCTABar from "@/components/MobileCTABar";
import { installQuoteClickTracking } from "@/lib/quoteForm";
import { rememberAdVisit, trackCallsOnThisPage } from "@/lib/adTracking";

function QuoteClickTracker() {
  const [location] = useLocation();
  useEffect(() => {
    rememberAdVisit();
    return installQuoteClickTracking();
  }, []);
  useEffect(() => trackCallsOnThisPage(), [location]);
  return null;
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ClientOnly><Toaster /></ClientOnly>
          <ScrollToTop />
          <ClientOnly><QuoteClickTracker /></ClientOnly>
          <AppRoutes />
          <ClientOnly><MobileCTABar /></ClientOnly>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
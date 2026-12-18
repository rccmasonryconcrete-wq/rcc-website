import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";
import { preloadRouteForPath } from "./routes";
import "./index.css";
// In the main stylesheet so the prerendered homepage is styled before its code loads
import "./components/home/scenes.css";

const rootEl = document.getElementById("root")!;
const hasSSRContent = rootEl.innerHTML.trim().length > 0 && !rootEl.innerHTML.includes("<!--SSR_BODY-->");

preloadRouteForPath(window.location.pathname)
  .catch(() => {})
  .then(() => {
    if (hasSSRContent) {
      hydrateRoot(rootEl, <App />);
    } else {
      createRoot(rootEl).render(<App />);
    }
  });

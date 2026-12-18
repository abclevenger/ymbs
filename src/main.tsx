import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

/**
 * TrailGuide / SearchAtlas pixel.
 *
 * DISABLED — the host it loads from does not resolve. `seo.ymbs.pro` has no
 * DNS record (verified: NXDOMAIN), so this request fails on every page load
 * and logs an uncaught network error to the console. Lighthouse attributes
 * that to Best Practices ("No browser errors logged to the console"), which
 * is the remaining 96/100 deduction.
 *
 * The script provides nothing while the host is unreachable, so gating it off
 * costs no functionality. Flip this to `true` once the subdomain resolves and
 * the pixel is confirmed working — nothing else needs to change.
 *
 * It is injected at runtime rather than declared in index.html because the
 * hosting layer strips static <script> tags from the prerendered HTML.
 */
const TRAILGUIDE_ENABLED = false;

function injectTrailGuide() {
  if (!TRAILGUIDE_ENABLED) return;
  if (document.getElementById("sa-dynamic-optimization")) return;
  const s = document.createElement("script");
  s.setAttribute("nowprocket", "");
  s.setAttribute("nitro-exclude", "");
  s.type = "text/javascript";
  s.id = "sa-dynamic-optimization";
  s.setAttribute("data-uuid", "b5246913-dc40-4f3d-877d-be51133d3a77");
  s.src = "https://seo.ymbs.pro/scripts/dynamic_optimization.js";
  document.head.appendChild(s);
}

injectTrailGuide();

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>,
);

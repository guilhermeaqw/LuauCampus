// Ponto de entrada: monta a barra superior e liga o roteador.

import { createTopbar } from "./components/topbar.js";
import { codeEdges } from "./components/luau-code.js";
import { createRouter } from "./router.js";

const topbar = createTopbar();
document.getElementById("topbar").replaceChildren(topbar.element);

createRouter({
  outlet: document.getElementById("app"),
  onRoute: (route) => topbar.setRoute(route),
});

// Loading de entrada: marca no centro, código Luau flutuando nas bordas.
// Curto, só na primeira visita da sessão, clique pula.
const splash = document.getElementById("splash");
if (splash) {
  let seen = false;
  try {
    seen = Boolean(sessionStorage.getItem("luau-campus:visited"));
    sessionStorage.setItem("luau-campus:visited", "1");
  } catch {}
  if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    splash.remove();
  } else {
    splash.prepend(codeEdges());
    const dismiss = () => {
      splash.classList.add("is-done");
      window.setTimeout(() => splash.remove(), 420);
    };
    splash.addEventListener("click", dismiss, { once: true });
    window.setTimeout(dismiss, 1250);
  }
}

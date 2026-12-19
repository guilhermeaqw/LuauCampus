// Roteador por hash: funciona em qualquer hospedagem estática, sem regra de
// redirecionamento. Rotas: #/ (Início), #/aulas, #/aula/<n>, #/projeto/<m>.
// A troca de página passa por um véu curto: marca no centro, código Luau
// flutuando nas bordas.

import { homePage } from "./pages/home.js?v=4";
import { lessonsPage } from "./pages/lessons.js?v=4";
import { lessonPage, projectPage, placeholderPage } from "./pages/lesson.js?v=4";
import { codeEdges } from "./components/luau-code.js?v=4";

export function parseRoute(hash) {
  const path = hash.replace(/^#/, "") || "/";
  if (path === "/") return { name: "home", render: homePage };
  if (path === "/aulas") return { name: "lessons", render: lessonsPage };

  const lesson = path.match(/^\/aula\/(\d+)$/);
  if (lesson) return { name: "lesson", render: () => lessonPage(Number(lesson[1])) };

  const project = path.match(/^\/projeto\/(\d+)$/);
  if (project) return { name: "lesson", render: () => projectPage(Number(project[1])) };

  return { name: "lessons", render: () => placeholderPage(null) };
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createTransition() {
  const overlay = document.createElement("div");
  overlay.className = "page-transition";
  overlay.setAttribute("aria-hidden", "true");
  const brand = document.createElement("span");
  brand.className = "transition-brand";
  brand.innerHTML =
    '<span class="transition-mark"></span>Luau&nbsp;<strong>Campus</strong>';
  overlay.append(codeEdges(), brand);
  document.body.append(overlay);
  return overlay;
}

export function createRouter({ outlet, onRoute }) {
  let cleanup = null;
  let navigation = 0;
  const transition = createTransition();

  function render() {
    const route = parseRoute(location.hash);
    cleanup?.();
    const page = route.render();
    cleanup = page.cleanup ?? null;
    outlet.replaceChildren(page.element);
    onRoute(route.name);
    window.scrollTo({ top: 0 });
    document.title =
      route.name === "home"
        ? "Luau Campus"
        : route.name === "lessons"
          ? "Aulas · Luau Campus"
          : "Aula · Luau Campus";
  }

  window.addEventListener("hashchange", () => {
    navigation += 1;
    const ticket = navigation;
    if (reducedMotion()) {
      render();
      return;
    }
    transition.classList.add("is-on");
    window.setTimeout(() => {
      if (ticket !== navigation) return;
      render();
      window.setTimeout(() => {
        if (ticket === navigation) transition.classList.remove("is-on");
      }, 170);
    }, 300);
  });
  render();
}

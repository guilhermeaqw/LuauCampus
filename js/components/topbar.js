// Barra superior fixa: marca, navegação, XP e sequência de dias.

import { h, icon } from "./dom.js";
import { progress } from "../state/progress.js";
import { streak } from "../state/streak.js";
import { totalXp } from "../data/course.js";

export function createTopbar() {
  const xpLabel = h("span", { class: "topbar-xp" });
  const streakCount = h("span", { class: "topbar-streak-count" });
  const streakLabel = h("span", { class: "topbar-streak" }, [
    icon("flame", "icon icon-flame"),
    streakCount,
  ]);

  const links = {
    home: h("a", { class: "topbar-link", href: "#/" }, "Início"),
    lessons: h("a", { class: "topbar-link", href: "#/aulas" }, "Aulas"),
  };

  const element = h("header", { class: "topbar" }, [
    h("a", { class: "brand", href: "#/", "aria-label": "Luau Campus, ir para o início" }, [
      h("span", { class: "brand-mark", "aria-hidden": "true" }),
      h("span", { class: "brand-name" }, h("strong", {}, "Luau"), " Campus"),
    ]),
    h("nav", { class: "topbar-nav", "aria-label": "Páginas do curso" }, [links.home, links.lessons]),
    h("div", { class: "topbar-meta" }, [streakLabel, xpLabel]),
  ]);

  let previousXp = null;
  function renderProgress({ state }) {
    const xp = totalXp(state);
    xpLabel.textContent = `${xp} XP`;
    if (previousXp !== null && xp > previousXp) {
      xpLabel.classList.remove("is-gained");
      void xpLabel.offsetWidth;
      xpLabel.classList.add("is-gained");
    }
    previousXp = xp;
  }

  renderProgress({ state: progress.state });
  progress.subscribe(renderProgress);

  function renderStreak({ state }) {
    streakCount.textContent = String(state.current);
    const days = state.current === 1 ? "1 dia seguido" : `${state.current} dias seguidos`;
    const label = `Sequência de ${days} entrando na plataforma`;
    streakLabel.title = label;
    streakLabel.setAttribute("aria-label", label);
  }

  streak.registerVisit();
  renderStreak({ state: streak.state });
  streak.subscribe(renderStreak);
  // Aba aberta virando o dia: voltar para ela já conta o dia novo.
  window.addEventListener("focus", () => streak.registerVisit());
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) streak.registerVisit();
  });

  return {
    element,
    setRoute(route) {
      const active = route === "home" ? "home" : "lessons";
      for (const [name, link] of Object.entries(links)) {
        link.classList.toggle("is-active", name === active);
        if (name === active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    },
  };
}

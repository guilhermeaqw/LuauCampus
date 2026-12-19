// Página de aulas como roadmap: no topo só a fase atual e o botão
// "Ver fases". Cada módulo é um caminho serpenteando pelas aulas em
// sequência, com o projeto de troféu no fim e a linha verde até onde chegou.

import { h, icon } from "../components/dom.js?v=4";
import { progress } from "../state/progress.js?v=4";
import {
  PHASES,
  currentItem,
  doneCount,
  itemHref,
  itemStatus,
  lessonCount,
  moduleItems,
  moduleStatus,
  phaseItems,
  phaseStatus,
} from "../data/course.js?v=4";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Desktop umas 6 por fileira, tablet 4, celular 3.
function nodesPerRow() {
  if (window.matchMedia("(max-width: 640px)").matches) return 3;
  if (window.matchMedia("(max-width: 1020px)").matches) return 4;
  return 6;
}

function itemLabel(item) {
  return item.type === "project" ? `Projeto do Módulo ${item.moduleNumber}` : `Aula ${item.number}`;
}

export function lessonsPage() {
  const initialCurrent = currentItem(progress.state);
  let viewedPhase = initialCurrent?.phaseNumber ?? PHASES[PHASES.length - 1].number;
  let phasesOpen = false;
  let perRow = nodesPerRow();
  let observers = [];
  let toastTimer = null;

  const root = h("div", { class: "page lessons-page" });
  const toast = h("div", { class: "roadmap-toast", role: "status", "aria-live": "polite" });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2800);
  }

  function nodeCell(state, item, index, current) {
    const status = itemStatus(state, item);
    const isProject = item.type === "project";

    const circle = h(
      "span",
      { class: "node-circle", "aria-hidden": "true" },
      status === "done" && !isProject
        ? icon("check", "icon")
        : isProject
          ? icon("trophy", "icon")
          : h("span", { class: "node-number" }, String(item.number)),
    );
    if (status === "locked") {
      circle.append(h("span", { class: "node-lock" }, icon("lock", "icon")));
    }
    if (isProject && status === "done") {
      circle.append(h("span", { class: "node-done-badge" }, icon("check", "icon")));
    }

    const tag = isProject ? "Projeto" : item.kind === "reforco" ? "Reforço" : null;
    const content = [
      status === "current"
        ? h("span", { class: "node-here" }, "Você está aqui")
        : null,
      circle,
      h("span", { class: "node-label" }, [
        tag ? h("span", { class: "node-tag" }, tag) : null,
        h("span", { class: "node-title" }, item.title),
      ]),
    ];

    const className = `node is-${status}${isProject ? " is-project" : ""}`;
    const style = `--node-delay: ${Math.min(index, 14) * 35}ms`;
    const statusText =
      status === "done" ? "Concluída" : status === "current" ? "Você está aqui" : "Bloqueada";
    const label = `${itemLabel(item)}: ${item.title}. ${item.xp} XP. ${statusText}.`;

    if (status === "locked") {
      return h(
        "button",
        {
          class: className,
          type: "button",
          style,
          "aria-label": label,
          title: `${itemLabel(item)}: ${item.title}`,
          onClick: (event) => {
            const node = event.currentTarget;
            node.classList.remove("is-shaking");
            void node.offsetWidth;
            node.classList.add("is-shaking");
            const where = current
              ? current.type === "project"
                ? `o projeto do Módulo ${current.moduleNumber}`
                : `a Aula ${current.number}`
              : "a etapa atual";
            showToast(`Ainda bloqueada. Conclua ${where} para liberar.`);
          },
        },
        content,
      );
    }

    return h(
      "a",
      {
        class: className,
        href: itemHref(item),
        style,
        "aria-label": label,
        "aria-current": status === "current" ? "true" : null,
        title: `${itemLabel(item)}: ${item.title} · ${item.xp} XP`,
      },
      content,
    );
  }

  // Linha do caminho em SVG por trás dos nós: trilha apagada até o fim e
  // linha verde cobrindo o que já foi feito, até o nó atual.
  function drawPath(container, cells, statuses) {
    const svg = container.querySelector(".path-lines");
    const circles = cells.map((cell) => cell.querySelector(".node-circle"));
    if (!svg || !circles.length) return;
    const box = container.getBoundingClientRect();
    const points = circles.map((circle) => {
      const rect = circle.getBoundingClientRect();
      return [rect.left - box.left + rect.width / 2, rect.top - box.top + rect.height / 2];
    });
    const toPath = (list) =>
      list.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

    const reached = [];
    statuses.forEach((status, i) => {
      if (status === "done" || status === "current") reached.push(points[i]);
    });

    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.replaceChildren();
    const make = (d, className) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("class", className);
      return path;
    };
    svg.append(make(toPath(points), "path-trail"));
    if (reached.length > 1) svg.append(make(toPath(reached), "path-done"));
  }

  function moduleSection(state, module, current) {
    const status = moduleStatus(state, module.number);
    const items = moduleItems(module.number);
    const done = doneCount(state, items);
    const total = lessonCount(items);
    const cells = items.map((item, index) => nodeCell(state, item, index, current));
    const statuses = items.map((item) => itemStatus(state, item));

    const rows = [];
    for (let i = 0; i < cells.length; i += perRow) {
      const rowIndex = rows.length;
      rows.push(
        h(
          "div",
          { class: `path-row${rowIndex % 2 === 1 ? " is-reversed" : ""}` },
          cells.slice(i, i + perRow),
        ),
      );
    }

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "path-lines");
    svg.setAttribute("aria-hidden", "true");
    const path = h("div", { class: "module-path" }, [svg, ...rows]);

    const observer = new ResizeObserver(() => drawPath(path, cells, statuses));
    observer.observe(path);
    observers.push(observer);
    requestAnimationFrame(() => drawPath(path, cells, statuses));

    return h("section", { class: `roadmap-module is-${status}` }, [
      h("div", { class: "module-head" }, [
        h("div", { class: "module-heading" }, [
          h("span", { class: "module-number" }, `Módulo ${module.number}`),
          h("h2", { class: "module-title" }, module.title),
        ]),
        h("span", { class: "module-count" }, `${done} de ${total} aulas`),
        status === "done"
          ? h("span", { class: "badge badge-done" }, [icon("check", "icon icon-check"), "Concluído"])
          : null,
      ]),
      path,
    ]);
  }

  function phasePicker(state, current) {
    const panel = h(
      "div",
      { class: "phase-picker-panel" },
      h(
        "div",
        { class: "phase-picker-inner" },
        PHASES.map((phase) => {
          const status = phaseStatus(state, phase.number);
          const items = phaseItems(phase.number);
          const done = doneCount(state, items);
          const total = lessonCount(items);
          return h(
            "button",
            {
              class: `phase-card is-${status}${phase.number === viewedPhase ? " is-viewed" : ""}`,
              type: "button",
              "aria-current": phase.number === viewedPhase ? "true" : null,
              onClick: () => {
                viewedPhase = phase.number;
                phasesOpen = false;
                render({ scrollToCurrent: true });
              },
            },
            [
              h("span", { class: "phase-card-top" }, [
                h("span", { class: "phase-card-number" }, `Fase ${phase.number}`),
                status === "done"
                  ? icon("check", "icon icon-check phase-card-check")
                  : status === "locked"
                    ? icon("lock", "icon icon-lock")
                    : h("span", { class: "badge badge-current" }, "Você está aqui"),
              ]),
              h("span", { class: "phase-card-title" }, phase.title),
              h("span", { class: "phase-card-count" }, `${done} de ${total} aulas`),
            ],
          );
        }),
      ),
    );
    panel.inert = !phasesOpen;
    return panel;
  }

  function render({ scrollToCurrent = false } = {}) {
    observers.forEach((observer) => observer.disconnect());
    observers = [];
    const state = progress.state;
    const current = currentItem(state);
    const phase = PHASES.find((p) => p.number === viewedPhase) ?? PHASES[0];
    const viewingCurrent = current && current.phaseNumber === viewedPhase;

    const toggle = h(
      "button",
      {
        class: "button button-ghost phases-toggle",
        type: "button",
        "aria-expanded": String(phasesOpen),
        onClick: () => {
          phasesOpen = !phasesOpen;
          render();
        },
      },
      ["Ver fases", icon("chevron", "icon icon-chevron")],
    );

    const phaseDone = doneCount(state, phaseItems(phase.number));
    const phaseTotal = lessonCount(phaseItems(phase.number));
    root.replaceChildren(
      h("div", { class: "lessons-head" }, [
        h("div", {}, [
          h("h1", { class: "page-title" }, [
            "Fase ",
            h("span", { class: "phase-number-accent" }, String(phase.number)),
          ]),
          h("p", { class: "lessons-subtitle" }, `${phase.title} · ${phaseDone} de ${phaseTotal} aulas feitas`),
        ]),
        !current
          ? h("span", { class: "badge badge-done" }, [icon("check", "icon icon-check"), "Curso concluído"])
          : null,
        h("div", { class: "lessons-head-actions" }, [
          current && !viewingCurrent
            ? h(
                "button",
                {
                  class: "button button-primary",
                  type: "button",
                  onClick: () => {
                    viewedPhase = current.phaseNumber;
                    phasesOpen = false;
                    render({ scrollToCurrent: true });
                  },
                },
                ["Ir para onde estou", icon("arrow", "icon")],
              )
            : null,
          toggle,
        ]),
      ]),
      h("div", { class: `phase-picker${phasesOpen ? " is-open" : ""}` }, phasePicker(state, current)),
      ...phase.modules.map((module) => moduleSection(state, module, current)),
      toast,
    );

    if (scrollToCurrent && viewingCurrent) {
      requestAnimationFrame(() => {
        const node = root.querySelector(".node.is-current");
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.9 || rect.bottom < 0) {
          node.scrollIntoView({
            block: "center",
            behavior: reducedMotion() ? "auto" : "smooth",
          });
        }
      });
    }
  }

  render({ scrollToCurrent: true });

  const unsubscribe = progress.subscribe(() => render());
  const onResize = () => {
    const next = nodesPerRow();
    if (next !== perRow) {
      perRow = next;
      render();
    }
  };
  window.addEventListener("resize", onResize);
  document.fonts?.ready.then(() => {
    if (root.isConnected) render();
  });

  return {
    element: root,
    cleanup() {
      unsubscribe();
      window.removeEventListener("resize", onResize);
      observers.forEach((observer) => observer.disconnect());
      clearTimeout(toastTimer);
    },
  };
}

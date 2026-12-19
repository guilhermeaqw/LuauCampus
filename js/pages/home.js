// Página inicial: um foco só, editor de apoio ao lado, nada abaixo do botão.

import { h, icon } from "../components/dom.js";
import { highlightLine } from "../components/luau-code.js";
import { progress } from "../state/progress.js";
import { currentItem, itemHref, TOTALS } from "../data/course.js";

const EDITOR_CODE = [
  "-- sua mochila no jogo",
  "local mochila = {}",
  "",
  'table.insert(mochila, "Chave")',
  'table.insert(mochila, "Espada")',
  'table.insert(mochila, "Poção")',
  "",
  "for i, item in mochila do",
  "  print(i, item)",
  "end",
];

export function homePage() {
  const current = currentItem(progress.state);
  const started = current && current.id !== "1";
  const target = current ? itemHref(current) : "#/aulas";
  const label = !current ? "Ver o curso" : started ? "Continuar de onde parei" : "Começar a Aula 1";

  return {
    element: h("section", { class: "hero" }, [
      h("div", { class: "hero-inner" }, [
        h("h1", { class: "hero-title" }, [
          "Do primeiro script ao ",
          h("span", { class: "hero-title-accent" }, "jogo publicado."),
        ]),
        h(
          "p",
          { class: "hero-lede" },
          `${TOTALS.modules} módulos práticos. Um passo de cada vez.`,
        ),
        h("a", { class: "button button-primary button-large button-cta", href: target }, [
          label,
          h("span", { class: "button-cta-circle" }, icon("arrow", "icon")),
        ]),
      ]),
      h("div", { class: "hero-editor", "aria-hidden": "true" }, [
        h("div", { class: "hero-editor-head" }, [
          h("span", { class: "hero-editor-dot" }),
          h("span", { class: "hero-editor-dot" }),
          h("span", { class: "hero-editor-dot" }),
          h("span", { class: "hero-editor-file" }, "mochila.lua"),
        ]),
        h(
          "pre",
          { class: "hero-editor-code", id: "hero-editor-code" },
          EDITOR_CODE.map((line, index) =>
            h("span", { class: "code-line" }, [
              h("span", { class: "hero-editor-num" }, String(index + 1)),
              ...highlightLine(line || " "),
            ]),
          ),
        ),
        h("div", { class: "hero-editor-output" }, [
          h("span", { class: "hero-editor-output-label" }, "Output"),
          h("span", {}, "Espada guardada! · Poção guardada! · Chave guardada!"),
        ]),
      ]),
    ]),
    cleanup: typeEditor(),
  };
}

// Editor vivo: digita o trecho em ritmo humano, com cursor piscando.
function typeEditor() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  let pre = null;
  const full = EDITOR_CODE.join("\n");
  let index = 0;
  let timer = null;
  const render = () => {
    const lines = full.slice(0, index).split("\n");
    pre.replaceChildren(
      ...lines.map((line, i) =>
        h("span", { class: "code-line" }, [
          h("span", { class: "hero-editor-num" }, String(i + 1)),
          ...highlightLine(line || " "),
          i === lines.length - 1 ? h("span", { class: "hero-editor-cursor" }) : null,
        ]),
      ),
    );
  };
  const tick = () => {
    index += 1;
    render();
    if (index >= full.length) {
      timer = setTimeout(() => { index = 0; tick(); }, 5200);
      return;
    }
    timer = setTimeout(tick, full[index - 1] === "\n" ? 260 : 34 + Math.random() * 55);
  };
  timer = setTimeout(() => {
    pre = document.getElementById("hero-editor-code");
    if (!pre) return;
    render();
    timer = setTimeout(tick, 950);
  }, 0);
  return () => clearTimeout(timer);
}

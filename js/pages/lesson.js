// Página da aula em largura total, três colunas no desktop:
// passos à esquerda, leitura no centro, progresso e fontes à direita.
// Só a Aula 1 tem conteúdo publicado; as demais mostram o estado delas.

import { h, icon } from "../components/dom.js";
import { codeBlock, outputBlock } from "../components/code-block.js";
import { celebrateHard } from "../components/celebration.js";
import { progress } from "../state/progress.js";
import { LESSON_01 } from "../data/lesson-01.js";
import {
  EASY_SHARE,
  HARD_SHARE,
  LEARNED_SHARE,
  checksOf,
  currentItem,
  isComplete,
  itemById,
  itemHref,
  itemStatus,
  lessonByNumber,
  totalXp,
  xpEarned,
} from "../data/course.js";

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function challengeSection({ id, part, challenge, xp, lessonId, onToggle }) {
  const checkbox = h("input", {
    type: "checkbox",
    class: "check-input",
    checked: progress.checksFor(lessonId)[part],
    onChange: (event) => onToggle(part, event.target.checked),
  });

  const section = h("section", { class: "lesson-section", id }, [
    h("h2", { class: "step-title" }, [
      h("span", { class: "step-number" }, id === "passo-facil" ? "5" : "6"),
      challenge.title,
    ]),
    h("p", {}, challenge.goal),
    codeBlock({ code: challenge.code, where: challenge.where }),
    outputBlock(challenge.output),
    h(
      "div",
      { class: "hints" },
      challenge.hints.map((hint, index) =>
        h("details", { class: "hint" }, [
          h("summary", {}, `Pista ${index + 1}`),
          h("p", {}, hint),
        ]),
      ),
    ),
    h("label", { class: "check-row" }, [
      checkbox,
      h("span", { class: "check-box", "aria-hidden": "true" }, icon("check", "icon")),
      h("span", { class: "check-text" }, "Fiz no Studio e o Output bateu"),
      h("span", { class: "check-xp" }, `+${xp} XP`),
    ]),
  ]);

  return { section, checkbox };
}

export function lessonPage(number) {
  const lesson = lessonByNumber(number);
  if (!lesson) return placeholderPage(null);
  if (lesson.number !== LESSON_01.number) return placeholderPage(lesson);

  const content = LESSON_01;
  const learnedXp = Math.round(lesson.xp * LEARNED_SHARE);
  const easyXp = Math.round(lesson.xp * EASY_SHARE);
  const hardXp = Math.round(lesson.xp * HARD_SHARE);

  const stepsList = h("ol", { class: "steps" });
  const progressBox = h("div", { class: "side-box" });
  const banner = h("div", { class: "lesson-banner", hidden: true });

  const easy = challengeSection({
    id: "passo-facil",
    part: "easy",
    challenge: content.challenges.easy,
    xp: easyXp,
    lessonId: lesson.id,
    onToggle: (part, value) => progress.setCheck(lesson.id, part, value),
  });
  const hard = challengeSection({
    id: "passo-dificil",
    part: "hard",
    challenge: content.challenges.hard,
    xp: hardXp,
    lessonId: lesson.id,
    onToggle: (part, value) => {
      const wasDone = progress.checksFor(lesson.id).hard;
      progress.setCheck(lesson.id, part, value);
      if (!value || wasDone) return;
      const state = progress.state;
      const complete = isComplete(state, lesson.id);
      const next = complete ? currentItem(state) : null;
      celebrateHard({
        lessonLabel: `Aula ${lesson.number}: ${content.title}`,
        xp: hardXp,
        complete,
        next: next
          ? {
              href: itemHref(next),
              label: next.type === "project" ? `Projeto do Módulo ${next.moduleNumber}` : `Aula ${next.number}`,
              title: next.title,
            }
          : null,
        missingEasy: !checksOf(state, lesson.id).easy,
        onMissing: () => scrollToId("passo-facil"),
      });
    },
  });

  const learnedCheckbox = h("input", {
    type: "checkbox",
    class: "check-input",
    checked: progress.checksFor(lesson.id).learned,
    onChange: (event) => progress.setCheck(lesson.id, "learned", event.target.checked),
  });
  const learnedRow = h("label", { class: "check-row" }, [
    learnedCheckbox,
    h("span", { class: "check-box", "aria-hidden": "true" }, icon("check", "icon")),
    h("span", { class: "check-text" }, "Aprendi"),
    h("span", { class: "check-xp" }, `+${learnedXp} XP`),
  ]);

  let previousEarned = null;

  function renderDynamic() {
    const state = progress.state;
    const checks = checksOf(state, lesson.id);
    const complete = isComplete(state, lesson.id);
    const earned = xpEarned(state, lesson);

    learnedCheckbox.checked = Boolean(checks.learned);
    easy.checkbox.checked = checks.easy;
    hard.checkbox.checked = checks.hard;
    easy.section.classList.toggle("is-done", checks.easy);
    hard.section.classList.toggle("is-done", checks.hard);

    const steps = [
      { label: "O que você vai fazer", target: "passo-objetivo", done: Boolean(checks.learned) },
      { label: "Teoria curta", target: "passo-teoria", done: Boolean(checks.learned) },
      { label: "Exemplo comentado", target: "passo-exemplo", done: Boolean(checks.learned) },
      { label: "Num jogo real", target: "passo-jogo-real", done: Boolean(checks.learned) },
      { label: "Prática fácil", target: "passo-facil", done: checks.easy },
      { label: "Prática difícil", target: "passo-dificil", done: checks.hard },
    ];
    stepsList.replaceChildren(
      ...steps.map((step, index) =>
        h("li", {}, [
          h(
            "button",
            {
              class: `step${step.done ? " is-done" : ""}`,
              type: "button",
              onClick: () => scrollToId(step.target),
            },
            [
              h("span", { class: "step-marker" }, step.done ? icon("check", "icon") : String(index + 1)),
              h("span", {}, step.label),
            ],
          ),
        ]),
      ),
    );

    progressBox.replaceChildren(
      h("h2", { class: "side-title" }, "Seu progresso"),
      h(
        "p",
        { class: `side-xp${previousEarned !== null && earned > previousEarned ? " is-gained" : ""}` },
        `${earned} de ${lesson.xp} XP nesta aula`,
      ),
      h(
        "div",
        { class: "xp-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(lesson.xp), "aria-valuenow": String(earned), "aria-label": "XP desta aula" },
        h("span", { style: `width: ${(earned / lesson.xp) * 100}%` }),
      ),
      h("ul", { class: "side-checks" }, [
        h("li", { class: checks.learned ? "is-done" : "" }, [
          checks.learned ? icon("check", "icon icon-check") : h("span", { class: "side-dot" }),
          `Aprendi · ${learnedXp} XP`,
        ]),
        h("li", { class: checks.easy ? "is-done" : "" }, [
          checks.easy ? icon("check", "icon icon-check") : h("span", { class: "side-dot" }),
          `Prática fácil · ${easyXp} XP`,
        ]),
        h("li", { class: checks.hard ? "is-done" : "" }, [
          checks.hard ? icon("check", "icon icon-check") : h("span", { class: "side-dot" }),
          `Prática difícil · ${hardXp} XP`,
        ]),
      ]),
      h("p", { class: "side-total" }, `${totalXp(state)} XP no curso`),
    );

    previousEarned = earned;
    banner.hidden = !complete;
    if (complete) {
      const next = currentItem(state);
      banner.replaceChildren(
        icon("check", "icon icon-banner"),
        h("div", {}, [
          h("strong", {}, "Aula concluída."),
          h(
            "p",
            {},
            next
              ? `A próxima já liberou: ${next.type === "project" ? "projeto do módulo" : `Aula ${next.number}`}, ${next.title}.`
              : "Você concluiu o curso inteiro.",
          ),
        ]),
        h("a", { class: "button button-primary", href: "#/aulas" }, ["Voltar às aulas", icon("arrow", "icon")]),
      );
    }
  }

  const element = h("div", { class: "lesson-layout" }, [
    h("article", { class: "lesson-main" }, [
      h("a", { class: "back-link", href: "#/aulas" }, "← Voltar às aulas"),
      h("p", { class: "side-context lesson-context" }, `Módulo ${lesson.moduleNumber} · ${lesson.moduleTitle}`),
      h("h1", { class: "lesson-title" }, `Aula ${lesson.number}: ${content.title}`),
      h("p", { class: "lesson-objective" }, content.objective),
      h("section", { class: "lesson-section", id: "passo-objetivo" }, [
        h("h2", { class: "step-title" }, [h("span", { class: "step-number" }, "1"), "O que você vai fazer no jogo"]),
        h("ul", { class: "plain-list" }, content.goal.map((item) => h("li", {}, item))),
      ]),
      h("section", { class: "lesson-section", id: "passo-teoria" }, [
        h("h2", { class: "step-title" }, [h("span", { class: "step-number" }, "2"), "Teoria curta"]),
        ...content.theory.map((paragraph) => h("p", {}, paragraph)),
      ]),
      h("section", { class: "lesson-section", id: "passo-exemplo" }, [
        h("h2", { class: "step-title" }, [h("span", { class: "step-number" }, "3"), "Exemplo comentado"]),
        codeBlock({ code: content.example.code, where: content.example.where }),
        outputBlock(content.example.output),
        h("p", {}, "Teste agora: cole no Studio, aperte Play e compare com o Output esperado."),
      ]),
      h("section", { class: "lesson-section", id: "passo-jogo-real" }, [
        h("h2", { class: "step-title" }, [h("span", { class: "step-number" }, "4"), "Onde isso aparece num jogo real"]),
        h("ul", { class: "plain-list" }, content.realUse.map((item) => h("li", {}, item))),
        learnedRow,
      ]),
      easy.section,
      hard.section,
      banner,
    ]),
    h("aside", { class: "lesson-side lesson-side-right" }, [
      progressBox,
      stepsList,
      h("div", { class: "side-box side-sources" }, [
        h("h2", { class: "side-title" }, "Fontes oficiais"),
        h(
          "ul",
          {},
          content.sources.map((source) =>
            h("li", {}, [
              h("a", { href: source.url, target: "_blank", rel: "noopener noreferrer" }, source.label),
              h("span", {}, source.note),
            ]),
          ),
        ),
      ]),
    ]),
  ]);

  renderDynamic();
  const unsubscribe = progress.subscribe(renderDynamic);
  return { element, cleanup: unsubscribe };
}

// Aula ou projeto ainda sem conteúdo publicado, ou ainda bloqueado.
export function placeholderPage(item) {
  const state = progress.state;
  const status = item ? itemStatus(state, item) : "locked";
  const current = currentItem(state);

  const title = item
    ? item.type === "project"
      ? `Projeto do Módulo ${item.moduleNumber}: ${item.title}`
      : `Aula ${item.number}: ${item.title}`
    : "Página não encontrada";

  const message = !item
    ? "Este endereço não existe no curso."
    : status === "locked"
      ? `Esta parte ainda está bloqueada. Conclua ${current ? (current.type === "project" ? "o projeto atual" : `a Aula ${current.number}`) : "a etapa atual"} para liberar.`
      : "O conteúdo desta etapa ainda está em preparação. Ela já está liberada na sua progressão e ganha teoria, desafios e checkmarks quando for publicada.";

  return {
    element: h("div", { class: "page placeholder-page" }, [
      h("a", { class: "back-link", href: "#/aulas" }, "← Voltar às aulas"),
      item
        ? h("p", { class: "lesson-eyebrow" }, `Fase ${item.phaseNumber} · Módulo ${item.moduleNumber} · ${item.xp} XP`)
        : null,
      h("h1", { class: "page-title" }, title),
      h("p", { class: "page-lede" }, message),
      item?.description ? h("p", { class: "placeholder-description" }, item.description) : null,
      status === "locked" && current
        ? h("a", { class: "button button-primary", href: current.type === "project" ? `#/projeto/${current.moduleNumber}` : `#/aula/${current.number}` }, [
            "Ir para onde estou",
            icon("arrow", "icon"),
          ])
        : null,
    ]),
  };
}

export function projectPage(moduleNumber) {
  return placeholderPage(itemById(`projeto-${moduleNumber}`));
}

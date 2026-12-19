// Comemoração em tela cheia ao concluir o desafio difícil: chuva de código
// Luau nas bordas, centro limpo com troféu, XP contando e o próximo passo.
// Quem prefere menos movimento vê a mesma tela calma, sem chuva caindo.

import { h, icon } from "./dom.js";
import { codeRain } from "./luau-code.js";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// next: { href, label, title } da próxima etapa liberada, ou null.
// missingEasy: o difícil caiu, mas falta o fácil para liberar a próxima.
export function celebrateHard({ lessonLabel, xp, complete, next, missingEasy, onMissing }) {
  const previouslyFocused = document.activeElement;
  const xpValue = h("span", { class: "celebration-xp-value" }, "+0");
  const xpLine = h("p", { class: "celebration-xp" }, [xpValue, " XP"]);

  const nextCard = complete
    ? next
      ? h("div", { class: "celebration-next" }, [
          icon("arrow", "icon"),
          h("div", {}, [
            h("span", { class: "celebration-next-label" }, "Próxima etapa liberada"),
            h("strong", {}, `${next.label}: ${next.title}`),
          ]),
        ])
      : h("p", { class: "celebration-note" }, "Você concluiu o curso inteiro.")
    : h(
        "p",
        { class: "celebration-note" },
        "Falta o desafio fácil para liberar a próxima aula.",
      );

  const primary =
    complete && next
      ? h("a", { class: "button button-primary button-large", href: next.href }, [
          `Ir para ${next.label.toLowerCase()}`,
          icon("arrow", "icon"),
        ])
      : missingEasy
        ? h(
            "button",
            {
              class: "button button-primary button-large",
              type: "button",
              onClick: () => {
                close();
                onMissing?.();
              },
            },
            ["Fazer o desafio fácil", icon("arrow", "icon")],
          )
        : h("a", { class: "button button-primary button-large", href: "#/aulas" }, [
            "Ver as aulas",
            icon("arrow", "icon"),
          ]);

  const secondary = h(
    "button",
    { class: "button button-ghost", type: "button", onClick: () => close() },
    "Ficar nesta aula",
  );

  const overlay = h(
    "div",
    {
      class: "celebration",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": complete ? "Aula concluída" : "Desafio difícil concluído",
    },
    [
      codeRain(),
      h(
        "button",
        {
          class: "celebration-close",
          type: "button",
          "aria-label": "Fechar comemoração",
          onClick: () => close(),
        },
        icon("close", "icon"),
      ),
      h("div", { class: "celebration-center" }, [
        h("div", { class: "celebration-trophy" }, [
          icon("trophy", "icon"),
          h("span", { class: "celebration-check" }, icon("check", "icon")),
        ]),
        h("p", { class: "celebration-eyebrow" }, lessonLabel),
        h("h2", { class: "celebration-title" }, complete ? "Aula concluída!" : "Desafio difícil concluído!"),
        xpLine,
        nextCard,
        h("div", { class: "celebration-actions" }, [primary, secondary]),
      ]),
    ],
  );

  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    document.removeEventListener("keydown", onKeydown);
    document.body.classList.remove("is-celebrating");
    overlay.classList.add("is-leaving");
    window.setTimeout(() => overlay.remove(), reducedMotion() ? 0 : 260);
    previouslyFocused?.focus?.();
  }

  function onKeydown(event) {
    if (event.key === "Escape") close();
    if (event.key === "Tab") {
      // Foco preso dentro da comemoração enquanto ela está aberta.
      const focusable = overlay.querySelectorAll("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  // Clicar fora do centro fecha. Clicar num link também fecha antes de navegar.
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay || event.target.closest("a[href]")) close();
  });
  document.addEventListener("keydown", onKeydown);
  document.body.classList.add("is-celebrating");
  document.body.append(overlay);
  primary.focus();

  // XP contando até o valor ganho, com freada suave no fim.
  if (reducedMotion()) {
    xpValue.textContent = `+${xp}`;
  } else {
    const started = performance.now();
    const duration = 950;
    const tick = (now) => {
      if (closed) return;
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      xpValue.textContent = `+${Math.round(xp * eased)}`;
      if (t < 1) requestAnimationFrame(tick);
      else xpLine.classList.add("is-counted");
    };
    requestAnimationFrame(tick);
  }

  return { close };
}

// Bloco de código Luau com botão de copiar e indicação de onde colar.

import { h } from "./dom.js";

export function codeBlock({ code, where = null, label = "Luau" }) {
  const copyButton = h(
    "button",
    {
      class: "copy-button",
      type: "button",
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(code);
          copyButton.textContent = "Copiado";
        } catch {
          copyButton.textContent = "Selecione e copie";
        }
        setTimeout(() => (copyButton.textContent = "Copiar"), 1800);
      },
    },
    "Copiar",
  );

  return h("figure", { class: "code-block" }, [
    h("figcaption", { class: "code-head" }, [
      h("span", { class: "code-label" }, label),
      where ? h("span", { class: "code-where" }, where) : null,
      copyButton,
    ]),
    h("pre", { class: "code-body", tabindex: "0" }, h("code", {}, code)),
  ]);
}

export function outputBlock(output) {
  return h("figure", { class: "code-block code-block-output" }, [
    h("figcaption", { class: "code-head" }, [
      h("span", { class: "code-label" }, "Output esperado"),
      h("span", { class: "code-where" }, "Janela Output do Studio"),
    ]),
    h("pre", { class: "code-body", tabindex: "0" }, h("code", {}, output)),
  ]);
}

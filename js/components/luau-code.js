// Código Luau decorativo com syntax highlighting: flutua nas bordas da
// transição e do loading, e cai como chuva nas bordas da comemoração.
// O centro da tela fica sempre limpo. Tudo aria-hidden, só enfeite.

import { h } from "./dom.js";

const KEYWORDS = new Set([
  "local", "function", "end", "if", "then", "else", "elseif", "for", "while",
  "do", "return", "break", "continue", "repeat", "until", "in", "and", "or",
  "not", "nil", "true", "false", "type", "export",
]);

const BUILTINS = new Set([
  "print", "warn", "pairs", "ipairs", "tostring", "tonumber", "typeof",
  "require", "pcall", "game", "workspace", "script", "Instance", "Vector3",
  "CFrame", "Color3", "UDim2", "Enum", "task", "math", "table", "string",
  "Random", "TweenInfo", "BrickColor", "DateTime",
]);

// Trechos curtos de jogo de verdade, um bloco por vez nas bordas.
const SNIPPETS = [
  ["local mochila = {}", 'table.insert(mochila, "Chave")', "print(#mochila)"],
  ["local function dano(base, defesa)", "  return math.max(1, base - defesa)", "end"],
  ["if moedas >= preco then", "  comprar(item)", "else", '  print("Falta moeda")', "end"],
  ["for i, inimigo in inimigos do", "  inimigo:Atacar()", "end"],
  ["local porta = workspace.Porta", "porta.Touched:Connect(function(toque)", "  abrir()", "end)"],
  ["local vida = 100", "vida -= 25", "print(vida)"],
  ["while true do", "  task.wait(1)", "  gerarMoeda()", "end"],
  ["local parte = Instance.new(\"Part\")", "parte.Position = Vector3.new(0, 10, 0)", "parte.Parent = workspace"],
  ["type Jogador = { nome: string, nivel: number }", "local eu: Jogador = { nome = \"Gui\", nivel = 1 }"],
  ["local rng = Random.new()", "local sorteio = rng:NextInteger(1, 6)", "print(sorteio)"],
  ["-- salva o progresso do jogador", "DataStore:SetAsync(chave, dados)"],
  ["local TweenService = game:GetService(\"TweenService\")", "TweenService:Create(porta, info, { Transparency = 1 }):Play()"],
];

const TOKEN_PATTERN =
  /(--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)|(\s+)|(.)/g;

// Uma linha de Luau vira spans coloridos: palavra-chave magenta, texto verde,
// número âmbar, função da casa azul, comentário apagado.
export function highlightLine(line) {
  const nodes = [];
  let previous = "";
  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const [text, comment, string, number, word, space] = match;
    let className = "tok-punct";
    if (comment) className = "tok-comment";
    else if (string) className = "tok-string";
    else if (number) className = "tok-number";
    else if (space) className = null;
    else if (word) {
      if (KEYWORDS.has(word)) className = "tok-keyword";
      else if (BUILTINS.has(word)) className = "tok-builtin";
      else if (previous === "." || previous === ":") className = "tok-prop";
      else if (/^[A-Z]/.test(word)) className = "tok-type";
      else className = "tok-plain";
    }
    nodes.push(className ? h("span", { class: className }, text) : text);
    if (!space) previous = text;
  }
  return nodes;
}

function snippetBlock(lines, index) {
  return h(
    "pre",
    {
      class: "code-float",
      style: `--float-delay: ${(index % 5) * -1.7}s; --float-time: ${9 + (index % 4) * 2.5}s`,
    },
    lines.map((line) => h("span", { class: "code-line" }, highlightLine(line))),
  );
}

// Blocos flutuando nas bordas esquerda e direita, com o centro livre.
// Usado no loading de entrada e na transição entre páginas.
export function codeEdges() {
  const left = [0, 3, 6, 9].map((i) => snippetBlock(SNIPPETS[i], i));
  const right = [1, 4, 7, 10].map((i) => snippetBlock(SNIPPETS[i], i + 2));
  return h("div", { class: "code-edges", "aria-hidden": "true" }, [
    h("div", { class: "code-edge code-edge-left" }, left),
    h("div", { class: "code-edge code-edge-right" }, right),
  ]);
}

function rainColumn(offset, layer) {
  const lines = [];
  for (let i = 0; i < SNIPPETS.length; i += 1) {
    lines.push(...SNIPPETS[(i + offset) % SNIPPETS.length], "");
  }
  const track = h(
    "div",
    { class: "rain-track" },
    // Conteúdo duplicado para a queda emendar sem salto.
    [0, 1].map(() =>
      h(
        "div",
        { class: "rain-half" },
        lines.map((line) =>
          h("span", { class: "code-line" }, line ? highlightLine(line) : " "),
        ),
      ),
    ),
  );
  return h("div", { class: `rain-column rain-${layer}` }, track);
}

// Chuva de código nas duas bordas, em duas camadas: a de trás desfocada e
// lenta, a da frente nítida. Usada na comemoração de tela cheia.
export function codeRain() {
  return h("div", { class: "code-rain", "aria-hidden": "true" }, [
    h("div", { class: "rain-side rain-side-left" }, [
      rainColumn(2, "back"),
      rainColumn(5, "front"),
      rainColumn(8, "back"),
    ]),
    h("div", { class: "rain-side rain-side-right" }, [
      rainColumn(7, "back"),
      rainColumn(1, "front"),
      rainColumn(10, "back"),
    ]),
  ]);
}

// Conteúdo publicado da Aula 1. As demais aulas existem na grade e ficam
// bloqueadas até ganharem conteúdo próprio neste formato.

export const LESSON_01 = {
  number: 1,
  title: "Guardar itens numa mochila com tables",
  objective: "Guardar vários itens numa variável só e saber quantos são.",
  goal: [
    "Criar a mochila do jogador como uma lista.",
    "Guardar Chave, Espada e Poção nela.",
    "Contar os itens e ler cada um pela posição.",
  ],
  theory: [
    "Table é uma lista. Ela guarda vários itens numa variável só, na ordem em que você coloca.",
    "Você cria uma table vazia com chaves. Depois coloca itens com table.insert, um de cada vez.",
    "Cada item ganha uma posição. A primeira posição é 1, não 0. Você lê um item com colchetes, como mochila[1].",
    "O símbolo # conta os itens da lista. print(#mochila) mostra quantos itens a mochila tem agora.",
  ],
  example: {
    where: "Cole num Script dentro de ServerScriptService e aperte Play",
    code: `-- a mochila começa vazia
local mochila = {}

-- cada item entra no fim da lista
table.insert(mochila, "Chave")
table.insert(mochila, "Espada")

print(#mochila)
print(mochila[1])
print(mochila[2])`,
    output: `2
Chave
Espada`,
  },
  realUse: [
    "Inventário: a mochila do jogador é uma table. Pegar um item é um table.insert.",
    "Inimigos vivos: a partida guarda quem está vivo numa table. Derrotado sai da lista.",
    "Loja e loot: os itens à venda e os drops do baú moram em tables.",
    "Coletáveis da fase: moedas e estrelas esperam numa table até alguém pegar.",
  ],
  sources: [
    {
      label: "Tables",
      note: "O guia oficial de tables em Luau",
      url: "https://create.roblox.com/docs/luau/tables",
    },
    {
      label: "Biblioteca table",
      note: "Referência de insert, remove e companhia",
      url: "https://create.roblox.com/docs/reference/engine/libraries/table",
    },
    {
      label: "Make changes to arrays",
      note: "Tutorial oficial de listas, em inglês",
      url: "https://create.roblox.com/docs/tutorials/fundamentals/coding-5/make-changes-to-arrays",
    },
  ],
  challenges: {
    easy: {
      title: "Prática fácil",
      goal: "Complete o código. No fim, o Output tem que mostrar exatamente o resultado abaixo.",
      where: "Cole num Script dentro de ServerScriptService e aperte Play",
      code: `local mochila = {}

-- adicione "Chave", "Espada" e "Poção" na mochila

print(#mochila)
print(mochila[1])`,
      output: `3
Chave`,
      hints: [
        "Cada item entra com um table.insert próprio. São três linhas novas.",
        'A primeira linha é table.insert(mochila, "Chave"). Repita o padrão para os outros dois itens, na ordem pedida.',
      ],
    },
    hard: {
      title: "Prática difícil",
      goal: "A mochila já vem pronta. Use a Poção, ou seja, tire ela da mochila sem apagar a linha dela. Depois guarde um Mapa no fim. O Output tem que mostrar exatamente o resultado abaixo.",
      where: "Cole num Script dentro de ServerScriptService e aperte Play",
      code: `local mochila = { "Chave", "Espada", "Poção" }

-- tire a "Poção" da mochila
-- guarde um "Mapa" no fim da mochila

print(#mochila)
print(mochila[3])`,
      output: `3
Mapa`,
      hints: [
        "table.find(mochila, \"Poção\") devolve a posição da Poção na lista. Guarde esse número numa variável.",
        "table.remove(mochila, posicao) tira o item daquela posição e fecha o buraco. Os itens depois dele andam uma casa para trás.",
        'Depois de remover, table.insert(mochila, "Mapa") coloca o Mapa no fim, na posição 3.',
      ],
    },
  },
};

# Luau Campus

Curso de Luau e Roblox em site estático: HTML, CSS e JavaScript puros, com
ES modules e nenhum passo de build. São duas páginas, Início e Aulas, mais a
página de cada aula. A grade completa tem 5 fases, 30 módulos e 360 aulas,
com progressão linear e bloqueio: a próxima aula libera quando os desafios
fácil e difícil da atual estão marcados.

## Como rodar

Qualquer servidor de arquivos estáticos serve. Na raiz desta pasta:

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`. Abrir o `index.html` direto pelo
`file://` não funciona, porque ES modules exigem HTTP.

## Deploy no Netlify

Sem build e com publish na raiz, como está no `netlify.toml`:

- Arraste esta pasta para a área de deploy manual do Netlify, ou
- Conecte o repositório e aponte o diretório base para esta pasta, deixando
  o comando de build vazio.

As rotas usam hash (`#/aulas`, `#/aula/1`), então não é preciso regra de
redirecionamento.

## Estrutura

```text
index.html              casca da página, carrega CSS e o módulo principal
netlify.toml            publish na raiz, sem build
css/
  tokens.css            cores, fontes e medidas
  base.css              reset leve e tipografia
  layout.css            barra superior e grades das páginas
  components.css        botões, linhas, código, checkmarks, salvamento
  pages.css             Início, Aulas e leitura da aula
js/
  main.js               ponto de entrada
  router.js             rotas por hash
  state/
    progress.js         progresso salvo no navegador (localStorage versionado)
    streak.js           sequência de dias seguidos entrando na plataforma
  data/
    curriculum.js       grade gerada: fases, módulos, aulas e projetos
    course.js           ordem linear, bloqueios, XP e conclusão
    lesson-01.js        conteúdo publicado da Aula 1
  components/
    dom.js              criação de elementos e ícones
    topbar.js           barra superior com XP e sequência
    celebration.js      comemoração em tela cheia com chuva de código
    luau-code.js        código Luau flutuante com cores de sintaxe
    code-block.js       bloco de código com copiar e Output esperado
  pages/
    home.js             Início
    lessons.js          Aulas, roadmap visual com caminho das aulas
    lesson.js           página da aula e páginas de etapas sem conteúdo
tools/
  build_curriculum.py   gera js/data/curriculum.js a partir da grade em Markdown
```

## Progresso e XP

O progresso fica no `localStorage` do navegador, na chave
`luau-campus:progress`, num envelope versionado com `version`,
`revision` e `updatedAt` (contrato em `docs/arquitetura.md`). Cada aula e
projeto guarda os checkmarks
`easy` e `hard`. XP e bloqueios são derivados desse estado: o desafio fácil
vale 30% do XP da aula, o difícil vale 70%, e o projeto do módulo vale de
500 a 1.500 XP conforme a fase.

## Sequência de dias

Na barra superior fica o foguinho da sequência: quantos dias seguidos o aluno
entrou na plataforma, contando pela data local dele. Fica no `localStorage`,
na chave `luau-campus:streak`, no mesmo padrão versionado. Pular um dia
recomeça a contagem em 1. Tudo é salvo localmente no navegador, sem conta
nem nuvem.

## Atualizar a grade

Os nomes de fases, módulos e aulas vêm da grade curricular em Markdown.
Depois de editar a grade, regenere os dados:

```bash
python3 tools/build_curriculum.py
```

O script procura a grade em `../grade-curricular-roblox-profissional.md` ou
aceita o caminho como argumento. Ele confere a contagem final de 5 fases,
30 módulos e 360 aulas (336 aulas da grade mais 24 reforços obrigatórios,
que entram no fim do módulo citado no título de cada reforço).

## Publicar o conteúdo de uma nova aula

Hoje só a Aula 1 tem conteúdo. Para publicar outra, crie
`js/data/lesson-<número>.js` no mesmo formato de `lesson-01.js` (teoria,
exemplo com Output esperado, uso num jogo real, fontes oficiais e os dois
desafios com pistas) e ligue o arquivo em `js/pages/lesson.js`. A estrutura,
o bloqueio e os checkmarks já funcionam para qualquer aula da grade.

## Testes

Sem dependências, só Node 22 ou mais novo:

```bash
npm test      # lógica: bloqueio linear, XP, progresso e dado corrompido
npm run perf  # peso e tempo de carregamento local, com orçamento
```

Os dois rodam no GitHub Actions a cada push na `main` e em pull requests
(`.github/workflows/testes.yml`).

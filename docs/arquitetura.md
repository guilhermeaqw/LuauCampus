# Arquitetura — Luau Campus

Site estático standalone (HTML/CSS/JS puro, ES modules, sem build), hospedado
no Netlify com deploy automático a partir do GitHub. Este documento registra as
decisões de backend/infraestrutura: salvamento de progresso, segurança,
cache/headers e estrutura do repositório.

## Decisão principal: progresso em `localStorage` versionado (agora)

Na fase atual o progresso é salvo **no navegador do aluno**, em `localStorage`,
atrás de uma camada de abstração (módulo de armazenamento em `js/state/`). Nada de servidor, banco ou
contas por enquanto.

### Por quê

| Critério | `localStorage` versionado | Netlify Functions + banco |
|---|---|---|
| Custo | Zero; site 100% estático no plano gratuito | Functions + banco gerenciado; custo e limites de uso a monitorar |
| Complexidade | Um módulo JS, sem deploy de backend | API, autenticação, banco, migrations, segredos, monitoramento |
| Contas/login | Não precisa | Obrigatório — sem login, qualquer pessoa escreve no banco de qualquer um |
| Offline | Funciona sempre, leitura/escrita instantâneas | Depende de rede; latência e cold start das Functions |
| Privacidade/LGPD | Nenhum dado sai do aparelho; nada a vazar | Vira controlador de dados pessoais: política de privacidade, exclusão de conta, backup |
| Sincronização entre aparelhos | Não tem (limitação aceita nesta fase) | Tem |
| Risco de perda | Limpar dados do navegador apaga o progresso | Progresso sobrevive à troca de aparelho |
| Abuso | Irrelevante (dado é do próprio aluno) | Endpoint público exige rate limit, validação e anti-abuso |

O site hoje tem um aluno e nenhum recurso social (ranking, certificado,
turma). Backend agora seria pagar complexidade e superfície de ataque por um
benefício — sincronização — que ainda não é necessário. A mitigação dos dois
pontos fracos do `localStorage` (perda e troca de aparelho) é o
**exportar/importar progresso em JSON**, descrito abaixo.

## Contrato de armazenamento

Toda leitura/escrita passa pelo módulo de armazenamento em `js/state/`. Nenhum outro módulo acessa
`localStorage` diretamente. Isso é o que torna a migração futura barata: troca-se
a implementação do módulo, não o site inteiro.

### Chave e formato

- Chave única: `luau-campus:progress`
- Valor: JSON com envelope versionado:

```json
{
  "version": 1,
  "revision": 42,
  "updatedAt": "2026-12-19T17:54:00.000Z",
  "lessons": {
    "pathfinding-01": { "status": "done", "completedAt": "...", "score": 90 }
  },
  "xp": 1250,
  "settings": { "theme": "dark" }
}
```

Regras:

1. **`version` é a versão do esquema**, não do site. Só sobe quando o formato
   muda de forma incompatível.
2. **IDs de lição são estáveis para sempre.** Renomear um ID órfã o progresso
   salvo sob o nome antigo. ID novo = lição nova; ID aposentado fica no JSON
   sem uso (inofensivo).
3. `revision` incrementa a cada escrita e `updatedAt` registra o instante —
   são a base para resolver conflito entre abas hoje e entre aparelhos amanhã.

### Leitura defensiva

- `JSON.parse` dentro de `try/catch`. Se falhar ou a validação de formato
  reprovar, o conteúdo bruto é copiado para
  `luau-campus:progress:corrupt-<timestamp>` (para diagnóstico/recuperação
  manual) e o site sobe com progresso vazio — nunca com tela quebrada.
- Se `version` for menor que a atual, rodam **funções de migração em cadeia**
  (`migrateV1toV2`, `migrateV2toV3`…), cada uma testável isoladamente, e o
  resultado é regravado já no formato novo.
- Se `version` for **maior** que a conhecida (aluno voltou a uma versão antiga
  do site), não sobrescrever: preservar o dado e avisar. Apagar progresso de
  uma versão futura é o pior erro possível aqui.

### Escrita

- Debounce de ~300 ms para não gravar a cada clique/tecla.
- Flush imediato em `visibilitychange` (aba oculta) e `pagehide`, para não
  perder a última ação ao fechar a aba.
- `try/catch` em `setItem`: cota estourada ou modo privativo não podem quebrar
  a aula. O progresso da lição é pequeno (KBs); a cota típica é ~5 MB por
  origem — folga enorme, desde que imagens/áudio nunca entrem no JSON.

### Múltiplas abas

Ouvir o evento `storage`: se outra aba gravou uma `revision` maior, recarregar
o estado em memória (ou mesclar por lição, vencendo o `completedAt` mais
recente). Sem isso, a aba antiga sobrescreve o avanço feito na aba nova.

### Exportar / importar (obrigatório nesta fase)

- Botão "Exportar progresso" baixa o JSON acima como arquivo.
- "Importar" lê o arquivo, valida esquema e versão (passando pelas mesmas
  migrações), mostra um resumo (lições concluídas, XP, data) e só substitui
  após confirmação.
- É o backup, a troca de aparelho e o plano B contra limpeza do navegador —
  tudo em um recurso só. Sem ele, a decisão por `localStorage` fica frágil.

## Salvamento local (decisão atual)

Sem conta e sem nuvem: progresso e sequência de dias vivem no
`localStorage` do navegador, em envelopes versionados
(`luau-campus:progress` e `luau-campus:streak`), com leitura defensiva e
sincronia entre abas. Em outro aparelho ou navegador, começa do zero.

A sequência de dias seguidos (o foguinho da barra superior) guarda
`current`, `longest` e `lastVisit` (data local do aluno, `AAAA-MM-DD`). A
regra de soma/recomeço é uma função pura (`nextStreak`).

## Caminho de evolução: contas e sincronização

Gatilhos para sair do `localStorage`: aluno querendo continuar em outro
aparelho, abertura para outros alunos, ranking/turma ou certificado. Antes
disso, backend é custo sem retorno.

Quando o gatilho chegar, nesta ordem:

1. **Autenticação gerenciada** (provedor OIDC gerenciado). Não escrever login próprio, não guardar senha.
2. **API mínima em Netlify Functions**: `GET /progress`, `PUT /progress`,
   `GET /profile` e `PUT /profile`, validando o JWT do provedor no servidor e
   derivando o `user_id` do token — nunca de um parâmetro enviado pelo
   cliente. A foto sai do JSON e vai para armazenamento de objetos (ex.:
   Netlify Blobs ou o storage do provedor de auth), com a URL pública no
   perfil; data URL em banco é dívida.
3. **Banco Postgres gerenciado**, tabela enxuta:

   ```sql
   progress (
     user_id    text primary key,
     version    int  not null,   -- mesma versão de esquema do cliente
     revision   int  not null,
     data       jsonb not null,  -- o mesmo JSON de hoje
     updated_at timestamptz not null
   )
   ```

   Guardar o JSON inteiro (em vez de normalizar por lição) mantém o cliente
   quase intacto. Normalizar só se surgirem consultas de verdade (ranking,
   relatório de turma).
4. **Estratégia local-first**: o `localStorage` continua sendo a fonte
   imediata (site rápido e offline); a sincronização é uma camada por cima —
   envia em segundo plano, baixa ao abrir, e em conflito mescla por lição
   (conclusão é monotônica: lição feita em qualquer aparelho fica feita; XP é
   recalculado das lições, não somado às cegas).
5. **Concorrência otimista**: `PUT` carrega a `revision` conhecida; se o
   servidor estiver à frente, responde 409 e o cliente baixa, mescla e tenta
   de novo. Nada de lock.
6. **Primeiro login com progresso local existente**: oferecer enviar o
   progresso do aparelho para a conta (é o caso real do aluno atual) em vez de
   começar do zero.

O que muda no cliente nessa migração: o módulo de armazenamento em `js/state/` ganha a camada de sync e
a tela ganha login. Currículo, lições e UI não mudam — desde que o contrato
acima seja respeitado desde já.

## Segurança

- **Nenhum segredo no frontend.** Tudo que vai para o navegador é público,
  inclusive o conteúdo do repositório se ele for público. Chave de API só
  existe no futuro backend, em variável de ambiente do Netlify.
- **XSS é o risco real de um site de curso**: exemplos de código Luau e
  qualquer texto do aluno devem entrar no DOM via `textContent` ou escapados —
  nunca `innerHTML` com conteúdo não confiável. Um XSS aqui roubaria o
  progresso e, na fase de contas, a sessão.
- **Headers** (no `netlify.toml`): CSP restritiva (`default-src 'self'`,
  `object-src 'none'`, `frame-ancestors 'none'`), `X-Content-Type-Options:
  nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e
  `Permissions-Policy` desligando câmera/microfone/geolocalização.
  - A CSP assume scripts em módulos externos (sem script inline) e libera
    Google Fonts. Se o frontend adotar CDN ou script inline, ajustar a CSP no
    mesmo commit — nunca afrouxar para `'unsafe-inline'` em `script-src` sem
    necessidade comprovada.
- **`docs/` não é publicado**: como o publish é a raiz do repositório, um
  redirect força 404 em `/docs/*` para a documentação interna não virar página
  pública.
- Na fase de contas: token de sessão só via SDK do provedor (curta duração),
  nada de credencial em `localStorage` por conta própria, e toda autorização
  conferida no servidor.

## Cache e headers (Netlify)

Sem build, os arquivos não têm hash no nome (`app.js`, não `app.a1b2c3.js`),
então **cache longo e imutável é proibido** para HTML/CSS/JS: o aluno ficaria
preso numa versão velha do curso. Política adotada no `netlify.toml`:

| Recurso | `Cache-Control` | Motivo |
|---|---|---|
| HTML | padrão do Netlify (revalidação a cada acesso) | Página nova aparece no próximo acesso |
| `/css/*`, `/js/*` | `public, max-age=3600, must-revalidate` | Equilíbrio: deploy propaga em até 1 h; `must-revalidate` evita servir velho depois disso |
| imagens/fontes (`/assets/*`) | `public, max-age=604800` | Mudam raramente; ao trocar uma imagem, trocar também o nome do arquivo |

Se um dia entrar um passo de build com fingerprint nos nomes, aí sim
`max-age=31536000, immutable` para os assets com hash.

Deploy: branch `main` = produção, build command vazio, publish = raiz (`.`).
Pull requests geram Deploy Previews automaticamente — é onde se confere uma
lição nova antes de publicar. Sem redirect curinga `/* → /index.html`: o site
é multipágina (ou usa hash routing); redirect curinga esconderia 404 de verdade
e quebraria links errados em silêncio.

## Estrutura do repositório

```
luau-campus-site/
├── index.html              # entrada; demais páginas ao lado, se houver
├── css/                    # estilos (sem pré-processador)
├── js/
│   ├── state/              # estado e armazenamento: ÚNICO acesso a localStorage; migrações aqui
│   ├── data/               # dados das lições/trilhas, separados da engine
│   ├── pages/              # telas
│   └── components/         # peças de UI reutilizáveis
├── assets/                 # imagens e fontes (nome muda quando o conteúdo muda)
├── docs/
│   └── arquitetura.md      # este arquivo (não publicado)
├── netlify.toml            # publish, headers, redirects
└── README.md               # como rodar local e como publicar
```

Convenções de manutenção:

- **Conteúdo separado de engine**: lição nova é dado em `js/data/`, não
  código novo. Quem escreve aula não precisa tocar na lógica de progresso.
- **IDs de lição imutáveis** (ver contrato acima) — é a regra mais importante
  do repositório inteiro.
- Mudança de formato de progresso = subir `version` + escrever a migração +
  testar com um JSON antigo real exportado.
- Rodar local com qualquer servidor estático (`npx serve .` ou equivalente);
  abrir via `file://` quebra ES modules e `localStorage` por origem.
- `main` sempre publicável: trabalho em branch + PR com Deploy Preview.

## Riscos assumidos

1. **Perda de progresso** ao limpar dados do navegador ou trocar de aparelho —
   mitigado por exportar/importar, não eliminado. Comunicar isso na UI.
2. **Sem sincronização** nesta fase: progresso é por navegador/aparelho.
3. **CSP pode quebrar** fonte/CDN/script inline adicionados sem atualizar o
   `netlify.toml` — sintoma: recurso bloqueado no console; correção é ajustar a
   política, não removê-la.
4. **Cache de 1 h em CSS/JS**: correção urgente pode levar até 1 h para chegar
   a quem já visitou; renomear o arquivo força atualização imediata.

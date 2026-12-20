
const phases=[{"title": "Primeiros scripts", "req": "Comece com um projeto vazio no Studio. Nenhuma experiência anterior.", "out": "Uma sala com uma parede invisível, uma porta e uma placa de pressão.", "proof": "Mude qual peça abre a porta sem reescrever o mecanismo.", "refs": ["rbsc", "rbm"], "mods": [{"title": "Do bloco ao primeiro script", "goal": "Monte e salve uma parede invisível que bloqueia o personagem.", "less": ["Comece na Baseplate e organize Explorer, Properties e Output", "Crie uma peça, ajuste tamanho e fixe com Anchored", "Escreva a primeira instrução em um Script", "Leia o caminho de script.Parent até a peça", "Controle Transparency e CanCollide separadamente", "Pare a execução, salve o projeto e recupere uma versão"]}, {"title": "Valores que o jogo lembra", "goal": "Exiba o saldo antes e depois de uma compra simulada.", "less": ["Use print para acompanhar a execução linha a linha", "Guarde números, textos e booleanos com local", "Diferencie nome, valor, atribuição e igualdade", "Calcule preço, desconto, resto e arredondamento", "Monte mensagens com interpolação e conversões", "Descubra por que uma referência vale nil"]}, {"title": "Decisões e regras", "goal": "Escreva a regra de acesso à sala para visitantes e membros.", "less": ["Compare valores e inclua o limite correto", "Escolha caminhos com if, elseif e else", "Combine and, or e not com parênteses", "Entenda por que zero e texto vazio contam como verdadeiros", "Organize condições numa tabela de decisões", "Siga um erro no Output até a linha que o causou"]}, {"title": "Funções e eventos", "goal": "Ligue uma placa à porta e explique quando a ação acontece.", "less": ["Agrupe instruções em uma função local", "Receba a peça como parâmetro e devolva um resultado", "Diferencie chamar uma função de passar uma função", "Conecte um evento com Connect", "Identifique a peça recebida por Touched e filtre contatos", "Guarde o estado aberto para evitar ativações repetidas"]}]}, {"title": "Fluência em Luau", "req": "Requer funções, eventos e decisões da fase 1.", "out": "Um cofre que recebe, consulta e remove itens em memória.", "proof": "Troque os itens por nomes de uma fila e preserve a ordem ao remover alguém.", "refs": ["luau", "rbsc"], "mods": [{"title": "Funções que podem ser reutilizadas", "goal": "Separe o cálculo do preço da alteração do saldo.", "less": ["Delimite escopo local e evite sombrear nomes", "Use retornos antecipados e condições de entrada", "Trabalhe com múltiplos retornos e argumentos opcionais", "Entenda captura de variáveis em closures", "Passe comportamentos por callbacks", "Diferencie função pura de alteração de estado"]}, {"title": "Repetição, texto e tempo", "goal": "Construa uma sequência de luzes que para quando a sala fecha.", "less": ["Gere uma sequência com for numérico", "Escolha entre while e repeat sem travar a execução", "Use break e continue sem perder o fluxo", "Manipule strings, padrões, bytes e caracteres UTF-8", "Distribua ações no tempo com task.wait e task.delay", "Meça o tempo real decorrido em vez de contar esperas"]}, {"title": "Listas e remoção segura", "goal": "Retire uma poção sem apagar a chave quando outro item faltar.", "less": ["Crie uma tabela usada como lista e leia índices a partir de 1", "Adicione itens e interprete o operador de comprimento em listas densas", "Percorra valores e índices com iteração generalizada", "Busque a posição e trate uma resposta nil", "Remova sem criar buracos nem pular elementos", "Ordene itens com uma função de comparação"]}, {"title": "Dicionários, referências e erros", "goal": "Construa um catálogo e duas mochilas que não compartilham quantidades.", "less": ["Represente itens com campos e chaves estáveis", "Conte unidades com um dicionário e represente conjuntos", "Diferencie identidade de igualdade de conteúdo", "Compare cópia rasa, cópia profunda e congelamento", "Use breakpoints, pilha de chamadas e inspeção de variáveis", "Escolha entre retorno de erro, assert e pcall"]}]}, {"title": "Algoritmos e Luau tipado", "req": "Requer as coleções e funções da fase 2.", "out": "Um catálogo tipado com busca, estoque e fila de pedidos.", "proof": "Justifique a estrutura de busca e mostre como o custo cresce de 100 para 10 mil itens.", "refs": ["types", "luau", "mit", "sw"], "mods": [{"title": "Módulos e tipos", "goal": "Exponha uma interface pequena para consultar e reservar itens.", "less": ["Divida um Script em ModuleScripts com require", "Entenda cache por ambiente e dependências circulares", "Ative o modo strict e leia o diagnóstico de tipos", "Declare tipos de tabelas, funções e campos opcionais", "Exporte tipos e represente estados por uniões discriminadas", "Refine tipos e diferencie any de unknown"]}, {"title": "Estruturas de dados e custos", "goal": "Compare uma fila com índices móveis e uma lista que remove do início.", "less": ["Conte operações e estime memória auxiliar", "Compare custos constantes, logarítmicos, lineares e quadráticos", "Escolha vetor, dicionário ou conjunto conforme a consulta", "Implemente pilha, fila e buffer circular", "Compare busca linear e binária em dados ordenados", "Meça custo de ordenar uma vez ou buscar repetidamente"]}, {"title": "Raciocínio discreto e algoritmos", "goal": "Descubra quais salas são acessíveis e encontre a rota com menos portas.", "less": ["Modele conjuntos, relações, implicações e contraexemplos", "Defina invariantes, casos-base e condições de término", "Use recursão em árvores e substitua por uma pilha", "Modele grafos por listas de adjacência", "Use busca em largura para caminhos sem pesos", "Use busca em profundidade para detectar ciclos de dependência"]}, {"title": "Abstrações de Luau", "goal": "Entregue uma coleção genérica com operações e limites documentados.", "less": ["Parametrize uma coleção com genéricos", "Leia pacotes de tipos e funções variádicas", "Compare métodos com dois-pontos e funções com ponto", "Entenda metatables, __index e metamétodos", "Escolha composição, closures ou objetos conforme o estado", "Documente pré-condições, pós-condições e invariantes"]}]}, {"title": "Sistemas dentro do Studio", "req": "Requer módulos, estados e tipos da fase 3.", "out": "Um conjunto de salas que ligam, desligam e podem ser recriadas.", "proof": "Crie e destrua a mesma sala repetidamente sem duplicar callbacks nem objetos.", "refs": ["rbm", "rbsc", "sw", "rbs"], "mods": [{"title": "Modelo de dados do Roblox", "goal": "Monte uma sala a partir de um modelo e de uma configuração.", "less": ["Diferencie Instance, classe, serviço e hierarquia", "Localize Workspace, ServerStorage e ReplicatedStorage", "Entenda onde rodam Script, LocalScript e RunContext", "Crie, clone, agrupe e destrua instâncias", "Escolha FindFirstChild ou WaitForChild com prazo", "Consulte tipos e exemplos na documentação do Creator Hub"]}, {"title": "Componentes orientados a dados", "goal": "Faça qualquer porta marcada funcionar sem copiar scripts.", "less": ["Separe configuração, estado e comportamento", "Leia e observe atributos", "Use tags e CollectionService para registrar peças", "Atenda objetos existentes e os que chegam depois", "Desconecte sinais e libere recursos no fim da vida", "Organize a inicialização sem depender da ordem dos scripts"]}, {"title": "Tempo e concorrência", "goal": "Implemente um temporizador que admite pausa, reinício e cancelamento.", "less": ["Relacione quadro, atualização e simulação no RunService", "Use delta de tempo e compare passos fixos e variáveis", "Escolha task.spawn, defer e delay", "Entenda suspensão, retomada e corrotinas", "Reproduza duas tarefas disputando o mesmo recurso", "Cancele trabalho antigo e descarte respostas atrasadas"]}, {"title": "Estado e integração", "goal": "Coordene espera, rodada e encerramento em uma máquina de estados.", "less": ["Desenhe estados e transições permitidas", "Defina quem pode alterar cada dado", "Escolha chamada direta ou evento local com Bindables", "Separe a regra do relógio e das peças do cenário", "Registre transições para reproduzir defeitos", "Crie uma verificação automatizada das transições válidas"]}]}, {"title": "Matemática e simulação 3D", "req": "Requer repetição, tempo e modelos da fase 4. A álgebra necessária entra aqui.", "out": "Uma plataforma móvel com sensores, alvos e trajetórias previsíveis.", "proof": "Explique em qual espaço cada posição foi calculada e demonstre o comportamento em taxas de quadros diferentes.", "refs": ["dp", "mit", "rbp"], "mods": [{"title": "Vetores e geometria", "goal": "Mostre alvos dentro de um cone de visão.", "less": ["Relacione unidades, eixos, sinais e coordenadas", "Calcule distância, direção e magnitude com Vector3", "Normalize sem dividir pelo vetor zero", "Converta graus e radianos e use seno e cosseno", "Determine o campo de visão com produto escalar", "Construa eixos e normais com produto vetorial"]}, {"title": "Transformações e movimento", "goal": "Mova uma plataforma mantendo seus pontos de referência locais.", "less": ["Interprete bases, matrizes e transformações com CFrame", "Converta pontos e direções entre espaço local e global", "Componha rotações e translações na ordem correta", "Oriente modelos com lookAt, pivôs e PivotTo", "Compare interpolação linear, amortecimento e TweenService", "Relacione velocidade, aceleração e integração numérica"]}, {"title": "Física e colisões", "goal": "Construa uma ponte articulada e identifique quais peças formam um corpo.", "less": ["Relacione massa, centro de massa e assemblies", "Compare força contínua, impulso e velocidade", "Use Attachments e constraints de movimento", "Ajuste colisão, toque e consulta por propriedade", "Configure grupos de colisão por finalidade", "Explique propriedade de rede da física e seus limites"]}, {"title": "Sensores e consultas espaciais", "goal": "Faça uma plataforma parar diante de um obstáculo.", "less": ["Diferencie contato físico, interseção e linha de visão", "Faça raycasts com filtros e interprete a normal", "Use consultas de caixa, raio e sobreposição", "Escolha varredura de volume para objetos rápidos", "Calcule projéteis com gravidade e subdivisão de trajetória", "Visualize consultas e limite o trabalho por quadro"]}]}, {"title": "Multiplayer confiável", "req": "Requer estado, tipos e física das fases 3 a 5.", "out": "Uma sala cooperativa em que o servidor controla acesso e recompensas.", "proof": "Com dois jogadores, demonstre que uma solicitação repetida não concede duas recompensas.", "refs": ["rbs", "net", "rbt"], "mods": [{"title": "Cliente, servidor e replicação", "goal": "Desenhe o fluxo de uma ação de jogador até a mudança no mundo.", "less": ["Separe entrada, apresentação e regras autoritativas", "Observe quais objetos e mudanças replicam", "Diferencie estado global, por sessão e por jogador", "Trate entrada, saída e retorno do personagem", "Distinga posse física de permissão de jogo", "Observe cliente e servidor separados no Studio"]}, {"title": "Protocolos remotos", "goal": "Implemente uma solicitação de abertura de porta com resposta clara.", "less": ["Defina um contrato de mensagem com versão e identificador", "Escolha RemoteEvent ou RemoteFunction e avalie bloqueios", "Reserve UnreliableRemoteEvent para dados descartáveis", "Valide o formato recebido antes de converter tipos", "Envie estados iniciais e mudanças incrementais", "Recupere a interface quando uma resposta não chega"]}, {"title": "Segurança das regras", "goal": "Garanta que só o servidor decida se uma recompensa é válida.", "less": ["Mapeie ações importantes e fontes de confiança", "Confira jogador, posse, distância e estado no servidor", "Valide limites numéricos, valores não finitos e tamanhos", "Controle frequência por jogador e por operação", "Torne a concessão idempotente e elimine corridas", "Registre recusas sem expor dados pessoais"]}, {"title": "Tempo de rede e consistência", "goal": "Mantenha a porta coerente para quem entra no meio da partida.", "less": ["Distinga latência, variação de atraso e perda", "Compare interpolação, previsão local e reconciliação", "Trate mensagens antigas, duplicadas e fora de ordem", "Recupere estado após reconexão", "Simule vários clientes e condições de rede no Studio", "Meça tráfego e reduza atualizações redundantes"]}]}, {"title": "Experiência do jogador", "req": "Requer a separação entre cliente e servidor da fase 6.", "out": "Um personagem com ação contextual, câmera, interface e retorno audiovisual.", "proof": "Execute a mesma ação por teclado, toque e controle, inclusive após reaparecer.", "refs": ["rbui", "rbt", "dp"], "mods": [{"title": "Personagens e ferramentas", "goal": "Faça uma ferramenta continuar funcional depois do reaparecimento.", "less": ["Mapeie Player, Character, Humanoid e partes do avatar", "Acompanhe criação, morte e reaparecimento", "Trate diferenças de rig, escala e acessórios", "Configure pontos de nascimento e movimento", "Equipe e desequipe Tools sem duplicar eventos", "Separe a animação local do efeito decidido pelo servidor"]}, {"title": "Entrada e câmera", "goal": "Implemente interação próxima com suporte a diferentes dispositivos.", "less": ["Mapeie ações em vez de teclas isoladas", "Combine Input Action System e leitura pelo UserInputService", "Alterne teclado, toque e controle durante a sessão", "Trate foco, menus e entrada consumida", "Posicione a câmera e converta tela em direção no mundo", "Reduza tremores, obstrução e desconforto de movimento"]}, {"title": "UI e acessibilidade", "goal": "Entregue uma mochila navegável sem mouse e com texto ampliado.", "less": ["Organize ScreenGui e elementos em contêineres", "Combine escala, deslocamento, âncoras e layouts", "Respeite áreas seguras, rolagem e telas estreitas", "Atualize a interface a partir do estado confirmado", "Use contraste, foco visível, texto adaptável e alternativas à cor", "Localize textos, plurais e formatos e confira no emulador"]}, {"title": "Animação, áudio e efeitos", "goal": "Comunique uma ação disponível, bloqueada ou concluída.", "less": ["Crie animações e controle faixas com Animator", "Combine prioridade, mistura e marcadores", "Sincronize pistas visuais sem confiar nelas para a regra", "Organize áudio espacial, grupos e limites de volume", "Combine partículas, feixes, trilhas e iluminação", "Ofereça efeitos reduzidos e limpe recursos ao encerrar"]}]}, {"title": "Sistemas de gameplay", "req": "Requer matemática, rede e apresentação das fases 5 a 7.", "out": "Uma experiência cooperativa com objetivos, NPCs e progressão em memória.", "proof": "Adicione um novo item e um novo objetivo por configuração e documente onde uma regra nova ainda exige código.", "refs": ["dp", "net", "mit"], "mods": [{"title": "Design de sistemas e probabilidade", "goal": "Modele um ciclo de exploração e recompensa com chances justificadas.", "less": ["Defina objetivo, ação, consequência e repetição", "Especifique vitória, derrota, dificuldade e retorno", "Use amostragem com semente para reproduzir uma partida", "Calcule probabilidades condicionais e recompensas ponderadas", "Estime média, variância e valor esperado", "Simule muitas rodadas e compare previsão com resultado"]}, {"title": "Combate e habilidades", "goal": "Crie uma habilidade com custo, recarga e interrupção.", "less": ["Separe descrição da habilidade e execução", "Modele recursos, recarga e estados incompatíveis", "Calcule acertos, alcance e bloqueio no servidor", "Componha dano, defesa, efeitos e duração", "Trate interrupções, morte e limpeza de ações", "Sincronize indicação local e confirmação do resultado"]}, {"title": "IA e navegação", "goal": "Faça um NPC patrulhar, perseguir e voltar ao posto.", "less": ["Modele percepção, memória e decisão", "Compare máquinas de estado e árvores de comportamento", "Calcule rotas com PathfindingService e trate bloqueios", "Implemente fila de prioridade com heap", "Compare Dijkstra e A* com heurística e pesos", "Distribua decisões entre quadros e limite recálculos"]}, {"title": "Inventário, missões e economia", "goal": "Conecte uma missão a coleta, crafting e progressão.", "less": ["Separe identificador de item, definição e exemplar", "Modele quantidade, capacidade e equipamento", "Planeje receitas e produção sem perda parcial", "Defina pré-requisitos de missões como grafo", "Balanceie fontes e gastos de recursos", "Associe objetivos individuais e de equipe a rodadas"]}]}, {"title": "Dados duráveis e serviços", "req": "Requer contratos de rede e inventário das fases 6 e 8.", "out": "Um perfil persistente com migração, recuperação e fila entre servidores.", "proof": "Simule falhas de gravação e retorno de uma versão anterior sem apagar progresso válido.", "refs": ["data", "rbc", "net"], "mods": [{"title": "Modelagem e persistência", "goal": "Salve e recarregue um perfil versionado em ambiente isolado.", "less": ["Defina identidade, chaves, esquema e dados mínimos", "Separe objetos em memória de representações serializáveis", "Compare armazenamento por chave, índices e relações", "Isole DataStoreService atrás de uma interface", "Compare leitura, substituição e atualização condicional", "Distinga ausência de dados de erro de leitura"]}, {"title": "Confiabilidade do perfil", "goal": "Preserve um perfil sob escritas concorrentes e encerramento do servidor.", "less": ["Trate orçamentos, limites e repetição com espera crescente", "Planeje salvamento periódico e encerramento com BindToClose", "Coordene sessões com expiração e recuperação", "Migre versões de forma repetível e compatível", "Reconcilie operações interrompidas entre chaves", "Ensaie restauração em cópias e registre divergências"]}, {"title": "Serviços distribuídos", "goal": "Organize uma fila temporária e um ranking persistente.", "less": ["Escolha dados duráveis, cache local ou MemoryStore", "Use filas, mapas e tempo de expiração", "Modele mensagens efêmeras com MessagingService", "Construa ranking e paginação com OrderedDataStore", "Coordene partidas entre places com TeleportService", "Trate teleporte parcial, reentrada e indisponibilidade"]}, {"title": "Integrações externas", "goal": "Construa um adaptador de catálogo com resposta local de reserva.", "less": ["Leia contratos HTTP, códigos de resposta e JSON", "Use HttpService com limites, validação e cache", "Distinga Open Cloud, serviços internos e ferramentas externas", "Mantenha segredos fora do cliente e limite permissões", "Simule dependência indisponível e respostas incompatíveis", "Defina retenção, exclusão e rastreabilidade dos dados"]}]}, {"title": "Engenharia de software em equipe", "req": "Requer um sistema integrado como o das fases 8 e 9.", "out": "Uma versão revisável do projeto com arquitetura documentada, testes automáticos e histórico de mudanças.", "proof": "Outro desenvolvedor consegue instalar, modificar e reverter uma regra seguindo a documentação. Em estudo individual, refaça a mudança numa cópia limpa.", "refs": ["sw", "bk", "ieee"], "mods": [{"title": "Requisitos e arquitetura", "goal": "Transforme um pedido ambíguo em uma especificação de mudança.", "less": ["Entreviste o responsável pela regra e registre exemplos", "Escreva histórias, critérios de aceitação e casos extremos", "Estabeleça metas de latência, memória e disponibilidade", "Desenhe componentes, fluxos e fronteiras de confiança", "Compare módulos por domínio, serviços e componentes", "Registre alternativas, custos e decisão em um ADR"]}, {"title": "Código sustentável e legado", "goal": "Troque o armazenamento sem alterar o código das missões.", "less": ["Meça acoplamento e coesão entre módulos", "Inverta dependências com interfaces e injeção explícita", "Reconheça padrões de estratégia, observador e adaptador", "Leia um sistema desconhecido pelo fluxo de dados", "Proteja o comportamento existente com casos de caracterização", "Refatore em passos pequenos e planeje descontinuações"]}, {"title": "Qualidade e depuração profissional", "goal": "Entregue uma correção acompanhada de uma regressão reproduzível.", "less": ["Particione entradas e escolha valores de fronteira", "Escreva verificações unitárias de módulos puros", "Substitua relógio, aleatoriedade e armazenamento por dublês", "Exercite integração entre serviços e fluxos completos", "Gere sequências de ações para verificar invariantes", "Reduza um bug intermitente com logs, pilha e reprodução mínima"]}, {"title": "Colaboração e entrega contínua", "goal": "Prepare uma mudança pequena com revisão e reversão documentadas.", "less": ["Organize colaboração no Studio, papéis e histórico", "Expresse uma alteração com commit, branch e revisão", "Resolva conflitos e recupere uma versão com Git", "Compare fluxo nativo e sincronização de arquivos com Rojo", "Avalie dependências, versões, licenças e pacotes Wally", "Automatize formatação, análise de tipos e verificações em CI"]}]}, {"title": "Desempenho e operação", "req": "Requer um projeto integrado, instrumentável e recuperável da fase 10.", "out": "Uma versão candidata com comparação de desempenho, plano de lançamento e procedimento de incidente.", "proof": "Apresente medidas antes e depois em cenários equivalentes e recupere uma versão sem corromper perfis.", "refs": ["rbp", "rbpar", "rba", "ieee"], "mods": [{"title": "Desempenho medido", "goal": "Reduza um gargalo demonstrável em um dispositivo de referência.", "less": ["Relacione CPU, GPU, memória, rede e tempo por quadro", "Defina cenário repetível e calcule percentis", "Leia Developer Console, Script Profiler e MicroProfiler", "Localize alocações, coleta de lixo e conexões retidas", "Compare otimização de algoritmo e redução de trabalho", "Registre custo, ganho e regressões de cada mudança"]}, {"title": "Mundos grandes e paralelismo", "goal": "Faça um bairro carregar e descarregar sem perder comportamento.", "less": ["Projete ciclo de vida com streaming de instâncias", "Lide com ausência temporária de objetos no cliente", "Organize setores, níveis de detalhe e frequência de atualização", "Reduza consultas por particionamento espacial", "Diferencie concorrência cooperativa de execução paralela", "Isole cálculo em Actors e respeite segurança de acesso"]}, {"title": "Publicação e responsabilidade", "goal": "Prepare uma versão privada e uma lista de verificação de lançamento.", "less": ["Separe desenvolvimento, homologação e produção", "Revise permissões, propriedade de assets e direitos de uso", "Planeje acessibilidade, classificação e dispositivos suportados", "Use canais e filtragem adequados para comunicação entre jogadores", "Prepare página, onboarding e descoberta sem promessas falsas", "Execute lançamento gradual e planeje a reversão de código e dados"]}, {"title": "Métricas, experimentos e incidentes", "goal": "Decida se uma mudança deve permanecer ativa com base em evidência.", "less": ["Defina perguntas e um esquema enxuto de AnalyticsService", "Leia funis, retenção por coorte e métricas de economia", "Estime incerteza, vieses e tamanho de amostra", "Planeje comparação A e B com métricas de proteção", "Configure recursos e mudanças reversíveis com ConfigService", "Responda a alertas, comunique o impacto e escreva um pós-incidente"]}]}, {"title": "Projeto final de autoria", "req": "Requer as fases 1 a 11. Escolha um gênero e uma área de aprofundamento.", "out": "Uma experiência original demonstrável, documentação técnica e uma mudança solicitada após a primeira entrega.", "proof": "Defenda decisões, reproduza uma falha, apresente evidências e adapte o sistema sem seguir um tutorial.", "refs": ["bk", "sw", "dp", "ieee"], "mods": [{"title": "Pré-produção", "goal": "Entregue uma proposta que caiba no prazo e no orçamento disponíveis.", "less": ["Escolha um público e um problema de design", "Desenhe o ciclo principal e o que fica fora do escopo", "Identifique riscos técnicos e dependências", "Defina critérios mensuráveis e dispositivos de referência", "Planeje marcos, responsabilidades e alternativas", "Prototipe a parte de maior incerteza"]}, {"title": "Primeira versão jogável", "goal": "Demonstre uma sessão completa de ponta a ponta.", "less": ["Monte uma cena funcional com recursos de autoria permitida", "Implemente primeiro a regra central e suas interfaces", "Integre cliente, servidor e estado persistente", "Apresente instruções e retorno audiovisual acessível", "Observe outra pessoa usar o jogo com pouca orientação", "Priorize mudanças com base nas dificuldades observadas"]}, {"title": "Estabilização e entrega", "goal": "Apresente uma versão privada reproduzível e um plano para operá-la.", "less": ["Revise requisitos, código e permissões de acesso", "Verifique cenários com vários clientes e falhas de serviço", "Compare desempenho com as metas iniciais", "Audite migrações e restaure um perfil de demonstração", "Prepare documentação, histórico de versões e procedimento de operação", "Demonstre a entrega e registre limitações conhecidas"]}, {"title": "Mudança surpresa e portfólio", "goal": "Converta uma regra individual em regra por equipe ou realize uma mudança equivalente.", "less": ["Esclareça a nova regra e reproduza o comportamento anterior", "Localize dependências e estime o custo da mudança", "Implemente uma alteração compatível com dados antigos", "Mostre que os casos anteriores continuam funcionando", "Defenda a solução e uma alternativa rejeitada", "Publique no portfólio apenas material autorizado e registre próximos passos"]}]}, {"title": "Especializações", "req": "Escolha uma trilha para aprofundar o projeto final. Cada opção indica quando começar.", "out": "Um componente original integrado ao projeto de autoria.", "proof": "Documente a decisão técnica específica da trilha e uma limitação observada.", "refs": ["types", "perf", "dp", "rbc"], "mods": [{"title": "Luau avançado e runtime", "goal": "Após F10 • Modele uma biblioteca tipada e justifique otimizações com medidas.", "less": ["Relacione fonte, bytecode, máquina virtual e execução nativa", "Explore type functions, tipos recursivos e limites do analisador", "Compare metatabelas, identidade, referências fracas e coleta de lixo", "Use buffers, representação binária e operações bit a bit", "Construa um pequeno interpretador de regras com gramática restrita", "Compare caminhos críticos com e sem geração nativa quando disponível"]}, {"title": "Mundos procedurais", "goal": "Após F08 • Recrie o mesmo terreno por semente com caminhos acessíveis.", "less": ["Defina sementes e fluxos de aleatoriedade independentes", "Combine ruído, distribuição espacial e biomas", "Crie terreno por regiões com limites consistentes", "Gere salas conectadas com grafos e restrições", "Valide conectividade e densidade automaticamente", "Guarde diferenças entre mundo gerado e alterações persistentes"]}, {"title": "IA e simulação em escala", "goal": "Após F11 • Coordene uma multidão respeitando o orçamento de quadro.", "less": ["Compare decisão por utilidade, comportamento e planejamento", "Use máquinas hierárquicas para fases de chefe", "Calcule mapas de fluxo e desvio local", "Implemente entidades, componentes e sistemas orientados a dados", "Diferencie fidelidade próxima e simulação distante", "Compare custo e comportamento com uma solução simples"]}, {"title": "Movimento e rede avançada", "goal": "Após F11 • Demonstre um controlador responsivo sob variação de latência.", "less": ["Modele aceleração, frenagem e contato com rampas", "Compare simulação local e autoridade do servidor", "Armazene histórico de entradas e estados", "Reconcilie previsões com correções suaves", "Estime limites justos de compensação de latência", "Avalie a disponibilidade e as restrições atuais de Server Authority"]}, {"title": "Ferramentas para criadores", "goal": "Após F10 • Entregue um plugin que valida cenários e permite desfazer mudanças.", "less": ["Defina o fluxo de trabalho que merece automação", "Leia seleção e propriedades em tempo de edição", "Crie barras, ações e janelas no Studio", "Agrupe alterações com histórico de desfazer e refazer", "Exiba diagnósticos acionáveis em projetos grandes", "Planeje suporte, atualização e permissões do plugin"]}, {"title": "UI declarativa e sistemas visuais", "goal": "Após F07 • Entregue uma biblioteca acessível de componentes de interface.", "less": ["Defina tokens de cor, espaço e tipografia", "Organize componentes, variantes e responsabilidades", "Compare UI imperativa e React Lua", "Gerencie ciclo de vida, estado derivado e efeitos", "Evite renderizações desnecessárias e preserve foco", "Monte uma galeria com casos extremos e idiomas diferentes"]}, {"title": "Economia e monetização responsável", "goal": "Após F09 • Modele um fluxo de compra com comprovante processado uma única vez em ambiente simulado.", "less": ["Compare passes, produtos de desenvolvedor e assinaturas", "Desenhe a oferta com preço claro e sem induzir erro", "Consulte políticas de elegibilidade por público e região", "Processe recibos no servidor e trate repetição", "Concilie direito adquirido, entrega e recuperação", "Monitore impacto na economia e na experiência sem exigir compra real"]}, {"title": "Arte técnica e renderização", "goal": "Após F07 • Importe e otimize uma cena com orçamento explícito.", "less": ["Prepare escala, origem e pivôs no Blender", "Exporte malhas, rigs e animações compatíveis", "Entenda UVs, materiais e texturas PBR", "Relacione câmera, projeção, oclusão e profundidade", "Planeje iluminação, partículas e níveis de detalhe", "Compare custo de geometria e transparência em dispositivos distintos"]}]}],lessons=["<p>Abra uma <b>Baseplate</b> no Roblox Studio ou use um espaço livre do seu projeto de treino.</p><ol><li>Localize o <b>Explorer</b>. Ele mostra a árvore de objetos do projeto.</li><li>Expanda <b>Workspace</b> e selecione a peça que serve de chão. Observe o que aparece em <b>Properties</b>.</li><li>Abra <b>Output</b> (Saída). É aqui que você vai ler mensagens e erros dos scripts.</li></ol><div class=\"tip\">Deixe o Explorer e as propriedades ao lado da cena. Assim você consegue selecionar uma peça e ver os valores dela ao mesmo tempo.</div>", "\n<p>Abra uma <b>Baseplate</b> no Roblox Studio ou use um espaço livre do seu projeto. Nesta aula, você vai deixar uma parede invisível sem perder a colisão.</p>\n<ol><li>Insira uma <b>Part</b> em forma de bloco.</li><li>Use <b>Scale</b> para deixar o bloco alto e largo. Com <b>Move</b>, encoste a base no chão.</li><li>Ative <b>Anchored</b> para manter a parede no lugar.</li></ol>\n<details><summary>Como definir o tamanho exato</summary><p>Selecione a peça. Em Properties (Propriedades), expanda <b>Size</b>. Para uma parede simples, use X = 16, Y = 10 e Z = 1.</p></details>\n", "\n<p>Um script guarda as instruções que o Roblox executa quando o jogo começa.</p>\n<ol><li>Selecione a parede. No Explorer, clique no <b>+</b> ao lado da peça selecionada.</li><li>Escolha <b>Script</b> e troque o texto inicial do novo script por <code>print(\"Parede pronta\")</code>.</li><li>Aperte <b>Play</b> e procure a mensagem no Output. Pare com <b>Stop</b> antes de voltar a editar.</li></ol>\n<div class=\"tip\">Como o script está dentro da parede, você pode usar <code>script.Parent</code> para se referir a ela.</div>\n<details><summary>O que significa Parent?</summary><p>No Explorer, os objetos ficam organizados em uma árvore. <code>Parent</code> indica o objeto que contém o script diretamente. Aqui é a peça que você criou.</p></details>\n<p>O comando <code>print</code> mostra no Output o texto que está entre aspas. A mensagem confirma que o script rodou.</p>", "<p>Selecione a parede no Explorer e dê a ela o nome <b>Parede</b>. Confira se o Script está dentro dela.</p><p>Troque a linha do script por esta instrução.</p><div class=\"tip\"><code>print(script.Parent.Name)</code></div><p><code>script</code> é o próprio script. <code>Parent</code> aponta para o objeto que o contém e <code>Name</code> lê o nome desse objeto. Ao apertar Play, você verá <b>Parede</b> no Output.</p><details><summary>Apareceu outro nome</summary><p>Pare o jogo e confira onde o script está no Explorer. Se ele aparece diretamente em Workspace, arraste-o para dentro da parede.</p></details>", "\n<p>Escreva esta linha no script da parede.</p>\n<div class=\"tip\"><code>script.Parent.Transparency = 1</code></div>\n<p><code>Transparency</code> controla quanto da peça você vê. O sinal <code>=</code> define o valor dessa propriedade.</p>\n<ol><li>Com <code>0</code>, a parede fica visível.</li><li>Com <code>0.5</code>, ela fica translúcida.</li><li>Com <code>1</code>, ela fica invisível.</li></ol>\n<p>Quando o jogo começa, a parede desaparece de vista. Ela continua no mesmo lugar.</p>\n\n<p>Na linha de baixo, escreva a instrução que mantém a colisão ligada.</p>\n<div class=\"tip\"><code>script.Parent.CanCollide = true</code></div>\n<p><code>CanCollide</code> controla se a peça bloqueia a passagem. O valor <code>true</code> liga a colisão. O valor <code>false</code> desliga.</p>\n<p>Com as duas linhas juntas, o personagem encontra uma barreira invisível. Você pode usar essa técnica na borda de um cenário.</p>\n<p>Aperte <b>Play</b> e caminhe até a parede. Para permitir a passagem, pare a execução, troque <code>true</code> por <code>false</code> e rode outra vez.</p>", "<p>Use <b>Stop</b> para voltar ao modo de edição. Alterações feitas no cenário durante a simulação podem desaparecer quando você para.</p><ol><li>Salve uma cópia local do projeto pelo menu Arquivo com o nome <b>Sala-01</b>.</li><li>Salve outra cópia como <b>Sala-02</b>. Nela, mude a transparência da parede no script e salve.</li><li>Abra a primeira cópia para recuperar o estado anterior. Continue na segunda quando quiser retomar a alteração.</li></ol><div class=\"tip\">Você tem agora uma versão de referência e outra para experimentar. Pode usar a mesma sala nas próximas aulas.</div>"];
const $=id=>document.getElementById(id),app=$('app'),key='luaucampus.v4'
const icons={home:'M3 10l9-7 9 7v10H15v-7H9v7H3Z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',moon:'M21 13a9 9 0 1 1-10-10 7.5 7.5 0 0 0 10 10Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',arrow:'M4 12h16m-6-6 6 6-6 6',down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',tick:'m5 12 4 4L19 6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6'}
const ic=n=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>'
const mods=phases.flatMap((p,i)=>p.mods.map((m,j)=>({...m,f:i,id:i*4+j}))),pad=n=>String(n).padStart(2,'0')
let saved={},storage=true
try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{storage=false}
let done=new Set(saved.done||[]),dark=!!saved.dark,font=saved.font||17,last=saved.last??0,elective=saved.elective??-1,query='',filter='Todas',phase=-1,openMods=new Set(),page='',num=0
const mid=n=>Math.floor(n/6),modCode=m=>m<48?'Módulo '+pad(m+1):'Trilha '+pad(m-47),ids=m=>Array.from({length:6},(_,i)=>m*6+i),count=m=>ids(m).filter(i=>done.has(i)).length,core=()=>[...mods.slice(0,45).flatMap(m=>ids(m.id)),...(elective>=48?ids(elective):[]),...mods.slice(45,48).flatMap(m=>ids(m.id))],sum=()=>core().filter(i=>done.has(i)).length
function save(){try{localStorage.setItem(key,JSON.stringify({done:[...done],dark,font,last,elective}))}catch{storage=false}if(!storage)$('note').textContent='Armazenamento indisponível. Progresso apenas nesta sessão.'}
function current(){
 const next=core().find(n=>!done.has(n));return elective<0&&(next===undefined||next>=270)?-1:next??-2
}
function activeMod(){const n=current();return n===-2?elective:n<0?48:mid(n)}
let openPhases=new Set()
function defaultModules(){
 const here=current()
 openMods=new Set(here>=0?[mid(here)]:[])
 openPhases=new Set(here===-2?[]:[here===-1?12:mods[mid(here)].f])
}
function locateLesson(){
 const row=document.querySelector('#results .unit.here a')||(current()===-1?document.querySelector('#results .stack select'):null)
 if(!row)return
 if(row.tagName==='A')row.setAttribute('aria-current','step')
 const link=row.closest('.unit')||row
 const move=()=>{
  if(!row.isConnected||!row.getClientRects().length)return
  const rect=link.getBoundingClientRect()
  if(rect.top<12||rect.bottom>innerHeight-32) link.scrollIntoView({block:'center',behavior:'instant'})
 }
 move()
 document.fonts.ready.then(()=>requestAnimationFrame(move))
}
function showCurrent(){
 defaultModules()
 library()
 window.scrollTo(0,0)
 locateLesson()
}
function refreshList(){
 if(query.trim()||filter!=='Todas'){openMods=new Set(mods.map(m=>m.id));openPhases=new Set(mods.map(m=>m.f))}
 else defaultModules()
 catalog()
}

function prefs(){document.documentElement.classList.toggle('dark',dark);document.documentElement.style.setProperty('--size',font+'px')
$('tools').innerHTML='<button class="circle" aria-label="Diminuir texto das aulas" title="Diminuir texto das aulas" data-click="font2">A−</button><button class="circle" aria-label="Aumentar texto das aulas" title="Aumentar texto das aulas" data-click="font3">A+</button><button class="circle" aria-label="Alternar tema" title="Alternar tema" data-click="dark4">'+ic(dark?'sun':'moon')+'</button>';save()}
const pct=(x,y)=>(x*100/y).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%'
const firstTitles=['Prepare o Roblox Studio','Construa uma parede','Escreva seu primeiro script','Encontre a parede pelo código','Faça a parede desaparecer','Salve uma versão da sala']
const firstIntro=['Abra uma Baseplate e encontre as três janelas que você vai usar para programar uma parede invisível.','Transforme um bloco em uma parede e fixe a peça para que ela não caia quando o jogo começar.','Faça o Studio avisar no Output quando o script da parede começar a rodar.','Use script.Parent para descobrir qual peça está executando seu código.','Controle a transparência e a colisão para atravessar uma parede visível ou esbarrar numa invisível.','Guarde uma cópia da sala antes de mudar a parede e aprenda a recuperar a versão anterior.']
function meter(title,x,y){
return '<div class="lineMeter"><div><b>'+title+'</b><span>'+(x===y?'Concluído':pct(y-x,y)+' por concluir')+'</span></div><progress max="'+y+'" value="'+x+'" aria-label="'+title+'"></progress><small>'+x+' de '+y+' aulas concluídas</small></div>'}
function stats(){return meter('Curso',sum(),294)}
const modTasks=[{"name": "Passagem secreta", "goal": "Construa duas paredes. Uma deve bloquear sem aparecer e a outra deve permitir a passagem mesmo visível. Salve as duas no mesmo lugar.", "units": []}, {"name": "Loja de equipamentos", "goal": "Simule uma compra de 35 moedas com saldo 100. Exiba nome, preço e saldo final. Mudar o preço deve atualizar o recibo sem editar o texto.", "units": [["O Script executa instruções em ordem. O Output mostra o momento de cada mensagem.", "Crie um Script em ServerScriptService e rode com Play. Inverta as linhas para ver a ordem mudar.", "print(\"Abrindo loja\")\nprint(\"Saldo disponível\", 100)"], ["Um número permite contas, um texto identifica o produto e um booleano guarda uma decisão.", "Troque os três valores. Observe que true e false ficam sem aspas.", "local saldo = 100\nlocal item = \"Espada\"\nlocal disponivel = true\nprint(item, saldo, disponivel)"], ["Um sinal de igual atribui. Dois sinais comparam e produzem um booleano.", "Mude o preço de 35 para 40. A última linha passa de true para false.", "local saldo = 100\nsaldo = saldo - 35\nprint(saldo == 65)"], ["Um desconto de 20% deixa 80% do preço. O resto de uma divisão indica o troco ao comprar o máximo possível.", "Compare arredondar para baixo com arredondar para cima antes de cobrar.", "local preco = math.floor(43 * 0.8)\nprint(preco, 100 % preco)"], ["Crases criam texto interpolado. A expressão entre chaves é avaliada quando a mensagem é criada.", "Altere o saldo e rode de novo. Troque \"35\" por \"abc\" para observar a falha de conversão separadamente.", "local saldo = 100\nlocal preco = tonumber(\"35\")\nprint(preco)\nprint(`Saldo: {saldo} moedas`)"], ["Uma variável declarada sem valor contém nil. Uma conta com nil falha.", "Imprima o preço antes da conta. Depois atribua um valor numérico na declaração e termine o recibo.", "local preco\nprint(preco)\npreco = 35\nprint(100 - preco)"]]}, {"name": "Cofre com senha", "goal": "Simule três tentativas em variáveis. Mostre aberto, senha incorreta ou bloqueado. Mesmo a senha correta não abre depois do limite. A senha é fictícia.", "units": [["O limite faz parte da regra. Maior ou igual inclui o valor exato.", "Varie o número de tentativas entre 2, 3 e 4. O bloqueio começa em 3.", "local tentativas = 3\nprint(tentativas >= 3)"], ["Uma cadeia de condições executa apenas o primeiro ramo verdadeiro. Por isso o bloqueio vem antes da senha.", "Troque erros para 3 mantendo a senha correta. Deve aparecer Bloqueado.", "local erros, senha = 2, \"lua\"\nif erros >= 3 then\n    print(\"Bloqueado\")\nelseif senha == \"lua\" then\n    print(\"Aberto\")\nelse\n    print(\"Senha incorreta\")\nend"], ["Parênteses definem quais alternativas compartilham uma condição.", "Faça uma chave reserva funcionar apenas quando o cofre estiver desbloqueado.", "local bloqueado, chave, senhaOk = true, true, false\nprint(not bloqueado and (chave or senhaOk))"], ["Em Luau, apenas false e nil são falsos numa condição. Zero e texto vazio também entram no ramo verdadeiro.", "Compare as duas mensagens. Para filtrar uma senha vazia, compare o conteúdo explicitamente.", "local entrada = \"\"\nif entrada then print(\"Existe\") end\nif entrada ~= \"\" then print(\"Tem texto\") end"], ["Uma tabela de decisões cruza condições independentes. Duas condições booleanas geram quatro combinações.", "Anote as quatro combinações de senha correta e bloqueio. Rode cada uma. Só uma deve abrir o cofre."], ["O Output identifica o script e a linha que falhou. Comece pelo primeiro erro, pois outros podem ser consequência.", "Numa cópia, compare um texto com o número 3 usando >=. Localize a linha e troque o texto por um número. Confira os quatro casos novamente."]]}, {"name": "Porta com placa de pressão", "goal": "Crie duas peças fixas em Workspace chamadas Placa e Porta. Num Script em Placa, abra a passagem ao primeiro contato de um personagem e ignore os demais.", "units": [["Uma função agrupa comandos. Defini-la não executa o conteúdo.", "Crie o Script da placa e rode. Remova a última linha para comparar.", "local function abrir()\n    workspace.Porta.CanCollide = false\n    workspace.Porta.Transparency = 0.6\nend\nabrir()"], ["Um parâmetro recebe uma entrada. return entrega o resultado para quem chamou.", "Passe a placa e depois a porta à mesma função.", "local function bloqueia(peca)\n    return peca.CanCollide\nend\nprint(bloqueia(workspace.Porta))"], ["Sem parênteses, o nome representa a função. Com parênteses, ela executa agora.", "Guarde a função em outra variável e chame apenas no fim.", "local function avisar()\n    print(\"Contato\")\nend\nlocal acao = avisar\nacao()"], ["Connect registra qual função será chamada quando o evento ocorrer.", "Substitua o conteúdo do Script em Placa. Ande sobre a peça e observe quantos contatos são registrados.", "local function tocou(parte)\n    print(parte.Name)\nend\nscript.Parent.Touched:Connect(tocou)"], ["Touched entrega a peça que encostou. Um Humanoid no modelo pai ajuda a reconhecer partes diretas de personagens.", "Compare o contato de um bloco solto com o de um avatar. Esse filtro também aceita NPCs humanoides.", "script.Parent.Touched:Connect(function(parte)\n    local modelo = parte.Parent\n    if modelo and modelo:FindFirstChildOfClass(\"Humanoid\") then\n        print(\"Personagem\")\n    end\nend)"], ["Várias partes do corpo podem acionar a placa. Um booleano fora da função registra que a porta já abriu.", "No script anterior, declare local aberta = false antes da conexão. Dentro do if, retorne se aberta for true. Defina aberta como true antes de chamar abrir(). Mantenha a definição de abrir acima da conexão."]]}, {"name": "Calculadora de dano", "goal": "Calcule dano depois da defesa, limite a vida a zero e troque a função de bônus sem reescrever a regra de dano.", "units": [["Uma variável local com o mesmo nome esconde a de fora até o fim do bloco.", "Observe 20 e depois 10. Remova o segundo local e compare.", "local dano = 10\ndo\n    local dano = 20\n    print(dano)\nend\nprint(dano)"], ["Um retorno antecipado encerra a função antes do caminho principal.", "Passe defesa maior que o ataque. O resultado deve ser zero.", "local function dano(ataque, defesa)\n    if ataque <= defesa then return 0 end\n    return ataque - defesa\nend\nprint(dano(10, 12))"], ["Uma função pode devolver dois resultados. Um argumento ausente chega como nil.", "Chame o cálculo com e sem defesa. Receba o dano e o indicador de bloqueio.", "local function golpe(a, d)\n    local total = math.max(0, a - (d or 0))\n    return total, total == 0\nend\nlocal pontos, bloqueado = golpe(8, 10)\nprint(pontos, bloqueado)"], ["Uma closure mantém acesso às variáveis do escopo onde foi criada.", "Crie dois golpes com bônus diferentes. Cada um deve lembrar o próprio valor.", "local function arma(bonus)\n    return function(base) return base + bonus end\nend\nlocal espada = arma(5)\nprint(espada(10))"], ["Um callback permite trocar a regra de bônus sem alterar quem a chama.", "Substitua a função de crítico por uma que apenas devolva o dano original.", "local function aplicar(base, bonus)\n    return bonus(base)\nend\nprint(aplicar(10, function(n) return n * 2 end))"], ["Uma função pura calcula a nova vida sem alterar o personagem. Outra instrução decide quando aplicar o resultado.", "Calcule duas vezes com as mesmas entradas e confirme resultados iguais. Só depois atribua a nova vida.", "local function restante(vida, dano)\n    return math.max(0, vida - dano)\nend\nprint(restante(12, 20))"]]}, {"name": "Piso que desmorona", "goal": "Crie três peças fixas Piso1, Piso2 e Piso3. Faça cada piso perder a colisão em sequência, depois restaure todos. Não deixe tarefas rodando após a sequência.", "units": [["O for numérico percorre valores até o limite inclusive quando o passo chega a ele.", "Busque os três pisos pelo número. Inverta a ordem com 3, 1, -1.", "for i = 1, 3 do\n    print(workspace[\"Piso\" .. i].Name)\nend"], ["while verifica antes de repetir. repeat executa ao menos uma vez.", "Inicie a contagem em zero e compare com repeat. Mantenha a condição de término alcançável.", "local n = 3\nwhile n > 0 do\n    print(n)\n    task.wait(1)\n    n -= 1\nend"], ["continue pula o restante de uma volta. break encerra o laço inteiro.", "Pule o piso 2 e pare antes do 4. Devem aparecer 1 e 3.", "for i = 1, 5 do\n    if i == 2 then continue end\n    if i == 4 then break end\n    print(i)\nend"], ["O comprimento de uma string conta bytes. Caracteres acentuados podem ocupar vários bytes.", "Compare o tamanho de Chão e extraia o número de Piso12 com um padrão.", "print(#\"Chão\", utf8.len(\"Chão\"))\nprint(string.match(\"Piso12\", \"%d+\"))"], ["task.wait suspende a sequência atual. task.delay agenda outra função para depois.", "Aplique o efeito aos três pisos usando o for. Observe se a restauração de um bloqueia os outros.", "local piso = workspace.Piso1\npiso.CanCollide = false\ntask.delay(2, function()\n    piso.CanCollide = true\nend)"], ["Uma espera pode terminar depois do prazo solicitado. O relógio revela a duração observada.", "Registre o início e o fim da sequência e compare com a soma das esperas.", "local inicio = os.clock()\ntask.wait(1)\nprint(os.clock() - inicio)"]]}, {"name": "Mochila de coleta", "goal": "Guarde três itens, remova uma poção e tente remover um escudo ausente. A chave deve permanecer. Reaproveite a regra para uma fila de jogadores.", "units": [["Uma lista usa chaves numéricas consecutivas. O primeiro item fica na posição 1.", "Leia as posições 1 e 3 antes de inserir outro item.", "local mochila = {\"Chave\", \"Mapa\"}\nprint(mochila[1], mochila[3])"], ["table.insert adiciona ao fim por padrão. O operador # é útil para listas sem buracos.", "Insira uma poção e mostre o último elemento.", "local itens = {\"Chave\", \"Mapa\"}\ntable.insert(itens, \"Poção\")\nprint(#itens, itens[#itens])"], ["Na iteração de uma lista, a primeira variável recebe o índice e a segunda, o valor.", "Imprima os espaços ocupados e troque a ordem dos itens na declaração.", "local itens = {\"Mapa\", \"Poção\", \"Chave\"}\nfor i, item in itens do\n    print(i, item)\nend"], ["table.find devolve a primeira posição encontrada ou nil. Só remova quando houver posição.", "Tente Escudo e depois Poção. Compare a quantidade restante.", "local itens = {\"Poção\", \"Chave\"}\nlocal pos = table.find(itens, \"Escudo\")\nif pos then table.remove(itens, pos) end\nprint(#itens)"], ["A remoção desloca os itens seguintes. Percorrer de trás para frente evita pular vizinhos.", "Remova duas poções consecutivas e preserve a chave.", "local t = {\"Poção\", \"Poção\", \"Chave\"}\nfor i = #t, 1, -1 do\n    if t[i] == \"Poção\" then table.remove(t, i) end\nend\nprint(t[1])"], ["A função de comparação devolve true quando o primeiro valor deve vir antes do segundo.", "Ordene uma cópia da mochila por nome e preserve a ordem de coleta na original.", "local itens = {\"Mapa\", \"Chave\"}\nlocal copia = table.clone(itens)\ntable.sort(copia, function(a, b) return a < b end)\nprint(copia[1], itens[1])"]]}, {"name": "Bancada de criação", "goal": "Converta três minérios em uma espada. Se faltar material, preserve o inventário. Use mochilas independentes para dois jogadores.", "units": [["Uma chave estável identifica o item mesmo quando o nome apresentado muda.", "Altere o nome sem mudar a chave usada para buscar o preço.", "local catalogo = {ferro = {nome = \"Ferro\", preco = 4}}\nprint(catalogo.ferro.preco)"], ["Um dicionário associa uma chave a uma quantidade. Um conjunto guarda só presença.", "Acumule ferro e marque uma receita como conhecida.", "local bolsa = {}\nbolsa.ferro = (bolsa.ferro or 0) + 3\nlocal receitas = {espada = true}\nprint(receitas.espada, bolsa.ferro)"], ["Atribuir uma tabela a outro nome compartilha a referência. Duas tabelas novas com conteúdo igual continuam distintas.", "Altere a quantidade pelo segundo nome e observe o primeiro.", "local a = {ferro = 3}\nlocal b = a\nb.ferro = 0\nprint(a.ferro, a == b, a == {ferro = 0})"], ["Uma cópia rasa compartilha tabelas internas. Congelar a tabela externa também não congela as internas.", "Clone a bolsa e depois clone o campo itens antes de alterar a cópia.", "local a = {itens = {ferro = 3}}\nlocal b = table.clone(a)\nb.itens = table.clone(a.itens)\nb.itens.ferro = 0\nprint(a.itens.ferro)"], ["Um breakpoint pausa a execução antes da linha marcada. A pilha mostra quem chamou a função.", "Pause na linha que consome ferro. Inspecione a quantidade e avance uma instrução. A diferença deve ser exatamente três."], ["Material insuficiente é um resultado esperado. assert sinaliza uma suposição quebrada. pcall captura uma falha que pode ser tratada.", "Retorne false quando faltar ferro. Verifique depois que a quantidade nunca ficou negativa. Use pcall numa função separada que simule erro de leitura."]]}, {"name": "Arsenal tipado", "goal": "Crie um módulo que consulta armas por ID. Uma arma desconhecida deve produzir ausência explícita e uma descrição inválida deve ser recusada.", "units": [["Um ModuleScript devolve um valor para quem o carrega. Agrupe nele o catálogo, não a interface.", "Crie Arsenal ao lado do Script em ServerScriptService. Devolva uma tabela e use require(script.Parent.Arsenal) no Script.", "local Arsenal = {}\nfunction Arsenal.preco() return 40 end\nreturn Arsenal"], ["Chamadas a require no mesmo ambiente reutilizam a referência retornada. Dependências circulares podem impedir a inicialização.", "Carregue Arsenal duas vezes e compare as referências. Extraia constantes compartilhadas para um terceiro módulo sem dependências."], ["O modo strict analisa os tipos antes da execução. Um diagnóstico indica onde o uso diverge do contrato.", "Troque temporariamente 40 por um texto. Leia o aviso e restaure o número.", "--!strict\nlocal preco: number = 40\nprint(preco)"], ["Um ponto de interrogação no tipo aceita ausência. Trate esse caso antes de usar o campo.", "Crie uma arma sem bônus e outra com bônus. Ambas devem produzir um dano numérico.", "type Arma = {dano: number, bonus: number?}\nlocal function total(a: Arma): number\n    return a.dano + (a.bonus or 0)\nend\nprint(total({dano = 8}))"], ["Uma união discriminada usa um campo comum para identificar qual formato está presente.", "No módulo, exporte um resultado de consulta. Leia preco apenas no ramo com ok verdadeiro.", "export type Resultado = {ok: true, preco: number} | {ok: false, erro: string}"], ["unknown exige descobrir o tipo antes do uso. any permite prosseguir sem essa verificação.", "Receba um valor desconhecido e aceite somente texto como ID. Demonstre que um número não chega à consulta.", "local function id(v: unknown): string?\n    if type(v) == \"string\" then return v end\n    return nil\nend"]]}, {"name": "Fila da arena", "goal": "Implemente entrada, saída e cancelamento por ID. Preserve a ordem de chegada e compare o trabalho ao retirar mil participantes.", "units": [["Contar visitas separa o custo do algoritmo das oscilações do relógio. Uma cópia também consome memória proporcional ao tamanho.", "Procure o último nome em 100 e 1.000 entradas. Registre visitas e quantidade de posições extras."], ["Ao dobrar a entrada, uma varredura dobra de tamanho e comparar todos os pares pode quadruplicar o custo.", "Compare acesso por índice, cortes pela metade, uma volta e duas voltas aninhadas. Conte operações para 8 e 16 itens."], ["A lista preserva ordem. Um conjunto por ID responde se alguém está inscrito sem percorrer a fila.", "Mantenha as duas estruturas juntas. Remova o ID também do conjunto quando o jogador sair."], ["Pilha tira o mais recente. Fila tira o mais antigo. Um buffer circular reutiliza posições com resto da divisão.", "Modele três vagas e avance o índice com (i % 3) + 1. Guarde a quantidade para distinguir cheio de vazio."], ["Uma busca binária só descarta metade dos candidatos porque a sequência está ordenada.", "Busque 14 em 2, 5, 9, 14, 20. Compare o meio e descarte a metade impossível. Repita com 13."], ["Ordenar tem custo inicial. Esse custo pode compensar quando a mesma coleção recebe muitas consultas.", "Compare uma e mil buscas contando também o tempo de ordenação. Ordene uma cópia para preservar a fila original."]]}, {"name": "Mapa do labirinto", "goal": "Modele seis salas com um atalho e uma porta bloqueada. Encontre a rota mais curta em número de portas e identifique salas inalcançáveis.", "units": [["Uma relação descreve quais salas se conectam. A ligação de A para B pode ser só de ida.", "Desenhe um alçapão. Mostre por que chegar a B não garante conseguir voltar a A."], ["Um invariante continua verdadeiro após cada passo. Marcar uma sala ao descobri-la impede que ela entre duas vezes na fila.", "Percorra A, B, A. Termine quando não restar sala pendente, mesmo que a última sala desejada não exista."], ["A recursão guarda o trabalho pendente na pilha de chamadas. Uma pilha explícita torna esse trabalho visível.", "Percorra uma árvore de pastas e depois repita com uma lista de pendências. Compare os conjuntos visitados."], ["Uma lista de adjacência guarda apenas os vizinhos de cada vértice.", "Acrescente uma sala D e uma ligação em uma única direção.", "local mapa = {A = {\"B\", \"C\"}, B = {\"C\"}, C = {}}\nfor _, vizinha in mapa.A do print(vizinha) end"], ["A busca em largura visita por distância em arestas. O primeiro antecessor registrado permite recuperar o caminho.", "Use uma fila começando em A. Registre o pai de cada sala descoberta e reconstrua o trajeto de trás para frente."], ["Na busca em profundidade, reencontrar um vértice ainda ativo na cadeia de chamadas indica um ciclo dirigido.", "Use três estados, novo, ativo e encerrado. Compare A → B → A com duas rotas diferentes terminando em C."]]}, {"name": "Equipamentos e raridades", "goal": "Construa um conjunto de equipamentos com slots tipados e bônus independentes. Impedir dois capacetes no mesmo slot é responsabilidade do módulo.", "units": [["Um parâmetro de tipo preserva a relação entre os elementos da lista e o retorno.", "Use a função com nomes e depois com níveis. A lista vazia produz nil.", "local function primeiro<T>(lista: {T}): T?\n    return lista[1]\nend\nprint(primeiro({3, 5}))"], ["Reticências representam vários argumentos. Um pacote genérico preserva tipos diferentes e sua ordem.", "Encaminhe nome e nível por uma função que repassa os argumentos e compare com a chamada direta.", "local function eco<T...>(...: T...): T...\n    return ...\nend\nprint(eco(\"Raro\", 3))"], ["Dois-pontos passam a própria tabela como primeiro argumento. A chamada com ponto precisa fornecê-la.", "Compare as duas chamadas equivalentes.", "local item = {nivel = 3}\nfunction item:ler() return self.nivel end\nprint(item:ler(), item.ler(item))"], ["O metamétodo __index entra em cena quando a chave não existe na tabela.", "Defina uma raridade padrão e sobrescreva só um exemplar.", "local base = {raridade = \"Comum\"}\nlocal item = setmetatable({}, {__index = base})\nprint(item.raridade)"], ["Composição combina comportamentos. Uma closure pode esconder o estado de uma única peça de equipamento.", "Monte uma espada combinando uma regra de dano e uma de durabilidade. Troque uma sem alterar a outra."], ["Uma pré-condição descreve a entrada aceita. Uma pós-condição descreve o que a operação garante.", "Escreva o contrato de equipar. Registre que cada slot contém no máximo um item e que uma recusa não altera o anterior."]]}, {"name": "Gerador de salas", "goal": "Guarde um modelo de sala no servidor. Gere três cópias, nomeie as portas e destrua só a última sala. Confira a hierarquia antes e depois.", "units": [["Uma Instance é um objeto concreto. A classe descreve propriedades disponíveis e Parent define a posição na hierarquia.", "Selecione duas peças. Compare ClassName, Name e Parent no Explorer e imprima os valores de uma delas."], ["Workspace contém o mundo. ServerStorage guarda modelos exclusivos do servidor. ReplicatedStorage compartilha definições visíveis aos clientes.", "Distribua uma sala, um molde e uma descrição entre esses serviços. Verifique o que o cliente consegue ver."], ["O local e o contexto do script determinam onde ele executa.", "Compare um Script em ServerScriptService e um LocalScript em StarterPlayerScripts usando mensagens distintas. Inspecione RunContext do primeiro."], ["Clone cria outra instância. Destroy encerra a vida da cópia sem apagar o molde.", "Crie um modelo Sala em ServerStorage. Clone pelo servidor e mova a cópia para Workspace.", "local molde = game:GetService(\"ServerStorage\").Sala\nlocal copia = molde:Clone()\ncopia.Name = \"Sala01\"\ncopia.Parent = workspace"], ["FindFirstChild consulta agora. WaitForChild pode aguardar a chegada de uma dependência e expirar.", "Busque uma porta ausente e trate a falta antes de ler propriedades.", "local porta = workspace:WaitForChild(\"Porta\", 3)\nif not porta then warn(\"Porta ausente\") end"], ["A referência de uma API informa parâmetros, retorno, herança e restrições de contexto.", "No Creator Hub, procure Instance.Clone e a propriedade Archivable. Descubra por que um molde com Archivable desativado não produz cópia."]]}, {"name": "Portas universais", "goal": "Marque três portas com a mesma tag e dê a cada uma um tempo diferente. Uma quarta porta inserida depois deve funcionar sem novo script.", "units": [["Configuração define o tempo de abertura. Estado registra se a porta está aberta. Comportamento realiza a transição.", "Separe esses três elementos no código da porta e altere o tempo sem editar a função de abertura."], ["Atributos armazenam dados na própria instância. Um sinal avisa quando o valor muda.", "Na porta, crie um atributo numérico Duracao. Observe a mudança pelo servidor.", "local p = script.Parent\np:GetAttributeChangedSignal(\"Duracao\"):Connect(function()\n    print(p:GetAttribute(\"Duracao\"))\nend)\np:SetAttribute(\"Duracao\", 4)"], ["Uma tag identifica peças do mesmo tipo lógico sem exigir nomes iguais.", "Marque duas peças como Porta. Liste os nomes com CollectionService:GetTagged(\"Porta\") após obter o serviço."], ["Uma consulta inicial não acompanha inclusões futuras. Um sinal isolado perde objetos anteriores.", "Conecte GetInstanceAddedSignal antes de percorrer GetTagged. Torne o registro repetido inofensivo com um dicionário."], ["Conexões mantidas por serviços podem sobreviver à peça que usavam.", "Guarde as conexões por porta. Ao receber GetInstanceRemovedSignal, chame Disconnect e retire a referência do dicionário."], ["Depender de esperas arbitrárias torna o início sensível à velocidade de carregamento.", "Divida o início em preparar dependências e ativar portas. Inverta a ordem de criação das peças e confirme uma ativação por porta."]]}, {"name": "Bomba com contagem regressiva", "goal": "Crie uma contagem cancelável que muda a cor de uma peça ao expirar. Desarmar e reiniciar não pode disparar o efeito anterior.", "units": [["A renderização apresenta imagens. A física atualiza o mundo. Cada tarefa deve ocorrer na etapa adequada.", "Compare PreSimulation e Heartbeat no servidor e PreRender no cliente. Conte chamadas por um segundo sem imprimir a cada quadro."], ["Deslocamento por segundo depende do tempo decorrido. Um incremento fixo por quadro muda de velocidade com o dispositivo.", "Some velocidade multiplicada por deltaTime. Compare 30 intervalos de 1/30 com 60 de 1/60 para a mesma duração."], ["spawn agenda uma tarefa imediatamente, defer adia para um próximo ponto de retomada e delay espera um intervalo.", "Registre a ordem das mensagens de uma chamada direta e outra adiada.", "task.defer(function() print(\"Adiada\") end)\nprint(\"Atual\")"], ["Uma corrotina suspensa conserva o ponto de execução e as variáveis locais.", "Observe o valor recebido a cada retomada e o estado final.", "local co = coroutine.create(function()\n    coroutine.yield(\"Armada\")\n    return \"Encerrada\"\nend)\nprint(coroutine.resume(co))\nprint(coroutine.resume(co))"], ["Quando uma tarefa cede a execução entre verificar e alterar, outra pode observar o mesmo estado.", "Simule dois pedidos de desarme em memória. Reserve a transição antes de qualquer espera para aceitar só um."], ["Um identificador de geração distingue a rodada atual das tarefas antigas.", "Aumente a geração ao iniciar ou desarmar. Dentro do callback atrasado, saia se a geração capturada diferir da atual."]]}, {"name": "Central de rodadas", "goal": "Coordene espera, partida e encerramento. Reinicie duas vezes e confirme que só existe uma contagem e uma entrega de prêmio.", "units": [["Uma máquina de estados limita os caminhos possíveis.", "Desenhe Espera → Rodada → Fim → Espera. Recuse o salto direto de Espera para Fim."], ["Um único responsável pelas escritas evita estados contraditórios.", "Faça o módulo de rodadas ser o único a trocar a fase. A interface recebe uma cópia do estado."], ["Uma chamada direta serve para obter uma resposta. Um BindableEvent avisa vários observadores no mesmo ambiente.", "Ligue luz e som ao aviso de fim. A regra da rodada deve continuar válida se o som for removido."], ["Uma regra que recebe a hora como parâmetro pode ser exercitada sem esperar.", "Escreva uma função que recebe agora e prazo. Passe 29, 30 e 31 para um prazo de 30 segundos."], ["Um registro de transição explica a sequência que levou ao defeito.", "Registre rodada, instante, estado anterior, estado novo e causa. Localize uma segunda tentativa de encerrar a mesma rodada."], ["Uma verificação automatizada falha quando o resultado difere do contrato.", "Monte uma tabela de pares permitidos. Use assert para confirmar que finalizar duas vezes não cria outra recompensa."]]}, {"name": "Torreta de vigilância", "goal": "Posicione alvos à frente, ao lado e atrás. Destaque apenas os que estiverem a até 40 studs e dentro de uma abertura total de 90 graus.", "units": [["Um ponto indica posição. Um vetor de deslocamento indica a mudança entre posições.", "Mova uma peça cinco studs no eixo Y. Compare sua posição com a original e explique o sinal de cada componente."], ["Subtrair origem de destino dá a direção com distância embutida. Magnitude mede o comprimento.", "Use um triângulo de lados 3 e 4. A distância deve ser 5.", "local delta = Vector3.new(3, 0, 4) - Vector3.zero\nprint(delta.Magnitude)"], ["Unit produz uma direção de tamanho 1. Para pontos coincidentes não há direção única.", "Verifique Magnitude antes da normalização. Trate um alvo exatamente na origem de modo explícito."], ["As funções trigonométricas usam radianos. Seno e cosseno distribuem pontos numa circunferência.", "Gere oito posições com raio 10 no plano horizontal.", "for i = 0, 7 do\n    local a = math.rad(i * 45)\n    print(Vector3.new(math.cos(a), 0, math.sin(a)) * 10)\nend"], ["O produto escalar entre direções unitárias mede alinhamento. O limite de um cone usa metade da abertura.", "Compare frente:Dot(direcao) com math.cos(math.rad(45)). Confirme que o alvo atrás fica de fora."], ["O produto vetorial produz uma direção perpendicular. Inverter a ordem inverte o resultado.", "Compare os dois sentidos entre os eixos X e Y. Verifique o que acontece quando os vetores são paralelos."]]}, {"name": "Plataforma voadora", "goal": "Mova um modelo entre dois pontos e faça uma luz acompanhar o deslocamento local, inclusive quando a plataforma gira.", "units": [["CFrame reúne posição e orientação. Seus eixos locais mudam com a rotação.", "Gire uma peça 90 graus em Y e observe RightVector, UpVector e LookVector. Compare com os eixos do mundo."], ["Um ponto local acompanha o objeto de referência. Um ponto global permanece no mundo.", "Converta o ponto local (0, 3, 0) com PointToWorldSpace. Recupere o original com PointToObjectSpace."], ["Rotacionar e depois deslocar pode levar a um ponto diferente de deslocar e depois rotacionar.", "Compare as posições das duas composições.", "local r = CFrame.Angles(0, math.rad(90), 0)\nlocal d = CFrame.new(0, 0, -5)\nprint((r * d).Position, (d * r).Position)"], ["O pivô fornece uma referência para mover um modelo inteiro. lookAt orienta essa referência para um alvo.", "Use GetPivot e PivotTo para reposicionar a plataforma. Aponte para um alvo diferente da posição atual."], ["Lerp mistura dois extremos. Um Tween usa duração e curva. Amortecimento aproxima o estado do alvo gradualmente.", "Compare meio do trajeto com metade da distância restante em cada quadro. Fixe o início para terminar em prazo definido."], ["A aceleração altera a velocidade. A velocidade altera a posição.", "Atualize velocidade e posição em passos de 0,1 segundo. Repita com passos menores e compare os resultados finais."]]}, {"name": "Canhão de treino", "goal": "Lance uma esfera contra uma ponte articulada. Compare duas massas e registre o impulso necessário para produzir a mesma velocidade inicial.", "units": [["Peças rigidamente unidas compartilham um corpo físico e um centro de massa.", "Una dois blocos sem ancoragem por WeldConstraint. Aumente um deles e observe AssemblyMass e AssemblyCenterOfMass."], ["Um impulso produz uma variação imediata de velocidade. Uma força atua durante um intervalo.", "Aplique um impulso à esfera solta. Compare massas diferentes mantendo a velocidade desejada.", "local esfera = script.Parent\nesfera:ApplyImpulse(Vector3.new(12, 20, 0) * esfera.AssemblyMass)"], ["Attachments indicam os pontos e eixos de uma articulação.", "Ligue uma prancha solta a um apoio fixo com HingeConstraint. Alinhe os dois eixos e limite a abertura."], ["Colidir, emitir contato e aparecer em consultas são comportamentos diferentes.", "Desligue CanCollide de uma peça de treino. Compare Touched e uma consulta antes e depois de alterar CanTouch e CanQuery."], ["Grupos de colisão permitem estabelecer regras entre categorias.", "Crie grupos para projéteis e decoração. Faça a esfera ignorar enfeites e continuar batendo na ponte."], ["A simulação física pode ser delegada a um cliente. Isso não comprova uma regra de pontuação.", "Observe quem simula a esfera numa sessão com dois jogadores. Valide o acerto no servidor antes de premiar."]]}, {"name": "Laser refletor", "goal": "Trace um feixe que reflete numa superfície e alcança um alvo. Limite o alcance total e o número de reflexões.", "units": [["Sobreposição informa ocupação. Um raio verifica o primeiro bloqueio na direção escolhida.", "Posicione um alvo dentro do alcance, atrás de uma parede. Compare a lista de objetos próximos com o primeiro impacto."], ["O vetor do raio define direção e alcance. A normal aponta para fora da superfície atingida.", "Exclua o emissor com RaycastParams. Para uma direção d e normal unitária n, calcule a reflexão d - 2 * d:Dot(n) * n."], ["Uma caixa representa um volume orientado. Um raio de proximidade cobre uma vizinhança esférica.", "Compare GetPartBoundsInBox e GetPartBoundsInRadius perto de uma quina. Confirme a geometria com GetPartsInPart quando necessário."], ["Um objeto rápido pode atravessar um obstáculo entre duas amostras.", "Use uma varredura de esfera entre a posição anterior e a nova. Trate separadamente objetos que já começam sobrepostos."], ["Uma trajetória com aceleração constante combina posição inicial, velocidade vezes tempo e metade da aceleração vezes tempo ao quadrado.", "Aproxime a curva com segmentos e lance um raio por segmento. Reduza o intervalo perto dos obstáculos."], ["Cada reflexão acrescenta consultas. Um limite impede que dois espelhos mantenham o cálculo indefinidamente.", "Desenhe os segmentos, desconte a distância percorrida e pare após três reflexões. Desloque a nova origem um pouco para fora da superfície."]]}, {"name": "Equipes e retorno", "goal": "Forme duas equipes no servidor. Respawn deve preservar a equipe sem duplicar inscrições. A interface de cada cliente mostra sua própria equipe.", "units": [["O cliente sabe qual botão foi pressionado. O servidor decide se a ação pode mudar o jogo.", "Desenhe entrada, decisão e resultado para entrar numa equipe. Deixe a escolha de vaga no servidor."], ["Uma mudança local pode aparecer apenas para quem a fez.", "Compare a cor de uma peça alterada pelo cliente com outra definida no servidor. Observe as duas perspectivas no Studio."], ["O placar da sessão pertence ao servidor. A equipe pertence ao jogador. A vida pertence ao personagem atual.", "Separe esses dados e anote quais devem sobreviver à troca de personagem."], ["O jogador pode permanecer conectado enquanto o personagem é substituído.", "Registre entrada e saída do jogador separadamente de CharacterAdded. Reassocie a interface após reaparecer."], ["Controlar o movimento de uma peça não concede permissão para alterar a equipe.", "Deixe o servidor verificar vagas e regras de troca mesmo quando o avatar já estiver na área de seleção."], ["O Studio permite observar a simulação do servidor e de cada cliente separadamente.", "Inicie uma sessão local com dois clientes. Compare a equipe vista por ambos, reinicie um personagem e registre o resultado."]]}, {"name": "Botão cooperativo", "goal": "Dois jogadores diferentes precisam ativar uma porta. Cada cliente vê quantos participantes confirmaram e a porta só abre quando o servidor autoriza.", "units": [["Um contrato evita que emissor e receptor interpretem o mesmo campo de formas diferentes.", "Especifique versão, ID do botão e ID do pedido. Deixe o servidor identificar quem enviou o pedido."], ["Um RemoteEvent comunica sem aguardar retorno. Uma RemoteFunction suspende quem chamou até receber uma resposta.", "Prefira evento de pedido e evento de atualização para o botão. Desenhe quando a interface deixa de mostrar espera."], ["Uma mensagem descartável pode se perder sem prejudicar o resultado do jogo.", "Separe o brilho temporário do botão do registro de participantes. Só o brilho é candidato a UnreliableRemoteEvent."], ["O tipo declarado durante o desenvolvimento não valida automaticamente uma mensagem recebida em execução.", "Confira estrutura, tipos e ID permitido antes de acessar o botão. Trate campos ausentes como pedido inválido."], ["Um retrato inicial dá contexto a quem chegou tarde. Mudanças incrementais economizam tráfego depois disso.", "Entregue a contagem atual ao novo participante e numere cada atualização seguinte."], ["Uma resposta ausente não prova que a ação falhou.", "Defina um prazo visual. Após expirar, solicite o estado atual antes de oferecer outra confirmação."]]}, {"name": "Baú de recompensa", "goal": "Conceda uma recompensa por rodada a cada participante elegível. Repetir a abertura deve devolver o resultado já registrado.", "units": [["Uma regra crítica precisa de uma fonte confiável para cada campo.", "Liste ID do baú, preço, prêmio e posse. Faça o cliente informar a intenção e o servidor consultar a configuração."], ["A autorização depende do jogador e do estado no momento da decisão.", "No servidor, confira personagem válido, alcance, participação e baú ativo. Recuse a ação se qualquer condição faltar."], ["Um número pode estar fora do intervalo esperado ou não ser finito. Tabelas e textos precisam de limites.", "Defina o menor contrato possível. Valide tipos, tamanho e intervalo antes de qualquer alteração no inventário."], ["Limitar frequência evita que uma ação repetida consuma todo o orçamento da sessão.", "Aplique uma cota por jogador e operação. Libere os registros temporários quando o jogador sair."], ["Idempotência significa que repetir uma operação não repete seu efeito.", "Use uma chave de jogador, rodada e baú. Registre a concessão junto da mudança de saldo antes de ceder a execução."], ["Um motivo de recusa agregado permite investigar falhas sem guardar conteúdo privado.", "Conte recusas por categoria e compare com sucessos. Não grave mensagens completas nem segredos nos registros."]]}, {"name": "Bandeira sincronizada", "goal": "Implemente captura e devolução de bandeira com estado oficial no servidor. Um jogador que entra tarde deve enxergar o mesmo dono.", "units": [["Latência é atraso. Variação de atraso torna a chegada irregular. Perda significa que uma atualização pode não chegar.", "Compare movimento e placar com atrasos diferentes no simulador de rede."], ["Interpolar suaviza estados conhecidos. Prever antecipa uma ação local. Reconciliar corrige a previsão pela decisão oficial.", "Mostre uma indicação de captura pendente até a confirmação. Nunca some pontos só por previsão."], ["Uma revisão crescente identifica mudanças mais recentes.", "Processe em memória as revisões 4, 6, 5, 6. Descarte repetições e obtenha um retrato atualizado se faltar uma mudança necessária."], ["Depois de reconectar, a interface local pode ter perdido tudo que aconteceu durante a ausência.", "Reconstrua dono, posição e placar a partir do estado atual do servidor."], ["Comparar cenários reproduzíveis separa problemas de rede de problemas de regras.", "Com dois clientes, repita uma captura simultânea sob atraso baixo e alto. O servidor deve declarar apenas um dono."], ["Enviar a mesma posse por quadro desperdiça tráfego.", "Envie uma atualização ao mudar o dono. Compare o número de mensagens de uma rodada com e sem mudanças."]]}, {"name": "Transformação do avatar", "goal": "Crie uma ferramenta que ativa e desfaz uma transformação visual. Reaparecer deve restaurar os controles e encerrar efeitos antigos.", "units": [["Player representa a conexão. Character é o modelo atual. Humanoid controla aspectos do personagem.", "No Explorer da simulação, encontre o modelo do seu jogador e identifique Humanoid e HumanoidRootPart."], ["Morrer encerra a vida do avatar atual, mas o jogador pode continuar na sessão.", "Associe o evento de morte ao novo Humanoid a cada CharacterAdded. Observe duas vidas consecutivas."], ["Rigs diferentes têm partes e proporções distintas. Um acessório altera a silhueta sem mudar necessariamente o corpo.", "Compare dois avatares. Posicione o efeito num Attachment em vez de assumir uma distância fixa da cabeça."], ["O ponto de nascimento define o início da vida atual. Alterações de movimento precisam respeitar os demais sistemas.", "Crie uma zona de transformação e guarde a velocidade anterior para restaurar ao sair."], ["Cada equipagem pode registrar novos ouvintes se os anteriores continuarem ativos.", "Equipe e desequipe a Tool cinco vezes. Uma ativação deve produzir uma única mensagem no Output."], ["O cliente pode apresentar o início de uma transformação imediatamente. O servidor decide os efeitos que mudam regras.", "Separe brilho local da alteração de velocidade e reverta a prévia quando faltar energia."]]}, {"name": "Dash com câmera dinâmica", "goal": "Associe a mesma esquiva a teclado, toque e controle. O servidor valida a recarga e a câmera respeita a opção de movimento reduzido.", "units": [["Uma ação lógica representa a intenção independentemente do dispositivo.", "Escreva uma função de esquiva e ligue todas as entradas a ela. Altere a tecla sem mudar a regra."], ["Um contexto agrupa ações disponíveis. A leitura de entrada bruta fornece detalhes como o deslocamento do ponteiro.", "Use Input Action System para a ação e UserInputService para observar o dispositivo preferido. Evite executar a mesma ação duas vezes."], ["O dispositivo preferido pode mudar no meio da partida.", "Troque o símbolo de tecla pelo de controle quando a entrada mudar e mantenha o tempo de recarga atual."], ["Uma entrada já consumida por um campo de texto não deve acionar um movimento.", "Abra o chat ou um TextBox. Digitar a tecla da esquiva não deve mover o personagem."], ["Um ponto da tela corresponde a um raio no mundo. A câmera determina sua origem e direção.", "Compare o raio do centro com o de um canto usando ViewportPointToRay. Use coordenadas do mesmo espaço da tela."], ["Tremores e mudanças abruptas no campo de visão podem causar desconforto.", "Ofereça uma versão sem tremor e limite a mudança de câmera. Compare a esquiva perto de uma parede."]]}, {"name": "Mochila sem mouse", "goal": "Exiba itens, quantidades e seleção por teclado, controle e toque. A seleção deve continuar válida quando um item desaparecer.", "units": [["ScreenGui organiza a interface em camadas. A cópia exibida ao jogador vive em PlayerGui.", "Monte em StarterGui uma mochila com título, lista e detalhes. Encontre a cópia durante a execução."], ["Scale depende do contêiner. Offset acrescenta uma medida fixa. AnchorPoint define o ponto usado no posicionamento.", "Centralize um painel com âncora e posição em 0.5 nos dois eixos. Organize itens por UIGridLayout."], ["A área útil pode ser menor que a tela física.", "Use um ScrollingFrame com conteúdo suficiente para exigir rolagem. Confira o último item em orientação vertical e horizontal."], ["A interface é uma representação do estado confirmado. Um pedido pendente pode ter indicação própria.", "Simule uma compra recusada. Remova a indicação de espera e preserve a quantidade antiga."], ["A cor sozinha não identifica seleção para todos. O foco precisa permanecer visível.", "Marque o item equipado também com texto e ícone. Percorra toda a mochila sem mouse e aumente o texto."], ["Uma tradução pode ocupar muito mais espaço e modificar a ordem das palavras.", "Use mensagens completas com parâmetros. Compare uma unidade e várias unidades em dois idiomas no emulador."]]}, {"name": "Habilidade audiovisual", "goal": "Crie uma habilidade com preparação, execução e recarga. Ela deve continuar compreensível sem som e com efeitos reduzidos.", "units": [["Animator carrega uma animação como uma faixa que pode ser iniciada e interrompida.", "Crie um gesto simples no editor de animações e controle sua faixa. Encerre a anterior antes de repetir."], ["Prioridades resolvem conflitos entre faixas. Marcadores assinalam instantes significativos.", "Marque o contato do gesto e dispare um efeito visual nesse instante. Compare com o personagem andando."], ["A animação pode atrasar ou ser interrompida. Sua posição local não comprova um acerto.", "Faça o efeito seguir o marcador e o resultado seguir a decisão do servidor. Interrompa o gesto antes do fim."], ["A distância muda a percepção do áudio espacial. Um controle de volume coletivo facilita ajustes.", "Conecte a origem sonora à habilidade. Compare perto e longe e inclua opção de silenciar efeitos."], ["Partículas sinalizam impacto, feixes ligam pontos e trilhas revelam o movimento.", "Experimente apenas um efeito por vez. Mantenha o que comunica direção ou momento com menor custo."], ["Um efeito tem ciclo de vida próprio. Repetições podem deixar objetos, luzes e conexões acumulados.", "Acione a habilidade dez vezes e compare o número de objetos antes e depois. Preserve um indicador estático no modo reduzido."]]}, {"name": "Baú de raridades", "goal": "Defina recompensas com pesos 70, 25 e 5. Calcule o retorno previsto e compare com uma simulação reprodutível usando moeda fictícia.", "units": [["Um ciclo conecta o que o jogador quer, a ação disponível e a consequência observável.", "Desenhe coletar fragmentos, abrir baú, melhorar ferramenta e voltar a coletar. Identifique onde uma escolha muda o próximo ciclo."], ["Dificuldade depende do custo de tentar novamente e das opções disponíveis.", "Compare perder todos os fragmentos com preservar metade. Estime quantas ações separam o erro da nova tentativa."], ["Uma semente fixa permite repetir uma sequência desde que a ordem das chamadas também seja a mesma.", "Crie dois geradores com a mesma semente e compare os primeiros sorteios.", "local a = Random.new(42)\nlocal b = Random.new(42)\nprint(a:NextInteger(1, 100), b:NextInteger(1, 100))"], ["Pesos viram faixas acumuladas. Uma probabilidade condicional recalcula a proporção entre as opções restantes.", "Use 1 a 70, 71 a 95 e 96 a 100. Se o comum for excluído, a chance do raro de peso 5 vira 5 em 30."], ["O valor esperado soma recompensa vezes probabilidade. A variância mede dispersão ao redor da média.", "Para valores 1, 4 e 10 com pesos 70, 25 e 5, confirme média teórica de 2,2. Compare com uma recompensa quase fixa."], ["Uma amostra pequena oscila mesmo com a regra correta.", "Conte resultados em 100 e 10 mil sorteios. Compare frequências e média com a previsão, sem exigir igualdade exata."]]}, {"name": "Combos e contra-ataque", "goal": "Encadeie dois golpes, permita defesa por tempo limitado e interrompa a sequência ao perder o alvo. Valide cada ação no servidor.", "units": [["Uma definição informa custo, alcance e duração. A execução guarda o que acontece com um uso específico.", "Use a mesma definição para dois personagens. A recarga de um não deve afetar a do outro."], ["Recarga depende de um prazo. Estados incompatíveis impedem começar uma ação durante outra.", "Liste quais ações podem iniciar durante defesa. Reserve energia e marque o prazo ao aceitar a ação."], ["Um alvo selecionado pelo cliente é uma intenção. O servidor determina se distância e obstáculos permitem o efeito.", "Compare um alvo próximo, um distante e um atrás de uma parede com a mesma habilidade."], ["A ordem entre bônus e defesa altera o resultado.", "Compare dobrar 10 antes ou depois de descontar 3. Escolha a regra, documente a ordem e limite valores negativos."], ["Uma ação atrasada pode concluir depois de seu dono morrer ou trocar de personagem.", "Associe cada uso a um identificador. Cancele efeitos pendentes quando o personagem deixar de existir."], ["Uma previsão local pode ser corrigida quando chega a decisão oficial.", "Mostre preparação imediatamente. Confirme o impacto só após resposta. Se o pedido for recusado, restaure a interface."]]}, {"name": "Guardião do labirinto", "goal": "Faça um NPC patrulhar, investigar o último ponto observado e retornar à rota quando perder o alvo. Limite a frequência de cálculo.", "units": [["Percepção produz evidências, memória registra observações e decisão escolhe a próxima ação.", "Guarde a última posição realmente vista e o instante. Ao perder contato visual, não use a posição atual do jogador."], ["Estados explícitos funcionam bem para fases exclusivas. Uma árvore prioriza condições e ações reutilizáveis.", "Descreva patrulha e perseguição das duas formas. Adicione a regra de recuar com pouca vida e compare as mudanças."], ["Uma rota pode deixar de existir depois de calculada.", "Use PathfindingService para obter pontos de passagem. Ao bloquear uma passagem futura, recalcule com limite de tentativas e alternativa de espera."], ["Um heap mínimo mantém a menor prioridade na raiz. Inserir e retirar exigem reorganizar apenas um caminho da árvore.", "Insira custos 8, 2, 5 e 1 numa fila de prioridade. A ordem de saída deve ser 1, 2, 5, 8."], ["Dijkstra prioriza custo acumulado. A* soma uma estimativa do que falta.", "Compare os dois num mapa com pesos positivos e uma heurística que não superestima. Conte visitas e confira o custo da rota."], ["Muitos agentes recalculando no mesmo quadro criam picos.", "Divida os NPCs em grupos e recalcule apenas se o destino mudou o suficiente. Compare o pior quadro."]]}, {"name": "Diário de missões", "goal": "Entregue uma missão de equipe que exige coletar recursos e criar um equipamento. Reiniciar a rodada não pode duplicar a recompensa.", "units": [["O catálogo define a espada. Cada exemplar pode ter dono e durabilidade próprios.", "Crie duas espadas que compartilhem o ID de definição, mas tenham identificadores individuais e desgaste independente."], ["Capacidade pode significar slots, unidades ou peso. A regra escolhida muda quando uma coleta é aceita.", "Simule uma pilha quase cheia e mais itens que o limite. Defina como tratar a sobra explicitamente."], ["Uma receita só deve consumir ingredientes depois de confirmar todos os requisitos.", "Calcule o inventário resultante numa cópia. Rejeite a operação inteira se faltar espaço para o produto."], ["Pré-requisitos formam um grafo dirigido. Um ciclo pode impedir que qualquer missão inicial seja liberada.", "Conecte coletar, fabricar e entregar. Identifique ciclos antes de publicar a sequência."], ["Fontes criam recursos. Gastos retiram recursos de circulação.", "Registre entradas e saídas em dez rodadas. Calcule a variação líquida por jogador e ajuste um único parâmetro."], ["Uma contribuição individual pode alimentar uma meta coletiva. O escopo da recompensa deve ficar explícito.", "Use identificadores de equipe e rodada. Defina o que acontece quando alguém troca de equipe antes da entrega."]]}, {"name": "Perfil versionado", "goal": "Modele inventário e experiência em um perfil local. Passe para um armazenamento de desenvolvimento isolado apenas depois de validar o fluxo em memória.", "units": [["Uma chave identifica o registro. A versão informa como interpretar seus campos.", "Use um identificador estável de usuário e campos de versão, experiência e itens. Evite guardar nome de exibição como identidade."], ["Um objeto do mundo é temporário. Dados salvos precisam ser reconstruíveis sem referências à sessão.", "Troque uma referência à espada pelo ID e pela durabilidade. Reconstrua o item a partir do catálogo."], ["Um registro por chave facilita ler um perfil inteiro. Uma consulta por outra propriedade pode exigir um índice.", "Desenhe como achar o inventário pelo usuário e como descobrir os dez maiores placares. Compare as consultas."], ["Uma interface de leitura e escrita permite trocar o serviço por memória durante o desenvolvimento.", "Crie funções carregar e salvar num módulo. Faça a primeira versão usar um dicionário e devolva cópias independentes."], ["Uma substituição pode ignorar gravações concorrentes. Uma atualização condicional usa o estado mais recente.", "Compare duas alterações ao mesmo perfil. Modele a transformação de UpdateAsync sem esperas nem efeitos externos, pois pode repetir."], ["Uma leitura bem-sucedida sem registro permite criar um perfil. Uma falha deixa o conteúdo desconhecido.", "Simule ausência, sucesso e indisponibilidade. Só inicialize um perfil novo no primeiro caso. Não grave padrões sobre uma leitura que falhou."]]}, {"name": "Recuperação de inventário", "goal": "Interrompa uma gravação simulada, repita a operação e restaure uma cópia. O inventário final deve preservar quantidades sem conceder itens em dobro.", "units": [["Pedidos consomem orçamento. Repetir imediatamente pode agravar a falha.", "Simule três falhas temporárias. Use esperas crescentes com pequena variação aleatória, limite de tentativas e registro do motivo."], ["O encerramento oferece tempo limitado. Um último salvamento não substitui gravações durante a sessão.", "Distribua gravações periódicas e coordene saída e BindToClose para não iniciar duas gravações iguais."], ["Uma sessão expirada pode reaparecer. A versão de posse distingue o responsável atual de um antigo.", "Modele duas sessões com tokens diferentes. Rejeite a escrita do dono antigo depois que o novo assumir."], ["Uma migração repetível reconhece a versão já convertida.", "Converta moedas antigas num campo de carteira. Rode duas vezes e compare saldo e versão."], ["Gravações em chaves distintas podem concluir apenas em parte.", "Simule uma transferência interrompida entre duas mochilas. Registre o ID e as etapas da operação para retomar sem repetir o débito."], ["Uma restauração precisa provar que recuperou os dados corretos.", "Trabalhe com cópias. Compare IDs, quantidades, saldo e versão com o estado de referência antes de aceitar o resultado."]]}, {"name": "Fila entre servidores", "goal": "Modele uma fila por nível, um destino de partida e um placar. Simule dois servidores primeiro e trate falhas de entrada sem perder o grupo.", "units": [["Uma tabela local termina com o servidor. MemoryStore compartilha estado temporário. Dados persistentes preservam progresso.", "Classifique presença, inscrição, inventário e recorde pela duração necessária."], ["Entradas temporárias precisam expirar quando o jogador abandona a fila.", "Defina um prazo de inscrição e renove apenas participantes ativos. Simule uma desistência sem aviso."], ["MessagingService avisa outros servidores. Uma mensagem perdida não deve eliminar a única cópia do estado.", "Publique um aviso de atualização e faça o consumidor buscar a revisão atual. Simule a ausência de um aviso."], ["Um ranking ordenado trabalha com valores numéricos. Uma página não representa o conjunto inteiro.", "Prepare 25 pontuações fictícias, percorra páginas de dez e trate empates sem confundir posição e identidade."], ["O teleporte liga lugares da experiência. A autorização para entrar deve ser confirmada no destino.", "Desenhe reserva, envio e confirmação. Simule o transporte no Studio. Para o fluxo real, use o aplicativo Roblox em uma experiência privada publicada."], ["Uma partida pode receber só parte do grupo.", "Simule quatro inscritos e três chegadas. Defina prazo, retorno à fila e reconciliação de quem chega atrasado."]]}, {"name": "Catálogo externo", "goal": "Crie um adaptador que aceita uma resposta JSON válida e conserva a última versão boa quando o serviço fica indisponível.", "units": [["Uma resposta HTTP tem código, cabeçalhos e conteúdo. Um sucesso de transporte não garante dados válidos.", "Prepare respostas fictícias de sucesso, limite de requisições e indisponibilidade. Defina quando repetir ou aguardar."], ["HttpService pode converter JSON. A aplicação ainda precisa validar o formato recebido.", "Decodifique localmente e confira as chaves esperadas antes de atualizar a interface.", "local http = game:GetService(\"HttpService\")\nlocal item = http:JSONDecode('{\"id\":\"ferro\",\"preco\":4}')\nprint(item.id, item.preco)"], ["Open Cloud atende integrações externas. O código de jogo pode acessar serviços internos conforme o contexto.", "Desenhe uma ferramenta administrativa externa e o consumidor dentro do jogo. Identifique quem precisa ler e quem precisa escrever."], ["Uma credencial distribuída ao cliente deixa de ser exclusiva do servidor.", "Use apenas valores fictícios no exercício. Defina permissões mínimas por integração e documente como revogar o acesso."], ["O último resultado válido permite continuar operando por um intervalo controlado.", "Alimente o adaptador com um preço válido, um preço ausente e uma falha. Preserve o último preço e mostre a idade do dado."], ["Uma integração precisa de uma política para descarte de dados.", "Liste finalidade, duração e responsável por cada campo. Remova identificadores dispensáveis e ensaie a exclusão num conjunto fictício."]]}, {"name": "Arquitetura de um jogo de estratégia", "goal": "Especifique como uma equipe constrói uma torre com recursos compartilhados. Entregue fluxo, contrato e uma decisão técnica justificada.", "units": [["Um pedido como permitir construção simultânea esconde decisões sobre custo e prioridade.", "Registre o que acontece se dois jogadores quiserem a última vaga. Se estiver sozinho, explicite sua hipótese."], ["Uma história liga um usuário a um resultado. Um exemplo concreto torna o aceite observável.", "Descreva uma equipe com dez moedas e duas torres de custo dez. Apenas uma construção pode ser confirmada."], ["Um requisito de desempenho precisa de cenário, medida e limite.", "Escolha dispositivo, número de torres e tempo máximo de resposta. Determine quais atrasos pertencem à rede."], ["Uma fronteira de confiança indica onde dados recebidos precisam ser verificados.", "Trace a intenção do cliente até a dedução do custo. Sublinhe cada decisão tomada pelo servidor."], ["Um domínio reúne regras próximas. Um serviço coordena operações. Um componente liga comportamento a entidades.", "Distribua orçamento, ocupação e aparência entre os três. Trocar o visual não deve mudar o custo."], ["Um registro de decisão de arquitetura documenta por que uma escolha parecia adequada naquele contexto.", "Compare controlar vagas por equipe ou por mapa. Registre decisão, custo e sinal que justificaria revê-la."]]}, {"name": "Reforma do combate", "goal": "Separe dano e persistência em um sistema antigo. Preserve o comportamento observado e substitua o armazenamento por memória.", "units": [["Baixa coesão aparece quando uma mudança pequena exige editar funções que tratam assuntos distintos.", "Desenhe as dependências de um golpe e conte quantos módulos conhecem o formato do perfil."], ["Injetar uma dependência significa recebê-la de fora em vez de criar uma implementação fixa dentro da regra.", "Faça o cálculo receber uma função de leitura de defesa. Use primeiro uma função que devolve sempre 3."], ["Uma estratégia troca uma regra. Um observador recebe avisos. Um adaptador traduz contratos incompatíveis.", "Aplique os três a crítico, atualização da barra de vida e leitura de um perfil antigo."], ["Seguir um dado revela a ordem real de execução melhor do que ler pastas alfabeticamente.", "Acompanhe um valor de dano desde a entrada até a vida final. Marque transformações e efeitos externos."], ["Uma verificação de caracterização registra o que o sistema já faz, inclusive comportamentos inesperados.", "Registre os resultados atuais para defesa zero, dano exato e alvo derrotado. Separe defeitos conhecidos das regras que devem permanecer."], ["Uma migração gradual pode manter uma entrada antiga enquanto os consumidores mudam.", "Extraia uma função por vez. Compare os resultados e só retire a versão antiga depois de localizar todos os usos."]]}, {"name": "Laboratório de bugs", "goal": "Reproduza um prêmio duplicado, crie uma verificação que revele o defeito, corrija e mantenha a verificação para futuras versões.", "units": [["Partições agrupam entradas com comportamento semelhante. Fronteiras concentram erros de comparação.", "Para preço dez, cubra saldo negativo, zero, nove, dez e onze. Registre o saldo esperado em cada caso."], ["Um teste unitário isola uma regra e informa quando o resultado viola o contrato.", "Inclua duas verificações para a mesma função. Troque >= por > e observe qual falha.", "local function pode(saldo) return saldo >= 10 end\nassert(pode(10), \"Limite exato\")\nassert(not pode(9), \"Saldo insuficiente\")"], ["Um dublê substitui um serviço real por uma resposta controlada.", "Injete um relógio fixo e um armazenamento que falha na primeira gravação. Reproduza a mesma sequência sem esperar."], ["A integração pode falhar mesmo com módulos corretos isoladamente.", "Passe uma compra do catálogo ao inventário. Confira o ID recebido, o saldo e a mensagem exibida na interface."], ["Propriedades invariantes permitem validar muitas sequências sem definir o resultado de cada uma à mão.", "Gere coletas e gastos com uma semente fixa. Pare no primeiro saldo negativo e salve a sequência."], ["Uma reprodução mínima conserva o defeito com o menor número de ações possível.", "Remova eventos irrelevantes até restarem dois pedidos iguais. Registre a pilha e confirme uma única concessão após a correção."]]}, {"name": "Biblioteca de equipe", "goal": "Prepare um módulo de inventário reutilizável com histórico, exemplo de uso e verificação automatizada. Simule uma revisão em cópia local se estiver sozinho.", "units": [["O histórico de um lugar e o histórico de arquivos resolvem problemas diferentes.", "Defina quem pode editar e publicar. Localize a versão anterior no Studio sem alterar o projeto ativo."], ["Um commit deve representar uma mudança explicável. Uma branch permite revisar essa mudança separadamente.", "Em um repositório de estudo, altere uma única regra e escreva uma descrição com motivo, efeito e evidência."], ["Conflitos são decisões sobre intenções concorrentes. Escolher automaticamente um lado pode eliminar comportamento.", "Use duas cópias de uma função com edições distintas. Reconcilie as regras e documente como reverter o commit de treino."], ["Sincronizar arquivos exige decidir qual ferramenta é a origem de cada objeto.", "Desenhe o mapeamento de pastas de um projeto Rojo. Separe código mantido no editor externo de cenário mantido no Studio."], ["Toda dependência traz novas versões, permissões e custos de atualização.", "Leia o manifesto de um pacote Wally sem instalá-lo. Registre origem, dependências indiretas, licença e versão escolhida."], ["Uma rotina de integração contínua torna verificações reproduzíveis em cada alteração.", "Planeje etapas para formatar, analisar tipos e executar verificações. Rode as mesmas etapas localmente e preserve o relatório da primeira falha."]]}, {"name": "Arena com centenas de entidades", "goal": "Escolha um gargalo mensurável numa arena de treino. Compare a mesma cena antes e depois de uma única mudança.", "units": [["Uma taxa de 60 quadros por segundo permite cerca de 16,7 milissegundos por quadro. Recursos diferentes podem limitar o resultado.", "Compare uma cena estática e outra com muitos agentes. Separe tempo de script, renderização, tráfego e memória."], ["O percentil 95 descreve uma região lenta que a média pode esconder.", "Colete 100 durações depois do aquecimento. Ordene os valores e compare a posição 95 com a mediana."], ["A consola mostra indicadores gerais. O perfil de scripts aponta funções caras e o MicroProfiler mostra o trabalho no quadro.", "Capture o mesmo evento nas ferramentas e identifique uma hipótese comum aos registros."], ["Memória temporária pode cair após coleta. Crescimento persistente após vários ciclos sugere referências retidas.", "Abra e feche uma interface vinte vezes. Compare contagem de conexões e memória após um período de repouso."], ["Reduzir a quantidade de trabalho costuma produzir uma mudança diferente de tornar cada iteração mais rápida.", "Compare procurar todos os alvos com atualizar apenas agentes ativos. Use os mesmos dados e câmera."], ["Uma otimização deve conservar o comportamento importante.", "Registre mediana, percentil 95, memória e efeito visual antes e depois. Reverta se a melhoria não compensar as regressões."]]}, {"name": "Bairros de um mundo aberto", "goal": "Crie duas regiões. O jogador deve poder sair e voltar sem efeitos duplicados e sem perder o progresso.", "units": [["Com streaming, um objeto do mundo pode entrar ou sair do cliente conforme a região disponível.", "Associe o comportamento local à presença da peça. Deixe o estado durável independente da presença visual."], ["A ausência temporária de uma peça não significa que uma missão acabou.", "Simule um marcador cujo alvo ainda não chegou. Oculte o apontador e reative quando a referência existir."], ["Elementos distantes podem usar representação mais barata e atualização menos frequente.", "Defina três faixas de distância e compare o custo de atualizar cada faixa."], ["Uma grade espacial reduz candidatos ao procurar apenas células próximas.", "Calcule a célula com floor da coordenada dividida pelo tamanho. Inclua células vizinhas e confira alvos na fronteira."], ["Tarefas cooperativas alternam execução ao ceder controle. Paralelismo pode executar trabalho simultâneo.", "Divida uma busca em lotes e identifique quais partes podem trabalhar sem escrever no mesmo estado."], ["Actors separam unidades de execução. Nem toda operação do motor é permitida em paralelo.", "Isole um cálculo numérico. Consulte a segurança de acesso na referência e volte ao contexto serial para alterações incompatíveis."]]}, {"name": "Versão privada de lançamento", "goal": "Prepare uma versão privada com página de apresentação, suporte a dispositivos e caminho de retorno. Nenhuma publicação pública é necessária.", "units": [["Ambientes distintos impedem que dados de ensaio afetem jogadores reais.", "Mapeie experiências e armazenamento de desenvolvimento, homologação e produção. Confira os destinos antes de gravar."], ["Ter acesso técnico a um recurso não comprova autorização de uso.", "Faça inventário de áudio, imagens, modelos e animações. Registre autor, licença, origem e permissões necessárias."], ["Público e dispositivos determinam quais interações precisam funcionar.", "Percorra a primeira sessão com texto maior, sem áudio e usando toque. Consulte os critérios atuais de classificação antes de publicar."], ["Conteúdo fornecido por jogadores exige o fluxo apropriado de comunicação e filtragem da plataforma.", "Separe mensagens de chat de nomes personalizados. Preveja uma mensagem neutra quando a filtragem não estiver disponível."], ["Uma apresentação útil descreve o que o jogador realmente consegue fazer.", "Escolha uma imagem do ciclo principal e uma frase concreta. Confira se a primeira ação corresponde ao que foi prometido."], ["Retornar ao código anterior pode falhar se o formato salvo tiver mudado.", "Defina um grupo inicial, um sinal de interrupção e um plano de compatibilidade. Ensaie a reversão em ambiente privado."]]}, {"name": "Evento sazonal", "goal": "Planeje um evento limitado com início e fim reversíveis. Use dados fictícios para decidir se deve mantê-lo.", "units": [["Uma métrica precisa responder a uma pergunta de produto.", "Para descobrir onde jogadores abandonam uma missão, defina início, primeira coleta e conclusão. Registre só os campos úteis."], ["Um funil acompanha etapas. Uma coorte agrupa pessoas por um momento comum.", "Em 100 inícios, 60 coletas e 30 conclusões, calcule a conversão total e a conversão entre etapas. Separe retorno no dia seguinte."], ["Uma amostra pequena pode exagerar diferenças. Quem retorna espontaneamente pode não representar quem abandonou.", "Compare 3 de 5 com 300 de 500. Explique por que a mesma proporção pode ter incerteza diferente."], ["Uma comparação precisa manter o restante constante e observar possíveis efeitos adversos.", "Varie só o texto de uma instrução. Acompanhe conclusão e abandono. Defina antes quando encerrar a coleta."], ["Uma configuração separa o valor ajustável do código que o utiliza.", "Planeje uma chave de evento com padrão desligado e limites válidos. Verifique a volta ao comportamento padrão em uma simulação."], ["Um pós-incidente registra fatos, impacto e decisões para prevenir repetição.", "Simule uma recompensa multiplicada. Interrompa o evento em ambiente de treino, estime afetados e descreva a correção e a prevenção."]]}, {"name": "Proposta de jogo autoral", "goal": "Escreva uma proposta curta com público, ciclo principal, limites e um protótipo do maior risco. Escolha uma especialização que ajude o projeto.", "units": [["Uma necessidade concreta orienta decisões melhores do que uma lista de recursos.", "Escolha quem vai jogar, com quem e por quanto tempo. Escreva uma experiência que essa pessoa deve conseguir completar."], ["Escopo define o que precisa existir para a primeira entrega.", "Desenhe o caminho da entrada à primeira recompensa. Adie dois recursos que não alteram esse caminho."], ["Risco técnico combina chance de falha e impacto.", "Ordene três incertezas. Para cada uma, indique evidência que reduziria a dúvida e uma alternativa mais simples."], ["Uma meta verificável precisa de unidade e contexto.", "Escolha limites para tempo de entrada, tempo por quadro e perda aceitável de dados. Identifique o dispositivo de referência."], ["Um marco precisa terminar com algo demonstrável.", "Organize protótipo, sessão completa e estabilização. Especifique quem decide cada mudança e o que cortar se faltar tempo."], ["O melhor protótipo responde a uma dúvida com o mínimo de trabalho.", "Isole a mecânica mais arriscada numa cena simples. Registre uma observação que justifique manter ou mudar a abordagem."]]}, {"name": "Primeira versão jogável", "goal": "Entregue uma sessão completa do seu jogo, com entrada, objetivo, consequência e reinício. Documente uma rodada observada.", "units": [["Uma cena de blocos permite corrigir escala e circulação antes de produzir arte.", "Construa início, objetivo e saída com peças simples. Confira se o caminho funciona sem instruções externas."], ["A regra principal precisa de uma entrada e de um resultado observável.", "Implemente uma ação do começo ao fim antes de adicionar variantes. Defina quem decide o resultado."], ["Cada camada deve conseguir recuperar seu estado após interrupção.", "Ligue a ação local à validação do servidor e ao perfil de treino. Saia e retorne para conferir a persistência."], ["Uma ação precisa comunicar disponibilidade e consequência por mais de um canal.", "Use texto e mudança visual para indicar sucesso e falha. Repita a sessão com som desligado."], ["Observar comportamento ajuda a distinguir problema de interface de dificuldade intencional.", "Se possível, acompanhe uma sessão com consentimento. Registre onde a pessoa hesitou. Em estudo individual, documente essa limitação."], ["Uma falha que impede terminar uma sessão tem prioridade sobre uma melhoria estética.", "Classifique os achados por impacto e frequência. Corrija o maior bloqueio e repita o trecho observado."]]}, {"name": "Candidato a lançamento", "goal": "Congele uma versão de estudo com instruções para reprodução, evidência de desempenho e plano de recuperação.", "units": [["A revisão final relaciona cada promessa a uma evidência.", "Cruze requisitos com fluxos implementados, responsáveis e permissões. Remova acessos de treino que não precisam permanecer."], ["Falhas de serviço e concorrência podem acontecer juntas.", "Execute uma sessão com dois clientes e armazenamento simulado indisponível. Verifique o retorno quando o serviço se recuperar."], ["Metas iniciais evitam escolher indicadores favoráveis só depois da medição.", "Reproduza o cenário definido na proposta e compare cada limite com as medições atuais."], ["Uma migração confiável precisa funcionar com perfis incompletos e antigos.", "Separe cópias de perfis de versões diferentes. Compare saldo e itens após migrar e após recuperar uma cópia."], ["Documentação operacional descreve como executar, diagnosticar e desfazer mudanças.", "Escreva um guia curto de instalação, sinais de falha, logs úteis e reversão. Siga-o em uma cópia limpa."], ["Uma demonstração reproduzível inclui o caminho feliz e um caso de falha.", "Mostre uma sessão, uma falha controlada e a recuperação. Liste problemas ainda conhecidos e sua consequência."]]}, {"name": "Mudança de regra e portfólio", "goal": "Transforme um recurso individual em recurso de equipe com validade por rodada. Adapte o exemplo ao seu gênero e documente a mudança.", "units": [["Uma regra ambígua precisa de exemplos antes de virar código.", "Descreva o que ocorre ao trocar de equipe, desconectar e reiniciar a partida. Registre o comportamento anterior."], ["Uma troca de proprietário afeta armazenamento, permissões e interface.", "Localize cada leitura do recurso individual. Estime quais mudanças podem ser feitas de forma independente."], ["Compatibilidade permite abrir perfis escritos antes da nova regra.", "Leia um perfil antigo e crie o estado temporário da equipe à parte. Preserve os recursos permanentes."], ["Uma regressão é a perda de um comportamento antes válido.", "Confira duas equipes, expiração da rodada e tentativa repetida. Repita um fluxo anterior que não deveria ter mudado."], ["Uma decisão técnica depende de restrições e alternativas.", "Compare manter o recurso na sessão com gravá-lo no perfil. Justifique a escolha usando duração e necessidade de recuperação."], ["Um portfólio técnico mostra problema, contribuição e evidência.", "Prepare uma demonstração, um diagrama e um caso antes e depois. Remova dados privados e compartilhe apenas material autorizado se decidir publicar."]]}, {"name": "Biblioteca de regras tipadas", "goal": "Implemente uma regra de pontuação com uma pequena linguagem própria. Compare preparação, execução repetida e custo de memória.", "units": [["O compilador transforma código fonte em instruções para a máquina virtual. Alguns caminhos podem usar execução nativa.", "Separe o custo de preparar uma regra do custo de avaliá-la muitas vezes."], ["Um tipo recursivo descreve estruturas como árvores. Funções de tipo transformam descrições em tempo de análise.", "Modele um nó de soma e um nó de valor. Compare uma união explícita com a complexidade de uma transformação de tipos."], ["Referências fracas permitem que certos objetos deixem um cache quando não há outra referência forte.", "Compare dois caches de tabelas. Não use o momento da coleta de lixo para decidir regras de jogo."], ["Um buffer representa bytes com posições explícitas. Campos de bits podem compartilhar um byte.", "Armazene dois indicadores independentes em um byte e recupere cada um. Verifique os limites do formato e o deslocamento inicial zero."], ["Um interpretador restrito aceita somente operações previstas.", "Defina números, soma e multiplicação. Analise a expressão em nós e rejeite qualquer símbolo desconhecido, sem executar texto como código."], ["Geração nativa pode ter custo de preparação e memória. O resultado depende do caminho medido.", "Compare a mesma carga numérica e os mesmos resultados com os modos disponíveis. Registre plataforma e limitações."]]}, {"name": "Mundo procedural", "goal": "Recrie um mapa por semente. Todas as sementes demonstradas devem produzir um caminho da entrada à saída.", "units": [["Fluxos independentes evitam que uma mudança de decoração altere a geografia.", "Derive um gerador para terreno e outro para itens. Adicione uma árvore e compare o mapa de alturas."], ["Ruído amostrado em posições próximas tende a variar de forma contínua.", "Combine altura e umidade para decidir entre dois biomas. Mude a escala e observe o tamanho das regiões."], ["Regiões independentes precisam concordar nos limites.", "Amostre o terreno pelas coordenadas globais. Compare a última coluna de uma região com a borda vizinha."], ["Restrições podem garantir um trajeto antes de produzir salas opcionais.", "Construa primeiro o caminho principal. Adicione ramificações e verifique se nenhuma chave aparece depois da própria porta."], ["Um gerador pode parecer correto numa semente e falhar em outra.", "Percorra uma série de sementes. Registre as que deixam a saída isolada ou ultrapassam o limite de objetos."], ["Guardar apenas diferenças reduz armazenamento, mas exige conhecer a versão do gerador.", "Salve semente, versão e IDs de baús abertos. Recrie o cenário e reaplique as mudanças."]]}, {"name": "Chefe e multidão", "goal": "Coordene um chefe e vários agentes sob orçamento de quadro. Compare o comportamento com uma implementação simples.", "units": [["Utilidade escolhe pela pontuação. Uma árvore ordena prioridades. Planejamento encadeia ações.", "Compare como cada abordagem decide entre atacar, fugir e procurar energia."], ["Estados hierárquicos permitem compartilhar comportamentos entre fases.", "Faça duas fases herdarem a reação de interrupção. Defina o que deve ser encerrado ao trocar de fase."], ["Um campo de fluxo pode guiar vários agentes até o mesmo destino.", "Calcule custos a partir da saída. Faça cada agente seguir a célula de menor custo e desviar localmente."], ["Um sistema processa entidades que possuem os componentes necessários.", "Separe posição, velocidade e vida. Atualize movimento apenas onde posição e velocidade coexistem."], ["Agentes distantes podem precisar de menos decisões sem perder estado essencial.", "Troque a frequência de decisão por distância. Preserve vida e objetivo durante a troca."], ["Uma arquitetura mais complexa só compensa se a evidência justificar.", "Compare duração dos quadros, alocações e sucesso de chegada com o mesmo conjunto de agentes."]]}, {"name": "Controlador responsivo", "goal": "Projete um controlador que reage à entrada, suaviza correções visuais e preserva a decisão do servidor.", "units": [["Uma rampa altera a direção útil do movimento.", "Projete a direção desejada no plano do chão. Compare frenagem em superfície plana e inclinada."], ["A resposta visual pode anteceder a confirmação da regra.", "Separe câmera e pose locais da posição validada. Descreva como desfazer uma previsão recusada."], ["Um histórico circular conserva as últimas entradas sem crescimento ilimitado.", "Guarde sequência, instante e ação. Descarte entradas já confirmadas e limite a janela."], ["Reconciliação usa o último estado aceito e reaplica entradas pendentes.", "Simule uma correção pequena e outra grande. Suavize apenas a apresentação quando for seguro."], ["Uma janela de compensação excessiva pode prejudicar outro jogador.", "Compare decisões com diferentes atrasos e defina limites observáveis para aceitar um estado passado."], ["Recursos de autoridade do motor podem depender da versão e da configuração.", "Consulte a documentação atual de Server Authority. Registre pré-requisitos, recursos incompatíveis e um caminho alternativo antes de adotar."]]}, {"name": "Plugin de inspeção", "goal": "Crie uma ferramenta de edição que lista peças fora do padrão e permite desfazer uma correção em lote.", "units": [["Uma automação útil elimina uma tarefa repetida e reduz erros observáveis.", "Conte as etapas manuais para descobrir peças que deveriam estar fixas. Defina exceções legítimas."], ["A seleção muda enquanto a ferramenta permanece aberta.", "Observe a seleção no Studio e liste apenas objetos compatíveis. Trate uma seleção vazia."], ["Uma ação curta pode ficar numa barra. Resultados persistentes precisam de um painel.", "Projete um botão de inspeção e uma janela com nome da peça, motivo e ação possível."], ["Uma operação em lote deve ser reversível como unidade.", "Use o histórico de alterações do Studio para agrupar uma correção em cópia de treino. Verifique desfazer e refazer."], ["Diagnósticos úteis identificam o objeto e a regra violada.", "Agrupe avisos repetidos e permita localizar a instância. Limite a quantidade de linhas por atualização."], ["Permissões e compatibilidade fazem parte da manutenção da ferramenta.", "Documente permissões necessárias, versão de configuração e como retornar à versão anterior."]]}, {"name": "Biblioteca de interface", "goal": "Monte uma galeria de componentes com estados, navegação por controle e textos longos.", "units": [["Tokens centralizam decisões visuais repetidas.", "Nomeie cores por função e defina uma escala de espaçamento. Altere um token e confira todos os componentes afetados."], ["Uma variante representa diferenças previsíveis do mesmo componente.", "Crie um botão normal, ocupado e indisponível. Mantenha um único contrato de ativação."], ["Na abordagem declarativa a interface deriva do estado. Na imperativa o código modifica cada objeto.", "Represente uma lista de três itens das duas formas e compare o que muda ao remover o primeiro."], ["Um efeito conecta o componente a algo externo e precisa liberar a conexão quando termina.", "Monte e desmonte o painel repetidamente. Garanta que uma alteração de saldo gere uma atualização."], ["Uma identidade estável permite preservar seleção ao reordenar elementos.", "Use o ID do item como chave. Reordene a lista e confirme que o mesmo item continua selecionado."], ["A galeria isola situações difíceis de alcançar durante uma partida.", "Exiba listas vazias, nomes extensos, texto grande, navegação por controle e erro de rede."]]}, {"name": "Loja responsável", "goal": "Modele compras fictícias com recibos repetidos e recuperação. Nenhuma etapa exige gastar dinheiro.", "units": [["Um benefício permanente, uma concessão repetível e um acesso recorrente têm ciclos diferentes.", "Classifique uma sala especial, uma reposição de moedas e uma associação periódica. Consulte as regras atuais de cada modalidade."], ["A decisão de compra depende de informação compreensível antes da confirmação.", "Mostre preço, entrega e duração com dados simulados. Dê ao cancelamento uma saída clara e sem penalidade."], ["Regras de oferta variam por funcionalidade, público e região.", "Consulte o Creator Hub para a modalidade escolhida. Modele indisponibilidade sem presumir elegibilidade quando a consulta falhar."], ["Uma confirmação visual de compra não comprova a entrega de um produto de desenvolvedor.", "Simule o processamento no servidor de dois recibos com o mesmo ID. Persista a concessão uma vez antes de confirmar sucesso."], ["Direito adquirido e efeito aplicado podem divergir após interrupção.", "Simule falha entre gravar a concessão e atualizar a tela. Recarregue o estado sem conceder outra unidade."], ["Receita isolada não revela se a economia ficou injusta.", "Compare progressão com e sem a vantagem usando perfis fictícios. Registre tempo, desistência simulada e recursos acumulados."]]}, {"name": "Cena otimizada", "goal": "Crie um objeto próprio com pivô correto, aplique materiais e compare duas versões da cena com câmera fixa.", "units": [["O pivô usado na rotação define o ponto em torno do qual a peça gira. Escala inconsistente altera encaixes.", "Modele uma porta simples no Blender ou use um modelo próprio. Posicione o pivô na dobradiça e compare com o pivô central."], ["A exportação deve preservar orientação, hierarquia e vínculos necessários.", "Importe uma cópia de estudo no Studio. Compare tamanho e eixos com uma peça de referência antes de importar o conjunto."], ["UVs associam a superfície às texturas. Mapas de materiais controlam a resposta à luz.", "Use uma textura quadriculada para achar distorções e compare material fosco e brilhante na mesma luz."], ["A projeção transforma a cena em imagem. Objetos próximos podem ocultar informações importantes.", "Registre a mesma porta em três distâncias. Confira se a interação continua legível e se a câmera não atravessa a parede."], ["Detalhes pequenos deixam de contribuir quando ocupam poucos pixels.", "Prepare versões próxima e distante. Reduza partículas e geometria gradualmente e procure saltos perceptíveis."], ["Geometria e camadas transparentes pressionam partes diferentes da renderização.", "Compare duas cenas equivalentes com câmera fixa. Registre duração de quadro em cada dispositivo disponível e declare quais não foram avaliados."]]}],phaseTasks=[["Sala de fuga", "Combine a parede falsa, o cofre e a placa de pressão numa sala. Use uma senha simulada no script. A porta final só abre se o código estiver certo e o personagem pisar na placa."], ["Torre de sobrevivência", "Combine pisos temporizados, coleta e criação de itens. Transforme três fragmentos em uma proteção que evita a próxima perda de vida. Ao reiniciar, restaure os pisos e esvazie a mochila."], ["Labirinto com equipamentos", "Represente cada sala por um nó e guarde as chaves numa coleção tipada. Simule no Output uma rota que só é liberada depois de obter o equipamento correto."], ["Arena de desastres", "Use três modelos de sala e controle espera, desastre e encerramento. Ao trocar de rodada, descarte callbacks antigos e recrie apenas o cenário necessário."], ["Laboratório de física", "Use uma plataforma para alcançar um refletor. O feixe deve abrir a saída só depois de atingir o alvo. Desenhe o caminho dos raios e descreva seus cálculos."], ["Arena cooperativa", "Dois aliados precisam ocupar placas diferentes para liberar a bandeira. A captura soma um ponto por rodada. Um jogador que chegue atrasado vê o placar correto."], ["Movimento e poderes", "Conecte uma transformação ao dash, ao indicador de recarga e a um efeito de preparação. Troque de dispositivo durante uma sessão e preserve o estado da ação."], ["Expedição com chefe", "Use um NPC com duas fases, uma habilidade interrompível e uma receita de recompensa. A equipe deve concluir uma missão e receber o prêmio uma só vez."], ["RPG persistente", "Conecte o perfil a um lobby e à fila. Simule uma interrupção no retorno da partida e recupere a recompensa sem duplicação. Use dados isolados."], ["Reforma de um sistema legado", "Pegue uma mecânica das primeiras fases, registre os casos existentes e substitua o armazenamento por uma interface. Entregue documentação e um procedimento de reversão."], ["Ensaio de lançamento", "Monte uma versão privada da experiência. Defina orçamento de desempenho, monitore um evento fictício e ensaie como desativá-lo sem perder o progresso."], ["Jogo autoral", "Apresente a sessão completa e a mudança de requisito. Inclua um recurso da especialização escolhida, documentação de operação e uma demonstração antes e depois da mudança."]]
const escapeLuau=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const storyTitles=[
 "Um mundo em branco",
 "Muralha de um bloco",
 "A parede falou!",
 "De quem é esse script?",
 "Parede fantasma",
 "Passagem secreta",
 "Loja aberta!",
 "Cem moedas e uma espada",
 "Cadê meu troco?",
 "O preço quebrado",
 "Recibo sob medida",
 "A espada sem preço",
 "Três chances",
 "O segredo do cofre",
 "A chave reserva",
 "A senha vazia",
 "Quatro jeitos de tentar",
 "Cofre bloqueado",
 "Abre-te, porta!",
 "Dá pra passar?",
 "Ordem de abertura",
 "Placa de pressão",
 "Quem pisou aqui?",
 "Dois pés, uma ativação",
 "Dois danos, um nome",
 "Escudo impenetrável",
 "Golpe bloqueado?",
 "A espada que lembra",
 "Acerto crítico",
 "Quanto resta de vida?",
 "Piso por piso",
 "Contagem regressiva",
 "Pule o segundo bloco",
 "O número escondido no chão",
 "Um passo antes da queda",
 "Piso que desmorona",
 "O primeiro bolso",
 "Só mais um item",
 "Revista na mochila",
 "O escudo que nunca existiu",
 "Duas poções e uma chave",
 "Mochila em ordem",
 "O minério mudou de nome",
 "Três ferros, uma receita",
 "Duas mochilas, um inventário",
 "A cópia que mudou o original",
 "Onde foi parar o ferro?",
 "Forja de espadas",
 "O arsenal da sala ao lado",
 "Dois pedidos, um arsenal",
 "Preço sem aspas",
 "A espada sem bônus",
 "Arma encontrada?",
 "Item desconhecido",
 "O último da fila",
 "Quando a fila dobra",
 "Seu nome está na lista?",
 "Três vagas na arena",
 "O jogador do meio",
 "A fila de mil jogadores",
 "Alçapão sem volta",
 "Já passei por aqui",
 "Os galhos do mapa",
 "Portas e vizinhos",
 "O menor caminho",
 "Labirinto sem saída",
 "Baú de qualquer coisa",
 "Nome, nível e o que mais vier",
 "Quem chamou o método?",
 "Raridade de fábrica",
 "A lâmina e o desgaste",
 "Dois capacetes, uma cabeça",
 "A árvore do cenário",
 "Os bastidores do mapa",
 "Onde o código acorda",
 "A sala clonada",
 "A porta atrasada",
 "Fábrica de salas",
 "Uma porta, três decisões",
 "Quanto tempo fica aberta?",
 "Portas com a mesma etiqueta",
 "A quarta porta",
 "A porta que sumiu do mapa",
 "Portas em qualquer ordem",
 "Entre dois quadros",
 "30 contra 60 FPS",
 "Agora ou daqui a pouco?",
 "O pavio em pausa",
 "Dois desarmes ao mesmo tempo",
 "Bomba-relógio",
 "Da espera à vitória",
 "Quem manda na rodada?",
 "Um aviso, duas reações",
 "A partida de 30 segundos",
 "A rodada que terminou duas vezes",
 "Central de rodadas",
 "Cinco studs acima",
 "A distância até o alvo",
 "Um alvo bem debaixo de você",
 "Oito pontos em círculo",
 "O ponto cego da torreta",
 "Torreta de vigilância",
 "Para onde é a frente?",
 "Uma luz que acompanha",
 "Girar antes de andar?",
 "De frente para o alvo",
 "O elevador que nunca chega",
 "Plataforma voadora",
 "Dois blocos, um corpo",
 "O peso da bala de canhão",
 "A ponte articulada",
 "Tocar sem esbarrar",
 "O projétil e os enfeites",
 "Canhão de treino",
 "Perto, mas atrás da parede",
 "O ângulo do ricochete",
 "O alvo na quina",
 "A bala que atravessou a parede",
 "A curva do disparo",
 "Sala dos espelhos",
 "Quero entrar no time",
 "A peça que só eu vejo",
 "Meu time, minha vida",
 "Nasci de novo. E meu time?",
 "Quem decide a última vaga?",
 "Duas equipes, um servidor",
 "O idioma dos botões",
 "Uma resposta que demora",
 "O brilho que pode sumir",
 "O pedido incompleto",
 "Cheguei no meio da partida",
 "Botão a quatro mãos",
 "Quem decide o prêmio?",
 "Longe demais do baú",
 "Um pedido fora dos limites",
 "O botão de mil cliques",
 "Dois cliques, um prêmio",
 "O baú que disse não",
 "A bandeira atrasada",
 "Peguei mesmo a bandeira?",
 "Quando o passado chega depois",
 "De volta à partida",
 "Duas mãos na bandeira",
 "Bandeira sincronizada",
 "Por dentro do avatar",
 "Uma vida nova",
 "Cabe em qualquer avatar?",
 "O ponto de retorno",
 "A ferramenta que dispara duas vezes",
 "Modo transformação",
 "Uma esquiva, três controles",
 "O comando e o cursor",
 "Do teclado ao controle",
 "Esquiva no meio do chat",
 "Da mira ao mundo",
 "Dash sem tontura",
 "Por dentro da mochila",
 "No centro de qualquer tela",
 "O último item da lista",
 "A compra que não passou",
 "Equipado até sem cor",
 "Mochila sem mouse",
 "O primeiro gesto",
 "Golpe no tempo certo",
 "Acerto ou só animação?",
 "O som que vem de longe",
 "Rastro de poder",
 "Poder sem clarão",
 "Só mais uma coleta",
 "O custo de perder",
 "O mesmo sorteio duas vezes",
 "O raro entre os raros",
 "Quanto vale um baú?",
 "Dez mil baús",
 "Dois heróis, um poder",
 "Sem energia pra atacar",
 "O golpe atrás da parede",
 "O bônus vem antes da defesa?",
 "O ataque que veio tarde",
 "Hora do contra-ataque",
 "A última pista",
 "Lutar ou fugir?",
 "O caminho bloqueado",
 "Quem tem prioridade?",
 "O atalho mais caro",
 "Guardião do labirinto",
 "Duas espadas, dois desgastes",
 "Mochila lotada",
 "Receita sem desperdício",
 "A missão impossível de começar",
 "Para onde vão as moedas?",
 "Diário de missões",
 "A identidade do jogador",
 "Uma espada dentro do save",
 "Perfil ou placar?",
 "Um save de mentira",
 "Duas gravações, um perfil",
 "A conta que parecia nova",
 "O servidor pediu uma pausa",
 "A última gravação",
 "Duas sessões, um dono",
 "Moedas de outra versão",
 "A troca pela metade",
 "Inventário recuperado",
 "O que sobrevive ao servidor?",
 "A vaga que expirou",
 "O aviso perdido",
 "Os dez primeiros",
 "Passagem para outro servidor",
 "O quarto jogador não chegou",
 "O que veio na resposta?",
 "Um item em JSON",
 "A loja fora do jogo",
 "A chave que fica no servidor",
 "A loja ficou offline",
 "O que o catálogo deve esquecer?",
 "Dois construtores, uma vaga",
 "A última torre",
 "Quanto tempo é aceitável?",
 "O caminho de uma ordem",
 "Quem cuida da construção?",
 "Planta de um jogo de estratégia",
 "O golpe que mexe em tudo",
 "Uma defesa emprestada",
 "Três maneiras de trocar uma regra",
 "De onde veio esse dano?",
 "Antes de tocar no código",
 "Reforma do combate",
 "Uma moeda a menos",
 "O erro no preço exato",
 "Um relógio de mentira",
 "Da vitrine à mochila",
 "A primeira dívida impossível",
 "O prêmio duplicado",
 "Quem pode publicar?",
 "Uma mudança por vez",
 "Duas versões da mesma função",
 "Do arquivo ao Studio",
 "O pacote e seus convidados",
 "Biblioteca de equipe",
 "O orçamento de um quadro",
 "O pior segundo da partida",
 "Onde o jogo engasga?",
 "A janela que nunca fecha",
 "Menos trabalho por inimigo",
 "Arena de centenas",
 "O bairro que desaparece",
 "Um destino fora de vista",
 "A cidade à distância",
 "Vizinhos de fronteira",
 "Uma tarefa em cada núcleo?",
 "Mundo aberto por regiões",
 "A cópia de ensaio",
 "De quem é esse recurso?",
 "O jogo cabe no celular?",
 "Mensagens entre jogadores",
 "A promessa do primeiro minuto",
 "Lançamento com volta",
 "Onde os jogadores desistem?",
 "Cem entradas, trinta finais",
 "Três de cinco é suficiente?",
 "Duas versões da mesma missão",
 "O interruptor do evento",
 "O dia da recompensa dobrada",
 "Para quem é o jogo?",
 "O que fica de fora?",
 "A ideia mais arriscada",
 "Como saber se está pronto?",
 "Plano B para o lançamento",
 "Protótipo da grande dúvida",
 "Um mundo de blocos cinza",
 "A primeira ação da partida",
 "Saí e voltei. E agora?",
 "Entendi mesmo sem som",
 "O primeiro jogador de fora",
 "Do início ao fim",
 "A lista antes da estreia",
 "Dois jogadores e uma falha",
 "A meta e o jogo real",
 "O perfil de outra época",
 "O manual de plantão",
 "Ensaio geral",
 "Agora a chave é da equipe",
 "Quanto custa mudar a regra?",
 "O jogador que voltou meses depois",
 "O que quebrou pelo caminho?",
 "A solução que ficou de fora",
 "Seu jogo por dentro",
 "Do script à máquina virtual",
 "Uma árvore de tipos",
 "O cache que solta a memória",
 "Dois sinais em um byte",
 "Uma linguagem para pontuar",
 "O caminho mais rápido do Luau",
 "Um mundo em uma semente",
 "Do deserto à floresta",
 "A costura do terreno",
 "A chave antes da porta",
 "Mil mundos, uma saída",
 "O mundo que lembra de você",
 "Como um inimigo escolhe?",
 "A segunda forma do chefe",
 "Uma saída para a multidão",
 "Quem pode se mover?",
 "A batalha longe da câmera",
 "O preço de uma multidão",
 "Freio na descida",
 "O passo antes da confirmação",
 "A memória dos últimos passos",
 "O avatar que volta para trás",
 "Até onde vale um acerto?",
 "Quem controla o movimento?",
 "O trabalho que sempre se repete",
 "O que está selecionado?",
 "Uma janela só sua",
 "Desfazer em um clique",
 "A peça perdida entre milhares",
 "Inspetor do Studio",
 "Uma cor, cem botões",
 "O botão ocupado",
 "Duas formas de montar uma lista",
 "O painel que continuou ouvindo",
 "O item que perdeu o foco",
 "Galeria de interfaces",
 "O que o jogador comprou?",
 "A oferta sem surpresa",
 "Quem pode ver a oferta?",
 "O recibo repetido",
 "Paguei. Cadê meu item?",
 "Loja em equilíbrio",
 "A dobradiça no lugar certo",
 "Do Blender para o mapa",
 "A textura esticada",
 "A câmera dentro da parede",
 "O que some à distância?",
 "Cena leve, mundo rico"
];
function nameOf(n){return storyTitles[n]}
function taskName(n){return n%6===5?modTasks[mid(n)].name:''}
function lessonRow(n,here){
const yes=done.has(n),task=taskName(n),cur=n===here&&!yes
return '<div class="unit '+(yes?'checked':cur?'here':'')+'" data-id="'+n+'"><button class="check" title="'+(yes?'Desmarcar conclusão':'Marcar como concluída')+'" aria-label="'+(yes?'Desmarcar':'Concluir')+' aula '+(n+1)+'" aria-pressed="'+yes+'" data-click="lesson" data-lesson="'+n+'">'+ic('tick')+'</button><a '+(cur?'aria-current="step" ':'')+'title="'+escapeLuau(mods[mid(n)].less[n%6]).replaceAll('"','&quot;')+'" href="#/aula/'+(n+1)+'"><span class="serial">'+String(n+1).padStart(3,'0')+'</span><strong>'+nameOf(n)+(task?'<em>'+(task.toLowerCase()===nameOf(n).toLowerCase()?'Projeto do módulo':'Projeto · '+task)+'</em>':'')+'</strong>'+(yes?'<small>Concluída</small>':cur?'<small>'+(n===0?'Começar':'Continuar')+'</small>':'')+ic('right')+'</a></div>'
}
function flipPhase(button,on){
 const i=Number(button.dataset.phase)
 button.setAttribute('aria-expanded',String(on))
 $(button.getAttribute('aria-controls')).hidden=!on
 if(on)openPhases.add(i)
 else openPhases.delete(i)
}
function bulk(){
const list=Array.from(document.querySelectorAll('#results details[data-m]')),expand=list.some(d=>!d.open)||!!document.querySelector('.phaseButton[aria-expanded="false"]')
for(const button of document.querySelectorAll('.phaseButton'))flipPhase(button,expand)
for(const d of list){d.open=expand;expand?openMods.add(+d.dataset.m):openMods.delete(+d.dataset.m)}
syncExpand()
}
function syncExpand(){
const b=$('allmods');if(b)b.textContent=document.querySelector('#results details[data-m]:not([open]),.phaseButton[aria-expanded="false"]')?'Expandir tudo':'Recolher tudo'
}
function catalog(){
const student=app.querySelector('.student')
if(student){
 const intro=(phase<0?mods[activeMod()]?.f:phase)===0
 const src=intro?'assets/campus/ef8ac7e80f93cb10.webp':$('studentPic').content.firstElementChild.getAttribute('src')
 if(student.getAttribute('src')!==src)student.src=src
 student.classList.toggle('firstScene',intro)
}
let term=norm(query.trim()),here=current(),s='',found=0,byId=term.match(/^(?:aula\s*)?0*(\d+)$/),selected=phase
$('heading').textContent=phase<0?'Grade completa':phases[phase].title
for(let [i,p] of phases.entries()){
if(selected>=0&&i!==selected)continue
let list=''
for(let m of mods.filter(x=>x.f===i)){
let k=m.id,x=count(k),arr=ids(k).filter(n=>{
if(filter==='Projetos'&&n%6!==5||filter==='Concluídas'&&!done.has(n)||filter==='Pendentes'&&done.has(n))return false
if(byId)return n+1===Number(byId[1])
let data=norm([p.title,modCode(k),m.title,m.less[n%6],firstTitles[n]||'',nameOf(n),taskName(n),reading[n+1]?.[1]||'',oldNames[n-240]||'',n%24===23?phaseTasks[i]?.[0]:''].join(' '))
return !term||term.split(/\s+/).every(t=>t.length>2||/[^a-z0-9]/.test(t)?data.includes(t):data.split(/[^a-z0-9]/).includes(t))
})
if(!arr.length)continue
found+=arr.length
list+='<details class="'+(!x&&k!==mid(here)?'future':'')+'" data-m="'+k+'" '+(openMods.has(k)?'open':'')+'><summary><span class="idx">'+(k<48?'M'+pad(k+1):'E'+pad(k-47))+'</span><b>'+m.title+'</b><small>'+(x===6?'Concluído':x+'/6')+'</small>'+ic('down')+'</summary>'+arr.map(n=>lessonRow(n,here)).join('')+'</details>'
}
if(!list)continue
const opened=phase>=0||openPhases.has(i)
const active=here===-1?i===12:here>=0&&mods[mid(here)].f===i
const heading='<h3><button type="button" class="phaseButton" data-click="phase" data-phase="'+i+'" aria-controls="phaseBody'+i+'" aria-expanded="'+opened+'"><b><span>'+(i===12?'Trilhas':'Fase '+pad(i+1))+(active?' · Atual':'')+'</span>'+p.title+'</b>'+ic('down')+'</button></h3>'
s+='<section class="groupAll '+(!active&&!p.mods.some((_,j)=>count(i*4+j))?'future':'')+'" id="group'+i+'">'+(phase<0?heading:'')+'<div id="phaseBody'+i+'" '+(opened?'':'hidden')+'>'+(i===12?selectElective():'')+list+(i<12&&!term&&filter!=='Concluídas'?'<a class="finalProject" href="#/aula/'+(24*(i+1))+'"><span>Projeto da fase</span>'+phaseTasks[i][0]+ic('arrow')+'</a>':'')+'</div></section>'
}
const jump=phase===-1&&!term&&filter==='Todas'&&here>=0?'<a class="link" href="#/aula/'+(here+1)+'">'+(here===0?'Começar aula 1':'Retomar aula '+(here+1))+' '+ic('arrow')+'</a>':''
const tools='<div class="row found"><span role="status">'+found+(found===1?' aula':' aulas')+(phase<0&&!term&&filter==='Todas'?' · 56 módulos':'')+'</span>'+jump+(found?'<button class="link" id="allmods" data-click="bulk5">Recolher módulos</button>':'')+'</div>'
$('results').innerHTML=tools+(!found?'<p>Nenhuma aula encontrada.</p>':'')+((phase!==-1||filter!=='Todas'||term)?'<button class="link showAll" data-click="resetAll6">Ver as 336 aulas</button>':'')+s+(phase>=0?'<div class="row flow"><a href="#/aulas">Grade completa</a>'+(phase<12?'<a class="link" href="#/f/'+(phase+2)+'">Próxima fase '+ic('arrow')+'</a>':'')+'</div>':'')
syncExpand()
document.querySelectorAll('#results details[data-m]').forEach(el=>el.ontoggle=()=>{if(el.isConnected){el.open?openMods.add(+el.dataset.m):openMods.delete(+el.dataset.m);syncExpand()}})
}
function resetAll(){filter='Todas';query='';if(phase!==-1)location.hash='/aulas';else showCurrent()}
function expandFirst(n,original){
const p=t=>'<p>'+t+'</p>',h=t=>'<h2>'+t+'</h2>',code=t=>'<div class="exampleCode"><pre><code>'+escapeLuau(t)+'</code></pre></div>',result=t=>'<p class="expected"><b>O que observar</b>'+t+'</p>',hint=(a,b)=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>'
const lesson=n+1
if(lesson===1)return p('No <b>Roblox Studio</b>, abra um projeto <b>Baseplate</b>. Você vai mudar a aparência do chão e desfazer a mudança. Deixe o jogo parado por enquanto.')+
h('1. Encontre o chão')+p('Abra o <b>Explorer</b> (Explorador). Ele mostra tudo o que existe no projeto, organizado como pastas. Clique na seta ao lado de <b>Workspace</b> e selecione <b>Baseplate</b>.')+
p('A peça selecionada na lista é o próprio chão da cena. A pequena plataforma onde o personagem nasce costuma ser outra peça, chamada <b>SpawnLocation</b>.')+
hint('Não vejo o Explorer ou as propriedades','Procure Explorer, Properties e Output entre as janelas do Studio. Os nomes em português podem aparecer como Explorador, Propriedades e Saída. Se a lista estiver vazia, limpe a busca do Explorer.')+
h('2. Mude a cor do chão')+p('Com a Baseplate selecionada, abra <b>Properties</b>. Procure <b>Color</b> e escolha uma cor bem diferente da original.')+
result('O chão muda de cor. A plataforma de nascimento mantém a cor anterior porque você editou apenas a peça selecionada.')+
p('Use <b>Ctrl + Z</b> no Windows ou <b>Command + Z</b> no Mac para desfazer. Essa mesma propriedade poderá ser alterada por código.')+
h('3. Prepare a bancada')+p('Abra <b>Output</b> (Saída). Quando o seu script escrever uma mensagem ou encontrar um erro, é aqui que você vai ler o resultado. Por enquanto, essa janela pode estar vazia.')+
p('Deixe o Explorer e as propriedades ao lado da cena. Na próxima aula, você vai criar a parede que depois ficará invisível.')
if(lesson===2)return p('Com o jogo parado, insira uma <b>Part</b> do tipo bloco. No Explorer, selecione a peça nova e renomeie para <b>Parede</b>.')+
h('Transforme o bloco em parede')+p('Em <b>Properties</b>, abra <b>Size</b>. Cada eixo controla uma dimensão. Use as medidas abaixo para criar uma parede larga, alta e fina.')+
'<ul><li><b>X = 16</b> para a largura.</li><li><b>Y = 10</b> para a altura.</li><li><b>Z = 1</b> para a espessura.</li></ul>'+
p('Use <b>Move</b> para encostar a base da peça no chão. Deixe alguns passos entre a parede e o ponto de nascimento.')+
h('Fixe a peça')+p('Ative <b>Anchored</b> e mantenha <b>CanCollide</b> ligado. O primeiro impede a física de mover a peça. O segundo faz a peça bloquear a passagem.')+
result('Ao apertar Play, o personagem deve conseguir caminhar até a parede, sem empurrá-la nem atravessá-la. Aperte Stop antes de editar novamente.')+
hint('A parede ficou enterrada','Size muda o tamanho a partir do centro. Use a seta vertical de Move para levantar a peça até a borda inferior tocar o chão.')
if(lesson===3)return p('Pare o jogo e selecione <b>Parede</b> no Explorer. Clique no <b>+</b> ao lado dela e escolha <b>Script</b>. Ele deve aparecer recuado logo abaixo da parede.')+
h('Faça o jogo falar com você')+p('Apague o conteúdo inicial do novo script e escreva esta linha no editor do Studio.')+code('print("Parede pronta")')+
p('A palavra <code>print</code> pede uma mensagem no Output. Os parênteses envolvem o que será mostrado. As aspas delimitam o texto.')+
result('Ao apertar Play, aparece “Parede pronta” no Output. A mensagem é para quem está programando. Ela não vira uma placa na cena.')+
h('Mude uma coisa')+p('Aperte Stop e adicione outra linha com <code>print("Entrada secreta")</code>. Rode novamente. As mensagens aparecem na ordem em que você escreveu as linhas.')+hint('Minha mensagem não apareceu','Confira se o script está dentro da parede em Workspace, se o jogo está rodando e se a janela Output está sem filtros. Verifique se as aspas e os parênteses estão fechados.')
if(lesson===4)return original+h('Por que usar Parent?')+p('O mesmo script pode funcionar em várias peças. Ele consulta a peça que o contém em vez de procurar um objeto com um nome fixo.')+
p('Pare o jogo. Duplique a parede, mova a cópia para o lado e dê a ela o nome <b>Passagem</b>. A cópia também recebeu um script.')+result('Ao iniciar, procure os nomes Parede e Passagem no Output. Cada script lê seu próprio objeto. A ordem entre os dois scripts pode variar.')+p('Pare o jogo e guarde as duas peças. Na próxima aula, edite apenas o script da peça <b>Parede</b>.')
if(lesson===6)return original+h('Duas paredes, duas regras')+p('Use a cópia da aula 4 ou duplique a parede com o jogo parado. Coloque as peças lado a lado, sem sobreposição. Cada uma precisa ter seu próprio Script.')+
p('Na primeira, esconda a peça mantendo a colisão. Na segunda, faça o contrário. Ao terminar, salve a versão que contém as duas regras.')+result('O caminho que parece aberto bloqueia o personagem. A peça que parece sólida permite atravessar.')+
hint('As duas bloqueiam a passagem','Selecione cada peça separadamente. Confira se o Script que você alterou está dentro dela e se a segunda parede não ficou sobreposta à primeira.')
if(lesson===23)return p('A placa da porta deve responder a um personagem. Um bloco que cai sobre ela também dispara <code>Touched</code>. Como separar esses dois contatos?')+
h('Descubra quem tocou')+p('Use uma peça fixa chamada <b>Placa</b> em Workspace, com <b>CanTouch</b> ligado. Abra o Script dentro dela. Substitua o código anterior por este trecho.')+
code('local placa = script.Parent\n\nplaca.Touched:Connect(function(parte)\n    print(parte.Name)\nend)')+
result('Ao caminhar sobre a placa, você pode ver nomes de pés e pernas. O evento entrega a peça que tocou, e um mesmo personagem tem várias peças.')+
h('Procure o personagem')+p('No Explorer, durante a execução, expanda o modelo do seu personagem. As partes do corpo e o objeto <b>Humanoid</b> normalmente ficam dentro desse modelo.')+
p('Pare o jogo. Em vez de decidir pelo nome do pé, procure o Humanoid dentro do objeto que contém a parte. Substitua o trecho anterior por este.')+
code('local placa = script.Parent\n\nlocal function aoTocar(parte)\n    local modelo = parte.Parent\n    if not modelo then return end\n\n    local humanoide = modelo:FindFirstChildOfClass("Humanoid")\n    if not humanoide then return end\n\n    print("Personagem detectado", modelo.Name)\nend\n\nplaca.Touched:Connect(aoTocar)')+
p('Se a busca não encontrar um Humanoid, ela devolve <code>nil</code>. O <code>return</code> encerra só aquela chamada da função. A placa continua ouvindo os próximos contatos.')+
h('Compare dois contatos')+p('Com o jogo parado, coloque um bloco comum alguns studs acima da placa. Desative <b>Anchored</b> apenas no bloco. Aperte Play, aguarde a queda e pise no lado livre da placa.')+
result('O bloco cai sem gerar a mensagem. Quando você pisa, aparece o nome do personagem. Mensagens repetidas são esperadas. A aula 24 resolve isso.')+
hint('Isso identifica um jogador de verdade?','Esse filtro aceita também NPCs com Humanoid e pode ignorar acessórios cujo pai não é o modelo. Para aceitar somente jogadores, confirme o vínculo com Players:GetPlayerFromCharacter no servidor.')
if(lesson===24)return p('O personagem pode encostar na placa com os dois pés. Se cada contato desse um prêmio, uma única pisada poderia pagar duas vezes.')+
h('Guarde o estado entre contatos')+p('Crie uma peça fixa chamada <b>Porta</b> diretamente em Workspace, a alguns passos da <b>Placa</b>. Mantenha as duas separadas. Substitua o Script dentro da placa pelo exemplo.')+
code('local placa = script.Parent\nlocal porta = workspace.Porta\nlocal aberta = false\n\nlocal function abrir()\n    porta.CanCollide = false\n    porta.Transparency = 0.7\n    print("Porta aberta")\nend\n\nlocal function aoTocar(parte)\n    if aberta then return end\n    local modelo = parte.Parent\n    if not modelo then return end\n    if not modelo:FindFirstChildOfClass("Humanoid") then\n        return\n    end\n    aberta = true\n    abrir()\nend\n\nplaca.Touched:Connect(aoTocar)')+
p('A variável <code>aberta</code> fica fora da função para continuar existindo entre contatos. Se você a criasse dentro da função com valor falso, ela seria reiniciada a cada pisada.')+result('Pise duas vezes. A porta deve ficar translúcida e permitir a passagem. O Output registra “Porta aberta” uma única vez durante essa execução.')+
h('Conecte o cofre à placa')+p('Antes de declarar a função de contato, crie <code>local senhaCorreta = false</code>. Acrescente <code>if not senhaCorreta then return end</code> no início de <code>aoTocar</code>. Compare duas execuções, uma com false e outra com true. Depois substitua o valor pela comparação de senha da aula 14.')+
hint('A porta continua fechada','Verifique o nome Porta, se a peça está diretamente em Workspace e se o Script está na Placa. Procure primeiro a mensagem do Output para separar um erro de contato de um erro na porta.')
const notes=[
['No Explorer, crie um Script chamado Loja em ServerScriptService. Pare o jogo antes de trocar o conteúdo. Nas próximas aulas, use esse mesmo script para os exemplos da loja.','A primeira mensagem informa que a loja iniciou. A segunda mostra 100. A vírgula separa o texto e o número enviados para print.','Acrescente uma terceira mensagem para indicar que o estoque foi carregado.'],
['local cria um nome para um valor. Em local saldo = 100, saldo é o nome e 100 é o valor que o programa guarda.','O Output mostra o nome do item, o saldo e a disponibilidade. Mudar true para false altera a informação, mas ainda não impede uma compra.','Troque 100 por "100" e compare type(saldo) nos dois casos. A aparência pode ser igual, mas os tipos são diferentes.'],
['Leia a conta da direita para a esquerda. O programa consulta o saldo antigo, subtrai o preço e guarda o resultado no mesmo nome.','A expressão saldo == 65 devolve true quando o preço é 35. Ela apenas pergunta se os valores são iguais.','Adicione print(saldo) antes e depois da subtração. Confira onde o 100 se transforma em 65.'],
['Um desconto de 20 em cada 100 deixa 80 em cada 100. Por isso o multiplicador é 0.8. Aqui a loja arredonda o preço para baixo.','43 vezes 0,8 dá 34,4. math.floor reduz para 34. Com 100 moedas você compra dois itens e sobram 32.','Mude o preço inicial para 50. O preço final será 40 e o resto será 20.'],
['Ao ler uma entrada de texto, a loja precisa de um número para calcular o troco. tonumber tenta fazer essa conversão.','Com "35" a primeira mensagem mostra 35. Com "abc" ela mostra nil. O saldo continua 100 porque nenhuma compra foi feita.','Use o preço convertido na mensagem entre crases. Volte ao valor válido antes de fazer uma subtração.'],
['Antes de ligar os valores, separe nome, saldo e preço. Uma variável pode existir sem ter recebido o preço ainda.','A primeira saída é nil. Depois de atribuir 35, a segunda é 65. O print ajuda a descobrir em que momento o dado ficou disponível.','Monte o recibo com o nome do item e o saldo calculado. Troque só o preço e confira se o resultado acompanha a mudança.'],
['Crie um Script chamado Cofre em ServerScriptService. Use apenas uma senha fictícia. Neste módulo, as tentativas são simuladas trocando valores no Studio.','Com 2 erros a condição é falsa. Com 3 ou 4 ela é verdadeira. Usar apenas > deixaria passar o terceiro erro.','Compare tentativas >= 3 com tentativas < 3. Observe como elas respondem a perguntas opostas.'],
['Leia primeiro a condição do bloqueio. elseif só é avaliado se a condição anterior não foi atendida. else cobre o que sobrou.','Mesmo que a entrada seja lua, três erros resultam em Bloqueado. Isso acontece porque o programa escolhe o primeiro caminho válido.','Com erros igual a 1, alterne a entrada entre lua e sol. Observe as mensagens distintas.'],
['A regra tem duas alternativas de acesso, mas o bloqueio vale para ambas. Resolva a parte entre parênteses como uma única condição.','Com a chave presente e o cofre bloqueado, o resultado é false. Trocar bloqueado por false libera a chave.','Deixe tudo falso. Depois ative só senhaOk. A permissão deve mudar sem exigir a chave.'],
['Uma caixa de texto vazia ainda fornece uma string. Verificar apenas se a variável existe permite que o texto vazio passe.','Com a entrada vazia, só aparece Existe. Quando você escreve lua, as duas mensagens aparecem.','Use um número zero na primeira condição. Em Luau ele também é considerado verdadeiro. Para verificar uma quantidade positiva, compare com zero.'],
['Escreva quatro linhas em um comentário do Script. Cruze bloqueado sim ou não com senha correta sim ou não. Registre o resultado esperado ao lado.','Somente desbloqueado com senha correta permite passar. Os dois casos bloqueados devem produzir o mesmo resultado.','Acrescente uma chave reserva e identifique quais combinações mudam. Não mude a prioridade do bloqueio.'],
['Durante o desenvolvimento, reproduzir um erro de forma controlada ajuda a entender o diagnóstico. Faça isso apenas no Script de estudo.','O texto "3" e o número 3 representam tipos diferentes. Use tonumber antes de comparar e trate uma conversão ausente.','Monte a decisão completa. Compare um acerto, um erro comum e uma entrada correta depois do bloqueio.'],
['Crie duas Parts fixas em Workspace. Nomeie uma Porta e a outra Placa. Deixe a Placa baixa e larga no chão. Insira um Script dentro dela.','A porta abre logo no início porque a função é chamada na última linha. Sem essa chamada, nada abre.','Troque a transparência por 0. A porta continua visível, mas permite a passagem.'],
['Uma função pode responder a uma pergunta sem alterar a cena. O parâmetro peca recebe o objeto escolhido na chamada.','O resultado é o valor de CanCollide da peça consultada. Duas peças podem dar respostas diferentes com a mesma função.','Mude apenas a colisão da porta e imprima também bloqueia(workspace.Placa).'],
['Quando você escreve local acao = avisar, guarda uma referência à função. Ainda não há mensagem no Output.','A mensagem aparece na chamada acao(). Se usar avisar() na atribuição, executa cedo e guarda o retorno, que aqui é nil.','Chame acao duas vezes. A definição continua única, mas o efeito acontece duas vezes.'],
['O evento funciona como um aviso emitido pela peça. Ao registrar a função, deixe que o próprio evento entregue a parte que tocou nela.','Uma pisada pode imprimir vários nomes. O motor observa contatos entre peças e um personagem tem várias partes.','Compare o que aparece quando o pé encosta e quando outro bloco cai na placa. A próxima aula vai separar esses casos.']
]
const [setup,what,change]=notes[n-6]
let extra=''
if(lesson===17)extra=code('local bloqueado = false\nlocal senhaCorreta = true\nlocal permitido = not bloqueado and senhaCorreta\nprint(permitido)')
if(lesson===18)extra=code('local entrada = "3"\nlocal erros = tonumber(entrada)\nif erros == nil then\n    print("Quantidade inválida")\nelseif erros >= 3 then\n    print("Bloqueado")\nend')
return p(setup)+original+extra+result(what)+h('Aplique no seu projeto')+p(change)
}

function guide(n){
const m=mods[mid(n)],task=modTasks[m.id],last=n%6===5
let content=lessons[n]||''
if(n>=6){
 const [idea,practice,sample]=task.units[n%6]
 content='<p>'+escapeLuau(idea)+'</p>'+(sample?'<div class="exampleCode"><pre><code>'+escapeLuau(sample)+'</code></pre></div>':'')+'<h2>Na prática</h2><p>'+escapeLuau(practice)+'</p>'
}
if(n<24&&n!==4)content=expandFirst(n,content)
if(last){
content+='<section class="brief"><div class="eyebrow">Projeto do módulo</div><h2>'+task.name+'</h2><p>'+task.goal+'</p></section>'
if(n<288&&n%24===23){
const [name,brief]=phaseTasks[m.f]
content+='<section class="brief"><div class="eyebrow">Projeto da fase '+pad(m.f+1)+'</div><h2>'+name+'</h2><p>'+brief+'</p><p><b>Critério de entrega</b> · '+phases[m.f].proof+'</p></section>'
}
}else content+='<details><summary>Projeto do módulo · '+task.name+'</summary><p>'+task.goal+'</p></details>'
return content
}

const xpRate=100
function nextClass(n){
 if(n===287&&!gradPending().length)return {href:'#/graduacao',label:'Ver graduação',name:'Seu jogo, da ideia à estreia'}
 if(n===287)return {href:'#/aulas',label:'Ver grade completa',name:'Projetos e especializações'}
 if(n===269&&elective<0)return {href:'#/f/13',label:'Escolher trilha',name:'Especializações'}
 const i=n===269?elective*6:n>=288&&n%6===5?270:n+1
 return {href:'#/aula/'+(i+1),name:pad(i+1)+' · '+nameOf(i),label:'Próxima aula'}
}
function lessonPager(n){
 const prev=n>=288&&n%6===0?269:n===270&&elective>=48?elective*6+5:n-1
 const next=nextClass(n)
 function item(to,forward,label){
   const desc=escapeLuau(label).replaceAll('"','&quot;')
   return '<a class="'+(forward?'forward':'previous')+'" href="'+to+'" aria-label="'+desc+'" title="'+desc+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>'
 }
 return '<div class="lessonPager" role="navigation" aria-label="Navegação entre aulas">'+(n?item('#/aula/'+(prev+1),false,'Aula anterior · '+nameOf(prev)):'')+item(next.href,true,next.label+' · '+next.name)+'</div>'
}
const award=document.createElement('dialog')
award.id='award'
award.setAttribute('aria-labelledby','awardTitle')
award.setAttribute('aria-describedby','earned')
document.body.append(award)
function xp(){return (done.size*xpRate).toLocaleString('pt-BR')+' XP'}
function celebrate(n){
 const next=nextClass(n)
 const full=sum()===294
 const k=mid(n)
 award.innerHTML='<button type="button" aria-label="Fechar" class="circle dismiss" data-click="award7">×</button>'+
 '<div class="medal" aria-hidden="true"><svg viewBox="0 0 36 36"><path d="M8 19l7 7L29 11" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/></svg></div>'+
 '<h2 id="awardTitle">Parabéns!</h2><p>Aula '+pad(n+1)+' concluída</p><strong>'+escapeLuau(nameOf(n))+'</strong>'+
 '<div id="earned"><b>+'+xpRate+' XP</b><span>'+xp()+' no total</span></div>'+
 '<div class="awardProgress">'+modCode(k)+' · '+count(k)+' de 6 aulas<progress value="'+count(k)+'" max="6" aria-label="Aulas concluídas no módulo"></progress></div>'+
 unlocked(n)+
 (full?'<p>Você concluiu as 294 aulas do percurso.</p>':'')+
 '<a autofocus class="btn" href="'+next.href+'">'+next.label+ic('arrow')+'</a><small>'+escapeLuau(next.name)+'</small>'
 award.setAttribute('aria-describedby',award.querySelector('#ready')?'earned ready':'earned')
 award.querySelectorAll('a').forEach(a=>a.onclick=()=>award.close())
 award.showModal()
}
award.addEventListener('click',e=>{if(e.target===award){const b=award.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)award.close()}})


function reader(n){
if(n>=0&&n<336){
 activeLesson=n
 let savedStep=0
 try{savedStep=Number(localStorage.getItem('campus.step'+(n+1)))}catch{}
 return renderFive(arrowEntry?.hash===location.hash?arrowEntry.step:savedStep)
}
const m=mods[mid(n)],yes=done.has(n),title=nameOf(n)
app.innerHTML='<div class="row crumb"><a class="link" href="#/f/'+(m.f+1)+'">← '+modCode(m.id)+'</a><a class="info" href="#/aulas">Grade completa</a></div><article class="reader panel fullUnit">'+($('art'+(n+1))?.innerHTML||'')+'<div class="eyebrow">Aula '+String(n+1).padStart(3,'0')+' · '+modCode(m.id)+'</div><h1>'+title+'</h1><p class="objective">'+escapeLuau(m.less[n%6])+'</p>'+(current()>=0&&n>current()&&!done.has(n)?'<a class="backtrack" href="#/aula/'+(current()+1)+'">Voltar à primeira aula pendente · '+(current()+1)+'</a>':'')+'<div class="copy">'+(n>=24?'<p class="formatHint">Guia curto · Conceito e prática</p>':'')+guide(n)+'</div><div class="action"><button class="chip" aria-pressed="'+yes+'" data-click="lesson" data-lesson="'+n+'">'+(yes?'✓ Concluída · desfazer':'Marcar como concluída')+'</button></div>'+lessonPager(n)+'</article>'
}

function toggleLesson(n){
 const adding=!done.has(n)
 markLesson(n)
 if(adding)celebrate(n)
}
function markLesson(n){const before=current();let y=scrollY;done.has(n)?done.delete(n):done.add(n);save()
if(page==='aulas'&&!query.trim()&&filter==='Todas'&&before!==current()&&(phase===-1||mods[activeMod()].f===phase)){
 defaultModules();$('stats').innerHTML=stats();catalog();locateLesson()
 document.querySelector('#results .unit.here a')?.focus({preventScroll:true});return
}
if(page==='aulas'){openMods.add(mid(n));$('stats').innerHTML=stats();catalog()}else if(page==='aula')reader(n);else home()
scrollTo(0,y);(page==='aula'?app.querySelector('.action .chip'):document.querySelector('[data-id="'+n+'"] .check'))?.focus({preventScroll:true})}
function home(){
let n=current(),m=activeMod(),all=sum()===294,choice=n<0,ready=n>=0,link=all?'#/aulas':choice?'#/f/13':ready?'#/aula/'+(n+1):'#/f/'+(mods[m].f+1)
const tag=all?'Curso concluído':choice?'Especialização':modCode(m)+(ready?' &nbsp; / &nbsp; Aula '+pad(n+1):'')
const title=all?'294 aulas concluídas':choice?'Escolha sua especialização':nameOf(n)
const desc=all?'Consulte os módulos e as trilhas que você concluiu.':choice?'Uma das oito trilhas completa o seu percurso de 294 aulas.':(firstIntro[n]||modTasks[m].units[n%6][0])
app.innerHTML='<section class="start"><div><div class="kicker">'+tag+'</div><h1>'+title+'</h1><p>'+desc+'</p><a class="primary" href="'+link+'">'+(all?'Rever aulas':choice?'Comparar trilhas':ready?(n===0?'Começar aula':'Continuar aula'):'Ver módulo')+ic('arrow')+'</a></div>'+$('art').innerHTML+'</section><section class="progressSection"><div class="row"><h2>Seu progresso <small style="font-size:15px;color:var(--red);letter-spacing:0"> · '+xp()+'</small></h2><a href="#/aulas" class="link">Ver aulas '+ic('arrow')+'</a></div><div class="meters">'+stats()+'</div></section>'
}
function selectElective(){return '<label class="stack"><b>Especialização do curso</b><select class="track" data-change="choose8"><option value="-1">Escolher uma das oito trilhas</option>'+mods.slice(48).map(m=>'<option value="'+m.id+'" '+(elective===m.id?'selected':'')+'>'+m.title+'</option>').join('')+'</select><small>Depois da aula 270, faça as 6 aulas da trilha e retorne à 271. O percurso soma 294 aulas. Trocar a escolha preserva as conclusões das outras trilhas.</small></label>'}
function choose(id){elective=id;if(id>=48){openMods.add(id)}
save();if(page==='aulas'&&phase===12&&id>=48){openMods=new Set([id]);catalog();document.querySelector('[data-m="'+id+'"] a')?.focus();return}if(page==='aulas'){if(!query.trim()&&filter==='Todas')showCurrent();else library()}else home()}
function library(){

app.innerHTML='<div class="row directory"><h1>Aulas</h1><label class="find">'+ic('search')+'<input id="query" type="search" placeholder="Número ou assunto" aria-label="Buscar por número ou assunto na seleção"></label></div><div class="shelf"><div class="shelfNav"><label class="kicker" for="phaseChoice">Fase</label><select id="phaseChoice" data-change="location9"></select><div class="meters" id="stats">'+stats()+'</div><small class="countLegend">A meta de 294 inclui as 288 aulas comuns e uma trilha de 6. As 8 trilhas estão na grade.</small><a class="link" href="#/f/13">Especializações '+ic('right')+'</a></div><section class="directoryBody"><div class="row sort"><h2 id="heading"></h2><select id="statusChoice" aria-label="Filtrar por conclusão"><option>Todas</option><option>Pendentes</option><option>Concluídas</option><option>Projetos</option></select></div><div id="results"></div></section></div>'
const illustration=$('studentPic').content.firstElementChild.cloneNode(true)
const placeImage=()=>{if(illustration.isConnected||app.querySelector('.directory'))app.querySelector(innerWidth<=760?'.directory':'.shelfNav')?.append(illustration)}
placeImage();window.onresize=()=>{if(illustration.isConnected)placeImage()}
$('phaseChoice').innerHTML='<option value="0">Todas as fases</option>'+phases.map((p,i)=>'<option value="'+(i+1)+'" '+(i===phase?'selected':'')+'>'+pad(i+1)+' · '+p.title+'</option>').join('')
$('query').value=query;$('query').oninput=e=>{query=e.target.value;refreshList()}
$('statusChoice').value=filter;$('statusChoice').onchange=e=>{filter=e.target.value;refreshList()};catalog()
}
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
let quiet5=false
function mode5(on){
 quiet5=on
 document.body.classList.toggle('quiet5',on)
 const dest=on?document.querySelector('#readBar5 button'):$('focusMode5')
 dest?.focus({preventScroll:true})
 if(on)window.scrollTo(0,0)
 else dest?.scrollIntoView({block:'center'})
 say5(on?'Modo foco ativado. Pressione Escape para sair.':'Modo foco desativado.')
}
window.addEventListener('keydown',e=>{
 if(!award.open && quiet5 && e.key==='Escape'&&!e.defaultPrevented)mode5(false)
})

let loose5=false
try{loose5=localStorage.getItem('campus.spacing5')==='1'}catch{}
function say5(msg){$('live5').textContent=msg}
function display5(){
 const on=document.body.classList.contains('five')
 document.body.classList.toggle('spaced5',on&&loose5)
 $('nav').setAttribute('aria-label','Principal')
 if(!on){prefs();return}
 $('nav').querySelector('.on')?.setAttribute('aria-current','location')
 $('tools').innerHTML='<button class="circle" aria-label="Diminuir texto" title="Diminuir texto" data-click="adjust10">A−</button><button class="circle" aria-label="Aumentar texto" title="Aumentar texto" data-click="adjust11">A+</button><button class="circle" aria-label="Ampliar espaçamento do texto" title="Ampliar espaçamento do texto" data-click="adjust12"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 5h12M10 12h12M10 19h12M4 3v18M1 6l3-3 3 3M1 18l3 3 3-3"/></svg></button><button class="circle" aria-label="Tema escuro" title="Tema escuro" data-click="adjust13"></button>'
 update5()
}
function update5(){
 let [minus,plus,gap,theme]=$('tools').children
 minus.setAttribute('aria-disabled',font<=15);plus.setAttribute('aria-disabled',font>=25)
 gap.setAttribute('aria-pressed',loose5);theme.setAttribute('aria-pressed',dark)
 theme.innerHTML=ic(dark?'sun':'moon')
 document.body.classList.toggle('spaced5',loose5)
 document.documentElement.classList.toggle('dark',dark)
 document.documentElement.style.setProperty('--size',font+'px')
}
function adjust5(d){
 if(d===0){loose5=!loose5;try{localStorage.setItem('campus.spacing5',loose5?'1':'0')}catch{}}
 else if(d===1)dark=!dark
 else{font=Math.min(25,Math.max(15,font+d));say5('Tamanho do texto. Nível '+(1+(font-15)/2)+' de 6.')}
 update5();save()
}
function focus5(){
 const title=$('title5')
 title.focus({preventScroll:true})
 if(title.getBoundingClientRect().top<0||title.getBoundingClientRect().bottom>innerHeight-85)title.scrollIntoView({block:'start'})
}
function complete5(){
 const number=activeLesson+1
 markLesson(activeLesson)
 say5(done.has(activeLesson)?'Aula '+number+' concluída. '+count(mid(activeLesson))+' de 6 aulas do módulo concluídas.':'Conclusão da aula '+number+' desfeita.')
 $('text5').querySelector('.foot5 button[data-click^="complete"]').focus({preventScroll:true})
 if(done.has(activeLesson))celebrate(activeLesson)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('five')&&$('rail5').classList.contains('expanded')){
 const b=$('rail5').querySelector('.mobile5');b.click();b.focus()
 }
})

let arrowEntry=null
document.addEventListener('keydown',e=>{
 if(page!=='aula'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.isComposing||award.open)return
 if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
 if(e.target.isContentEditable||e.target.closest('input,textarea,select,dialog,video,audio,[role=slider],[role=tablist],[role=combobox],[role=menu],pre'))return
 const forward=e.key==='ArrowRight',step=step5+(forward?1:-1)
 e.preventDefault()
 if(e.repeat||arrowEntry)return
 if(step>=0&&step<4)return renderFive(step,true)
 const link=app.querySelector('.lessonPager '+(forward?'.forward':'.previous'))
 if(!link)return
 if(link.hash.startsWith('#/aula/'))arrowEntry={hash:link.hash,step:forward?0:3}
 location.hash=link.hash
})

let step5=0, activeLesson=0
const grayScene=$('original').innerHTML,blueScene=$('painted').innerHTML
const parts1=[
['Baseplate','Abra um mundo em branco',
'<p>No <b>Roblox Studio</b>, crie um projeto com o modelo <b>Baseplate</b>. Deixe o jogo parado por enquanto.</p><p>Repare no chão e na plataforma com um desenho no centro. Vamos mudar a cor do chão sem tocar na plataforma.</p>',
'Para que serve a plataforma?',
'<p>Ela marca o ponto onde o personagem aparece quando a partida começa. No Studio, essa peça se chama <b>SpawnLocation</b>.</p>'],
['Explorer','Encontre o chão na lista',
'<p>Abra o <b>Explorer</b> (Explorador). Essa janela mostra os objetos do projeto e como eles estão organizados.</p><p>Clique na seta ao lado de <b>Workspace</b> e selecione <b>Baseplate</b>.</p><p class="result5"><strong>O que você selecionou?</strong> O chão da cena. A peça chamada <b>SpawnLocation</b> continua separada.</p>',
'Não encontrei o Explorer',
'<p>Procure <b>Explorer</b> no menu <b>Janela</b> (Window) do Studio. Se o painel estiver aberto, mas a lista parecer vazia, limpe o campo de busca.</p>'],
['Cor do chão','Pinte o chão de azul',
'<p>Com <b>Baseplate</b> selecionada, abra <b>Properties</b> (Propriedades). Essa janela mostra o que você pode mudar na peça.</p><p>Procure <b>Color</b>, clique na amostra de cor e escolha um azul bem vivo. Confirme a escolha.</p><p class="result5"><strong>Olhe para a cena.</strong> O chão ficou azul. A plataforma manteve a cor original.</p>',
'Só a plataforma mudou de cor',
'<p>Desfaça a alteração com <b>Ctrl + Z</b> ou <b>⌘ + Z</b> no Mac. Selecione <b>Baseplate</b> no Explorer e mude <b>Color</b> outra vez.</p>'],
['Resumo','Volte à cor original',
'<p>Use <b>Ctrl + Z</b> no Windows ou <b>⌘ + Z</b> no Mac para desfazer a mudança de cor.</p><p>Você acabou de usar duas janelas que trabalham juntas. No <b>Explorer</b>, você escolhe a peça. Em <b>Properties</b>, decide o que mudar nela.</p><p>Abra também <b>Output</b> (Saída). É ali que vão aparecer as mensagens dos seus scripts. Deixe o projeto aberto para construir a primeira parede na próxima aula.</p>',
'A janela Output está vazia. Tudo bem?',
'<p>Sim. Ainda não escrevemos um script. Quando a parede enviar sua primeira mensagem, você vai ler o texto aqui.</p>']]

const parts5=[
['Transparência','Faça a parede desaparecer',
'<p>No Roblox Studio, abra o <b>Script</b> da peça <b>Parede</b>. Substitua a linha do <code>print</code> por esta instrução.</p><div class="snippet5"><pre aria-label="Código Luau"><code data-line="1"><span>script</span>.Parent.<em>Transparency</em> <u>=</u> <i>1</i></code></pre></div><p>Aperte <b>Play</b> e caminhe até a parede.</p><p class="result5"><strong>O que muda?</strong> A parede some de vista. Seu personagem ainda para ao encostar nela.</p>',
'O que o número 1 faz?',
'<p><code>Transparency</code> controla quanto da peça aparece.</p><ul><li><code>0</code> deixa a parede visível.</li><li><code>0.5</code> deixa a parede translúcida.</li><li><code>1</code> deixa a parede invisível.</li></ul>'],
['Colisão','Crie uma barreira invisível',
'<p>A propriedade <code>CanCollide</code> controla se a parede bloqueia a passagem.</p><p>Aperte <b>Stop</b>. Mantenha a linha de transparência e acrescente esta na <b>segunda linha</b>.</p><div class="snippet5"><pre aria-label="Código Luau"><code data-line="2"><span>script</span>.Parent.<em>CanCollide</em> <u>=</u> <i>true</i></code></pre></div><p>Aperte <b>Play</b> e volte até a parede.</p><p class="result5"><strong>A colisão continua ligada.</strong> Assim você pode limitar a borda de um cenário sem esconder a paisagem.</p>',
'Por que nada mudou?',
'<p>Uma peça comum já vem com a colisão ligada. Essa linha mantém a colisão ativa mesmo se alguém desligar a opção nas propriedades da peça antes de rodar o jogo.</p>'],
['Passagem secreta','Atravesse uma parede visível',
'<p>Aperte <b>Stop</b> e faça duas alterações no script.</p><dl class="change5"><dt>Linha 1</dt><dd>Troque <code>1</code> por <code>0</code> para mostrar a parede.</dd><dt>Linha 2</dt><dd>Troque <code>true</code> por <code>false</code> para liberar a passagem.</dd></dl><div class="snippet5"><pre aria-label="Código Luau"><code data-line="1"><span>script</span>.Parent.<em>Transparency</em> <u>=</u> <i>0</i></code><code data-line="2"><span>script</span>.Parent.<em>CanCollide</em> <u>=</u> <i>false</i></code></pre></div><p>Aperte <b>Play</b> e caminhe pelo centro da parede.</p><p class="result5"><strong>Passagem livre.</strong> A parede continua visível enquanto você atravessa.</p>',
'A parede ainda bloqueia a passagem',
'<p>Confira se o script está dentro da parede certa e se outra peça ocupa o mesmo espaço.</p><p>Na janela <b>Output</b> (Saída), procure por erros na escrita de <code>CanCollide</code>.</p>'],
['Resumo','Aparência e colisão',
'<p><code>Transparency</code> controla o que aparece. <code>CanCollide</code> controla se a peça bloqueia o caminho.</p><div class="pair5"><section><h2>Barreira invisível</h2><p><code>Transparency</code> = <span class="val">1</span></p><p><code>CanCollide</code> = <span class="val">true</span></p></section><section><h2>Passagem secreta</h2><p><code>Transparency</code> = <span class="val">0</span></p><p><code>CanCollide</code> = <span class="val">false</span></p></section></div><p class="result5">Pare o jogo e deixe no script a combinação que preferir. Na próxima aula, você vai salvar uma versão da sala.</p>',
'Como deixar a parede translúcida?',
'<p>Use <code>0.5</code> em <code>Transparency</code>. Se quiser que o personagem passe pela parede, defina <code>CanCollide</code> como <code>false</code>.</p>']]
function example(...lines){
 const d=document.createElement('div')
 d.innerHTML=parts5[0][2]
 const box=d.querySelector('.snippet5')
 box.querySelector('pre').innerHTML=lines.map((line,i)=>'<code data-line="'+(i+1)+'">'+escapeLuau(line).replace(/"[^"]*"|\b(?:local|print|true|false|script|type|math|Parent|Transparency|CanCollide|Name|floor|ceil)\b|\d+(?:\.\d+)?/g,x=>{let tag=/^(local|script|print|type|math)$/.test(x)?'span':/^["A-Z]|floor|ceil/.test(x)?'em':'i';return '<'+tag+'>'+x+'</'+tag+'>'})+'</code>').join('')
 return box.outerHTML
}
function stage(label,title,body,tip,help){
 return [label,title,body.split('|').map(p=>p.startsWith('<div')?p:p.startsWith('!')?'<p class="result5">'+p.slice(1)+'</p>':'<p>'+p+'</p>').join(''),tip,'<p>'+help+'</p>']
}
const courseSteps=[parts1,[
stage('Bloco','Coloque um bloco no cenário','Com o jogo parado, insira uma <b>Part</b> do tipo <b>Block</b> no Roblox Studio.|No <b>Explorer</b>, selecione a peça nova, pressione <b>F2</b> e escreva <b>Parede</b>. Confirme com Enter.','Como saber se escolhi a peça certa?','Clique em <b>Parede</b> na lista. O contorno de seleção deve aparecer no bloco novo.'),
stage('Dimensões','Estique o bloco','Em <b>Properties</b>, expanda <b>Size</b>. Defina <b>X</b> como 16, <b>Y</b> como 10 e <b>Z</b> como 1.|!O bloco ficou largo, alto e fino. Cada valor controla uma dessas medidas.','A parede ficou enterrada','O tamanho muda a partir do centro. No próximo passo, você vai levantar a peça.'),
stage('Posição','Apoie a parede no chão','Escolha <b>Move</b>. Arraste a seta vertical até a borda inferior tocar o chão. Deixe alguns passos entre a parede e a plataforma de nascimento.|Ative <b>Anchored</b> em Properties para fixar a peça. Mantenha <b>CanCollide</b> ligado para bloquear a passagem.','Por que ativar as duas opções?','Uma peça pode estar fixa e ainda permitir que você a atravesse. <b>Anchored</b> controla o movimento da peça e <b>CanCollide</b> controla a colisão.'),
stage('Resumo','Caminhe até a parede','Aperte <b>Play</b> e ande em direção ao bloco.|!A parede deve impedir a passagem e continuar no lugar.|Aperte <b>Stop</b>. Na próxima aula, você vai colocar um script dentro dessa peça.','O personagem nasceu preso','Pare o jogo e afaste a parede da peça <b>SpawnLocation</b> com a ferramenta <b>Move</b>.')
],[
stage('Script','Dê uma voz à parede','No <b>Explorer</b>, passe o mouse sobre <b>Parede</b>. Clique no <b>+</b> e escolha <b>Script</b>.|O Script deve aparecer recuado logo abaixo de Parede. É nele que você vai escrever as instruções.','O editor não abriu','Dê dois cliques no Script. Se ele sumiu da lista, expanda a seta ao lado de Parede.'),
stage('Mensagem','Escreva a primeira mensagem','Apague o conteúdo inicial do Script e digite esta linha.|'+example('print("Parede pronta")')+'|<code>print</code> envia uma mensagem para a janela <b>Output</b>. Os parênteses envolvem o que será enviado. As aspas marcam o começo e o fim do texto.','Posso trocar a frase?','Sim. Mude apenas o texto entre as aspas.'),
stage('Output','Veja a resposta da parede','Abra <b>Output</b> (Saída) e aperte <b>Play</b>.|!Procure <b>Parede pronta</b> na janela. Essa mensagem é para quem programa. Os jogadores não veem um balão na cena.','A mensagem não apareceu','Verifique se o Script está dentro de Parede em Workspace. Se houver uma linha vermelha no Output, confira as aspas e os parênteses.'),
stage('Resumo','Envie duas mensagens','Aperte <b>Stop</b>. Acrescente uma segunda linha e rode novamente.|'+example('print("Parede pronta")','print("Entrada secreta")')+'|As mensagens aparecem na ordem das linhas. Pare o jogo antes de continuar.','Por que a mensagem não se repete?','O Script chegou ao fim das instruções. Iniciar uma nova partida executa as linhas outra vez.')
],[
stage('Hierarquia','Encontre o dono do script','Expanda <b>Parede</b> no Explorer. O Script está um nível abaixo dela.|Na linguagem do Studio, a peça é o <b>Parent</b> do Script. É assim que o código consegue encontrar a parede que o contém.','O Script está ao lado de Parede','Com o jogo parado, arraste o Script sobre Parede. Expanda a peça para conferir.'),
stage('Parent','Leia o nome da peça','Substitua as duas mensagens por esta linha.|'+example('print(script.Parent.Name)')+'|<code>script</code> é o próprio Script. <code>Parent</code> leva até a peça e <code>Name</code> lê o nome dela.|!Aperte <b>Play</b>. O Output deve mostrar <b>Parede</b>.','Por que não usamos aspas?','Com aspas, o Studio mostraria o texto literal <b>script.Parent.Name</b>. Sem elas, ele procura o valor.'),
stage('Cópia','Crie outra passagem','Aperte <b>Stop</b>. Duplique a peça <b>Parede</b> com o menu do botão direito. Mova a cópia para o lado e renomeie a peça para <b>Passagem</b>.|Expanda a cópia. O Script veio junto. Deixe o código igual nos dois.','Só apareceu um segundo Script','Você duplicou o Script. Desfaça e selecione a peça inteira antes de duplicar.'),
stage('Resumo','Um código, dois nomes','Inicie a partida e procure <b>Parede</b> e <b>Passagem</b> no Output.|Cada Script lê o nome da peça que o contém. Por isso, o mesmo código produz duas mensagens diferentes.|Aperte <b>Stop</b> e guarde as duas peças. Na próxima aula, edite só o Script de <b>Parede</b>.','Os nomes apareceram na ordem inversa','Tudo bem. São dois scripts separados. O importante é cada um encontrar sua própria peça.')
],parts5,[
stage('Projeto','Guarde a primeira versão','Você vai construir duas passagens com regras opostas. Antes, aperte <b>Stop</b> e salve o projeto em um arquivo local pelo menu <b>Arquivo</b>. Use o nome <b>Sala-01</b>.|Salve uma segunda cópia como <b>Sala-02</b>. Faça as próximas alterações nela.','Por que parar antes de salvar?','Mudanças feitas na cena durante a simulação podem desaparecer quando você aperta Stop.'),
stage('Barreira','Bloqueie o caminho vazio','Em <b>Sala-02</b>, deixe <b>Parede</b> e <b>Passagem</b> lado a lado. Abra o Script de <b>Parede</b> e substitua o conteúdo.|'+example('script.Parent.Transparency = 1','script.Parent.CanCollide = true')+'|A primeira linha esconde a peça. A segunda mantém a barreira.','Só tenho uma parede','Duplique a peça inteira, renomeie a cópia para <b>Passagem</b> e afaste uma da outra com Move.'),
stage('Passagem','Atravesse a parede visível','No Script de <b>Passagem</b>, use a combinação inversa.|'+example('script.Parent.Transparency = 0','script.Parent.CanCollide = false')+'|Aperte <b>Play</b> e caminhe nos dois sentidos.|!O caminho vazio bloqueia você. A parede visível deixa você passar.','As duas bloqueiam a passagem','Confira o Parent de cada Script e veja se as peças estão sobrepostas. A peça invisível pode estar na frente da visível.'),
stage('Resumo','Reabra as duas versões','Aperte <b>Stop</b> e salve <b>Sala-02</b>. Abra <b>Sala-01</b> pelo menu Arquivo e confira o código antigo.|Reabra a segunda versão. Você tem uma cópia com o projeto das duas passagens e outra com o estado anterior.','Qual versão devo usar agora?','Continue na <b>Sala-02</b>. A loja do próximo módulo pode ficar no mesmo projeto.')
],
[
stage('Servidor','Abra a loja pelo servidor','No Explorer, encontre <b>ServerScriptService</b>. Clique no <b>+</b>, escolha <b>Script</b> e renomeie o novo script para <b>Loja</b>.|Aqui você vai simular o funcionamento da loja com mensagens no Output. Use esse mesmo Script nas próximas aulas.','Por que não colocar na parede?','O código da parede cuida daquela peça. O servidor vai cuidar das compras da partida, mesmo sem uma loja física na cena.'),
stage('Mensagens','Anuncie a abertura','Troque o conteúdo de <b>Loja</b> por estas linhas e aperte <b>Play</b>.|'+example('print("Abrindo loja")','print("Saldo disponível", 100)')+'|!O Output mostra o anúncio e depois o saldo. A vírgula separa o texto do número.','Também apareceu o nome da parede','O Output reúne mensagens de vários scripts. Procure as que vêm de Loja.'),
stage('Ordem','Inverta as duas linhas','Aperte <b>Stop</b>. Mova a linha do saldo para cima da mensagem de abertura. Rode outra vez.|O saldo agora aparece primeiro. Neste Script, cada instrução termina antes de a próxima começar.','Por que usar dois prints?','Cada chamada de <code>print</code> gera uma mensagem separada. Assim você acompanha a ordem de execução.'),
stage('Resumo','Avise que o estoque chegou','Pare o jogo. Coloque a abertura de volta no início e acrescente uma mensagem no fim.|'+example('print("Estoque carregado")')+'|Execute a loja. A sequência deve ser abertura, saldo e estoque.','Minha loja já vende itens?','Por enquanto, o Script apenas anuncia informações. Agora você vai guardar os valores que a compra vai usar.')
],[
stage('Saldo','Guarde cem moedas','Com o jogo parado, substitua o conteúdo do Script <b>Loja</b> por estas linhas.|'+example('local saldo = 100','print(saldo)')+'|<code>local</code> cria uma variável. O nome é <code>saldo</code> e o valor é <code>100</code>. Aperte Play para ver o número no Output.','Por que não escrever print(100)?','Com uma variável, você pode mudar o saldo em um lugar e ler o valor atualizado em várias linhas.'),
stage('Produto','Coloque a espada à venda','Pare o jogo e substitua o código pelo exemplo completo.|'+example('local saldo = 100','local item = "Espada"','local disponivel = true','print(item, saldo, disponivel)')+'|O nome é texto, o saldo é um número e <code>true</code> indica que o item está disponível.','O que é um booleano?','É um valor com duas possibilidades, <code>true</code> ou <code>false</code>. Aqui a pergunta é se há estoque.'),
stage('Estoque','Esgote o estoque','Troque <code>true</code> por <code>false</code>, sem aspas. Mude o item para <code>"Escudo"</code> e o saldo para <code>80</code>. Rode o Script.|!O Output mostra <b>Escudo</b>, <b>80</b> e <b>false</b>. A ordem segue o print.','Isso já impede a compra?','O valor registra que o produto acabou. Para bloquear a compra, a loja ainda precisará tomar uma decisão.'),
stage('Resumo','Descubra o tipo do saldo','Volte o saldo para <code>100</code>. Acrescente esta linha ao final e rode.|'+example('print(type(saldo))')+'|Agora troque <code>100</code> por <code>"100"</code> e rode outra vez. O tipo muda de <b>number</b> para <b>string</b>.','Qual deles devo usar para as moedas?','Use o número sem aspas. Para a loja, o saldo representa uma quantidade.')
],[
stage('Compra','Desconte o preço da espada','Pare o jogo e substitua o código de <b>Loja</b> por este exemplo.|'+example('local saldo = 100','saldo = saldo - 35','print(saldo)')+'|!Aperte Play. Depois da compra de 35 moedas, o Output mostra <b>65</b>.','De onde veio o preço?','Neste exemplo, o preço é o número 35 escrito na segunda linha.'),
stage('Atribuição','Veja quando o saldo muda','Pare o jogo e mostre o saldo antes e depois da compra.|'+example('local saldo = 100','print(saldo)','saldo = saldo - 35','print(saldo)')+'|O Script calcula a expressão à direita do <code>=</code> com o saldo antigo. Depois guarda o resultado em <code>saldo</code>.','Por que não repetir local?','A variável já existe. Para atualizar o valor, basta usar o nome seguido de <code>=</code>.'),
stage('Comparação','Confira o troco','Acrescente esta linha ao final.|'+example('print(saldo == 65)')+'|O sinal duplo pergunta se os valores são iguais. Como o saldo é 65, a resposta é <code>true</code>.','A comparação muda o saldo?','Não. <code>==</code> compara. Um único <code>=</code> atribui um valor.'),
stage('Resumo','Aumente o preço da espada','Troque o preço de 35 para 40 e mantenha a comparação com 65. Execute novamente.|!O saldo final é <b>60</b>. A comparação devolve <code>false</code> porque a loja ainda espera 65.','Como atualizar a conferência?','Compare o saldo com 60. Rode de novo e observe a resposta voltar a <code>true</code>.')
],[
stage('Desconto','Dê 20% de desconto','Uma espada custa 43 moedas. Com 20% de desconto, o cliente paga 80% do preço. No Script <b>Loja</b>, substitua o código por estas linhas.|'+example('local preco = 43 * 0.8','print(preco)')+'|!Rode o Script. A conta dá 34,4 moedas. A loja só aceita moedas inteiras.','Por que escrever 0.8?','Oitenta por cento equivale a 80 dividido por 100. No código, usamos ponto para separar a parte decimal.'),
stage('Arredondamento','Escolha o preço inteiro','Compare as duas maneiras de arredondar.|'+example('print(math.floor(43 * 0.8))','print(math.ceil(43 * 0.8))')+'|<code>math.floor</code> arredonda para baixo e dá 34. <code>math.ceil</code> arredonda para cima e dá 35. Nossa loja vai cobrar 34.','E se o valor já for inteiro?','As duas funções mantêm o mesmo número.'),
stage('Resto','Calcule o que sobra','Com 100 moedas, o cliente quer comprar o máximo de espadas. Use este código no lugar do anterior.|'+example('local preco = math.floor(43 * 0.8)','print(preco, 100 % preco)')+'|O operador <code>%</code> devolve o resto da divisão. Duas espadas custam 68 moedas. Sobram <b>32</b>.','O símbolo % calcula o desconto?','Em Luau, ele calcula o resto. Para aplicar o desconto, usamos a multiplicação por <code>0.8</code>.'),
stage('Resumo','Mude o preço da vitrine','Troque 43 por 50 na primeira linha. Mantenha o desconto e rode a loja novamente.|!O preço cai para <b>40</b>. Duas espadas custam 80 e o cliente fica com <b>20</b> moedas.','Como exibir também a quantidade?','Adicione <code>print(math.floor(100 / preco))</code>. A divisão dá 2,5 e o arredondamento para baixo deixa duas espadas inteiras.')
]]

const labCases=[["Duas variáveis chamadas dano podem valer 10 e 20 ao mesmo tempo. Procure o local mais próximo de cada print.", "Um alvo já derrotado tem vida zero. Encerre a função antes de gastar outra carga.", "Um ataque de 8 contra defesa 10 deve devolver zero de dano e bloqueado verdadeiro. Capture as duas respostas.", "Crie duas armas com bônus 2 e 5. Com base 10, use A, B, A. Os danos devem ser 12, 15 e 12. Cada função deve conservar o próprio bônus.", "Passe uma função que dobra 8 e outra que soma 3. O mesmo cálculo deve produzir 16 e 11.", "Ataque 8 contra defesa 10 não cura. Com vida 5 e dano 8, a vida termina em zero."], ["Pinte os pisos 1, 3 e 5 com um passo de 2. O piso 4 fica intacto.", "Comece com zero segundos. Enquanto a condição for falsa, while não entra. Já repeat entra uma vez.", "Marque o piso 3 como seguro. A contagem deve visitar o 4 mesmo pulando o 3.", "Em “ação”, conte 4 pontos de código e 6 bytes em UTF-8. Evite cortar o texto no meio de uma letra.", "Desapareça com um piso por um segundo. Outro Script deve continuar respondendo durante a espera.", "Inicie duas quedas em sequência. Uma espera antiga não deve restaurar o piso da queda nova."], ["Monte a mochila com pedra e corda. A posição 1 contém pedra e a 3 ainda é nil.", "Insira uma tocha na posição 2. A corda passa à posição 3.", "Mostre o número e o nome de cada slot. O segundo par precisa coincidir com a segunda posição da lista.", "Procure madeira em uma mochila vazia. Trate a ausência antes de remover qualquer item.", "Remova duas pedras vizinhas percorrendo do fim para o começo. Nenhuma deve escapar.", "Ordene por preço e use o nome no desempate. Inverta a ordem de entrada e compare a saída."], ["Duas espadas com o mesmo nome podem ter IDs diferentes. Retire uma sem apagar a outra.", "Se ferro não existir, leia zero antes de somar a primeira unidade.", "Altere a quantidade pela segunda referência. A primeira deve enxergar a mesma mudança.", "Clone a mochila e altere a lista interna. Se a original mudou, clone também essa lista.", "Pause antes do desconto de ferro. Avance uma linha e compare os dois valores no depurador.", "Com 2 ferros e custo 3, recuse a receita sem consumir nada. Um erro de leitura exige um caminho diferente."], ["Em ServerScriptService, crie um ModuleScript Arsenal e um Script Loja lado a lado. Loja inicia e require carrega o valor devolvido por Arsenal.", "Carregue Arsenal duas vezes no mesmo servidor. Um print no topo do módulo aparece uma vez.", "Com --!strict na primeira linha, passe texto a uma função que espera preço numérico. Corrija o aviso antes de rodar.", "Um ID inexistente devolve nil. Mostre “Indisponível” antes de tentar consultar o preço.", "Separe sucesso com preço e falha com motivo. Leia preço só depois de confirmar sucesso.", "Aceite uma entrada desconhecida e confira o tipo antes de usar. Recuse um preço em texto sem interromper a loja."], ["Procure o último nome em 8 entradas. Conte as 8 leituras e compare com o primeiro nome.", "Ao passar de 8 para 16 jogadores, uma varredura inteira dobra. Todos os pares ordenados, incluindo repetições, passam de 64 a 256.", "Guarde a ordem em uma lista e a presença em um conjunto. Uma segunda inscrição não cria outra vaga.", "Insira Ana, Bia e Caio. A fila chama Ana primeiro. A pilha retira Caio.", "Na lista 2, 4, 8, 16, procure 5. A busca precisa terminar mesmo sem encontrar.", "Meça uma busca e depois cem. Inclua o custo de ordenar antes de decidir se vale a pena."], ["Com A ligada a B e B a C, separe “vizinho” de “alcançável”. A chega a C em dois passos.", "Marque a sala ao entrar na fila. Duas portas até C não devem criar duas visitas.", "Faça a busca parar numa folha sem portas. Em um ciclo, a sala já visitada também encerra a chamada.", "Registre A→B sem inventar a volta. Partindo de B, a porta de mão única não leva a A.", "Compare A→B→D com A→C→E→D. Sem pesos, a fila encontra D em dois passos.", "Em A→B→C→A, detecte a volta à pilha ativa. Uma sala compartilhada por dois ramos não basta para provar um ciclo."], ["A primeira entrada de uma lista de níveis deve continuar sendo número. Numa lista vazia, trate nil.", "Passe três bônus, inclusive zero. A quantidade de argumentos deve ser três.", "Compare mochila:equipar(item) com mochila.equipar(mochila, item). As duas formas usam o mesmo receptor.", "Dê defesa padrão 5. Uma defesa explícita 0 deve continuar sendo 0.", "Combine efeito de gelo e dano. Remova o gelo sem editar o cálculo de dano.", "Equipe dois capacetes no mesmo slot. Verifique se a política de substituição ou recusa conserva um só equipado."], ["Duas peças chamadas Sala são instâncias distintas. Renomear uma deixa a outra intacta.", "Guarde o modelo em ServerStorage e mova apenas o clone para Workspace. Só a cópia aparece na cena.", "Compare um Script de servidor com um LocalScript em StarterPlayerScripts. Observe a origem de cada mensagem no Output.", "Destrua a cópia e gere outra usando o modelo preservado.", "Procure uma porta ausente com tempo limite. Mostre o nome que faltou em vez de esperar para sempre.", "Escolha um método de Model. Confira o parâmetro de entrada e o retorno na referência antes de mover uma sala."], ["Faça duas portas usarem a mesma regra e durações 1 e 3 segundos.", "Mude o atributo Duracao em uma peça. A vizinha deve manter o próprio tempo.", "Marque duas portas com a mesma tag. Uma peça sem tag não recebe o comportamento.", "Crie uma terceira porta depois de iniciar a partida. Ela também deve responder.", "Remova e recoloque a tag três vezes. Um toque ainda produz uma abertura.", "Comece com uma porta sem configuração. Registre o campo ausente e inicialize quando ele aparecer."], ["Um contador de segundos pertence à lógica. A posição do ponteiro pode ser atualizada a cada quadro.", "A 6 studs por segundo, 30 passos de 1/30 e 60 de 1/60 percorrem a mesma distância.", "Registre antes e depois do agendamento. Compare a execução imediata de task.spawn com a retomada posterior de task.defer.", "Suspenda a contagem em 3 e retome. A próxima mensagem deve ser 2.", "Dois jogadores tentam desarmar a mesma bomba. Reserve o estado antes da primeira espera.", "Desarme e rearme rapidamente. O prazo da primeira bomba não pode detonar a segunda."], ["Permita Espera → Jogo → Resultado. Recuse fechar uma rodada que ainda não começou.", "Envie dois pedidos de início no mesmo instante. Só o controlador altera o estado.", "Consulte a pontuação por função. Avise interface e som sobre a vitória sem exigir resposta.", "Passe 9,9 e depois 10 para uma função com prazo 10. Só a segunda chamada encerra.", "Registre estado anterior, evento e novo estado. Localize o primeiro salto inválido.", "Rode duas rodadas. A segunda começa com placar limpo e um único cronômetro."], ["Parta de (2,0,1) e some (3,0,0). O destino é (5,0,1).", "Do ponto (1,0,1) ao (4,0,5), o deslocamento é (3,0,4) e a distância é 5.", "Se torre e alvo coincidirem, evite normalizar o vetor zero.", "Converta 90 graus em π/2 radianos. Uma rotação completa deve voltar à direção inicial.", "Compare frente, lado e costas. Com vetores unitários, os produtos são 1, 0 e −1.", "Troque a ordem dos dois vetores no produto vetorial. A direção perpendicular inverte."], ["Mova a plataforma sem girar. A posição muda, a direção de frente permanece.", "Fixe um marcador dois studs à frente. Gire a plataforma e confira se ele acompanha a frente local.", "Compare girar no lugar com orbitar um ponto afastado. A ordem das duas transformações muda a posição final.", "Desloque um modelo inteiro pelo pivô. A distância entre suas peças deve permanecer.", "Entre 0 e 12, uma interpolação linear em 0,5 coloca a plataforma em 6.", "Partindo do repouso com aceleração 4 por dois segundos, a velocidade chega a 8 studs por segundo."], ["Una duas peças soltas e aplique um impulso. A distância entre elas deve permanecer constante.", "Dobre a massa com o mesmo impulso. A variação de velocidade cai pela metade.", "Alinhe os eixos da dobradiça antes de soltar o canhão. O tubo gira sem se separar da base.", "Deixe o sensor atravessável e confirme separadamente se detecta contato e aparece na consulta.", "Faça bolas atravessarem outras bolas, mas pararem no cenário.", "Compare duas perspectivas da mesma bola. O servidor deve validar o alvo atingido antes de pontuar."], ["Compare o volume de uma sala com a linha de visão até uma porta. Um jogador pode estar dentro e atrás de uma parede.", "Um alvo a 12 studs fica fora de um raio de comprimento 10. Estenda para 15 e repita.", "Gire uma caixa estreita em 90 graus. Compare os candidatos nos dois lados.", "Faça um projétil saltar do ponto 0 ao 10. Varra o trecho para detectar a parede no 5.", "Com a mesma velocidade inicial, reduza o passo pela metade e compare a posição de impacto.", "Coloque dois espelhos frente a frente. O laser precisa parar no limite de reflexões mesmo sem encontrar saída."], ["Registre o clique no cliente e a decisão no servidor. A animação local não altera o placar.", "Mude a cor em um cliente. Observe o mesmo bloco no servidor e no outro cliente antes de concluir quem viu a mudança.", "Atribua um ponto no servidor. Os dois jogadores devem ver o mesmo total.", "Após renascer, o Player continua e o personagem muda. Atualize a referência ao avatar.", "Separe o movimento da bola do direito de marcar um gol.", "Abra Servidor e Clientes com dois jogadores. Confira equipe e ponto de retorno de cada um após renascer."], ["Separe o ID do botão do ID do pedido. O servidor recebe o jogador diretamente do evento.", "Mostre espera ao pedir. Só a resposta correspondente confirma a ação. Se atrasar, apresente uma forma de consultar o estado.", "Descarte um sinal visual de brilho. O total de participantes deve continuar correto.", "Envie um ID vazio pelo cliente de estudo. A porta continua fechada e o servidor devolve uma recusa.", "Entre depois de uma confirmação. O novo cliente deve receber o total atual antes do próximo clique.", "Repita o mesmo pedido. O placar continua em um até outro jogador confirmar."], ["O cliente pede para abrir o baú. A tabela de recompensas fica no servidor.", "Ande para fora do alcance entre abrir o painel e confirmar. O servidor precisa conferir novamente.", "Use 0, 1, o máximo e um valor acima do máximo. Aceite só os que pertencem ao intervalo definido.", "Compare um clique isolado com três rápidos. A primeira ação legítima deve continuar disponível após a pausa.", "Reenvie o mesmo pedido após a resposta atrasar. O inventário aumenta uma única vez.", "Agrupe recusas por motivo sem registrar conteúdo privado. Compare quantas foram por distância e por repetição."], ["Compare atraso fixo com mensagens em intervalos irregulares. A média sozinha esconde os saltos.", "Entre posições 4 e 10, o meio vale 7. Uma extrapolação pode passar de 10.", "Receba revisões 7, 9 e 8. A bandeira deve continuar no estado 9.", "Saia e entre novamente enquanto a bandeira está ocupada. Reconstrua dono e revisão.", "Repita a mesma disputa com e sem atraso. Compare o vencedor confirmado pelo servidor.", "Uma bandeira parada não precisa de uma mensagem de posse a cada quadro. Conte alterações reais."], ["Imprima o identificador do jogador antes e depois de renascer. O modelo do personagem muda.", "Transforme o avatar e reinicie o personagem. O novo corpo não deve herdar conexões do anterior.", "Compare dois corpos de alturas diferentes. Posicione o efeito por um ponto de referência, sem altura fixa.", "Mude a equipe e renasça. O novo ponto precisa pertencer à equipe correta.", "Equipe e guarde a ferramenta três vezes. Um clique produz uma ação.", "Mostre a transformação localmente e simule uma recusa. A aparência deve voltar ao estado confirmado."], ["Acione o mesmo dash com teclado e botão de tela. O custo de energia é idêntico.", "Abra a mochila e pressione o comando do dash. A seleção do menu não deve mover o personagem.", "Troque o dispositivo durante a partida. Os símbolos mudam e a ação permanece disponível.", "Escreva no chat usando a tecla do dash. O personagem fica parado.", "Aponte para o centro e depois para um canto da tela. Compare a direção dos dois raios.", "Desligue a oscilação de câmera e faça o mesmo dash. O alcance continua igual."], ["Abra a mochila e renasça. Decida se o painel deve continuar aberto e confira a política escolhida.", "Compare um painel de meia tela com um botão de largura fixa em duas resoluções.", "Confira se o primeiro slot fica visível numa tela estreita com os controles do sistema.", "Retire o último item enquanto o painel está aberto. A seleção deve voltar para uma opção válida.", "Percorra os slots sem mouse. O foco precisa de um contorno ou rótulo além da cor.", "Troque “Usar” por “Equipar no personagem”. Nenhum texto deve ocultar a próxima ação."], ["Inicie uma animação no personagem atual. Depois de renascer, carregue a faixa no novo Animator.", "Sobreponha ataque e caminhada. Confira se as pernas continuam andando quando o ataque termina.", "Interrompa a animação antes do impacto. Uma marca visual sozinha não deve conceder dano.", "Afaste a câmera da fonte sonora e confira a diferença entre áudio espacial e aviso global.", "Compare partículas num impacto curto e um feixe ligando duas peças. Remova o alvo durante o efeito.", "Ative a habilidade dez vezes. Ao final, conte emissores e conexões ainda ativos."], ["Abra um baú e use a recompensa para liberar outra ação. Se o prêmio não muda nenhuma decisão, reveja o ciclo.", "Compare uma tentativa que custa 1 moeda com outra de 10. Mantenha o prêmio igual para isolar o custo.", "Reinicie dois geradores com a mesma semente. Compare os três primeiros sorteios.", "Com pesos 7, 2 e 1, os números de 1 a 7 dão o primeiro prêmio, 8 e 9 o segundo, 10 o último.", "Uma chance de 25% de ganhar 8 vale 2 por tentativa em média, sem garantir retorno individual.", "Compare 10 e 1.000 sorteios. Guarde a semente e as contagens, sem exigir porcentagens exatas."], ["Dois jogadores usam o mesmo golpe. Só o primeiro deve entrar em recarga ao atacar.", "Ative em t=2 com recarga de 3 segundos. Recuse em 4,9 e aceite em 5.", "Escolha um alvo e coloque uma parede entre os jogadores. Valide a linha de visão no servidor.", "Com base 10, bônus duplo e defesa 3, dobrar primeiro dá 17. Defender primeiro dá 14.", "Interrompa o golpe durante a preparação. A tarefa antiga não deve causar dano depois.", "Mostre a reação imediata e negue o golpe no servidor. Restaure energia e indicador ao estado confirmado."], ["O guardião perde o jogador atrás da parede. Ele deve investigar a última posição vista em vez de conhecer a atual.", "Desenhe Patrulha → Alerta → Busca → Patrulha. Registre o evento que encerra a busca.", "Feche uma passagem durante o trajeto. Recalcule a partir da posição atual e trate a falta de rota.", "Insira custos 7, 2, 5 e 1. Retire 1, mova o último para a raiz e desça pelo menor filho até obter 2 na raiz.", "A→B custa 5 e A→C→B custa 2. Com heurística zero, A* deve achar o mesmo custo que Dijkstra.", "Divida 60 guardiões em seis grupos. Atualize dez por vez e meça o atraso até o último reagir."], ["Duas espadas usam a mesma definição. Desgastar uma não altera a outra.", "Defina três slots e empilhe duas poções iguais. Confira quantos slots sobraram.", "Com ferro suficiente e madeira ausente, a fabricação falha sem consumir ferro.", "A exige B e B exige A. Recuse esse ciclo antes de oferecer a missão.", "Ganhar 30 e gastar 12 aumenta o saldo em 18. Compare o total após dez ciclos iguais.", "Dois jogadores completam a última etapa juntos. A missão fecha uma vez e registra os dois participantes."], ["Use o mesmo ID fictício em duas sessões com nomes diferentes. O inventário deve ser o mesmo.", "Guarde o ID da espada e a durabilidade. Recrie o objeto a partir do catálogo depois de carregar.", "Faça duas alterações em chaves diferentes e interrompa a segunda. Liste qual estado parcial o leitor enxergaria.", "Troque o armazenamento em memória por um adaptador que falha uma vez. A regra de compra deve continuar a mesma.", "Duas sessões leem saldo 10. Uma adiciona 2 e a outra 3. Atualizar sobre a versão mais recente deve resultar em 15.", "Compare uma leitura válida sem registro e uma leitura com erro. Só a primeira permite criar um perfil vazio."], ["Simule duas falhas e um sucesso. Conte três chamadas espaçadas e interrompa ao atingir o limite.", "Encerre com dois perfis pendentes. As gravações iniciam sem depender da conclusão uma da outra.", "A sessão B assume um perfil expirado. Uma escrita atrasada de A precisa ser recusada.", "Migre um perfil de versão 1 para 2 duas vezes. A segunda passagem não duplica itens.", "Interrompa uma troca após a retirada. Ao retomar pelo ID da operação, credite uma única vez.", "Recupere uma cópia anterior em uma chave de estudo. Compare IDs, quantidades e versão antes de substituir qualquer coisa."], ["Inicie duas tabelas locais representando servidores. Alterar uma não muda a outra.", "Um jogador fica na fila por 20 segundos sem renovar. Ao passar o prazo, libere a vaga.", "Entregue a mesma notificação duas vezes e depois pule uma. Consulte o estado oficial para reconciliar.", "Insira dois jogadores com 50 pontos. Defina o desempate antes de mostrar a ordem.", "Simule uma transferência recusada. Restaure a fila e mantenha a opção de tentar de novo.", "Reserve quatro vagas, deixe três jogadores chegarem e libere a última ao fim do prazo."], ["Compare resposta 200 com corpo inválido e 503 com corpo legível. Nenhuma deve atualizar o catálogo.", "Decodifique uma lista com preço textual. Um JSON válido ainda pode conter um item inválido.", "Simule uma ferramenta que pede dados do catálogo. Mostre no Studio apenas os campos aprovados.", "Substitua a credencial por um adaptador fictício que informa “indisponível”. Não grave segredos no projeto.", "Carregue o catálogo válido e simule indisponibilidade. Exiba a idade da última cópia confiável.", "Remova um item local do catálogo de estudo e verifique se a interface para de oferecê-lo sem expor histórico pessoal."], ["Duas torres tentam ocupar a mesma célula. Defina se a segunda é recusada ou substitui a primeira.", "O jogador sem recursos tenta construir. O saldo e a grade devem permanecer iguais.", "Defina um limite de tempo antes de colocar 100 torres. Registre o aparelho e a cena usada.", "A interface sugere uma posição. O servidor confirma saldo e ocupação antes de criar a torre.", "Mude a cor da prévia sem editar o cálculo de custo. Depois mude o custo sem editar a prévia.", "Compare grade em tabela com consulta espacial. Anote a condição em que trocaria de escolha."], ["Troque a fórmula de dano. Se também precisar editar o áudio, localize a responsabilidade misturada.", "Substitua o relógio real por uma função que devolve 5. O mesmo caso deve repetir o resultado.", "Passe de dano fixo para percentual sem reescrever o controlador do combate.", "Siga um golpe desde o botão até o placar. Marque o primeiro ponto em que o valor diverge.", "Capture a vida após golpes de 0, 5 e 99 antes da reforma. Repita com a nova função.", "Execute o cálculo novo e o antigo sobre a mesma entrada. Só um deles aplica o resultado."], ["Para um limite de nível 10, use 9, 10 e 11. Explique qual lado inclui o 10.", "Verifique dano com uma função pura. Depois integre a função a uma peça acionável.", "Faça o repositório de estudo recusar a primeira escrita. Verifique a política de recuperação.", "Faça o servidor devolver um campo ausente e observe como a interface lida com o contrato incompleto.", "Gere 100 sequências curtas de golpes. A vida deve permanecer entre zero e o máximo.", "Remova efeitos e interface até o erro ainda ocorrer com duas peças. Registre a menor sequência que o reproduz."], ["Salve uma versão local, altere uma regra e restaure. Confira o que voltou junto com o cenário.", "Separe renomear uma função de alterar o preço. Reverta só o preço e mantenha o nome novo.", "Uma revisão limita o dano e outra adiciona defesa. Combine ambas e rode os casos das duas.", "Altere uma cópia do módulo. Defina qual é a fonte oficial e confira se a cena usa essa versão.", "Compare a interface pública antes e depois da atualização. Volte à versão anterior se o contrato mudar.", "Numa cópia limpa abra a análise de scripts, rode as verificações e restaure a primeira versão se algo falhar."], ["60 quadros por segundo permitem cerca de 16,7 ms por quadro. Compare o tempo medido com esse limite.", "Ordene 20 durações. Pelo método do posto mais próximo, a 19ª é o percentil 95.", "Compare o mesmo pico no painel geral e no trecho detalhado do MicroProfiler. Registre a tarefa mais cara.", "Abra e feche a arena dez vezes. Compare memória após estabilizar com a primeira abertura.", "Desative uma categoria de trabalho por vez. Se o tempo cair, restaure e confirme o efeito.", "Compare duas versões com a mesma semente e a mesma câmera. A quantidade de acertos deve permanecer."], ["Atravesse um bairro e volte. Um objeto ausente no cliente pode continuar existindo no servidor.", "Mostre um marcador provisório enquanto a referência não chegou. Remova-o quando a peça aparecer.", "Troque uma fachada distante por uma silhueta simples. A colisão perto da entrada deve continuar.", "Separe quatro regiões. Um alvo junto à borda exige consultar a célula vizinha.", "Divida o processamento em lotes. Compare tempo total e maior pausa antes de decidir.", "Particione os cálculos e reúna os resultados numa escrita coordenada. Compare com a versão sequencial."], ["Use uma cópia privada e chaves de desenvolvimento. Verifique que o ensaio não altera o perfil real.", "Faça um inventário de sons e modelos. Troque qualquer item de origem incerta por uma peça própria.", "Percorra o primeiro minuto com tela pequena e controle. Todas as ações essenciais precisam ser acessíveis.", "Use mensagens fictícias e simule falha de filtragem. O conteúdo original não deve ser exibido.", "Compare a promessa da descrição com o que alguém consegue fazer no primeiro minuto.", "Abra uma cópia do perfil novo no código anterior. Se for incompatível, planeje a recuperação dos dados antes de reverter."], ["Conte quantos jogadores chegam à primeira compra e quantos tentam. Declare o denominador.", "De dez entradas, oito abrem a loja e quatro compram. A conversão da loja é 50% e a total é 40%.", "Uma compra em dois acessos dá 50%. Compare a confiança nessa estimativa com 500 em mil.", "Mude apenas o texto do botão. Mantenha preço, posição e janela de observação.", "Altere uma configuração de estudo e restaure a anterior. Confirme que as rodadas em curso seguem a política prevista.", "Registre horário, efeito, causa provável, ação e sinal de recuperação. Reproduza a falha em ambiente local."], ["Escolha uma pessoa e uma sessão de cinco minutos. Descreva a primeira decisão que ela tomará.", "Retire a loja do protótipo. Se a atividade central ainda funciona, ela pode esperar.", "Construa primeiro o trecho que pode inviabilizar o jogo. Compare uma versão ambiciosa com uma alternativa menor.", "Fixe um limite para o tempo até a primeira ação e uma meta de desempenho na máquina de referência.", "Defina três marcos que outra pessoa possa abrir e jogar sem a sua explicação.", "Mostre a mecânica com blocos simples. Registre qual dúvida o protótipo resolveu antes de iniciar a trilha."], ["Faça a primeira passagem só com blocos. Integre uma contribuição da sua trilha e verifique se o caminho ainda é legível.", "Execute vitória, derrota e reinício sem reabrir o projeto. A segunda partida começa limpa.", "Entre no meio da rodada. Reconstrua a interface a partir do estado do servidor.", "Mostre disponível, aguardando e recusado. Use texto ou ícone além da cor.", "Observe alguém jogar sem receber instruções. Se estiver sozinho, registre uma sessão e reveja onde hesitou.", "Force uma falha que impede terminar e outra apenas visual. Corrija a primeira e repita a partida inteira."], ["Associe cada promessa do projeto a uma ação demonstrável. Retire promessas sem implementação.", "Faça dois clientes disputarem o último item e simule indisponibilidade de um serviço. Registre quem recebe o item.", "Compare os resultados com os limites definidos na aula 268. Preserve também os resultados ruins.", "Reabra um perfil anterior e confirme os itens após a migração. Repita sem duplicar recompensas.", "Siga suas próprias instruções em uma cópia limpa. Registre a primeira informação que faltou.", "Salve a versão de referência, reproduza a sessão e uma falha recuperável. Só então abra a solicitação de mudança."], ["Compare entrada, saída e duração da nova regra. Defina o resultado para quem chega no meio da rodada.", "Trace a leitura do recurso até a interface. Separe a origem do dado de quem pode consumi-lo.", "Abra um perfil criado antes da mudança. Um recurso temporário não deve substituir um item permanente.", "Repita uma ação aceita anteriormente e uma ação agora proibida. Registre uma regressão e sua correção se ela ocorrer.", "Compare manter o recurso em memória com persistir. Escolha a opção que respeita sua duração real.", "Mostre duas sessões comparáveis, explique uma falha e entregue instruções para reproduzir a mudança."], ["Execute o mesmo cálculo em duas versões. Registre o resultado antes de comparar o tempo.", "Modele uma árvore de regras com uma folha e um ramo. A folha encerra a avaliação.", "Remova a última referência forte. O jogo deve continuar correto mesmo sem saber quando ocorrerá a coleta.", "Reserve quatro bytes e grave um inteiro de 32 bits no deslocamento zero. Evite ultrapassar o limite.", "Aceite apenas operações conhecidas como somar e limitar. Uma instrução desconhecida deve parar a avaliação.", "Ligue a biblioteca a uma regra do protótipo. Verifique primeiro a saída idêntica e depois compare custo e memória."], ["Use fluxos separados para terreno e decoração. Acrescentar uma árvore não muda o caminho.", "Amostre duas coordenadas próximas e uma distante. Observe continuidade sem exigir igualdade.", "Gere os bairros A e B em ordens opostas. As duas margens da estrada devem coincidir.", "Reserve uma rota antes de preencher obstáculos. A entrada precisa alcançar a saída.", "Rode 50 sementes e salve a primeira em que não houver caminho.", "Altere uma única sala, recarregue a semente e aplique a diferença. Só a sala editada deve mudar."], ["Empate fuga e ataque. Estabeleça uma regra para evitar alternância a cada quadro.", "Atordoe o chefe durante a perseguição. Ao retomar, confira se o alvo ainda existe.", "Dois guardiões seguem o mesmo campo por caminhos diferentes. Bloqueie uma célula e atualize o campo.", "Processe apenas entidades com posição e velocidade. Uma decoração sem velocidade fica imóvel.", "Reduza a frequência dos agentes distantes. Meça quanto tempo levam para reagir quando o jogador se aproxima.", "Compare a mesma multidão com duas implementações no protótipo. Registre picos e reações perdidas."], ["Na rampa, separe a componente perpendicular da direção desejada. O movimento resultante acompanha a superfície.", "Antecipe o efeito de impulso e simule uma recusa. Reponha a posição confirmada.", "Guarde quatro entradas e insira a quinta. Só a mais antiga deve sair.", "Receba confirmação até a entrada 3. Reaplique somente 4 e 5 sobre a posição corrigida.", "Compare um atraso dentro e outro fora do limite. Registre a diferença para os dois jogadores.", "Meça uma travessia com dois clientes. Compare posição final confirmada e maior correção visual, mesmo sem recursos experimentais."], ["Selecione três portas sem nome descritivo. Liste as mudanças propostas antes de aplicar.", "Mude a seleção enquanto o painel está aberto. A lista precisa refletir a seleção atual.", "Faça o botão localizar a primeira peça inválida sem alterar o cenário.", "Renomeie três peças de uma cópia do projeto. Uma ação de desfazer deve restaurar as três.", "Cada aviso precisa levar à peça exata. Corrija uma e verifique se o total cai em um.", "Abra o protótipo em cópia, execute a ferramenta localmente e confirme que cancelar preserva todos os objetos."], ["Mude o espaçamento base. Cartões e botões devem acompanhar a alteração.", "Use o mesmo botão em repouso e desativado. A variante desativada não dispara a ação.", "Troque o estado da lista de vazia para carregada. A tela precisa corresponder aos dados.", "Abra e feche o painel três vezes. Ao reabrir, cada alteração gera uma resposta.", "Reordene dois itens. O foco deve continuar no mesmo ID, mesmo em outro slot.", "Mostre carregamento, erro, lista vazia e texto longo. Integre o componente ao protótipo e percorra com teclado."], ["Separe acesso permanente e item consumível usando dados fictícios. Simule o retorno do jogador.", "Mostre custo, conteúdo e duração antes de confirmar. Cancelar não modifica o saldo.", "Simule uma oferta indisponível. A interface precisa ocultar a ação e preservar o restante da loja.", "Processe duas vezes o mesmo recibo fictício. O inventário deve receber o item apenas uma vez.", "Reabra o perfil após uma interrupção entre reconhecer o direito e aplicar o efeito. Reconcilie sem duplicar.", "Use moedas fictícias no protótipo. Compare a progressão de quem compra e de quem não compra sem realizar transações reais."], ["Construa uma porta com Parts no Studio. Mova o pivô até a dobradiça e gire 90 graus. A borda fixa não sai do lugar.", "Duplique a porta num segundo cenário e compare altura, frente e encaixe. Se já tiver uma malha própria, use as mesmas referências.", "Compare duas Parts com materiais nativos em escalas diferentes. Numa malha própria, verifique também a continuidade das coordenadas de textura.", "Trave a câmera e mude o campo de visão. Compare quanto da porta ocupa a tela.", "Afaste a câmera e retire detalhes que já não alteram a silhueta. Volte à distância de interação.", "Compare duas versões na mesma câmera e luz. Registre tempo de quadro e confirme que a porta ainda abre pelo pivô correto."]]
const workshops={"26": ["Uma função pode recusar o golpe antes da conta.", "0 e 7. O segundo golpe absorve três pontos."], "30": ["A função recebe números e não altera o personagem.", "O primeiro caso dá 0 e o segundo mantém 5."], "36": ["Cada agendamento guarda o número da rodada em que nasceu.", "A segunda rodada invalida o primeiro aviso. Só aparece 2."], "41": ["Quando um item sai, o vizinho ocupa seu lugar. Percorra em ordem inversa.", "Resta apenas corda."], "47": ["Coloque um ponto de interrupção na segunda linha.", "Antes da subtração há 5 unidades. Depois há 2."], "49": ["Script Loja, ao lado do ModuleScript Arsenal mostrado acima. Expanda ServerScriptService no Explorer para conferir a posição.", "O servidor imprime 40. Se não localizar Arsenal, verifique nome, classe e nível na hierarquia."], "50": ["Use o mesmo Arsenal da aula anterior e acrescente um print no topo do módulo. No Script Loja, rode estas duas consultas.", "O print do módulo aparece uma vez e as duas referências são iguais."], "55": ["Conte as leituras até encontrar um jogador.", "Uma visita encontra Ana. Para localizar Caio são três."], "56": ["Conte operações em vez de confiar num cronômetro para entradas pequenas.", "32 e 64 visitas simples. Comparar todos com todos custa 1024 e 4096."], "57": ["Separe a ordem da inscrição da consulta de presença.", "Ana, Bia. A segunda inscrição de Ana é ignorada."], "58": ["As duas estruturas começam com a mesma ordem. Retirar da frente desloca os itens restantes.", "A fila chama Ana e a pilha retira Caio. Em filas grandes, avance um índice de leitura."], "59": ["A cada comparação, o intervalo perde a metade que não pode conter o alvo.", "5 produz nil. Troque o alvo por 8 e confira a posição 3."], "61": ["Cada chave é uma sala. A lista indica as saídas diretas.", "B é vizinha de A. C exige passar por B."], "63": ["O caso sem próxima sala impede outra chamada. A marca evita recursão infinita.", "O ciclo A, B, C encerra após três visitas."], "65": ["O índice avança pela fila. Registre a distância antes de colocar cada vizinha no fim.", "D aparece com distância 2. Desligue B de D e rode de novo para obter 3."], "66": ["Mantenha separado quem está no caminho atual e quem já terminou.", "O ciclo devolve true. Retire a saída de C e obtenha false."], "72": ["Faça o slot recusar substituição silenciosa.", "A segunda tentativa falha e o capacete permanece equipado."], "74": ["Crie uma Part chamada Sala dentro de ServerStorage. Coloque o exemplo em ServerScriptService.", "A cópia aparece em Workspace. O modelo original permanece em ServerStorage."], "82": ["Marque uma peça com a tag Porta antes de iniciar. Adicione a mesma tag a outra no servidor durante a execução.", "Uma mensagem para a peça existente e outra para a nova."], "86": ["Compare dois ritmos sobre o mesmo segundo simulado.", "As duas distâncias ficam próximas de 6. Pequenas diferenças de arredondamento são normais."], "91": ["A tabela diz qual transição é permitida a partir de cada estado.", "Resultado é recusado no início. Depois de Jogo, é permitido."], "98": ["Use dois pontos fixos antes de ligar o cálculo à torre.", "A distância é 5. Se os pontos coincidirem, nenhuma direção é calculada."], "104": ["O eixo local de frente aponta para Z negativo. Gire a base antes de deslocar.", "O marcador fica a dois studs da origem da base."], "110": ["Crie uma Part solta chamada Bola em Workspace e deixe espaço acima dela.", "O impulso vertical necessário é a massa do conjunto multiplicada pela variação desejada de velocidade vertical."], "116": ["Aponte de cima para a Baseplate e afaste outras peças dessa coluna.", "O Output mostra o primeiro objeto atingido ou a mensagem de ausência."], "121": ["Em um Script de ServerScriptService, rode uma sessão com dois clientes.", "No servidor, cada entrada traz o ID e o nome do jogador. Compare com a visão local de cada cliente."], "137": ["Use uma tabela por jogador no servidor. Aqui a tabela representa uma única pessoa na rodada.", "Duas tentativas de resgatar o mesmo baú concedem só 10 moedas."], "141": ["Simule a entrega fora de ordem sem depender da qualidade da conexão.", "O estado não volta de 9 para 8."], "145": ["Coloque este LocalScript em StarterPlayerScripts. Reinicie o personagem pelo menu durante a sessão.", "O mesmo jogador recebe um novo modelo a cada vida."], "157": ["LocalScript em StarterPlayerScripts. Clique no botão e repita a ação com outra forma de entrada.", "O próprio texto informa o estado, mesmo sem mudança de cor."], "168": ["Coloque uma Part fixa chamada Alvo em Workspace. Crie um efeito curto, sem ativo externo.", "O emissor deve desaparecer do Explorer depois de dois segundos."], "172": ["Percorra todas as possibilidades antes de sortear. Isso separa os limites da faixa da aleatoriedade.", "Sete comuns, dois raros e um épico."], "176": ["Receba o tempo como argumento para reproduzir o limite da recarga.", "Aceita em 2, recusa em 4,9 e aceita em 5."], "182": ["Mude uma entrada por vez e imprima o estado antes de ligar o movimento do NPC.", "Patrulha, Perseguição e Busca."], "184": ["Em uma lista numerada a partir de 1, o pai fica na metade inteira do índice. Compare a raiz depois de cada inserção e remoção.", "Saída em ordem 1, 2, 5, 7. A lista interna inteira não precisa estar ordenada."], "185": ["A lista aberta usa uma busca linear para deixar visível a prioridade. O custo conhecido soma os pesos. A estimativa só orienta a escolha. Use pesos não negativos.", "As duas chamadas encontram custo 2. Retire as duas arestas até B e confirme nil. Depois substitua a busca linear por um heap de pares custo e sala."], "189": ["Verifique todos os ingredientes antes de alterar o estoque.", "A primeira tentativa preserva o ferro. Com madeira a receita consome os dois ingredientes."], "193": ["Use apenas perfis fictícios. Mude o nome de exibição e carregue o mesmo identificador.", "As duas consultas recuperam a mesma espada."], "196": ["Faça o adaptador devolver erro uma vez sem tocar no perfil. Antes de continuar, repita com uma chave ausente.", "A primeira leitura falha. A segunda encontra 10. Uma resposta nil com sucesso indica ausência."], "197": ["Modelo em memória. Cada operação lê o valor no momento de gravar. Repetir um ID não reaplica o crédito.", "10 + 2 + 3 dá 15. A repetição do segundo pedido mantém 15."], "198": ["Laboratório opcional com armazenamento real. Use exclusivamente uma experiência privada de desenvolvimento separada, publicada por você, sem dados reais e com acesso do Studio aos serviços de API. Sem esse ambiente, use a simulação da 197. No servidor, monte dois Scripts com a mesma chave de estudo inédita. No segundo, troque A e 2 por B e 3. Desative ambos após o ensaio.", "Na última atualização bem-sucedida o saldo chega a 15. Reabra e repita os mesmos IDs. Eles preservam 15. Uma falha de chamada não autoriza gravar zeros. A transformação pode ser reexecutada e não deve esperar nem entregar itens fora dela."], "199": ["Use uma falha transitória fictícia. Conte o total de chamadas antes de adaptar à gravação da 198.", "Há duas pausas e a terceira tentativa termina. Em produção, classifique o erro e confira o orçamento antes de repetir."], "200": ["Em uma sessão de estudo, abra o Output do servidor e encerre com Stop. Esta simulação só registra o que seria salvo.", "Veja os dois IDs. No seu adaptador, limite o tempo, coordene com a saída do jogador e salve também durante a sessão."], "201": ["Simule a perda de uma sessão pela troca de geração. Na persistência real, confira a geração dentro da atualização atômica.", "O perfil aceita a geração 2 e rejeita o retorno da 1."], "202": ["Migre uma cópia fictícia. A versão indica se a conversão já aconteceu.", "Duas chamadas preservam uma única espada."], "206": ["Simule o prazo de uma vaga de fila com tempo injetado.", "A vaga pertence ao jogador no segundo 19 e expira no 20."], "215": ["Use uma resposta local antes de qualquer integração externa.", "Um preço inválido preserva o último catálogo válido."], "217": ["Uma tabela representa a ocupação da grade. O primeiro pedido reserva a célula.", "A segunda tentativa não altera o dono."], "224": ["Passe o relógio como função. Um relógio falso permite reproduzir o limite sem esperar.", "Em 4 a recarga continua. Em 5 acaba."], "233": ["Verifique todas as combinações pequenas antes de ampliar a amostra.", "Ao remover o limite inferior, o primeiro caso inválido interrompe o Script."], "240": ["Na cópia de trabalho, introduza primeiro uma falha trocando o limite por 5. Abra a análise do Script, rode e volte ao limite zero. Compare as duas saídas.", "A versão incorreta falha na segunda verificação. A corrigida mostra “Verificações concluídas”."], "250": ["Divida o eixo em células de largura 10. Observe como a fronteira separa dois vizinhos próximos.", "Os índices para 9 e 10 são 0 e 1. Consulte também a célula vizinha."], "258": ["Simule a leitura antiga sobre uma cópia com versão mais recente.", "O leitor interrompe a operação sem substituir o saldo."], "260": ["Use contagens fictícias. Separe conversão da loja de conversão de toda a sessão.", "50% entre visitantes da loja, 40% entre todos."], "292": ["Grave uma contagem fictícia em quatro bytes. O primeiro deslocamento começa em zero.", "A leitura devolve 300 sem truncar para um byte."], "295": ["Separe a sequência do terreno da sequência de decoração.", "Uma árvore a mais não muda a segunda altura."], "301": ["Dê à fuga prioridade em caso de empate.", "A decisão é previsível em três situações."], "309": ["O resto da divisão reutiliza quatro posições sem crescer a tabela.", "A entrada 5 ocupa o lugar da 1. Leia a partir da posição mais antiga, que agora é a 2."], "313": ["Antes de criar um plugin, marque portas de estudo com o atributo Porta igual a true. Este Script só lista os alvos.", "Apenas as portas marcadas com o nome padrão aparecem. Renomeie uma peça e repita."], "321": ["LocalScript em StarterPlayerScripts. Transforme o estado em uma legenda sem alterar o inventário.", "As três entradas produzem três legendas. Aplique a função ao botão da aula 157."], "328": ["Simule recibos fictícios em memória. Este exemplo não realiza transações. Em produção, a concessão e a identificação do recibo precisam sobreviver ao reinício.", "A repetição de r1 não duplica o prêmio."]}
const projectBench=[
'Passe o acionamento para uma segunda placa sem alterar a função de abertura. A anterior fica inativa e a nova abre uma única vez.',
'Na torre, coloque dois pedidos na fila da forja. Remova o primeiro sem inverter os demais. Com três fragmentos, fabrique uma proteção. No reinício, mochila e pisos voltam ao estado inicial.',
'Compare uma busca pelo último item em 100 e 10 mil registros do próprio projeto. Registre visitas, custo de preparação e a razão da escolha.',
'Gere, destrua e recrie a sala dez vezes. Acione a porta uma vez. Exija um único efeito e confira a quantidade de objetos.',
'Mantenha a mesma mira em 30 e 60 passos por segundo. Registre distância, direção e margem de erro em ambos os casos.',
'Dois clientes disputam o mesmo objetivo. Repita o último pedido e interrompa uma conexão. Mostre que a pontuação do servidor não duplica e que a interface se recupera.',
'Complete o ciclo sem mouse. Repita após renascer, com texto longo e efeitos reduzidos. Registre quais dispositivos realmente conseguiu verificar.',
'Adicione um item e um objetivo por configuração. Mostre também uma mudança que exigiu código e explique essa diferença.',
'Recupere uma versão antiga em uma cópia. Repita a migração, simule falha na leitura e confirme os IDs dos itens. O perfil válido continua intacto.',
'Entregue a outra pessoa uma cópia e instruções para alterar uma regra e voltar à anterior. Se ensaiar sozinho, marque a revisão externa como pendente.',
'Compare o mesmo cenário e carga antes e depois. Mostre o p95, a memória e o efeito sobre a jogabilidade. Demonstre a reversão.',
'Demonstre uma partida completa, uma falha recuperada e a mudança solicitada após a versão de referência. Identifique a contribuição da trilha e uma limitação real.'
]
projectBench.forEach((v,i)=>phases[i].proof=v)
mods[2].goal='Decidir se o cofre abre, recusa a senha ou bloqueia após três erros simulados.'
modTasks[2].goal='Simule quantos erros já ocorreram. Com três ou mais erros, nem a senha correta abre o cofre. Abaixo desse limite, mostre se a senha abre ou falha. O contador ainda não acumula tentativas entre partidas.'
modTasks[3].goal='Reutilize Porta e Placa da aula 19. Um único Script na placa deve abrir a porta uma vez por partida quando o personagem tocar nela.'
modTasks[47].goal='Salve o candidato da aula 282 antes de revelar o pedido. Compare as duas versões e documente a recuperação.'
const changes={
  128:'Monte o cliente abaixo e use o servidor da aula 127. Confirme a ordem entre o clique, a espera e a atualização. Depois atrase uma resposta em uma sessão de estudo.',
  240:'Reproduza uma falha em uma cópia. Use a análise de scripts do Studio, rode as verificações e restaure a regra anterior. Como extensão, automatize a mesma sequência na ferramenta da equipe.',
  265:'Escolha a trilha que resolve uma necessidade do seu jogo. Defina o público, a duração da partida e uma ação que deseja observar. Você fará as seis aulas da trilha depois do protótipo da aula 270.',
  270:'Salve um protótipo em blocos. Registre o comportamento que já funciona e o recurso que a especialização vai acrescentar. Volte à aula 271 ao concluir a trilha.',
  271:'Abra o protótipo da aula 270. Integre o recurso construído na especialização. Repita o percurso antes de acrescentar detalhes e confira se a ação central continua acessível.',
  282:'Guarde uma cópia local identificada como Referência. Registre versão, sessão completa, uma falha controlada e sua recuperação. Deixe essa cópia intacta e trabalhe em outra.',
  312:'No Studio, compare uma travessia com dois clientes, registre a divergência e a correção. Como extensão, confira a compatibilidade dos recursos de autoridade do motor na documentação.',
  318:'Execute a ferramenta numa cópia do protótipo. Demonstre o cancelamento e a reversão. Registre as permissões necessárias e a versão usada.',
  331:'Construa uma porta com Parts no Studio. Use a borda como dobradiça e compare a rotação com o pivô central.',
  332:'Copie a porta para outro trecho da cena e verifique escala, orientação e encaixe. A importação de uma malha própria é opcional.',
  333:'Compare materiais do Studio sob a mesma luz. Se já tiver uma malha própria, verifique também a continuidade da textura.'
}
for(const [id,value] of Object.entries(changes)) modTasks[mid(id-1)].units[(id-1)%6][1]=value
const linksToPractice={49:7,50:49,58:39,59:42,61:43,64:61,65:58,66:63,82:81,90:36,96:91,102:98,120:116,127:121,128:127,129:128,130:128,131:128,132:128,137:127,144:141,162:157,183:65,184:59,185:184,186:185,193:43,196:193,197:196,198:197,199:198,200:199,201:197,202:193,203:197,204:202,210:206,216:215,240:233,242:241,246:242,264:242,271:270,279:242,282:271,283:282,288:282,312:128,318:313,324:157,330:328,336:331}
const rubric=[
['Arquitetura','Mude uma regra de um módulo sem copiar a regra em outros scripts. Explique entradas e saídas.'],
['Jogabilidade','Outra pessoa conclui uma sessão e entende os avisos de espera e erro sem ajuda.'],
['Multiplayer','Mostre dois clientes e uma ação repetida. O servidor mantém o resultado correto.'],
['Dados','Interrompa uma gravação de estudo e recupere o inventário. Compare itens e quantidades.'],
['Desempenho','Reproduza um problema e compare o mesmo cenário após a correção.'],
['Manutenção','Outra pessoa usa suas instruções para mudar e reverter uma regra.'],
['Adaptação','Mostre a versão de referência e a alteração inédita. Repita um fluxo que já funcionava.']
]
let journal={}
try{journal=JSON.parse(localStorage.getItem('campus.practice.v1')||'{}')||{}}catch{}
function writeNote(k,v){
 journal[k]=v
 try{localStorage.setItem('campus.practice.v1',JSON.stringify(journal))}
 catch{if($('live5'))say5('Sem armazenamento. Anotações disponíveis apenas nesta sessão.');if($('note'))$('note').textContent='As anotações não foram salvas no navegador.'}
}
function noteField(k,label){
 return '<label>'+label+'<textarea rows="2" maxlength="1600" data-input="note" data-note="'+k+'">'+escapeLuau(journal[k]||'')+'</textarea></label>'
}
function rating(k){
 return '<select aria-label="Nível de autonomia" data-change="note" data-note="'+k+'">'+['Ainda não demonstrei','Com roteiro','Sem roteiro','Adaptei a outro caso'].map((x,i)=>'<option value="'+i+'" '+(journal[k]==i?'selected':'')+'>'+x+'</option>').join('')+'</select>'
}
function logbook(id){
 const k='work'+id, perf=[241,242,246,252,264,268,279,282].includes(id)
 return '<details class="record"><summary>'+(perf?'Registrar medições':'Registrar minha entrega')+'</summary><p>Opcional. As notas ficam neste navegador. A conclusão da aula é separada da autoavaliação.</p>'+
 (perf?noteField(k+'a','Versão, dispositivo, cena, carga e limite definido antes da medição')+noteField(k+'b','Mediana, p95, memória e resultado antes e depois')+noteField(k+'c','O que manter ou reverter e por quê'):noteField(k+'a','Como reproduzir no Studio')+noteField(k+'b','O que esperava, o que aconteceu e como corrigi'))+
 '<label>Como fiz'+rating(k+'r')+'</label></details>'
}
function portfolio(){
 const count=rubric.filter((_,i)=>Number(journal['r'+i])>=2&&journal['proof'+i]?.trim()).length
 return '<details class="record"><summary>Revisar meu portfólio</summary><p>Autoavaliação local. Conte uma competência quando conseguir demonstrá-la sem roteiro e registrar onde verificar o resultado. Uma revisão por outra pessoa continua necessária para avaliar colaboração.</p><p id="tally" aria-live="polite">'+count+' de 7 competências com evidência declarada</p>'+rubric.map(([title,desc],i)=>'<fieldset><legend>'+title+'</legend><p>'+desc+'</p>'+rating('r'+i)+noteField('proof'+i,'Versão, evidência e resultado')+'</fieldset>').join('')+'</details>'
}
document.addEventListener('input',refreshTally)
document.addEventListener('change',refreshTally)
function refreshTally(){if($('tally'))$('tally').textContent=rubric.filter((_,i)=>Number(journal['r'+i])>=2&&journal['proof'+i]?.trim()).length+' de 7 competências com evidência declarada'}
function para(t){return '<p>'+escapeLuau(t)+'</p>'}
function outcome(t){return '<p class="result5">'+escapeLuau(t)+'</p>'}
function revealRequest(){
 writeNote('frozen',true)
 if(!journal.variant)writeNote('variant',String(1+Math.floor(Math.random()*3)))
 renderFive(step5,true)
}
function briefFor(id){
 if(id<283||id>288)return ''
 if(!journal.frozen)return '<div class="record"><p>Antes de abrir o pedido, salve a versão de referência da <a class="link" href="#/aula/282">aula 282</a>. A nova regra será mantida ao voltar.</p><button class="chip" data-click="revealRequest14">Guardei a versão. Ver pedido</button></div>'
 return outcome('Pedido da equipe — '+['','Transforme uma vantagem pessoal em recurso coletivo que expire no final da rodada. Quem entrar depois também recebe o efeito.','Compartilhe um recurso entre aliados até o fim da rodada. Ao trocar de equipe, o jogador perde imediatamente o acesso anterior.','Converta um bônus pessoal em uma carga coletiva por rodada. Dois aliados podem pedi-la ao mesmo tempo, mas só o primeiro consome a carga.'][journal.variant||1])
}
function trailPicker(){
 return '<div class="record">'+selectElective().replace('choose8','pickTrail')+'</div>'
}
function pickTrail(id){
 elective=id;save();renderFive(step5)
 document.querySelector('.record select.track')?.focus({preventScroll:true})
 say5(id<0?'Seleção removida.':'Trilha selecionada. '+mods[id].title)
}
function finalTask(id){
 const n=id-1,m=mods[mid(n)],task=modTasks[m.id]
 let html=''
 if(id%6===0)html+='<h2>'+escapeLuau(task.name)+'</h2>'+para(task.goal)
 if(id%24===0&&id<=288){
   const [name,goal]=phaseTasks[m.f]
   html+='<h2>Projeto da fase · '+escapeLuau(name)+'</h2>'+para(goal)+outcome(projectBench[m.f])
 }
 if(id>=289&&id%6===0)html+=para('Aplique o recurso ao protótipo da aula 270. Compare uma partida com e sem ele antes de voltar à aula 271.')
 if(id%6===0||[241,242,268,279].includes(id))html+=logbook(id)
 if([264,282,288].includes(id))html+=portfolio()
 return html
}
function firstPractice(n){
 const id=n+1,box=document.createElement('div')
 box.innerHTML=guide(n)
 for(const b of box.querySelectorAll('.exampleCode'))b.outerHTML=example(...b.querySelector('code').textContent.split('\n'))
 for(const b of box.querySelectorAll('.expected')){b.querySelector('b')?.remove();b.className='result5'}
 let elements=Array.from(box.children).filter(b=>!b.matches('details,.brief'))
 const section=(a,b)=>elements.slice(a,b).filter(x=>x.tagName!=='H2').map(x=>x.outerHTML).join('')
 const prompts=['Use o Script Loja em ServerScriptService. Uma etiqueta de preço chegou como texto.','No Script Loja, descubra em qual linha o preço passa a existir.','Cada execução começa com um número de erros escolhido por você.','No Script Cofre, mude uma variável por execução.','Use o Cofre para combinar senha e chave reserva.','Use a mesma entrada do Cofre para comparar texto vazio e valor ausente.','Monte as combinações do Cofre antes de mudar a regra.','Faça uma cópia do Script Cofre para investigar o erro.','Mantenha esta montagem até a aula 24.','Continue no Script da Placa da aula 19.','Continue com a mesma Porta e a mesma Placa.','No Script da Placa, acompanhe os contatos pelo Output.','Mantenha a Placa criada na aula 19.','Na montagem da aula 19, confirme que existe uma única Porta e uma única Placa.']
 const variations=['Altere a etiqueta para "42". O recibo deve mostrar o preço convertido. Trocar por "abc" deve produzir nil.','Sem copiar o exemplo, faça um recibo para um escudo de 18 moedas. Comece com 50. O saldo deve terminar em 32.','Comece com 2 erros anteriores. Rode novamente com 3. O bloqueio começa no limite.','Com três erros e a senha correta, o bloqueio ainda vence.','A chave reserva pode abrir um cofre bloqueado? Registre a regra e compare as duas decisões.','Compare uma entrada vazia com um único espaço. Explique por que o segundo texto não está vazio.','Escolha a combinação que melhor expõe uma troca indevida entre and e or.','Reconstrua a regra sem consultar a solução. Use acerto, erro, bloqueio e entrada inválida.','Feche e abra a porta alterando apenas a chamada da função.','Use a mesma função em uma segunda peça e mantenha a original intacta.','Guarde a função sem chamar. A porta só deve mudar quando você executar a ação.','Desconecte o evento com o jogo parado, rode novamente e observe o que deixou de acontecer.','Faça um bloco e um personagem tocarem a placa. Só o personagem deve disparar a abertura.','Crie uma segunda placa sem duplicar o Script. Faça só ela abrir a mesma porta. Ao pisar duas vezes, procure uma única mensagem de abertura.']
 const setup=para(prompts[n-10])+section(0,id>=23?1:2)
 let build=elements.find(x=>x.matches('.snippet5'))?.outerHTML||''
 let test=section(2,6).replace(build,''),apply=section(6)
 if(id===23){build=section(1,5);test=section(5,10);apply=section(10)+box.querySelector('details').outerHTML}
 if(id===24){build=para('Reutilize o Script da Placa. Deixe Porta diretamente em Workspace. Confira como a variável aberta impede uma segunda ativação.')+build;test=section(4,6);apply=section(6)+box.querySelector('details').outerHTML}
 const tip=elements.find(x=>x.matches('.result5'))?.textContent||prompts[n-10]
 return [
 ['Preparação',nameOf(n),setup,'Onde quero chegar?',para(mods[mid(n)].less[n%6])],
 ['Montagem',id===24?'Guarde o estado entre contatos':'Escreva no Studio',para(id===23?'Observe o contato antes de filtrar o personagem.':'Com a simulação parada, use o Script desta aula. Rode com Play e acompanhe o Output.')+build,'Qual resultado procurar?',para(tip)],
 ['Experimento',id===23?'Filtre o contato':'Mude uma condição',test,'Como isolar a diferença?',para('Pare a simulação. Restaure a versão que funcionava e repita mudando apenas o valor em questão.')],
 ['Aplicação',id%6===0?'Seu projeto':'Agora faça sozinho',apply+outcome(variations[n-10])+finalTask(id),'Uma pista',para(id===24?'Mova o único Script para a nova placa. O evento acompanha script.Parent.':'Retome a montagem da etapa 2 só depois de tentar. Compare o primeiro ponto em que os resultados divergem.')]
 ]
}
const workbench=[
'Crie um Script Dano em ServerScriptService. Use números no Output antes de alterar a vida de um personagem.',
'Monte cinco Parts fixas chamadas Piso1 a Piso5 diretamente em Workspace. Experimente a contagem no servidor antes de mover as peças.',
'Use um Script Mochila no servidor e uma lista local. Observe a ordem antes de ligar a coleta às peças da torre.',
'Em um Script Forja, mantenha separados o catálogo de receitas e as quantidades da mochila. Simule primeiro com uma receita.',
'Use ServerScriptService para o código do servidor. Um Script inicia a execução. Um ModuleScript fornece funções ou dados quando o Script usa require.',
'Use nomes fictícios no Script Fila. Mostre a ordem no Output antes de ligar jogadores reais à arena.',
'Desenhe cinco salas com blocos no Studio. Use letras como nomes. No Script Mapa, registre quais salas se ligam.',
'Use um ModuleScript Equipamentos e um Script para chamar suas funções. Experimente trechos isolados primeiro em um Script de estudo.',
'Mantenha o modelo de sala em ServerStorage. Gere uma cópia em Workspace por um Script do servidor.',
'Monte duas portas fixas e um controlador em ServerScriptService. Use o Explorer para comparar configuração e estado.',
'Faça a primeira contagem no Output. Ligue o contador a uma Part fixa e use uma mudança de cor no lugar da explosão.',
'No controlador de rodadas, comece com Espera, Jogo e Resultado. Separe as regras da contagem visual.',
'Coloque Torre e Alvo em Workspace como Parts fixas. Compare a conta no servidor com a distância na cena.',
'Marque a frente de uma plataforma com uma peça de outra cor. Compare posição local e posição no mundo.',
'Monte o canhão longe do ponto de nascimento. Mantenha a base fixa e o projétil solto.',
'Em Workspace, posicione duas paredes e um alvo. Registre no servidor a origem, a direção e o primeiro contato.',
'Use o modo Servidor e Clientes do Studio com dois jogadores. Compare o Output do servidor com o de cada cliente.',
'Monte a porta cooperativa das aulas 127 e 128. O servidor mantém o total e cada cliente apresenta a resposta.',
'Use um baú de estudo sem recompensas reais. Reaproveite o fluxo de pedido e resposta da porta cooperativa.',
'Use duas equipes e uma bandeira. O servidor registra o dono e a revisão. Um painel local representa a última revisão aceita.',
'Use um personagem de teste e uma ferramenta em StarterPack. Acompanhe no Explorer a troca do modelo ao renascer.',
'Inicie com um LocalScript em StarterPlayerScripts. Registre a intenção antes de ligar o comando ao movimento.',
'Monte um ScreenGui em StarterGui ou crie-o pelo LocalScript da aula 157. Use três itens de estudo.',
'Escolha uma ação curta do avatar. Use efeitos nativos ou recursos próprios. Mantenha o efeito visual separado da decisão do servidor.',
'No servidor, simule sorteios com recompensas fictícias. Guarde os parâmetros antes de mudar os pesos.',
'Use um alvo imóvel e um relógio controlável. Compare cada golpe aceito pelo servidor com a resposta visual.',
'Reutilize o labirinto da aula 65. Adicione uma passagem bloqueável e registre apenas as mudanças de estado do guardião.',
'Use um perfil fictício, duas receitas e três missões. Registre o inventário antes e depois de cada ação.',
'Use um Script em ServerScriptService com perfis fictícios. Comece em memória. O exercício conectado da 198 é opcional e exige isolamento.',
'Trabalhe com cópias fictícias de perfis. Injete uma falha por vez e registre o último estado válido.',
'Modele dois servidores com tabelas separadas e um relógio controlável. Isso permite repetir falhas sem depender de sessões públicas.',
'Use respostas locais em um Script de estudo. Não coloque credenciais no projeto. A interface recebe somente os campos necessários.',
'Faça uma grade pequena com Parts em Workspace. Use identificadores de célula e saldo fictício para reproduzir disputas.',
'Guarde uma cópia do combate da aula 180. Repita o mesmo conjunto de golpes a cada alteração.',
'Use uma cópia do projeto. Separe o Script que verifica resultados do módulo que contém a regra.',
'Trabalhe com duas cópias locais identificadas. Faça primeiro a mudança e a reversão no Studio. Ferramentas da equipe são uma extensão.',
'Fixe câmera, quantidade de entidades e duração no Studio. Registre uma execução inicial antes de alterar a cena.',
'Duplique dois bairros com blocos simples. Percorra o mesmo caminho e compare informação local e estado do servidor.',
'Use uma cópia privada e inspecione no Studio o que estará disponível para o jogador. Não publique para fazer a prática.',
'Use um evento simulado no Studio. Registre contagens de ações fictícias sem dados identificáveis.',
'Crie um protótipo autoral no Studio. Defina o que o jogador pode fazer duas vezes numa única sessão.',
'Volte ao protótipo da aula 270 e incorpore uma entrega da sua trilha. Mantenha uma cópia anterior para comparação.',
'Guarde uma versão jogável e uma cópia de trabalho. Fixe os critérios de aprovação antes de medir.',
'Aplique a mudança na cópia de trabalho. Preserve o jogo da aula 282 para comparar a mesma partida.',
'Escolha uma regra repetida do protótipo. Faça uma versão simples de referência antes de otimizar.',
'Reserve uma área em branco no protótipo. Use blocos e uma semente conhecida para gerar salas.',
'Use a mesma arena para um chefe e um grupo de agentes. Conte decisões e atrasos por atualização.',
'Monte uma rampa e uma reta. Use dois clientes e o servidor para comparar a posição prevista com a confirmada.',
'Trabalhe sobre uma cópia do protótipo. Primeiro detecte problemas sem alterar objetos. Depois adapte a lógica a um plugin local.',
'Comece com o painel da aula 157. Monte uma galeria com os estados do mesmo componente em telas de tamanhos diferentes.',
'Use perfis, ofertas e recibos inteiramente fictícios. Mantenha todas as simulações no Studio.',
'Crie a cena com peças nativas e uma câmera fixa. Nenhuma importação é necessária para completar o projeto.'
]
const fieldCases={
 "49": [
  "Uma etiqueta para duas lojas",
  "Mude 40 para 25 no catálogo",
  "Loja e Quiosque passam a mostrar 25 porque consultam a mesma função."
 ],
 "50": [
  "O catálogo carregou de novo?",
  "Dois scripts do servidor pedem o mesmo Arsenal",
  "A inicialização ocorre uma vez. Se Arsenal também precisar da Loja, extraia a parte comum para um terceiro módulo."
 ],
 "51": [
  "Um preço com aspas",
  "Com --!strict, atribua \"40\" a um campo declarado number",
  "O editor aponta a atribuição. Converta na entrada e trate nil antes de usar o preço."
 ],
 "52": [
  "Uma espada sem descrição",
  "Declare descricao como string? e deixe o campo ausente",
  "O nome continua obrigatório. Mostre um texto padrão só quando faltar a descrição."
 ],
 "53": [
  "Uma compra recusada",
  "Separe os resultados por um campo ok com valores literais true e false",
  "Leia o motivo no ramo de falha e o saldo no de sucesso. Exporte o tipo para a Loja usar o mesmo contrato."
 ],
 "54": [
  "O tipo de um item novo",
  "Receba como unknown o valor 40 e depois o texto \"40\"",
  "Após verificar typeof, só o primeiro entra como número. Com any você perde esse aviso antecipado."
 ],
 "55": [
  "Onde a fila está gastando memória?",
  "Conte a visita a cada um de 12 nomes e depois copie os 12",
  "Ambas as operações percorrem a fila. A cópia ainda precisa de 12 posições extras."
 ],
 "56": [
  "Dobrar a arena",
  "Passe de 8 para 16 jogadores e compare cada jogador com todos, incluindo ele mesmo",
  "Os pares passam de 64 a 256. Um percurso simples passa de 8 a 16 e uma busca por metades ganha cerca de um passo."
 ],
 "57": [
  "Quem já está inscrito?",
  "Adicione Ana, Bia e Ana à lista e marque os mesmos nomes em um conjunto",
  "A lista preserva três chegadas. O conjunto tem duas chaves. Para manter ordem sem repetir, consulte o conjunto antes de inserir."
 ],
 "58": [
  "A quarta chegada",
  "Em três posições circulares, escreva Ana, Bia, Caio e Dani com substituição do mais antigo",
  "Dani ocupa a posição física de Ana. Bia é a próxima a sair. Avance o início ao sobrescrever."
 ],
 "59": [
  "A metade certa",
  "Busque 14 na lista 2, 5, 8, 14, 20",
  "O meio vale 8. Descarte também o próprio meio ao seguir à direita, ou o intervalo pode parar de diminuir."
 ],
 "60": [
  "Vale ordenar a fila?",
  "Imagine 30 comparações para preparar os dados e mais 3 por busca, contra 9 por busca direta",
  "Com cinco buscas há empate em 45. Na sexta, 48 vence 54. Use seus próprios números para decidir."
 ],
 "61": [
  "Toda chave abre a saída?",
  "Dê uma chave azul ao personagem e exija a vermelha na saída",
  "Ter alguma chave é insuficiente. Um único caso contrário derruba a afirmação universal."
 ],
 "62": [
  "Uma sala com duas entradas",
  "Ligue A a B e C, e B a C",
  "Marque C ao enfileirar. Ao sair de B, C já está marcada mesmo que ainda não tenha sido visitada."
 ],
 "63": [
  "Qual ramo vem primeiro?",
  "Na raiz A, visite B antes de C",
  "Para repetir essa ordem com pilha, empilhe C antes de B. Uma folha encerra a descida."
 ],
 "64": [
  "Uma passagem só de ida",
  "Registre B na lista de A e deixe vazia a lista de B",
  "A alcança B. Se a porta permitir volta, registre também A na lista de B."
 ],
 "65": [
  "Menos portas até o tesouro",
  "Compare A–B–D com A–C–E–D",
  "A busca em largura chega a D com duas arestas. Guarde o primeiro predecessor de cada sala para reconstruir o caminho."
 ],
 "66": [
  "Um atalho ou um ciclo?",
  "Compare A→B→C com A→C e depois adicione C→A",
  "Reencontrar C já encerrada é permitido. Voltar a A ainda na pilha ativa fecha um ciclo."
 ],
 "67": [
  "Uma caixa para cada tipo",
  "Use a mesma coleção genérica com números e com nomes",
  "Uma caixa de números recusa uma espada em texto. O parâmetro de tipo liga a entrada à saída."
 ],
 "68": [
  "Três recompensas distintas",
  "Passe um nome, uma quantidade e um booleano em uma função que repassa os argumentos",
  "Um pacote de tipos preserva ordem e tipos. Confira se o último retorno não foi perdido ao guardar só o primeiro."
 ],
 "69": [
  "Quem é o dono do golpe?",
  "Compare arma:usar() com arma.usar(arma)",
  "As duas chamadas entregam a arma como primeiro argumento. Com ponto sem o argumento, self fica sem o objeto."
 ],
 "70": [
  "Uma raridade herdada",
  "Defina comum nos padrões de __index e rara apenas na espada",
  "A chave própria vence. Ao removê-la com nil, a busca volta aos padrões."
 ],
 "71": [
  "Duas varinhas com três cargas",
  "Use a primeira varinha duas vezes",
  "Restam 1 e 3. Se ambas ficarem com 1, a carga está sendo compartilhada junto com a regra."
 ],
 "72": [
  "O último uso",
  "Gaste a única carga e tente usar o equipamento outra vez",
  "A primeira chamada termina em zero. A segunda recusa o uso e mantém zero. Essa condição deve valer depois de qualquer chamada."
 ],
 "73": [
  "Uma peça muda de endereço",
  "Mova Tesouro de Sala para Cofre",
  "O Parent muda. Uma variável que já guardava a peça continua apontando para a mesma Instance."
 ],
 "74": [
  "O que o jogador enxerga?",
  "Coloque o molde em ServerStorage e uma cópia em Workspace",
  "O cliente vê a cópia no cenário quando ela está replicada. Dados compartilhados em ReplicatedStorage também chegam ao cliente."
 ],
 "75": [
  "A origem da mensagem",
  "Inicie dois clientes e registre uma mensagem de inicialização por ambiente",
  "Espere um início no servidor e um em cada cliente. Confira a origem no Output antes de concluir que houve duplicação."
 ],
 "76": [
  "Molde intacto",
  "Crie três cópias da sala e destrua a segunda",
  "Duas continuam no cenário. Para gerar outra, clone o molde guardado e confira o Parent da nova cópia."
 ],
 "77": [
  "Uma porta atrasada",
  "Aguarde por dois segundos uma porta que só chega no terceiro",
  "Trate o retorno nil antes de acessar propriedades. Uma busca imediata com FindFirstChild também pode encontrar a porta depois."
 ],
 "78": [
  "O clone invisível",
  "Faça duas tentativas de Clone, com Archivable ligado e desligado no objeto raiz",
  "Na primeira, a cópia começa sem Parent. Na segunda, Clone pode devolver nil. Confira o retorno antes de posicionar."
 ],
 "79": [
  "Portas com ritmos próprios",
  "Use durações de 1 e 4 segundos em duas portas",
  "Um segundo depois, só a primeira deve fechar. Reveja a leitura do atributo se as duas usarem o último valor."
 ],
 "80": [
  "Uma mudança durante a partida",
  "Troque Duracao de 2 para 5 com o jogo rodando",
  "O sinal indica a mudança. Leia o valor atualizado com GetAttribute e decida se afeta esta abertura ou a próxima."
 ],
 "81": [
  "A porta recém-criada",
  "Marque duas portas antes de iniciar e uma terceira durante Play",
  "A consulta inicial encontra duas. O sinal de adição cobre a terceira. Registre cada referência uma vez."
 ],
 "82": [
  "Dois caminhos para o mesmo objeto",
  "Passe a mesma porta duas vezes pela função de registro",
  "Um toque produz uma ação. Use a própria peça como chave para reconhecer um registro já existente."
 ],
 "83": [
  "Uma porta aposentada",
  "Remova a tag, toque a porta e reaplique a tag",
  "Durante a remoção não há ação. Depois, apenas uma. Limpe a referência da conexão além de desconectá-la."
 ],
 "84": [
  "A primeira rodada",
  "Comece com três portas e registre o total na largada",
  "O total precisa ser três já na primeira rodada. Se começar em zero, reúna preparo e início em uma sequência explícita."
 ],
 "85": [
  "Um segundo fora do padrão",
  "Compare quatro intervalos de 0,25 s com dez de 0,1 s",
  "Ambos somam um segundo. Contar chamadas como se fossem segundos produz relógios diferentes."
 ],
 "86": [
  "A bomba perdeu um quadro",
  "Avance um cronômetro de 1 s com intervalos de 0,2, 0,5 e 0,3 s",
  "O saldo chega perto de zero. Encerre por prazo ou tolerância para evitar depender da igualdade exata entre decimais."
 ],
 "87": [
  "Quem roda primeiro?",
  "Marque o agendamento, uma tarefa adiada e outra com atraso de um segundo",
  "A tarefa adiada espera o próximo ciclo de retomada. O prazo de delay é um mínimo. Compare os horários observados."
 ],
 "88": [
  "Uma pausa no desarme",
  "Suspenda a corrotina depois de cortar o primeiro fio",
  "A segunda etapa só aparece após nova retomada. Confira o indicador de sucesso devolvido por resume antes de ler o resultado."
 ],
 "89": [
  "O mesmo fusível",
  "Dois jogadores leem disponível antes de qualquer um reservar",
  "Se ambos chegam ao prêmio, existe uma pausa entre conferir e reservar. Mova a reserva para antes dessa pausa."
 ],
 "90": [
  "Um alarme da rodada antiga",
  "Arme a bomba 7, cancele e arme a 8",
  "Quando chegar o aviso da 7, compare os IDs. Ignorá-lo deve preservar a bomba 8."
 ],
 "91": [
  "Atalhos proibidos",
  "Tente encerrar a rodada enquanto ela ainda aguarda jogadores",
  "Rejeite o evento sem mudar o estado. Depois compare com a sequência aguardar, jogar e encerrar."
 ],
 "92": [
  "Dois pedidos de término",
  "O relógio e a última eliminação encerram a mesma rodada",
  "O controlador aceita uma única mudança. Premiação e placar observam essa mudança uma vez."
 ],
 "93": [
  "Uma pergunta e dois avisos",
  "Consulte a contagem e avise som e placar sobre a largada",
  "A consulta devolve um número diretamente. Cada ouvinte do aviso reage por conta própria no mesmo ambiente."
 ],
 "94": [
  "O segundo decisivo",
  "Passe 1, 0 e −1 para a regra de encerramento",
  "A rodada ativa continua com 1 e termina com 0 ou menos. O cálculo precisa funcionar mesmo sem peças na cena."
 ],
 "95": [
  "Encontre a primeira divergência",
  "Compare dois registros desde a primeira entrada na arena",
  "Se ambos chegam à largada, investigue o primeiro evento diferente após ela. Use o ID da rodada para separar sessões."
 ],
 "96": [
  "Um evento a mais",
  "Acrescente um segundo início à sequência válida",
  "A máquina permanece em jogo. Verifique também se a quantidade de recompensas continua a mesma."
 ],
 "97": [
  "A altura da torre",
  "Leve o alvo de (2, 5, 3) para (2, 8, 3)",
  "Apenas Y aumentou. O alvo subiu três studs sem mudar a posição horizontal."
 ],
 "98": [
  "Um triângulo no mapa",
  "Da origem, mire em (3, 0, 4)",
  "A distância é 5. Divida cada componente por 5 para obter a direção unitária. Em Luau, os componentes ficam 0.6, 0 e 0.8."
 ],
 "99": [
  "Alvo sobre a torre",
  "Coloque a mira na mesma posição da base",
  "A distância é zero. Sem uma direção definida, preserve a última orientação válida."
 ],
 "100": [
  "Um quarto de volta",
  "Use raio 10 e ângulo de 90 graus no plano XZ",
  "Com X pelo cosseno e Z pelo seno, X fica perto de zero e Z perto de 10. Converta o ângulo com math.rad."
 ],
 "101": [
  "Um alvo de lado",
  "Compare direções unitárias à frente, de lado e atrás",
  "Os produtos escalares são 1, 0 e −1. Um cone frontal estreito só aceita a primeira."
 ],
 "102": [
  "O lado da mira",
  "Calcule o produto vetorial de X com Y e depois de Y com X",
  "O primeiro aponta para Z e o segundo para −Z. A ordem decide o sentido da normal."
 ],
 "103": [
  "A frente da plataforma",
  "Comece com uma peça sem rotação e examine LookVector",
  "A frente aponta para −Z. Girar em Y altera a frente mesmo sem mover o centro."
 ],
 "104": [
  "Ponto ou direção?",
  "Translade a plataforma dez studs sem girar",
  "O ponto local convertido ao mundo acompanha a translação. Uma direção convertida mantém os mesmos componentes."
 ],
 "105": [
  "Girou no lugar ou em órbita?",
  "Compare girar antes de avançar com avançar antes de girar",
  "A primeira sequência muda o rumo do deslocamento. Na segunda a plataforma gira já no destino."
 ],
 "106": [
  "A cabine anda de lado",
  "Mire o pivô para a chegada e compare LookVector com a frente desenhada",
  "Se o pivô acerta e a cabine não, alinhe a frente do modelo com o eixo local usado pela mira."
 ],
 "107": [
  "Metade do trajeto",
  "Passe de 0 a 10 com interpolação linear de fator 0,5",
  "O ponto médio é 5. Repetir metade do restante a cada quadro gera 5, 7,5 e 8,75, com aproximação gradual."
 ],
 "108": [
  "Um freio por segundo",
  "Comece a 10 studs por segundo e aplique aceleração −2 por três segundos",
  "A velocidade termina em 4. Se depender da quantidade de quadros, confira onde aplicou o intervalo de tempo."
 ],
 "109": [
  "A carga deslocada",
  "Prenda dois blocos iguais e dobre a massa do da direita",
  "O centro combinado se aproxima da direita. Confira se alguma peça foi marcada como sem massa."
 ],
 "110": [
  "Mesmo impulso, outra massa",
  "Compare projéteis de massas 2 e 4 sob impulso 8 na mesma direção",
  "As mudanças de velocidade são 4 e 2. Repita sem outras forças nessa direção e compare logo após o disparo."
 ],
 "111": [
  "Dois pontos de conexão",
  "Mova o Attachment de destino, mantendo a base imóvel",
  "O alvo da restrição muda. Se o projétil ficar preso, confira se a montagem inteira está ancorada."
 ],
 "112": [
  "Um detector atravessável",
  "Desligue CanCollide e mantenha CanQuery ligado",
  "Um raio ainda pode encontrar a peça. Para excluí-la da consulta, verifique também o filtro e CanQuery."
 ],
 "113": [
  "Parceiros de treino",
  "Faça o projétil ignorar avatares e colidir com o cenário",
  "O projétil atravessa o grupo dos personagens e para na parede. Verifique o grupo de cada peça."
 ],
 "114": [
  "Quem conta o gol?",
  "Com atribuição automática, a bola pode mudar de dono físico ao se aproximar de um jogador",
  "A regra de pontuação continua no servidor. O dono da simulação pode mudar sem ganhar permissão para conceder pontos."
 ],
 "115": [
  "Um inimigo atrás do vidro",
  "Deixe o alvo dentro da zona com uma barreira consultável entre ele e a torre",
  "A zona inclui o alvo. O raio encontra a barreira primeiro. Transparência visual não garante passagem do raio."
 ],
 "116": [
  "A primeira reflexão",
  "Dispare perpendicularmente a um espelho plano",
  "A direção refletida volta pela mesma linha. Subtraia da direção o dobro de sua projeção sobre a normal."
 ],
 "117": [
  "O canto da área",
  "Use uma caixa de largura 10 e alvo pequeno a 4 studs do centro em X e em Z",
  "O ponto cabe na caixa, mas fica a cerca de 5,66 studs do centro. Considere o tamanho das peças ao comparar consultas."
 ],
 "118": [
  "Um tiro rente ao obstáculo",
  "Passe a trajetória a meio stud da lateral da parede com projétil de raio 1",
  "A linha central pode passar livre enquanto o volume toca a parede. Comece a varredura fora do obstáculo."
 ],
 "119": [
  "Uma queda em câmera lenta",
  "Simule gravidade de 20 studs por segundo ao quadrado e velocidade vertical inicial zero",
  "Após um segundo a queda é 10 studs. Esse é o valor da simulação escolhida. Use a gravidade do cenário ao comparar com Play."
 ],
 "120": [
  "Dois espelhos de frente",
  "Defina orçamento de quatro segmentos e mire entre os espelhos",
  "A visualização para no quarto segmento mesmo com novas reflexões possíveis. Conte as consultas por disparo."
 ],
 "121": [
  "Quem escolhe o vencedor?",
  "Um cliente pede a troca de equipe e mostra a seleção provisória",
  "A equipe definitiva vem da decisão do servidor. Compare a informação nas duas janelas antes de liberar o nascimento."
 ],
 "122": [
  "Uma bandeira de outra cor",
  "Mude só a cor local da bandeira de um dos dois clientes",
  "O outro continua com a versão replicada pelo servidor. Compare a mesma instância em cada contexto."
 ],
 "123": [
  "Um placar, duas pessoas",
  "Ana marca dois pontos e Bia marca um pela mesma equipe",
  "O total da equipe vale 3. As linhas individuais mostram 2 e 1. Confira se cada registro usa o UserId correto."
 ],
 "124": [
  "O mesmo jogador voltou",
  "Reinicie apenas o avatar durante uma sessão",
  "A referência ao Player permanece. A referência ao Character muda e os ouvintes do personagem anterior precisam ser revistos."
 ],
 "125": [
  "Uma bola fora do tempo",
  "Atravesse a linha após encerrar a rodada",
  "A bola pode continuar se movendo. O placar não aumenta porque a janela de pontuação terminou."
 ],
 "126": [
  "O terceiro ponto de vista",
  "Observe dois avatares nos clientes e no servidor",
  "Cada cliente tem seu próprio LocalPlayer. No servidor, consulte a lista de jogadores para contar os dois."
 ],
 "127": [
  "Duas confirmações iguais",
  "Ana envia a mesma confirmação duas vezes antes da chegada de Bia",
  "A contagem continua em uma pessoa. Identifique quem confirmou pela sessão do jogador no servidor."
 ],
 "128": [
  "Chegou a resposta errada",
  "O pedido 7 demora e o jogador já está aguardando o pedido 8",
  "Uma resposta do pedido 7 não deve liberar o botão do 8. Compare o identificador antes de encerrar a espera."
 ],
 "129": [
  "A faísca perdida",
  "Desative o aviso visual de uma confirmação sem desligar a atualização da contagem",
  "Nesta aula, confira apenas a resposta do botão. A abertura com dois votos será implementada na aula 132. A informação indispensável chega pelo caminho confiável."
 ],
 "130": [
  "Um número que veio como texto",
  "O contrato exige o número inteiro 1. Receba em teste o texto \"1\"",
  "A entrada deve ser recusada antes de qualquer conversão. Confira o tipo recebido e o intervalo permitido."
 ],
 "131": [
  "A primeira mensagem era antiga",
  "Bia recebe o estado completo da versão 5 e depois uma atualização da versão 4",
  "A interface mantém a versão 5. Se faltar uma atualização indispensável, peça de novo o estado completo."
 ],
 "132": [
  "A porta depois da espera",
  "A confirmação foi registrada, mas o jogador deixou de receber o aviso final",
  "Consulte o estado do servidor antes de repetir a ação. A porta deve abrir apenas quando houver duas pessoas distintas."
 ],
 "133": [
  "O preço do baú",
  "O botão identifica o baú de madeira e o catálogo associa cinco moedas a ele",
  "O servidor calcula cinco consultando o catálogo. A interface só precisa conhecer o identificador e o resultado."
 ],
 "134": [
  "Um passo além",
  "Use distância máxima inclusiva de 8 studs e posições a 8 e 8,1",
  "A primeira passa pelo critério de distância. A segunda falha. Confirme as demais condições separadamente."
 ],
 "135": [
  "Quantidade fracionária",
  "Compare 1, 1,5 e 101 para uma pilha de até cem unidades inteiras",
  "Só 1 é válido. Verificar apenas o intervalo ainda aceitaria a fração."
 ],
 "136": [
  "Dois jogadores no mesmo segundo",
  "Ana usa o baú duas vezes e Bia faz a primeira tentativa",
  "A espera de Ana não bloqueia Bia. Use um registro por jogador e operação para a frequência."
 ],
 "137": [
  "Um recibo repetido",
  "Reenvie o mesmo identificador de concessão depois de contabilizar o prêmio",
  "O saldo permanece igual na segunda consulta. Guarde a conclusão junto com a mudança do saldo."
 ],
 "138": [
  "Por que recusou?",
  "Agrupe duas tentativas distantes e uma em recarga",
  "O relatório mostra longe 2 e recarga 1. Os contadores bastam para localizar a regra dominante."
 ],
 "139": [
  "A fila chegou invertida",
  "Envie atualizações juntas com atrasos de 100, 400 e 200 ms",
  "A ordem provável é 1, 3, 2. Uma mensagem tardia é diferente de uma que nunca chegou."
 ],
 "140": [
  "Bandeira adiantada",
  "Preveja posição 12 e receba confirmação 10",
  "A diferença é de dois studs. Corrija o estado de referência e suavize só a representação visual."
 ],
 "141": [
  "Placar voltando no tempo",
  "Receba versões completas 4, 6, 5 e 6",
  "A última versão aplicada continua sendo 6. Para alterações parciais que dependem de 5, recupere primeiro a lacuna."
 ],
 "142": [
  "Entrou depois da captura",
  "Um jogador chega quando a equipe azul já está com a bandeira",
  "A fotografia inicial mostra azul sem depender de receber de novo o evento de captura."
 ],
 "143": [
  "Duas mãos na bandeira",
  "Faça dois pedidos enquanto o dono está vazio",
  "A primeira decisão aceita pelo servidor define o dono. Os clientes devem convergir após receber a mesma versão."
 ],
 "144": [
  "Silêncio na arena",
  "Compare dez segundos sem mudanças com dez mudanças de posse",
  "Atualizações de posse acompanham as mudanças. A entrada de um novo jogador ainda precisa de um retrato inicial."
 ],
 "145": [
  "Um avatar em três partes",
  "Localize o Player, o Model do personagem e o Humanoid durante Play",
  "O Player representa a sessão. O Model reúne as peças e o Humanoid controla estados como a vida. Confira onde cada um está no Explorer."
 ],
 "146": [
  "Uma morte por vez",
  "Reinicie duas vezes após o primeiro nascimento",
  "Você deve observar três personagens criados. Se cada morte produz mensagens crescentes, examine conexões antigas."
 ],
 "147": [
  "Um chapéu para duas alturas",
  "Use o mesmo acessório em dois avatares de escalas diferentes",
  "O encaixe deve acompanhar a cabeça. Uma distância fixa ao chão depende da altura do avatar."
 ],
 "148": [
  "A próxima largada",
  "Troque a plataforma escolhida enquanto o jogador ainda está vivo",
  "A nova escolha vale para o reaparecimento. Se quiser deslocar o avatar atual, trate isso como outra ação."
 ],
 "149": [
  "Uma espada, um clique",
  "Equipe, guarde e equipe a mesma Tool três vezes",
  "Um clique ainda produz uma ativação. Se aparecerem três, a conexão ficou dentro do evento de equipar."
 ],
 "150": [
  "O golpe que errou",
  "Ative a espada longe do adversário",
  "O atacante pode ver o movimento, mas a vida do alvo permanece igual. Confira quem decidiu a distância."
 ],
 "151": [
  "Duas entradas para o mesmo dash",
  "Use uma tecla e depois o botão da tela",
  "As duas entradas passam pela mesma regra de recarga. Alternar controles não libera um segundo uso."
 ],
 "152": [
  "Dois ouvintes para o mesmo gesto",
  "Registre separadamente a leitura bruta e a ação reconhecida",
  "Você pode observar duas mensagens para um gesto. Somente uma delas deve executar o movimento."
 ],
 "153": [
  "O ícone mudou no meio da corrida",
  "Comece a recarga com teclado e assuma o controle pelo gamepad",
  "Mude a dica de entrada sem recriar o cronômetro. O instante de liberação continua igual."
 ],
 "154": [
  "Escrevendo em vez de correr",
  "Digite a letra do atalho dentro de uma caixa de texto",
  "A letra aparece no campo. Se o avatar também correr, confira o foco antes de processar o gesto."
 ],
 "155": [
  "Mira no centro",
  "Use metade da largura e metade da altura da área da câmera",
  "O raio central acompanha a frente da câmera. Multiplique sua direção pela distância que deseja consultar."
 ],
 "156": [
  "Uma parede atrás do avatar",
  "Ande de costas até a câmera ficar entre a parede e o personagem",
  "A câmera se aproxima do avatar antes de atravessar a parede. Suavize o retorno quando o espaço ficar livre."
 ],
 "157": [
  "A mochila inteira de uma vez",
  "Agrupe título, lista e botão de fechar sob um Frame",
  "Ocultar esse Frame esconde os três elementos. Um botão que permanece visível provavelmente é irmão do contêiner."
 ],
 "158": [
  "Na metade de qual tela?",
  "Use largura relativa de 50% em contêineres de 400 e 800 pixels",
  "O painel mede 200 e 400 pixels antes dos ajustes fixos. A escala usa o tamanho do contêiner pai."
 ],
 "159": [
  "O décimo item",
  "Mostre dez linhas em uma área com espaço para quatro",
  "Ao rolar até o fim, o último botão deve ficar inteiro e acionável. Confira a altura do conteúdo e a margem inferior."
 ],
 "160": [
  "Uma poção recusada",
  "O saldo visível é 3 e o servidor recusa o uso",
  "Ao terminar a espera, o saldo continua 3. Evite aplicar a redução no clique e outra vez na resposta."
 ],
 "161": [
  "Seleção sem cor",
  "Mostre Equipado em texto e percorra a mochila com o controle",
  "A seleção atual e o item equipado podem ser diferentes. Dê ao foco um contorno próprio."
 ],
 "162": [
  "Quando a frase cresce",
  "Compare 1 item com 22 itens e com a tradução mais longa",
  "A quantidade e o botão precisam continuar visíveis. Reserve espaço para o texto traduzido antes de cortar a frase."
 ],
 "163": [
  "A mesma dança duas vezes",
  "Reproduza, pare e reinicie a faixa no mesmo personagem",
  "O segundo início reutiliza a faixa. Depois de reaparecer, encontre o Animator do novo personagem."
 ],
 "164": [
  "O instante do impacto",
  "Coloque um marcador onde a lâmina cruza o alvo",
  "Se a velocidade dobrar, o marcador chega mais cedo. Um atraso fixo em segundos ficaria fora de sincronia."
 ],
 "165": [
  "O golpe silencioso",
  "Desative partículas e áudio antes de repetir um acerto válido",
  "O dano confirmado permanece igual. Os efeitos representam a decisão e podem ser desligados independentemente."
 ],
 "166": [
  "Perto e longe da fonte",
  "Compare o som ao lado do sino e na extremidade da praça",
  "A distância altera o som espacial. Se o volume ficar idêntico, confira o objeto que contém a fonte."
 ],
 "167": [
  "Um feixe ou um rastro?",
  "Mantenha os dois pontos parados antes de mover a espada",
  "O Beam já conecta os pontos. A Trail precisa do deslocamento para desenhar o caminho recente."
 ],
 "168": [
  "A arena depois do espetáculo",
  "Use a habilidade dez vezes e espere o último efeito terminar",
  "A quantidade de efeitos ativos volta à inicial. No modo reduzido, preserve um sinal legível da ação."
 ],
 "169": [
  "O que motiva outra tentativa?",
  "Abra o primeiro baú, receba uma chave e procure o segundo",
  "A consequência da primeira ação muda a próxima escolha. Se a chave não abrir nada, falta fechar o ciclo."
 ],
 "170": [
  "Vitória no último segundo",
  "Complete o objetivo no mesmo instante em que se esgota a última tentativa",
  "Defina qual condição vence. Uma única decisão deve impedir a exibição simultânea de vitória e derrota."
 ],
 "171": [
  "O mesmo saque duas vezes",
  "Inicie dois geradores com a mesma semente e consuma três sorteios em cada um",
  "As sequências coincidem se as chamadas forem iguais. Um sorteio extra para efeitos desloca os resultados seguintes."
 ],
 "172": [
  "Pesos em vez de porcentagens",
  "Use pesos 6, 3 e 1 para comum, raro e épico",
  "Em dez partes, uma é épica. Se remover o comum, a chance épica passa a uma em quatro entre as opções restantes."
 ],
 "173": [
  "Um prêmio que nunca aparece",
  "Dê 10 moedas em 25% das tentativas e zero nas outras",
  "O valor esperado é 2,5 e a variância é 18,75. A média pode ser um valor que nenhum baú entrega sozinho."
 ],
 "174": [
  "Dez mil aberturas",
  "Com chance de 25%, observe quantos prêmios saem em dez mil tentativas",
  "A referência é 2.500 prêmios. Repita com outras sementes antes de interpretar uma diferença pequena como defeito."
 ],
 "175": [
  "Uma regra, dois alcances",
  "Teste um alvo a 6 studs com armas de alcance 4 e 8",
  "Só a segunda alcança. Alterar a ficha de uma arma deve preservar a função compartilhada."
 ],
 "176": [
  "Energia suficiente, habilidade indisponível",
  "Tente atacar com energia cheia durante uma recarga ativa",
  "O ataque falha sem gastar energia. Valide todos os requisitos antes de descontar recursos."
 ],
 "177": [
  "A parede venceu",
  "Compare o mesmo alvo a 5 studs com e sem cobertura",
  "A distância é igual. A primeira peça atingida na linha de visão muda a decisão."
 ],
 "178": [
  "Defesa emprestada",
  "Aplique ataque 12 contra defesa 5 com bônus temporário de 2",
  "O dano vale 5 durante o bônus e 7 depois. Evite descontar o bônus duas vezes ao expirar."
 ],
 "179": [
  "Um golpe da vida anterior",
  "Reinicie o personagem durante a preparação do ataque",
  "A ação antiga perde a validade. Conferir apenas o Player é insuficiente porque a sessão continua a mesma."
 ],
 "180": [
  "Um único impacto",
  "Exiba o início do ataque localmente e aguarde a confirmação de dano",
  "O som de preparação pode tocar de imediato. O número de dano só aparece uma vez, depois da confirmação."
 ],
 "181": [
  "O último lugar visto",
  "O alvo vira à esquerda atrás da parede e segue escondido",
  "O guardião procura a última posição observada. Se seguir a curva exata sem enxergar, está lendo informação demais."
 ],
 "182": [
  "Uma decisão urgente",
  "O guardião está patrulhando quando a vida fica baixa e o alvo aparece",
  "Defina se recuar tem prioridade sobre perseguir. Compare quantas transições ou condições precisa alterar para trocar a prioridade."
 ],
 "183": [
  "Uma porta se fechou",
  "Bloqueie um ponto atrás do guardião e depois outro à frente",
  "Compare o índice bloqueado com o próximo ponto da rota. Um obstáculo já ultrapassado pode dispensar novo cálculo."
 ],
 "184": [
  "A menor prioridade numérica",
  "Insira custos 7, 2, 5 e 1 em um heap mínimo",
  "As retiradas devem produzir 1, 2, 5 e 7. Em cada troca, o pai deve voltar a ter custo menor ou igual ao dos filhos."
 ],
 "185": [
  "Menos passos ou menor custo?",
  "Compare duas arestas de custo 5 com três arestas de custo 2",
  "O caminho de três passos custa 6. Compare com Dijkstra usando A* com heurística zero antes de testar uma estimativa melhor."
 ],
 "186": [
  "Doze guardiões",
  "Atualize três por quadro em grupos alternados",
  "Cada guardião volta a decidir a cada quatro quadros. Meça se a reação ainda é rápida perto do jogador."
 ],
 "187": [
  "Duas espadas do mesmo modelo",
  "Dê durabilidade 10 às duas e use uma delas",
  "As fichas continuam com o mesmo ID de modelo. Só um ID de exemplar deve aparecer com durabilidade 9."
 ],
 "188": [
  "Uma vaga para três itens",
  "Com quatro de cinco espaços ocupados, tente receber três unidades separadas",
  "Na política parcial entra uma e sobram duas. Na política integral ficam as quatro originais. A mensagem deve refletir sua escolha."
 ],
 "189": [
  "Um ingrediente ausente",
  "A receita pede duas madeiras e um ferro. Ofereça três madeiras e nenhum ferro",
  "A criação falha e as três madeiras permanecem. Separe a conferência do consumo."
 ],
 "190": [
  "A missão escondida",
  "A missão C exige A e B. Complete B antes de A",
  "C permanece bloqueada até A terminar. Se A também exigir C, há um ciclo que impede o início."
 ],
 "191": [
  "Uma economia em cinco rodadas",
  "Comece sem saldo e ganhe 10 antes de gastar 8 por rodada",
  "Após cinco rodadas restam 10. Compare o saldo por rodada para encontrar a primeira despesa impossível."
 ],
 "192": [
  "Uma entrega da rodada passada",
  "Envie a última caixa da rodada 4 quando a rodada 5 já começou",
  "Nem o contador atual nem a contribuição pessoal devem mudar. Compare o identificador antes de somar."
 ],
 "193": [
  "O nome mudou",
  "Um jogador muda o nome visível entre duas sessões",
  "A chave derivada do UserId continua a mesma. Atualize o rótulo sem criar um segundo inventário."
 ],
 "194": [
  "O objeto saiu do mapa",
  "Salve o ID de uma espada e remova o modelo da cena de teste",
  "A referência de jogo pode desaparecer. O ID ainda serve para localizar a definição ou informar que ela está indisponível."
 ],
 "195": [
  "Índice desatualizado",
  "Mova Ana do time Azul para o Verde",
  "A consulta por jogador e as duas listas de equipe precisam concordar. Remova a entrada antiga antes de contar participantes."
 ],
 "196": [
  "Uma leitura substituível",
  "Use primeiro um leitor em memória e depois um leitor que devolve erro",
  "A regra recebe os mesmos tipos de resposta. Somente o adaptador conhece os detalhes do armazenamento."
 ],
 "197": [
  "Dois ganhos sobre o mesmo saldo",
  "Dois pedidos partem de 10 e acrescentam 2 e 3",
  "O total correto é 15. Substituir com base em cópias antigas pode deixar 12 ou 13. Recalcule a partir do valor atual em cada tentativa."
 ],
 "198": [
  "Um perfil que parece vazio",
  "Compare uma consulta bem-sucedida sem registro com uma falha temporária",
  "Só a primeira permite iniciar o perfil padrão. Em caso de falha, preserve o registro e adie a entrada."
 ],
 "199": [
  "Um serviço ocupado",
  "Simule três falhas temporárias e um sucesso no limite de quatro tentativas",
  "Experimente esperas de 1, 2 e 4 segundos. Interrompa no sucesso e registre o limite para evitar repetição infinita."
 ],
 "200": [
  "Duas razões para salvar",
  "Faça o salvamento periódico coincidir com o encerramento da sessão",
  "Agrupe pedidos concorrentes do mesmo perfil. Verifique se uma mudança posterior ao início da gravação ainda está pendente."
 ],
 "201": [
  "Quem pode escrever agora?",
  "Uma sessão com prazo 30 perde a renovação e outra assume no segundo 31",
  "Uma gravação atrasada da primeira deve ser recusada pelo identificador de posse atual. Confira a posse na própria atualização."
 ],
 "202": [
  "Uma migração repetida",
  "Adicione o campo de versão a um perfil antigo e rode a conversão de novo",
  "A segunda passagem preserva os valores já convertidos. Compare os campos, não a identidade das tabelas."
 ],
 "203": [
  "Uma entrega sem confirmação",
  "Registre débito 10 e interrompa a operação antes da entrega",
  "Ao retomar, localize o ID pendente e complete somente a parte ausente. Uma nova retomada deixa saldo e itens intactos."
 ],
 "204": [
  "O que mudou desde a cópia?",
  "Compare saldo 50 na cópia com 65 depois de uma venda de 15",
  "Restaurar apenas o saldo antigo perderia a venda. Reconstrua o resultado em uma cópia e confira o histórico antes de qualquer uso real."
 ],
 "205": [
  "Um servidor acabou",
  "Descarte as tabelas locais de uma sessão fictícia",
  "A vaga pode expirar, a consulta pode ser refeita e as moedas precisam sobreviver. Separe os três prazos."
 ],
 "206": [
  "A última vaga",
  "Uma inscrição começa no instante 0 e vale até antes do segundo 20",
  "No segundo 19 a vaga está ocupada. No 20 já pode ser liberada. Teste a renovação antes desse limite."
 ],
 "207": [
  "O anúncio perdido",
  "Uma sala fica desligada enquanto o evento muda para a versão 3",
  "Ela descobre a versão 3 pela leitura do estado ao voltar. A notificação apenas avisa que vale atualizar."
 ],
 "208": [
  "A última página",
  "Divida doze resultados em páginas de cinco",
  "Leia 5, 5 e 2 registros. Confira a posição global do primeiro nome da terceira página, que deve ser 11."
 ],
 "209": [
  "Um passageiro inesperado",
  "Uma sessão simulada reserva lugares para Ana e Bia. Caio chega com o mesmo código",
  "A lista no destino só admite os dois participantes autorizados. O código da sessão sozinho não comprova participação."
 ],
 "210": [
  "Uma viagem pela metade",
  "Duas pessoas partem, mas apenas uma confirma a chegada",
  "Preserve a chegada confirmada. A segunda tentativa atende só a pendência e expira se a vaga deixar de existir."
 ],
 "211": [
  "Sucesso sem produto",
  "Simule resposta 200 com um objeto vazio",
  "O transporte funcionou. A ausência de campos obrigatórios impede usar o objeto como produto. Valide a estrutura depois de decodificar."
 ],
 "212": [
  "Duas consultas seguidas",
  "Consulte o mesmo produto nos segundos 0 e 2 com cache de cinco segundos",
  "Uma chamada externa basta. Depois de expirar, valide o novo conteúdo antes de substituir a cópia anterior."
 ],
 "213": [
  "Quem atualizou o catálogo?",
  "Simule uma ferramenta externa alterando o preço e dois servidores lendo a versão nova",
  "Marque onde a alteração foi autorizada e onde o jogo apenas lê. A interface do cliente não precisa editar o catálogo."
 ],
 "214": [
  "A vitrine pública",
  "Inspecione a resposta fictícia enviada à loja do jogador",
  "Nome e preço podem estar presentes. Credenciais e configurações internas devem ficar fora dos objetos replicados."
 ],
 "215": [
  "Uma resposta incompleta",
  "A última versão válida tinha preço 25. A nova omitiu o campo",
  "Marque a nova leitura como inválida. Evite exibir zero como preço e suspenda a compra se não houver confirmação válida."
 ],
 "216": [
  "Uma cópia esquecida",
  "Expire um perfil fictício que também aparece em um índice de consulta",
  "Verifique o registro principal, o índice e o cache. Documente separadamente o tratamento das cópias de segurança."
 ],
 "217": [
  "O terreno disputado",
  "Dois jogadores escolhem o mesmo lote na mesma rodada",
  "Antes de programar, combine quem ganha a vaga e o que ocorre com o saldo do outro. Registre um exemplo aceito pela equipe."
 ],
 "218": [
  "Uma moeda de diferença",
  "Construa uma torre de custo 50 com saldos 49, 50 e 51",
  "Em terreno livre, os saldos finais esperados são 49, 0 e 1. Só a primeira construção é recusada."
 ],
 "219": [
  "A partida mais lenta",
  "Em cinco ensaios fictícios, observe 40, 42, 47, 49 e 180 ms",
  "Uma média sozinha esconde a espera mais longa. Compare cada medida com a meta e registre a carga usada."
 ],
 "220": [
  "Do clique até a torre",
  "Marque pedido, validação, reserva do lote, débito e confirmação",
  "Se a interface fechar depois do pedido, o servidor ainda precisa informar a decisão quando o jogador voltar."
 ],
 "221": [
  "Um custo em três lugares",
  "Aumente de 50 para 60 o custo de uma torre",
  "Identifique se houve alteração na regra, na vitrine e na confirmação. Um catálogo comum reduz divergências entre cópias."
 ],
 "222": [
  "Uma decisão reversível",
  "Uma fila única deixa uma equipe esperando enquanto a outra ocupa todas as vagas",
  "Registre a evidência, compare filas separadas e defina qual medida justificaria rever a decisão."
 ],
 "223": [
  "Um som derrubou o combate",
  "Desligue o módulo de áudio em uma cópia de teste",
  "O cálculo de dano continua disponível se a regra estiver isolada. Trace a dependência caso ela desapareça junto com o som."
 ],
 "224": [
  "Um relógio de mentira",
  "Entregue à recarga uma função que sempre retorna 10 e depois outra que retorna 12",
  "A mesma regra consegue representar dois momentos sem esperar. Quem chama escolhe a fonte do tempo."
 ],
 "225": [
  "Três mudanças diferentes",
  "Troque o bônus, adicione um aviso e aceite um formato antigo de ataque",
  "A estratégia calcula o bônus, o observador recebe o aviso e o adaptador converte o pedido antigo. Identifique o ponto de entrada de cada um."
 ],
 "226": [
  "Em qual linha o dano dobrou?",
  "Registre 5 na entrada, 10 após o bônus e 20 na aplicação",
  "Se o bônus deveria ocorrer só uma vez, procure a segunda multiplicação entre o último par de registros."
 ],
 "227": [
  "O resultado que precisa sobreviver",
  "Anote a vida após um golpe de 7 contra defesa 2 com vida inicial 10",
  "A referência é 5 para essa regra. Conserve o caso enquanto reorganiza o código, mesmo que os nomes das funções mudem."
 ],
 "228": [
  "A última chamada antiga",
  "Mantenha o caminho antigo encaminhando pedidos para a nova função",
  "Conte usos do caminho antigo. Procure também referências em módulos que seu cenário de teste não carregou."
 ],
 "229": [
  "O item que ultrapassa o limite",
  "Adicione uma unidade a estoques com 9 e 10 itens, usando capacidade 10",
  "O primeiro chega a 10. O segundo fica em 10 e informa recusa. O saldo isolado não distingue os dois resultados."
 ],
 "230": [
  "Um cálculo sem cenário",
  "Execute a função de dano sem iniciar a arena nem criar um avatar",
  "Compare o retorno com o valor esperado usando assert. A verificação deve identificar o caso que falhou."
 ],
 "231": [
  "Sorteio controlado",
  "Substitua o sorteio por uma sequência conhecida de prêmio comum e raro",
  "Repetir a sequência deve repetir os dois resultados. Reinicie também a posição do gerador entre os ensaios."
 ],
 "232": [
  "Um pedido do começo ao fim",
  "Siga o mesmo ID no registro de compra, saldo, mochila e interface",
  "Uma entrega só está completa quando a leitura final concorda com a decisão registrada. Localize o primeiro ponto de divergência."
 ],
 "233": [
  "Uma sequência improvável",
  "Execute pegar, equipar, soltar e tentar equipar de novo o mesmo item",
  "Ao fim de cada ação, todo equipamento ativo deve pertencer à mochila. Guarde a semente e a menor sequência que violar essa condição."
 ],
 "234": [
  "Um erro que sumiu com a animação",
  "Retire o efeito visual, mas conserve o mesmo atraso em uma função de teste",
  "Se a falha voltar, a ordem dos eventos merece investigação. Compare os instantes antes de culpar o desenho."
 ],
 "235": [
  "A sala de outra pessoa",
  "Dois colaboradores precisam alterar a mesma porta",
  "Defina um responsável pela peça e outro pela lógica. Marque a versão anterior e confirme onde recuperar cada parte."
 ],
 "236": [
  "Uma revisão fácil de ler",
  "Separe a alteração do custo de uma torre da reorganização dos nomes",
  "O primeiro diff mostra a regra. O segundo deve preservar os resultados anteriores. Explique cada mudança em um commit próprio."
 ],
 "237": [
  "Dois preços no mesmo campo",
  "Uma branch altera 50 para 55 e outra altera 50 para 60",
  "O conflito exige consultar o requisito. Após resolver, verifique o saldo com uma unidade abaixo do valor escolhido."
 ],
 "238": [
  "Uma origem para o mesmo módulo",
  "O arquivo local e o Script no Studio exibem nomes diferentes",
  "Antes de sincronizar, identifique o mapeamento e qual versão guarda a mudança desejada. Faça a experiência em uma cópia isolada."
 ],
 "239": [
  "Uma dependência invisível",
  "Uma biblioteca pequena traz outros dois pacotes",
  "A revisão cobre as três versões resolvidas e as respectivas licenças. Verifique se outra máquina consegue reproduzir a instalação."
 ],
 "240": [
  "A verificação que falha de propósito",
  "Em uma branch de treino, introduza um tipo incompatível em uma função coberta",
  "A etapa de análise deve acusar o erro. Corrija-o e confirme que a mesma revisão passa pela verificação de comportamento."
 ],
 "247": [
  "Uma porta reaparece no bairro",
  "Saia do setor e volte após o cliente descarregar a porta",
  "Há uma conexão para a peça atual. A ausência temporária no cliente não prova que a porta foi destruída no servidor."
 ],
 "248": [
  "Um destino distante",
  "Abra a indicação de uma loja antes de a fachada aparecer",
  "Mantenha a indicação provisória enquanto o destino está ausente. Se o jogador fechar o mapa, descarte atualizações atrasadas."
 ],
 "249": [
  "Um limite entre bairros",
  "Atravesse várias vezes a fronteira entre duas faixas de detalhe",
  "Se o cenário alternar sem parar, experimente uma distância para entrar e outra um pouco maior para sair."
 ],
 "250": [
  "O vizinho do outro lado",
  "Coloque duas unidades muito próximas em células adjacentes",
  "Consultar só a célula de origem perde o vizinho. Inclua as células que a área de busca atravessa e filtre pela distância real."
 ],
 "251": [
  "Duas tarefas no mesmo quadro",
  "Compare a duração individual de cada tarefa com o intervalo total observado",
  "Uma espera sobreposta pode encurtar o total sem paralelizar cálculo. Procure execução simultânea na captura antes de atribuir a causa."
 ],
 "252": [
  "Duas metades do bairro",
  "Calcule as distâncias de cem pontos em lotes de cinquenta",
  "Reúna os resultados pelo identificador original. A ordem de término dos lotes pode mudar sem alterar as cem distâncias."
 ],
 "253": [
  "Um teste fora de lugar",
  "Tente iniciar o protótipo com o ambiente indefinido",
  "O caminho seguro interrompe a gravação antes de escolher qualquer armazenamento real. Mostre o destino usado no ensaio seguinte."
 ],
 "254": [
  "O som que só o autor ouve",
  "Compare a cena com um som próprio e depois com uma peça visual auxiliar",
  "Se o áudio não estiver disponível, a ação ainda deve ser compreensível. Confira permissões antes de incluir o recurso na entrega."
 ],
 "255": [
  "Um caminho sem áudio",
  "Conclua a primeira ação em tela pequena com o som desligado",
  "Procure uma pista visível para cada informação indispensável. Confira também se os controles continuam alcançáveis."
 ],
 "256": [
  "Uma mensagem que não deve aparecer",
  "Simule a interface recebendo um resultado de comunicação indisponível",
  "Preserve a restrição e mostre um estado neutro. Não tente recuperar o conteúdo original por outro canal."
 ],
 "257": [
  "Uma promessa no primeiro minuto",
  "A capa apresenta uma corrida, mas a primeira ação obrigatória é organizar a mochila",
  "Registre quando o jogador finalmente pode correr. Revise a abertura ou a capa para que a primeira sessão corresponda ao anúncio."
 ],
 "258": [
  "Uma versão com dados novos",
  "Ensaie a volta ao código anterior usando uma cópia do perfil atualizado",
  "Se ele não conseguir ler o perfil, voltar apenas o código deixa o problema ativo. Planeje compatibilidade antes da liberação."
 ],
 "259": [
  "Em qual etapa as pessoas param?",
  "Em dez sessões fictícias, oito iniciam a missão e cinco concluem",
  "Duas saem antes da missão e três durante ela. Use nomes estáveis de eventos para localizar cada perda."
 ],
 "260": [
  "Duas turmas de estreia",
  "De vinte jogadores novos na segunda, cinco voltam no dia seguinte",
  "A retenção desse grupo no dia seguinte é 25%. Separe quem entrou pela primeira vez na terça antes de calcular."
 ],
 "261": [
  "Uma derrota muda a história",
  "Compare 1 vitória em 2 partidas com 50 em 100. Acrescente uma derrota em cada grupo",
  "As taxas passam a cerca de 33% e 49,5%. A amostra menor é mais sensível a uma única partida."
 ],
 "262": [
  "O tutorial mais curto",
  "A versão B termina antes, mas mais pessoas abandonam na primeira missão",
  "Compare os dois indicadores para a mesma janela de tempo. O tutorial pode ter economizado tempo removendo uma explicação essencial."
 ],
 "263": [
  "Um evento sem duração",
  "Simule uma configuração com o evento ligado e duração ausente",
  "O padrão escolhido deve evitar uma rodada sem fim. Registre o valor adotado e como retornar à última configuração válida."
 ],
 "264": [
  "Uma recompensa em dobro",
  "Dois avisos chegam para a mesma recompensa após uma atualização",
  "Separe contenção, recuperação e prevenção. Confira o saldo de teste depois da correção e registre como detectar uma nova duplicação."
 ],
 "265": [
  "Uma partida no intervalo",
  "Seu público tem três minutos e usa uma mão no celular",
  "Escolha uma primeira decisão possível com o polegar. Registre o tempo até essa decisão antes de acrescentar novos sistemas."
 ],
 "266": [
  "O menor ciclo divertido",
  "O jogador coleta um cristal, abre um caminho e encontra outra escolha",
  "Retire o segundo cristal do caminho inicial. Se a volta ainda fizer sentido, identifique o que realmente sustenta a repetição."
 ],
 "267": [
  "A dúvida mais cara",
  "O jogo depende de saltar entre plataformas móveis com toque",
  "Experimente esse salto com duas peças simples antes de criar o mapa. Defina quando reduzir a velocidade ou aumentar o alvo."
 ],
 "268": [
  "Uma meta que se pode repetir",
  "Escolha uma travessia de 30 segundos com vinte objetos móveis",
  "Registre dispositivo, resolução e percurso. Use a mesma cena na aula 279 para distinguir mudanças do jogo de mudanças de carga."
 ],
 "269": [
  "O que cabe na primeira entrega?",
  "A primeira versão precisa permitir entrar, jogar e reiniciar",
  "Se o placar externo atrasar, mantenha um resultado local de teste. Anote qual requisito continua sem comprovação."
 ],
 "270": [
  "A escolha da especialização",
  "O protótipo funciona com cinco inimigos e fica lento com cinquenta",
  "Registre a diferença antes da trilha. Ao retornar, repita a mesma cena para verificar se a solução escolhida ajudou."
 ],
 "271": [
  "Um jogador sem mapa",
  "Inicie em uma posição nova e siga apenas as pistas presentes na cena",
  "Se for preciso conhecer um atalho invisível, melhore a indicação do primeiro destino e repita a travessia."
 ],
 "272": [
  "O coração do jogo",
  "Execute a ação principal uma vez pela interface e outra pela função de teste",
  "Com estado inicial idêntico, as duas entradas válidas devem produzir o mesmo resultado de jogo."
 ],
 "273": [
  "Uma desconexão na recompensa",
  "Simule o fechamento da tela depois da confirmação e antes da animação",
  "Ao voltar, o perfil recupera a recompensa uma vez. A animação perdida não autoriza uma segunda entrega."
 ],
 "274": [
  "Uma pista que funciona em silêncio",
  "Desligue o som e tente localizar o objetivo sem ler o roteiro",
  "A forma, o texto ou o movimento deve identificar o alvo. Confira se a pista permanece clara com efeitos reduzidos."
 ],
 "275": [
  "Um minuto de observação",
  "Registre em que momento a pessoa parou e o que fez em seguida",
  "Separar a observação da interpretação evita atribuir a pausa à dificuldade quando o botão talvez estivesse escondido."
 ],
 "276": [
  "Um problema de cada vez",
  "Há um botão pouco visível e um efeito atrasado. O botão impede jogar",
  "Corrija primeiro a descoberta do botão e repita a mesma tarefa. Assim é possível atribuir a mudança ao ajuste realizado."
 ],
 "277": [
  "Uma conta comum",
  "Execute a partida com as permissões previstas para um jogador",
  "Tudo que depende do papel de criador precisa de revisão. Registre a ação bloqueada e o recurso envolvido."
 ],
 "278": [
  "Dois clientes, uma falha",
  "Simule indisponibilidade após o primeiro pedido e uma repetição pelo segundo cliente",
  "Compare o registro central com as duas telas após a recuperação. O mesmo benefício não pode ser concedido duas vezes."
 ],
 "279": [
  "A meta sobreviveu?",
  "A referência media 16 ms no p95 e a versão atual mede 22 ms no mesmo percurso",
  "O aumento é de 6 ms, ou 37,5%. Confira se o limite definido na aula 268 ainda é atendido."
 ],
 "280": [
  "Uma versão no caminho errado",
  "Carregue uma cópia antiga, converta, salve e abra novamente",
  "A segunda abertura conserva os itens e a versão atual. Compare também a cópia restaurada com a referência original."
 ],
 "281": [
  "Um procedimento sem o autor",
  "Siga as instruções de recuperação a partir de uma sessão limpa",
  "Ao primeiro passo ambíguo, registre onde encontrar a informação ausente. Repita sem consultar anotações pessoais."
 ],
 "282": [
  "A versão de referência",
  "Separe uma cópia jogável e outra para receber o próximo pedido",
  "Registre uma ação, o resultado e o tempo observado. Essa comparação precisa continuar disponível após alterar a regra."
 ],
 "283": [
  "Um pedido com duas leituras",
  "Descreva quem usa o recurso, quem perde acesso e quando o efeito termina",
  "Escolha duas situações que diferenciem interpretações possíveis. Registre a decisão antes de alterar o projeto."
 ],
 "284": [
  "O mapa da mudança",
  "Siga a vantagem desde o armazenamento até o indicador na tela",
  "Marque quem escreve o estado, quem o lê e o que acontece na troca de rodada. Cada ligação pede uma verificação."
 ],
 "285": [
  "Um perfil anterior à mudança",
  "Abra um perfil sem o novo campo e depois um com o campo preenchido",
  "O padrão atende ao perfil antigo e preserva o valor válido do novo. Repita uma abertura sem aplicar o benefício novamente."
 ],
 "286": [
  "O que continua igual?",
  "Repita uma ação sem relação com o pedido nas duas versões",
  "Qualquer diferença inesperada vira um caso de regressão. Guarde uma demonstração do comportamento preservado e outra da mudança."
 ],
 "287": [
  "O custo da segunda opção",
  "Compare um estado compartilhado com uma cópia por jogador",
  "Conte quantas atualizações cada opção exige ao entrar alguém. Explique qual caso sua implementação resolve melhor."
 ],
 "288": [
  "Uma demonstração em três cenas",
  "Mostre a versão anterior, o pedido em ação e uma condição de falha tratada",
  "Uma pessoa deve conseguir identificar sua contribuição e a evidência de que funcionou sem acesso ao projeto privado."
 ],
 "289": [
  "O custo de preparar e executar",
  "Compare uma chamada isolada com várias chamadas da mesma função já carregada",
  "Separe a primeira execução das demais. O tempo de carregamento não permite concluir sozinho como o corpo foi executado."
 ],
 "290": [
  "Uma árvore finita",
  "Modele uma habilidade folha com lista de filhos vazia e um ramo com duas folhas",
  "O tipo recursivo descreve os dois formatos. Uma função de tipos transforma a descrição estática, sem criar novos objetos no mapa."
 ],
 "291": [
  "A chave desapareceu?",
  "Use uma tabela como chave fraca e mantenha outra referência forte para ela",
  "Enquanto a referência forte existir, a entrada ainda pode ser alcançada. Liberar a referência não obriga coleta imediata."
 ],
 "292": [
  "Uma mochila em um byte",
  "Reserve os bits de valores 1, 2 e 4 para três itens. Ative o primeiro e o terceiro",
  "O byte vale 5. A máscara 2 encontra zero. Confira a leitura no deslocamento zero antes de avançar para o próximo byte."
 ],
 "293": [
  "Um comando fora da gramática",
  "Aceite somar 2 e depois tente somar duas palavras sem número",
  "O segundo comando deve falhar antes de alterar o estado. A mensagem indica qual argumento está faltando."
 ],
 "294": [
  "Um ganho que não compensa",
  "Uma função cai de 2 ms para 1 ms em um quadro de 25 ms",
  "O ganho máximo direto é 1 ms nesse quadro. Compare a sessão completa antes de adotar outra forma de execução."
 ],
 "295": [
  "Uma árvore mudou o mapa",
  "Sorteie uma decoração extra usando o mesmo gerador das salas",
  "Se as salas seguintes mudarem, separe as sequências. Com geradores independentes, a decoração não altera o percurso."
 ],
 "296": [
  "Uma faixa de floresta",
  "Amostre ruído em coordenadas vizinhas e depois em coordenadas mais afastadas",
  "Compare a escala das regiões resultantes mantendo o mesmo limite entre biomas. Registre exatamente qual parâmetro mudou."
 ],
 "297": [
  "Uma emenda no terreno",
  "O primeiro bloco cobre as células 0 a 15 e o próximo começa em 16",
  "Amostre os dois lados em coordenadas globais. Reiniciar a coordenada local em zero pode repetir o relevo."
 ],
 "298": [
  "Uma chave depois da porta",
  "Gere uma chave em uma sala acessível apenas pela porta que ela abre",
  "Faça a busca com a porta bloqueada. Se a chave for inalcançável, reposicione-a antes de aceitar a semente."
 ],
 "299": [
  "Um mapa quase perfeito",
  "Em 100 sementes, duas deixam a saída isolada",
  "Guarde as duas sementes como casos permanentes. Uma boa média de densidade não garante mapas solucionáveis."
 ],
 "300": [
  "Uma árvore já cortada",
  "Gere a mesma região duas vezes e reaplique o registro da árvore removida",
  "A árvore continua ausente. Vincule a alteração à versão do gerador para evitar atingir outro objeto após uma mudança."
 ],
 "301": [
  "Por que o chefe fugiu?",
  "Compare os valores de atacar e recuar com vida cheia e com pouca vida",
  "Registre qual condição alterou a escolha. Defina o desempate para evitar oscilações a cada atualização."
 ],
 "302": [
  "Uma mudança no meio do golpe",
  "A vida atravessa o limite da segunda fase durante a preparação",
  "A ação da primeira fase perde a validade. A nova fase deve escolher uma única ação ao entrar."
 ],
 "303": [
  "O corredor estreito",
  "Dois agentes querem a mesma célula de menor custo",
  "O campo indica o rumo geral. Um critério local de prioridade permite que um espere e o outro avance."
 ],
 "304": [
  "Uma entidade parada",
  "Mantenha posição e aparência, mas retire a velocidade de uma unidade",
  "Ela continua visível e sai do conjunto atualizado pelo movimento. O restante da multidão segue normalmente."
 ],
 "305": [
  "Longe da câmera",
  "Um agente avança 4 studs por segundo e atualiza a cada meio segundo",
  "Cada atualização cobre 2 studs. Usar o intervalo de um quadro comum faria o agente distante andar devagar demais."
 ],
 "306": [
  "Mais rápido, porém preso",
  "O custo cai de 8 para 4 ms e apenas 70 de 100 agentes alcançam o alvo",
  "Compare também a taxa de chegada com a solução original. Investigue o primeiro ponto onde as trajetórias se separam."
 ],
 "307": [
  "Uma rampa sem salto",
  "Projete o avanço na superfície e compare o resultado com a normal",
  "O produto escalar entre a direção tangente e a normal fica próximo de zero. Trate a projeção nula antes de normalizar."
 ],
 "308": [
  "Uma marca fica para trás",
  "A posição visual avança durante o atraso e a confirmação chega depois",
  "Meça a distância máxima entre marcas e o tempo de convergência. Preserve separadas a previsão e a decisão oficial."
 ],
 "309": [
  "O histórico encurtou",
  "Guarde entradas de 1 a 8. O servidor confirma até a 6",
  "Depois de aplicar o estado confirmado, restam as entradas 7 e 8 para reproduzir. Uma confirmação repetida não as duplica."
 ],
 "310": [
  "Um ajuste sem salto",
  "A posição confirmada é 10 e as entradas seguintes acrescentam 2 e 1",
  "O estado reconstruído vale 13. A posição desenhada pode se aproximar gradualmente sem alterar esse cálculo."
 ],
 "311": [
  "Um pedido antigo demais",
  "Use um histórico de 150 ms e receba uma consulta de 220 ms",
  "A consulta fica fora da janela. Defina o tratamento no servidor e examine o impacto sobre quem já estava atrás da cobertura."
 ],
 "312": [
  "O controlador alternativo",
  "Repita uma travessia com os mesmos obstáculos e a mesma sequência de entradas",
  "Registre o modo realmente disponível e a maior correção. Não atribua resultados a uma opção que ficou desligada."
 ],
 "313": [
  "Dez peças com nomes errados",
  "Conte quantas operações manuais são necessárias para localizar e corrigir a seleção",
  "Automatize primeiro a leitura e apresente uma prévia. O criador deve conseguir revisar os alvos antes da alteração."
 ],
 "314": [
  "Nada selecionado",
  "Selecione duas peças e depois limpe a seleção",
  "A lista passa de dois caminhos para um estado vazio. O plugin não deve manter uma referência antiga como alvo atual."
 ],
 "315": [
  "Uma janela por ferramenta",
  "Pressione o botão, feche a janela pelo canto e pressione de novo",
  "A mesma janela reaparece. Mantenha o indicador do botão sincronizado com a visibilidade real."
 ],
 "316": [
  "Uma única ação de edição",
  "Renomeie A, B e C dentro de uma gravação",
  "Um desfazer restaura os três nomes e um refazer reaplica o grupo. Se a gravação não iniciar, mantenha a cena intacta."
 ],
 "317": [
  "Dois objetos chamados Porta",
  "Insira uma Porta em cada uma de duas salas e invalide apenas a segunda",
  "O aviso precisa levar à segunda instância. O nome sozinho não identifica o alvo."
 ],
 "318": [
  "Atualização no meio da sessão",
  "Reabra a ferramenta depois de encerrar uma inspeção incompleta",
  "A seleção precisa ser lida de novo. Verifique se ouvintes antigos continuam produzindo avisos e se alterações pendentes foram tratadas."
 ],
 "319": [
  "Uma cor, três usos",
  "Troque o valor do token de destaque em dois botões e uma aba",
  "Os três refletem a mudança. Um controle com a cor antiga ainda usa um valor literal ou outro token."
 ],
 "320": [
  "Um botão indisponível",
  "Mostre duas cópias da mesma ação, uma ativa e outra desativada",
  "A variante indisponível também ignora a ativação pelo controle. Mudar apenas a aparência não altera o comportamento."
 ],
 "321": [
  "A mesma mochila em duas abordagens",
  "Remova o segundo item em uma lista de três",
  "Compare a atualização manual com a lista derivada do estado. Use uma chave estável para preservar a identidade do terceiro item."
 ],
 "322": [
  "Um ouvinte que ficou aberto",
  "Abra e feche a janela cinco vezes antes de atualizar a mochila",
  "Com a janela aberta novamente, uma alteração gera uma atualização. Faça a limpeza ao desmontar o componente."
 ],
 "323": [
  "Um preço no meio da lista",
  "Mantenha o foco no terceiro item e atualize só o preço do primeiro",
  "O foco permanece no terceiro. Conte os componentes atualizados antes de tentar otimizar a lista inteira."
 ],
 "324": [
  "A frase mais longa",
  "Compare o botão em duas línguas na menor largura suportada",
  "O texto pode ocupar outra linha, mas a ação seguinte precisa continuar acessível. Ajuste o contêiner junto com o texto."
 ],
 "325": [
  "Três tipos de direito",
  "Simule acesso permanente, uma carga consumível e acesso por período",
  "Após gastar a carga e avançar além do período, só o direito permanente continua ativo nesse cenário."
 ],
 "326": [
  "O botão de voltar",
  "Abra a oferta fictícia e saia sem confirmar",
  "O saldo, os itens e a rota de volta permanecem intactos. Confira se o preço e a duração são visíveis antes da escolha."
 ],
 "327": [
  "Uma consulta indisponível",
  "O simulador não consegue confirmar se a oferta está liberada",
  "Mantenha a oferta restrita indisponível nessa situação e preserve a experiência básica. Revise as regras aplicáveis ao recurso escolhido."
 ],
 "328": [
  "Um recibo, dois avisos",
  "Simule duas entregas do mesmo ID para um produto de dez unidades",
  "O saldo aumenta dez uma única vez. Confirme a entrega somente depois de registrar com segurança o efeito e a identidade da operação."
 ],
 "329": [
  "Falha depois da entrega",
  "O item já foi registrado, mas a confirmação não chegou",
  "Ao recuperar, consulte o registro da operação. Uma repetição reconhece o benefício existente sem recriá-lo."
 ],
 "330": [
  "A partida sem compra",
  "Compare partidas fictícias com os mesmos objetivos e recursos iniciais",
  "Meça o tempo e os obstáculos de cada rota. A diferença mostra exatamente onde revisar o equilíbrio da experiência básica."
 ],
 "331": [
  "Uma porta que gira pelo centro",
  "Posicione o pivô na dobradiça e compare uma rotação de 90 graus com a anterior",
  "A borda presa deve permanecer no lugar. Confira a escala do modelo ao lado de um avatar de referência."
 ],
 "332": [
  "Uma mão fora do lugar",
  "Compare a pose neutra e uma pose com o cotovelo dobrado antes e depois da importação",
  "Se só a segunda divergir, examine a hierarquia de ossos e os pesos da malha perto da articulação."
 ],
 "333": [
  "Uma textura esticada",
  "Aplique o padrão quadriculado em duas faces de mesmo tamanho",
  "Quadrados virando retângulos sugerem distorção no UV. Ajuste o mapeamento antes de investigar iluminação."
 ],
 "334": [
  "Um objeto escondido",
  "Alinhe duas colunas e desloque a câmera para o lado",
  "A coluna próxima muda mais de posição na imagem. Alterar apenas o campo de visão não cria o mesmo deslocamento relativo."
 ],
 "335": [
  "Uma explosão distante",
  "Compare o mesmo efeito perto e longe com metade das partículas",
  "Confirme se o início e o alcance continuam reconhecíveis. Preserve os sinais importantes mesmo ao reduzir detalhes."
 ],
 "336": [
  "Uma cena, duas despesas",
  "Mantenha a câmera fixa e varie separadamente a quantidade de triângulos e de camadas transparentes",
  "Registre o tempo por quadro em cada variação. Identifique o dispositivo medido e trate o desempenho nos demais como uma questão em aberto."
 ],
 "241": [
  "Um quadro de 40 ms",
  "Em uma cena que costuma gastar 16 ms por quadro, observe um quadro de 40 ms",
  "Esse quadro demorou duas vezes e meia o tempo habitual. Localize o trecho que cresceu antes de alterar a cena."
 ],
 "242": [
  "Dois picos em vinte quadros",
  "Ordene dezoito tempos de 16 ms, um de 30 e um de 50",
  "Usando o posto mais próximo por arredondamento para cima, o p95 ocupa a posição 19 e vale 30 ms. O máximo é 50 ms."
 ],
 "243": [
  "A barra dentro da barra",
  "Uma tarefa ocupa 8 ms e inclui uma chamada de 5 ms na mesma sequência",
  "Os 5 ms já fazem parte dos 8. Somar pai e filho contaria o trecho duas vezes."
 ],
 "244": [
  "O que continua ativo?",
  "Abra e feche a mochila dez vezes. Faça uma única alteração no inventário",
  "Dez respostas iguais à mesma alteração sugerem ouvintes acumulados. Uma oscilação isolada de memória não basta para provar vazamento."
 ],
 "245": [
  "Menos trabalho por quadro",
  "Compare consultar cem itens em todo quadro com consultar só os três que mudaram",
  "Confira se o mesmo trio aparece atualizado. Uma captura mais curta não compensa uma interface desatualizada."
 ],
 "246": [
  "Uma melhora que desloca o custo",
  "A versão nova reduz uma tarefa de 7 para 4 ms, mas o quadro inteiro continua em 22 ms",
  "Registre o ganho local e investigue o que ainda limita o quadro. Repita o percurso na mesma câmera e no mesmo dispositivo."
 ]
}
function laterSteps(n){
 const id=n+1,k=mid(n),idx=n%6,task=modTasks[k],m=mods[k]
 const [idea,practice]=task.units[idx],lab=workshops[id],caseText=labCases[k-4][idx],ref=linksToPractice[id]
 const [heading,trial,observed]=fieldCases[id]
 const intro=ref?'<p><a class="link" href="#/aula/'+ref+'">Retomar '+pad(ref)+' · '+nameOf(ref-1)+'</a></p>':''
 const start=(id===265||id===270?trailPicker():'')+briefFor(id)+para(idea)+intro
 const setup=workbench[k-4]
 const build=(lab&&[74,82,110,116,145,157,168,198,200,313].includes(id)?para(lab[0]):'')+plan(id)
 const finish=idx===5?finalTask(id):para(practice)+finalTask(id)
 const note=lab?outcome(lab[1]):para(setup)
 return [
 ['Objetivo',m.less[idx],start,'Que problema estou resolvendo?',para(task.goal)],
 ['Construção',nameOf(n),build,shortRefs[id]?'Pista de sintaxe':lab?'O que observar?':'Onde montar no Studio?',refHint(id,note)],
 ['Na prática',heading,para(/[.?!]$/.test(trial)?trial:trial+'.')+(idx===5?para(practice):''),'Conferir o exemplo',outcome(observed)],
 [idx===5?'Entrega':'Integração',idx===5?'Conclua o projeto do módulo':task.name,finish,'Como conferir?',para(checkpoints[id]||caseText)]
 ]
}
const microURL="https://create.roblox.com/docs/pt-br/performance-optimization/microprofiler"
function lessonCard(tab,title,copy,question,tip){
 return [tab,title,copy.split('|').map(s=>s.startsWith('<figure')?s:'<p class="'+(s.startsWith('!')?'result5':'')+'">'+s.replace(/^!/,'')+'</p>').join(''),question,'<p>'+tip+'</p>']
}
function diagram(type){
 if(type==='frames')return '<figure class="graph" aria-label="Exemplo de seis quadros. O quarto demora 42 milissegundos."><div class="frames">'+[15,16,16,42,16,15].map((x,i)=>'<div><span>'+x+'</span><i style="height:'+x*2+'px"></i><small>'+(i+1)+'</small></div>').join('')+'</div><figcaption>Exemplo em milissegundos · um quadro por coluna</figcaption></figure>'
 if(type==='tasks')return '<figure class="graph"><div class="parentTask">Atualizar arena · 12 ms</div><div class="taskRow"><span>Busca · 9 ms</span><span>UI · 3 ms</span></div><figcaption>Exemplo ampliado · as duas tarefas de baixo acontecem dentro da de cima.</figcaption></figure>'
 return '<figure class="graph"><div class="pair"><span>Antes</span><i style="width:90%">27 ms</i><span>Depois</span><i style="width:50%">15 ms</i></div><figcaption>Exemplo de dois quadros com a mesma ação. Ainda falta repetir a medição.</figcaption></figure>'
}
const special={}
const L=lessonCard
special[127]=[
 L('A porta','Dois cliques ou duas pessoas?','Ana clica duas vezes. Bia ainda está longe. Se a porta contar cliques, Ana entra sozinha.|A regra da sala é outra. Duas <b>pessoas diferentes</b> precisam confirmar. O servidor guarda quem confirmou.','Por que guardar os nomes no servidor?','O servidor recebe as ações de todos. Use o próprio Player como chave na tabela da sessão. Não peça ao cliente que declare quem ele é.'),
 L('Montagem','Crie um canal entre os dois lados','No Explorer, adicione um <b>RemoteEvent</b> a <b>ReplicatedStorage</b> e chame-o de <b>Confirmar</b>. Cliente e servidor conseguem encontrar esse objeto.|Em <b>Workspace</b>, prepare uma Part fixa chamada <b>Porta</b>. Em <b>ServerScriptService</b>, crie o Script <b>Votos</b>.|!O evento transporta mensagens. A tabela de votos fica dentro de Votos.','Como o Script encontra o evento?','Peça ReplicatedStorage com GetService e procure Confirmar dentro dele. No cliente, use <code>WaitForChild</code> para esperar a réplica.'),
 L('Recepção','Descubra quem enviou o pedido','Em Votos, crie uma função chamada receber. Dê a ela dois parâmetros, <b>jogador</b> e <b>pedido</b>. Por enquanto, mostre o nome do jogador e o pedido no Output.|Conecte essa função ao sinal <code>OnServerEvent</code> de Confirmar. O Roblox preenche o primeiro parâmetro. O próximo virá do botão na aula 128.','Como conectar sem chamar agora?','É o mesmo padrão da placa de pressão. Use <code>evento.OnServerEvent:Connect(receber)</code> se a sua variável se chamar evento. Passe a função sem parênteses.'),
 L('Resposta','Planeje a primeira resposta','No fim de receber, mande uma resposta só para quem clicou. Use <code>FireClient</code>. O primeiro argumento escolhe o jogador. O segundo é o número do pedido que você acabou de receber.|Não abra a porta ainda. A próxima aula verifica se a mensagem consegue ir e voltar.','O que precisa ficar pronto?','Um evento compartilhado, um ouvinte no servidor e a resposta que devolve o mesmo número. Ainda não há remetente, então é normal o Output ficar vazio.')
]
special[128]=[
 L('O atraso','O clique chegou?','Imagine que você clicou em <b>Confirmar</b> e a porta continua fechada. Talvez falte outra pessoa. Talvez o servidor ainda nem tenha recebido o clique.|O botão precisa distinguir <b>enviei</b> de <b>recebi uma resposta</b>. Nesta aula, faça uma mensagem ir e voltar antes de contar votos.','Onde parei na aula anterior?','Na <a class="link" href="#/aula/127">aula 127</a>, o Script Votos recebe um número pelo RemoteEvent Confirmar e devolve esse número ao remetente.'),
 L('O botão','Faça o clique mudar uma palavra','No Explorer, adicione um <b>ScreenGui</b> em <b>StarterGui</b>. Dentro dele, crie um <b>TextButton</b>. Em Properties, mude <b>Text</b> para “Confirmar”.|Coloque um <b>LocalScript</b> dentro do botão. Use o evento <code>Activated</code> para trocar o texto por “Aguardando” quando você clicar.|!Aperte Play e clique. Por enquanto o botão fica em “Aguardando”. Isso confirma que o clique funciona mesmo sem o servidor responder.','Como o script sabe qual botão mudar?','O botão contém o LocalScript. Por isso <code>script.Parent</code> aponta para ele. Crie uma função que altere a propriedade Text e conecte essa função ao Activated, como na placa da aula 22.'),
 L('O caminho','Leve um número até o servidor','Pare a partida. No LocalScript, encontre <b>Confirmar</b> em ReplicatedStorage. Guarde um contador começando em zero fora da função de clique.|Dentro da função, some um ao contador e envie seu valor usando <code>FireServer</code>. Inicie a partida e observe a saída do servidor.|!O Script Votos deve mostrar seu nome e o número 1. Quem identifica o jogador é o Roblox.','Nada apareceu no servidor','Primeiro confira se o botão mudou de texto. Se mudou, verifique se o Script Votos e o LocalScript usam o mesmo evento. O envio tem a forma <code>evento:FireServer(pedido)</code>.'),
 L('A volta','Só confirme quando a resposta voltar','Ainda no LocalScript, conecte uma segunda função a <code>OnClientEvent</code> antes do primeiro clique. Ela recebe o número devolvido. Troque o texto por “Recebido” apenas se ele corresponder ao último pedido.|Para observar a espera, coloque uma pausa de um segundo no servidor antes da resposta. Depois retire a pausa.|!Desative Votos numa sessão de estudo. O botão deve ficar em “Aguardando”. Reative e rode de novo. Agora você sabe qual trecho depende da rede.','Por que comparar os números?','Se a resposta do clique 1 demorar e o pedido atual já for o 2, a resposta antiga não confirma o pedido novo. A aula 132 trata a falta de resposta.')
]
special[129]=[
 L('Sinais','O brilho pode faltar','Mantenha o botão da aula 128. Imagine que a confirmação aparece, mas o brilho não. O voto continua valendo. Agora imagine o contrário. O brilho sozinho não prova nada.','O que precisa chegar?','A decisão do servidor e o total de participantes. Efeitos passageiros podem ser recriados localmente.'),
 L('Efeito','Acenda o botão por um instante','Guarde a cor inicial do botão. Na chegada da resposta válida, escolha uma cor diferente e agende a volta à original.|Mantenha a palavra “Recebido” legível depois que a cor voltar.','Como evitar uma espera no clique?','Separe a restauração em uma função e agende com <code>task.delay</code>.'),
 L('Falha','Desligue só o efeito','Retire temporariamente a chamada que acende o botão. Clique outra vez.|!Mesmo sem brilho, o número chega ao servidor e a palavra muda no cliente.','Quando usar UnreliableRemoteEvent?','Para atualizações passageiras que podem se perder ou chegar fora de ordem. Neste caso, o próprio cliente já consegue fazer o efeito sem outro evento.'),
 L('Escolha','Mantenha a decisão separada','Faça a confirmação continuar funcionando com as cores desativadas. Reserve o RemoteEvent para o pedido e para a resposta.','Qual a vantagem?','O estado continua compreensível para quem não vê o efeito, e você não usa a rede para um brilho que o cliente pode calcular.')
]
special[130]=[
 L('Contrato','Qual pedido pode virar voto?','O servidor agora vai aceitar apenas números inteiros de 1 a 10.000 como identificadores de pedidos de confirmação. Reserve zero para a consulta da aula seguinte.','Por que limitar?','O formato é parte do contrato. Um valor aceito como número ainda pode estar fora da faixa da ação.'),
 L('Regras','Verifique antes de contar','Em Votos, confira primeiro o tipo do pedido. Depois confirme que está na faixa e que não possui parte decimal. Saia da função se qualquer verificação falhar.|Guarde os jogadores confirmados numa tabela fora de receber. Use uma variável separada para o total.','Como conferir um inteiro?','Depois de verificar o tipo, exija simultaneamente limite inferior, superior e resto zero na divisão por um.'),
 L('Votos','Um jogador vale um voto','Ao receber um pedido válido, consulte a chave do jogador. Só aumente o total se a chave ainda estiver ausente. Registre a presença antes de enviar a resposta.|Responda ao jogador mesmo quando o voto já existia. Mantenha o número do pedido como primeiro dado da resposta.','Por que a contagem não usa #?','A tabela usa jogadores como chaves e não posições consecutivas. O operador de comprimento não conta essas chaves.'),
 L('Conferência','Envie dois pedidos da mesma pessoa','Na sua sessão de estudo, compare os pedidos 1, 2, um texto e um número negativo. Mostre o total no servidor.|!O primeiro registra um voto. O segundo é reconhecido sem novo voto. Os dois últimos não alteram a contagem.','Como recomeçar?','Pare a sessão. O registro está em memória. Na próxima partida os jogadores poderão confirmar de novo.')
]
special[131]=[
 L('Entrada','Bia entrou depois do clique','Ana já confirmou quando Bia aparece. O último evento aconteceu antes de Bia poder ouvi-lo. Ela precisa consultar o estado atual.','O que enviar?','Um retrato do total e um número de revisão que cresce quando o total muda.'),
 L('Consulta','Separe consulta e voto','Antes da validação de voto no servidor, trate o pedido zero. Devolva zero, total e revisão apenas ao remetente e encerre essa chamada sem votar.|No cliente, conecte o ouvinte antes de enviar a primeira consulta.','Por que nessa ordem?','Se o ouvinte ainda não existir, você pode perder a oportunidade de tratar a resposta no momento esperado.'),
 L('Atualização','Atualize as duas telas','Na resposta direta de cada voto, envie número do pedido, total e revisão. Quando o total mudar, aumente a revisão antes de responder e informe todos com <code>FireAllClients</code> usando zero, total e revisão.|Mostre a contagem num TextLabel separado. Uma atualização de estado não deve confirmar um clique pendente.','Como lidar com mensagens antigas?','Guarde a maior revisão vista. Atualize o placar só quando a revisão recebida for pelo menos tão recente.'),
 L('Reconexão','Reconstrua o placar','Abra Servidor e Clientes com dois jogadores. Vote em um. No outro, limpe a legenda e envie apenas a consulta zero.|!A segunda tela volta a mostrar um voto. O servidor não registra um novo participante.','O que verificar no Output?','Registre separadamente o número do pedido e a revisão. A consulta não deve aumentar nenhum voto.')
]
special[132]=[
 L('Projeto','Abra a porta em dupla','Use o botão, a contagem e a Porta das aulas anteriores. A regra exige duas pessoas presentes ao mesmo tempo. Decida o que acontece se uma delas sair antes da abertura.','Como dividir o trabalho?','A porta e a lista de votos pertencem ao servidor. O texto e a espera pertencem a cada cliente.'),
 L('Prazo','Recupere uma resposta perdida','Ao clicar, marque o pedido como pendente. Se três segundos passarem sem confirmação, consulte o estado com o pedido zero e ofereça tentar de novo. Antes de executar a espera antiga, confira se o número continua pendente.|Uma nova tentativa não concede outro voto à mesma pessoa.','O prazo prova que o pedido falhou?','Não. A resposta pode ter se atrasado depois de o servidor registrar o voto. Por isso a consulta precede uma nova tentativa.'),
 L('Saída','Não conte quem foi embora','No servidor, use PlayerRemoving para retirar o voto de quem sair antes da abertura. Atualize total e revisão. Abra a Porta uma única vez ao atingir dois jogadores distintos.','O que muda na porta?','Relembre <a class="link" href="#/aula/5">Parede fantasma</a>. Deixe a peça visível ou translúcida e desative a colisão no servidor.'),
 L('Entrega','Demonstre a diferença','Com dois clientes, clique duas vezes no primeiro. A porta continua fechada. Clique agora no segundo. Ambos devem conseguir atravessar.|Em outra partida, desconecte o primeiro antes do segundo voto. O placar deve voltar a zero.','E se a interface travar?','Compare o pedido pendente com a última resposta. Uma consulta de placar não é a confirmação de outro pedido.')
]
special[132][3][2]+=logbook(132)

mods[40].title='MicroProfiler e desempenho'
mods[40].less=['Abra o MicroProfiler e leia o tempo de quadro','Encontre picos no MicroProfiler e compare mediana e p95','Leia tarefas, threads e escopos no MicroProfiler','Separe CPU, memória e conexões com o MicroProfiler e o Script Profiler','Marque um trecho de Luau com debug.profilebegin e debug.profileend','Compare duas capturas no MicroProfiler sem perder comportamento']
const oldNames=storyTitles.slice(240,246)
storyTitles.splice(240,6,'Por que o jogo engasga?','O quadro de 42 ms','Quem gastou o tempo?','A janela que nunca fecha','Sua marca na linha do tempo','A arena ficou mais leve?')
special[241]=[
 L('Um quadro','Por que a câmera dá um pulo?','Ao girar a câmera, você vê uma sequência de imagens. Cada imagem é um <b>quadro</b>. Quando um deles demora mais que os vizinhos, o movimento parece parar por um instante.|O MicroProfiler mostra quanto tempo o jogo gastou em cada quadro. Na primeira leitura, procure só o gráfico de cima.','O que significa ms?','Um milissegundo é a milésima parte de um segundo. Para exibir 60 quadros por segundo com ritmo regular, cada quadro tem cerca de 16,7 ms. Para 30, são 33,3 ms.'),
 L('Painel','Abra o MicroProfiler','No Studio, abra uma cena que você já conhece e aperte <b>Play</b>. Na janela do cliente, use <b>Ctrl + F6</b> no Windows ou <b>⌘ + F6</b> no Mac.|Procure as colunas no alto da tela. As mais recentes ficam à direita. Deixe o restante do painel para depois.','O atalho não funcionou','Clique dentro da janela do jogo. Em teclados que usam F6 para controlar o sistema, pressione também Fn. Para fechar o painel, repita o atalho.'),
 L('Altura','Procure a coluna mais alta',diagram('frames')+'|Cada coluna representa um quadro. O quarto levou <b>42 ms</b>. Os vizinhos levaram cerca de 16 ms. O jogador esperou mais que o dobro por aquela imagem.|No Studio, passe o ponteiro sobre duas colunas de alturas diferentes e compare os tempos.','Preciso decorar as cores?','Comece pela altura e pelo tempo. A cor dá uma pista sobre o tipo de trabalho que demorou mais. Uma coluna colorida sozinha não comprova um problema.'),
 L('Captura','Guarde um momento da partida','Gire a câmera e abra um painel do seu jogo. Assim que notar uma coluna alta, pressione <b>Pause</b> no menu do MicroProfiler. Com o painel ativo, também pode usar <b>Ctrl + P</b> ou <b>⌘ + P</b>.|!Anote a ação, a duração do quadro e a de um vizinho. Se não houve pico, registre isso. Você já sabe localizar o momento que merece investigação.','O que exatamente pausei?','Você congelou a captura do MicroProfiler para inspecionar o histórico. Use o controle do próprio painel para voltar a registrar.')
]
special[242]=[
 L('Ritmo','A média escondeu uma travada',diagram('frames')+'|Cinco quadros estão perto de 16 ms e um chega a 42. A média resume a sessão, mas não mostra quando houve o salto.|Retome a captura da aula anterior. Observe se o tempo alto ocorreu uma única vez ou se há vários quadros lentos juntos.','E se o número de FPS parecer bom?','Duas partidas podem entregar a mesma quantidade de quadros num segundo e distribuí-los de maneiras muito diferentes.'),
 L('Repetição','Repita o mesmo movimento','Deixe a cena carregar. Escolha um ponto fixo e uma ação curta, como abrir a mochila. Observe primeiro a câmera parada. Depois abra e feche a mochila três vezes.|Pause a captura logo após a última abertura. Compare o momento do clique com as colunas vizinhas.','Só a primeira abertura foi lenta','Separe a primeira execução das seguintes. A inicialização pode preparar recursos que as próximas já encontram prontos. Guarde os dois resultados.'),
 L('Percentil','Separe o normal do lento','Imagine 20 quadros ordenados do mais rápido ao mais lento. Os 18 primeiros levam 16 ms, o 19º leva 24 e o último, 42.|A <b>mediana</b> fica entre o 10º e o 11º, ambos 16. Pelo método do posto mais próximo, o <b>p95</b> fica na posição 19 e vale 24 ms. O pico ainda é 42.','Como achar a posição em outra amostra?','Multiplique a quantidade de quadros por 0,95 e arredonde para cima. Em 300 medidas ordenadas, use a posição 285. O p95 pode esconder picos raros.'),
 L('Amostra','Crie sua referência','Para praticar, anote 20 quadros consecutivos e ordene os tempos. Guarde mediana, p95 e máximo. Para comparar versões, use amostras maiores nas mesmas condições.|Para automatizar no cliente, observe <code>PreRender</code> de RunService. Guarde o intervalo em segundos multiplicado por 1.000 numa lista. Descarte o aquecimento, colete 300 intervalos e ordene uma cópia.','Por que medir também no painel?','Os intervalos do cliente ajudam a estimar o ritmo. A captura do MicroProfiler mostra as tarefas que ocorreram naquele período. Evite imprimir a cada quadro, pois o registro também custa tempo.')
]
special[243]=[
 L('Seleção','Abra o quadro lento','Com a captura pausada, selecione <b>Detailed</b>. Clique na coluna alta do gráfico superior. A área de baixo se posiciona naquele momento.|Use a roda do mouse para aproximar e arraste com o botão esquerdo para se deslocar. Procure as divisões verticais do quadro.','Há linhas demais','Use os menus Groups ou Threads para reduzir o que aparece. Comece com uma linha de trabalho por vez.'),
 L('Largura','Leia da esquerda para a direita',diagram('tasks')+'|Em cima você usou a <b>altura</b> para escolher o quadro. Aqui embaixo a <b>largura</b> mostra a duração de uma tarefa.|A busca levou 9 ms e a interface 3. A barra maior já inclui esses dois trabalhos. Somar tudo daria 24 ms e contaria o tempo duas vezes.','Como aproximar uma tarefa?','Clique com o botão direito sobre o nome dela para ajustar a linha do tempo à sua duração.'),
 L('Comparação','Procure o que mudou','No quadro lento, encontre uma tarefa larga. Leia o nome e o tempo. Volte a uma coluna de duração normal e encontre a mesma tarefa.|Se a busca passou de 2 para 9 ms, ela explica 7 ms extras. Se o quadro piorou 26 ms, ainda falta investigar o restante.','Posso somar as linhas de threads diferentes?','Essas linhas podem trabalhar ao mesmo tempo. Some apenas intervalos que você sabe que não se sobrepõem. Uma tarefa longa também pode estar esperando outra.'),
 L('Hipótese','Dê um motivo para investigar','Anote o nome da tarefa que mais mudou e a ação que coincidiu com ela. Repita a ação com apenas um elemento desativado numa cópia da cena.|!Se o pico continuar, recupere o elemento e investigue outra tarefa. Esse resultado já elimina uma hipótese.','Como interpretar um nome desconhecido?','Consulte a <a class="link" href="'+microURL+'/tag-table" target="_blank" rel="noopener">referência de tarefas do Roblox</a>. Identifique primeiro o grupo, como física ou renderização.')
]
special[244]=[
 L('Sintoma','A mochila piora a cada abertura?','Abra e feche a mochila algumas vezes. Compare o primeiro clique depois do carregamento com o vigésimo. Se a ação ficar lenta ou acontecer várias vezes, investigue o que sobreviveu ao fechamento.','Qual ferramenta escolher?','A Developer Console mostra indicadores gerais. O Script Profiler ajuda a localizar funções Luau caras. O MicroProfiler situa o trabalho dentro do quadro.'),
 L('Conexões','Conte quantas vezes o clique chega','No Studio, escolha a função que atende ao clique. Coloque uma única mensagem temporária nela. Abra e feche o painel, depois clique uma vez.|!Se aparecerem várias mensagens, procure onde a conexão é criada. Abrir o painel repetidamente pode conectar a mesma ação mais de uma vez.','Como reparar?','Conecte uma única vez durante a vida do painel ou guarde a conexão criada e use Disconnect ao encerrar. Remova a mensagem de diagnóstico antes de medir.'),
 L('Memória','Compare depois do repouso','Na Developer Console, acompanhe a memória antes de abrir a mochila, após vinte ciclos e depois de um período de repouso. Repita a sequência.|Uma subida temporária pode ser liberada pela coleta de lixo. Crescimento persistente com cada série pede investigação de referências, instâncias e conexões.','Um pico confirma vazamento?','Não. Compare várias séries sob as mesmas condições e conte objetos que deveriam ter deixado de existir.'),
 L('Diagnóstico','Cruze os resultados','Use o Script Profiler para procurar funções que acumulam tempo durante as aberturas. No MicroProfiler, localize a mesma ação na captura.|Corrija apenas uma conexão ou referência por vez. Repita os vinte ciclos e confira se o clique continua produzindo uma ação.','E se a função for barata?','Observe a quantidade de chamadas. Uma função curta repetida muitas vezes pode consumir o orçamento de um quadro.')
]
special[245]=[
 L('Escolha','Encontre seu próprio código','No projeto da arena, localize o trecho que percorre inimigos para escolher um alvo. Use um trecho curto, sem esperas. Se não tiver a arena, use a busca de salas da aula 65.|Dê a essa operação um nome reconhecível, como <b>BuscarAlvos</b>.','Por que criar uma marca?','O nome permite distinguir o trecho escolhido de outros trabalhos do motor que acontecem no mesmo quadro.'),
 L('Marcas','Marque o começo e o fim','Imediatamente antes da busca, escreva <code>debug.profilebegin("BuscarAlvos")</code>. Logo depois, feche a marca com <code>debug.profileend()</code>.|Mantenha o código que você já escreveu entre as duas marcas. Confira se nenhum return, erro ou espera interrompe a medição.','Há um return no meio','Marque a chamada da função em vez de colocar as marcas dentro dela. Guarde o valor retornado e feche a marca antes de usar a resposta.'),
 L('Leitura','Localize BuscarAlvos','Rode a cena, provoque a busca e pause a captura. Em <b>Detailed</b>, pesquise o nome com <b>Ctrl + F</b> ou <b>⌘ + F</b> quando a busca estiver disponível. Observe o tempo e as tarefas dentro da marca.','Não encontrei a marca','Confirme se a função realmente rodou durante a captura e de que lado. Um marcador de servidor não aparece na captura do cliente. Para começar, use uma operação local na janela que está observando.'),
 L('Redução','Evite trabalho desnecessário','Compare procurar em todos os inimigos com procurar apenas nos ativos. Use as mesmas posições, o mesmo alvo e a mesma câmera.|!Compare a duração de BuscarAlvos e o tempo do quadro inteiro. Confirme que os dois métodos escolheram o mesmo alvo.','A marca encolheu, mas o quadro não','Outro trabalho pode limitar o quadro. Registre o ganho local e volte à linha do tempo antes de atribuir um ganho ao jogo inteiro.')
]
special[246]=[
 L('Cenário','Defina uma comparação justa','Guarde duas versões da arena com uma única diferença. Use a mesma máquina, posição, qualidade gráfica, número de agentes e duração. Escolha uma meta antes de iniciar.|Faça três passagens por versão depois de aquecer a cena. Separe o carregamento inicial.','Não tenho centenas de inimigos','Comece com a cena que consegue repetir. Aumente a carga em pequenos grupos e pare se a máquina ficar sem resposta. Registre a quantidade efetivamente usada.'),
 L('Medição','Confira mais de um quadro',diagram('pair')+'|Os valores são ilustrativos. Um bom quadro isolado não comprova uma melhoria. Registre mediana, p95, máximo e memória das suas passagens.|Se o p95 melhorou, mas surgiu uma pausa rara, guarde a captura dessa pausa.','Qual seria uma conclusão honesta?','Indique o cenário e o aparelho. Se as medidas variam mais que o aparente ganho, classifique o resultado como inconclusivo.'),
 L('Regressão','Confira o jogo além do gráfico','Repita o percurso com as duas versões. Compare os alvos escolhidos, colisões, respostas da interface e comportamento de quem entra tarde.|Se a mudança deixou um inimigo parado ou pulou uma colisão, reverta e investigue o defeito antes de aceitá-la.','Por que reverter se ficou rápido?','A nova versão pode estar executando menos trabalho porque perdeu uma função importante.'),
 L('Entrega','Defenda sua decisão','Mostre a ação reproduzível, a coluna lenta e a tarefa investigada. Compare a mesma ação após a mudança. Decida se deve manter, reverter ou coletar mais dados.|Guarde uma limitação. Por exemplo, se mediu no computador, ainda não sabe o resultado no celular.','Quero rever os controles','Veja o <a class="link" href="'+microURL+'" target="_blank" rel="noopener">guia oficial do MicroProfiler</a> e compare sua captura com os exemplos.')
]
for(let id=241;id<=246;id++){
 special[id][3][2]+=logbook(id)
 modTasks[40].units[id-241][0]=special[id][0][1]+' '+mods[40].less[id-241]+'.'
}


const coaching={"8": ["Dê um nome a cada informação. O saldo serve para contas. O nome da arma precisa de aspas. O estoque responde sim ou não.", "Declare item com o texto Espada e disponivel com o valor true. Mantenha a variável saldo. Peça ao print os três nomes, separados por vírgulas."], "9": ["Uma leitura antes e outra depois da compra revelam exatamente onde o saldo mudou.", "Acrescente uma segunda leitura do saldo logo antes da subtração. Mantenha a que já existe depois dela."], "11": ["O preço veio de uma caixa de texto. Escrever “35” e cobrar 35 são operações diferentes.", "No Script Loja, guarde 100 em saldo. Dê o texto \"35\" a tonumber e guarde a resposta em preco. Imprima o resultado. Em outra mensagem, use crases e coloque {saldo} dentro delas. As chaves pedem o valor da variável."], "12": ["Uma etiqueta sem preço não é uma espada gratuita. Zero permite uma conta. Uma informação ausente exige uma decisão.", "Declare local preco sem atribuir nada e mostre o valor. Agora atribua 35 antes da subtração. Mostre quanto sobra de 100. Mova a atribuição para cima e compare as duas saídas."], "14": ["Há três respostas possíveis, mas só uma pode aparecer por tentativa. Se a senha estiver certa e o limite já tiver sido atingido, o bloqueio tem prioridade.", "Guarde erros e uma senha fictícia. Comece com if para o bloqueio. Use elseif para a senha correta e else para o erro restante. Cada condição termina em then e um único end fecha a decisão."], "17": ["Uma linha da tabela representa uma tentativa. Separe duas colunas, bloqueado e senhaCorreta. Para cada uma há dois valores possíveis.", "Declare os dois booleanos. Crie permitido combinando a negação do bloqueio com a exigência de senha correta. Mostre permitido e compare com as quatro linhas."], "18": ["O texto \"3\" parece número. Antes de usar o limite, descubra se a conversão realmente produziu um número.", "Use o texto “3” como entrada. Guarde o resultado de tonumber em erros. Use o primeiro ramo para o caso nil. Só no próximo ramo compare com três. Troque a entrada por letras e confira qual caminho é executado."], "19": ["A porta só abre se duas propriedades mudarem. Agrupe essas mudanças para não precisar lembrar das duas a cada uso.", "Comece com local function abrir() e termine com end. Entre eles, use workspace.Porta para desligar CanCollide e ajustar Transparency para 0.6. Rode. Agora escreva abrir() depois do end e compare."], "20": ["Uma função pode informar se uma peça bloqueia sem fazer nenhuma mudança no mundo.", "Dê à função bloqueia um parâmetro chamado peca. Use return para devolver a propriedade CanCollide dessa peça. Fora da função, mostre a resposta de bloqueia(workspace.Porta)."], "21": ["Guardar o nome da função permite decidir mais tarde quando executá-la.", "Crie a função avisar que imprime uma palavra. Atribua avisar, sem parênteses, à variável acao. Observe o silêncio. Depois use acao() e ouça a diferença no Output."], "22": ["Quem vai chamar a função agora é o evento. Ele informa qual peça encostou na placa.", "Crie a função tocou com um parâmetro parte. Mostre parte.Name. Depois do end, conecte a função ao evento usando script.Parent.Touched:Connect(tocou). Evite chamar tocou ao conectar."], "23": ["Um pé é uma peça. Para saber se faz parte de um personagem, suba até o modelo que o contém.", "Use o contato da aula 22. Guarde parte.Parent em modelo. Se não houver modelo, encerre a função com return. Procure um Humanoid no modelo usando FindFirstChildOfClass. Só anuncie o toque se a busca encontrar o objeto. Isso também pode incluir um NPC."], "24": ["O primeiro pé abre a porta. O segundo encontra a porta aberta. Para lembrar o primeiro toque, guarde o estado fora da função.", "Mantenha a função abrir da aula 19 e o filtro da 23. Declare aberta como falso antes da conexão. No início de aoTocar, saia se aberta já for verdadeira. Depois de validar o personagem, marque aberta e só então chame abrir."], "25": ["Dentro de um bloco, um nome local novo pode esconder um nome que já existia.", "Declare dano com 10. Abra um bloco do…end e crie outro dano local com 20. Mostre o valor dentro e depois do bloco."], "26": ["Se a defesa já absorveu todo o ataque, o restante da conta não precisa acontecer.", "Escreva uma função com ataque e defesa. Use return 0 quando a defesa alcançar o ataque. No caminho restante devolva a diferença."], "27": ["O placar precisa dos pontos. O som quer saber se houve bloqueio. Os dois usam o mesmo cálculo.", "Devolva o dano limitado a zero e, separado por vírgula, o resultado da comparação com zero. Na chamada, receba pontos e bloqueado em dois nomes."], "28": ["Duas armas podem guardar bônus diferentes sem uma variável global.", "Defina uma função que recebe o bônus e devolve outra função. A interna recebe a base e usa o bônus de fora. Crie duas armas e passe a mesma base para ambas."], "29": ["A regra do bônus varia, mas o lugar que a usa pode permanecer igual.", "Escreva uma função aplicar que recebe um número e uma função. Dentro dela, chame a segunda passando o primeiro. Compare dobrar e somar três."], "30": ["O primeiro limite evita transformar defesa em cura. O segundo impede vida negativa.", "Calcule o dano efetivo antes da vida restante. Em cada conta, use math.max para escolher entre zero e o resultado. Devolva a vida sem alterar o alvo."], "31": ["Cada volta usa o próximo número para encontrar o piso correspondente.", "Crie Piso1, Piso2 e Piso3 em Workspace. Use um for numérico de 1 a 3. Junte o texto Piso ao índice com dois pontos consecutivos. Consulte o nome formado entre colchetes em workspace."], "32": ["A repetição precisa de uma saída. Escreva a mudança do contador antes de apertar Play.", "Comece em 3. Dentro de while n > 0 do, mostre n, espere um segundo com task.wait e reduza n em um. Feche com end. Compare com repeat…until começando em zero."], "33": ["Pular um piso ainda permite chegar ao próximo. Interromper o percurso elimina todos os seguintes.", "Percorra de 1 a 5. Antes de imprimir o índice, use continue no segundo e break no quarto. Anote quais números apareceram."], "34": ["O símbolo de comprimento mede bytes. Uma letra acentuada pode ocupar mais de um.", "Compare o operador # com utf8.len sobre a mesma palavra. Em Piso12, experimente a máscara %d+ com string.match para isolar os dígitos."], "35": ["Desligar a colisão é imediato. Restaurá-la é um trabalho para depois.", "Guarde a referência a Piso1. Desligue CanCollide e crie uma função que religue. Agende essa função em task.delay com dois segundos. Mostre uma mensagem logo após agendar."], "36": ["Um aviso programado antes do reinício ainda pode chegar depois dele.", "Aumente o número da rodada a cada início. Guarde uma cópia local no agendamento. Quando o aviso chegar, compare os dois números antes de mexer no piso."], "37": ["Em Luau, o primeiro slot da lista começa em 1.", "Escolha dois objetos e coloque os nomes entre chaves, separados por vírgula. Mostre o primeiro e o terceiro slot."], "38": ["Inserir no fim muda o tamanho da mochila.", "Acrescente uma poção com table.insert. Use o tamanho da lista como posição para descobrir o último item."], "39": ["Uma volta corresponde a um slot ocupado.", "Use for i, item in itens do. Dentro do laço, mostre índice e nome. Feche com end e compare a sequência com a lista."], "40": ["Quando a busca não encontra um item, ela não devolve uma posição utilizável.", "Guarde o resultado de table.find. Só use table.remove se a posição existir. Procure um escudo ausente e compare o tamanho antes e depois."], "41": ["Ao remover da esquerda para a direita, o vizinho pode escorregar para uma posição já visitada.", "Comece no último índice e avance com passo negativo até 1. Remova apenas o nome procurado. Faça primeiro com duas pedras consecutivas."], "42": ["Ordenar altera a própria lista. Guarde uma referência para comparação usando uma cópia.", "Use table.clone antes de ordenar. Passe a table.sort uma função que diga se o primeiro nome vem antes do segundo. Confira o primeiro item de cada lista."], "43": ["O ID é a chave. O nome que aparece na tela pode mudar.", "Crie um catálogo em que ferro aponta para uma tabela com nome e preço. Mude o nome e tente consultar o preço pelo mesmo ID."], "44": ["Uma bolsa vazia ainda não tem uma quantidade de ferro.", "Antes de somar 3, use o valor de ferro ou zero. Em outra tabela, registre com true as receitas já conhecidas. Consulte uma receita ausente."], "45": ["Dois nomes podem apontar para o mesmo objeto.", "Atribua a bolsa a outra variável sem clonar. Mude o ferro pela segunda variável. Compare a primeira com a segunda e depois com uma bolsa criada agora com o mesmo conteúdo."], "46": ["Clonar apenas o recipiente deixa a lista de dentro compartilhada.", "Clone a bolsa, altere o ferro dentro de itens e observe a original. Refaça clonando também itens antes da alteração."], "47": ["Você precisa observar exatamente quando o ferro muda.", "Guarde 5 ferros e desconte 3 na linha seguinte. Clique na margem dessa linha para pausar antes da mudança. Avance uma instrução."], "49": ["O servidor inicia o Script. O módulo só fornece o catálogo quando alguém o solicita.", "No ModuleScript Arsenal, crie uma tabela e dê a ela uma função preco sem parâmetros que devolva 40. No final, devolva a tabela. No Script Loja, carregue o irmão com require(script.Parent.Arsenal) e chame preco no valor recebido."], "50": ["A primeira leitura carrega o módulo. A seguinte, no mesmo ambiente, reutiliza o resultado.", "Guarde o retorno de dois require do mesmo Arsenal em nomes distintos. Compare as referências e conte quantas vezes o início do módulo foi executado."], "51": ["O editor pode avisar que um preço tem o tipo errado antes de executar o jogo.", "Escreva --!strict na primeira linha. Declare uma variável com a anotação : number. Compare atribuir 40 e atribuir o texto \"40\". Veja a análise do Script."], "52": ["Uma arma pode existir sem bônus. Isso é diferente de não encontrar a arma.", "Defina o tipo Arma com dano numérico e bonus opcional usando number?. Ao calcular o total, trate o bônus ausente como zero. Experimente dano 8 sem o campo bonus."], "53": ["Um resultado de sucesso tem preço. Uma falha tem motivo. O campo ok indica qual deles faz sentido.", "Defina dois formatos de tabela. Dê a um o campo ok verdadeiro, ao outro falso. Una os formatos com | e leia preco somente no ramo de sucesso."], "54": ["Um dado desconhecido ainda não permite operações próprias de texto.", "Receba unknown. Use type para identificar uma string, devolva o ID nesse caso e nil nos demais. Compare uma palavra e o número 4."], "55": ["O custo aqui é a quantidade de posições examinadas, não a duração do print.", "Inicie o contador em zero, incremente a cada visita e encerre ao encontrar o nome. Mova o alvo do início ao fim."], "56": ["Um laço dentro do outro repete uma visita completa para cada elemento.", "Conte uma operação por par de índices em dois laços de mesmo tamanho. Repita com o dobro de jogadores."], "57": ["A lista guarda quem chegou primeiro. O conjunto responde quem já entrou.", "Antes de inserir, procure a chave do nome no conjunto. Se já existir, avance. Se não, marque a presença e acrescente o nome no fim da lista."], "58": ["Em uma estrutura sai quem chegou primeiro. Na outra sai quem chegou por último.", "Clone a fila. Remova a posição 1 da primeira lista. Na cópia, use table.remove sem posição. Compare as pessoas chamadas."], "59": ["A busca binária só funciona aqui porque os preços estão em ordem. O meio separa candidatos menores dos maiores.", "Guarde o primeiro e o último índice. Arredonde a média para baixo. Se o valor central for pequeno demais, avance o início além do meio. Se for grande demais, recue o fim. Termine quando os limites se cruzarem."], "61": ["Você consegue chegar a C sem ter uma porta direta para C.", "Crie uma tabela por sala com os nomes das saídas. Leia a primeira saída de A e use esse nome como chave para consultar o próximo destino."], "63": ["Cada chamada precisa reconhecer quando já terminou o caminho.", "Antes de visitar uma sala, encerre se ela não existir ou se já tiver sido marcada. Marque antes de chamar a função de novo. Desenhe a pilha de chamadas para A, B e C."], "65": ["A fila visita todas as salas a um passo antes de visitar as que ficam a dois.", "Comece com A e distância zero. Tire a primeira sala pendente, percorra as vizinhas inéditas e registre a distância anterior mais um antes de enfileirar. Avance o índice de leitura até o fim."], "66": ["Uma sala que ainda está no caminho atual é diferente de uma sala já explorada.", "Use um conjunto para salas ativas e outro para concluídas. Marque ao entrar. Só retire de ativas depois de voltar de todas as saídas. Uma seta para uma sala ativa revela um ciclo dirigido."], "67": ["O tipo do primeiro elemento vem da lista recebida.", "Dê à função o parâmetro de tipo <T>. Receba uma lista {T} e declare o retorno T?. Compare uma lista de níveis e uma vazia."], "68": ["O número de argumentos pode variar sem embrulhar tudo numa lista.", "Use reticências para receber e devolver os argumentos. Conserve a sequência de tipos com T... e compare os retornos de uma e de três entradas."], "72": ["A ocupação pertence ao slot. O nome do capacete não pode substituir essa decisão.", "Consulte o slot antes de escrever. Se estiver ocupado devolva falso. Caso contrário guarde o equipamento e devolva verdadeiro."], "74": ["O modelo fica protegido no servidor. Só a cópia entra no mundo.", "Procure Sala em ServerStorage, use Clone e mude apenas o Parent da cópia para Workspace. Observe onde cada uma aparece."], "76": ["Destruir uma cópia não deve apagar a origem.", "Clone o molde da aula 74 e dê um nome visível à cópia. Use Destroy apenas nela e confira se consegue gerar outra."], "80": ["Um atributo pode avisar quando muda. Não é preciso verificar a cada quadro.", "No Script da porta, conecte uma função a GetAttributeChangedSignal para Duracao. Dentro dela leia o valor com GetAttribute e mostre no Output."], "82": ["Uma consulta inicial não conhece objetos que ainda não existem.", "Crie uma função de registro que recebe a peça. Ligue-a ao sinal de adição de tag do CollectionService e aplique a mesma função às peças já retornadas por GetTagged."], "86": ["Cada passo contribui com velocidade multiplicada pela duração daquele passo.", "Acumule 6 vezes a fração de segundo por passo. Use primeiro 30 passos, depois 60. Zere a posição entre os ensaios."], "88": ["Suspender a função preserva o ponto onde ela parou.", "Crie a corrotina com coroutine.create. Dentro dela suspenda em “Armada” usando yield. Retome duas vezes com resume e compare o estado após cada retomada."], "91": ["Uma rodada só aceita certas mudanças a partir do estado atual.", "Crie uma tabela que associe cada estado ao seu próximo permitido. Compare o pedido com essa entrada antes de atualizar a rodada."], "98": ["Subtrair um ponto do outro cria um deslocamento.", "Use destino menos origem e mostre Magnitude. Confira se é maior que zero antes de consultar Unit."], "100": ["Oito direções dividem a volta em passos de 45 graus.", "Converta cada ângulo com math.rad e use seno e cosseno para as duas coordenadas horizontais. Marque os pontos à mesma distância da torre."], "104": ["A frente local acompanha a rotação da base.", "Desloque dois studs pelo Z local negativo com PointToWorldSpace. Compare com somar dois studs num eixo fixo do mundo."], "110": ["Para manter a mesma mudança de velocidade, uma massa maior exige impulso maior.", "Escolha uma velocidade vertical. Multiplique o vetor por AssemblyMass e use ApplyImpulse na peça solta. Compare com uma peça de massa diferente."], "116": ["O comprimento do vetor é o alcance da consulta.", "Escolha como origem um ponto acima da Baseplate. Use workspace:Raycast com uma direção para baixo. Só leia Instance se o retorno existir."], "121": ["Ver o jogador conectado e ver o corpo dele são coisas diferentes.", "Observe PlayerAdded no servidor. Registre o nome e o UserId. Use a mesma função para os jogadores já presentes quando o Script começa."], "137": ["Se a recompensa já foi entregue, receber o mesmo pedido outra vez precisa devolver o mesmo resultado.", "Separe por jogador e rodada. Confira se o ID do baú já consta no registro. Marque o resgate antes de qualquer espera. Simule duas chamadas com o mesmo baú."], "141": ["Uma mensagem antiga pode chegar por último.", "Guarde a maior revisão aplicada. Receba 7, 9 e 8 e só substitua a tela quando chegar um número maior que o guardado."], "145": ["A conexão persiste quando o corpo desaparece.", "No LocalScript, acompanhe CharacterAdded. Registre o modelo recebido e o ID do jogador. Trate também um personagem que já estava presente ao conectar."], "151": ["Correr é uma ação. E e o botão do controle são maneiras de pedir essa ação.", "Crie uma pasta Inputs em ReplicatedStorage e coloque um InputContext dentro dela. Dentro dele crie uma InputAction do tipo Bool para Dash. Adicione um InputBinding para cada tecla ou botão. Observe Pressed uma vez por acionamento antes de mover o avatar."], "157": ["A tela mostra a situação da mochila. Um botão não precisa guardar o inventário.", "Crie ScreenGui em StarterGui e um TextButton dentro dele. No LocalScript do botão guarde um booleano. Quando Activated disparar, inverta o estado e escolha a legenda correspondente."], "168": ["Um efeito curto precisa de uma hora para terminar.", "Coloque um ParticleEmitter desativado na peça. Use Emit para uma única rajada. Em uma cópia do emissor, experimente agendar a remoção com Debris depois da vida das partículas."], "172": ["O sorteio fica mais fácil de conferir sem aleatoriedade.", "Faça uma função que recebe de 1 a 10. Compare primeiro com o limite 7, depois 9. Percorra todos os números e conte os resultados antes de ligar o sorteio."], "176": ["O prazo de recarga pode ser consultado sem esperar pelo relógio.", "Passe o instante para a função. Recuse um valor anterior ao prazo. Quando aceitar, calcule o próximo prazo somando três ao instante recebido."], "182": ["O guardião precisa decidir o que sabe antes de decidir para onde andar.", "Receba duas informações, alvo visível e memória da posição. Com visão, persiga. Com memória apenas, procure. Sem nenhuma delas, patrulhe."], "184": ["Num heap mínimo, só a raiz precisa ser o menor valor. Cada pai é menor ou igual aos próprios filhos.", "Adicione um custo no fim. Enquanto for menor que o pai, troque os dois. O pai do índice i fica em math.floor(i/2). Ao retirar a raiz, mova o último para o topo e desça pelo menor filho entre 2i e 2i+1. Pare quando não houver filho menor."], "185": ["Dijkstra escolhe o menor custo já conhecido. A* soma uma previsão do que falta. Para comparar, comece com previsão zero.", "Use A→B com custo 5 e A→C→B com dois trechos de custo 1. Registre custo e antecessor. Ao retirar C, compare chegar a B por C com os 5 anteriores. Atualize a prioridade se melhorar. Só encerre ao retirar B como melhor candidato. Refaça com estimativas A=2, C=1 e B=0."], "189": ["Consumir o primeiro ingrediente antes de conferir o segundo pode apagar um item sem fabricar nada.", "Separe a função em duas passagens. Na primeira só consulte as quantidades. Se todas forem suficientes, faça os descontos na segunda, sem ceder a execução entre elas."], "193": ["Um nome pode mudar. O identificador do jogador deve continuar levando ao mesmo registro.", "Em uma tabela local, use o ID fictício 7 como chave. Guarde versão, experiência e uma lista de IDs de itens. Consulte a mesma chave depois de mudar só o nome exibido."], "196": ["Uma consulta bem-sucedida sem valor e uma consulta que falhou são situações diferentes.", "Separe um adaptador de leitura da lógica de entrada. Na primeira chamada simule um erro. Observe os dois retornos de pcall. Crie o perfil padrão somente quando a chamada tiver sucesso e não existir registro."], "197": ["Cada alteração usa o saldo mais recente. Guardar o ID do pedido evita aplicar o mesmo crédito duas vezes.", "Faça uma função que recebe o perfil e uma operação. Se o ID já estiver registrado, devolva o perfil intacto. Senão, atualize o saldo e marque o ID na mesma transformação."], "198": ["Dois servidores podem tentar atualizar o mesmo perfil. Separar leitura e gravação permite que o último apague o ganho do primeiro.", "Use a transformação da aula anterior dentro de UpdateAsync. Ela pode ser chamada de novo, então não espere, não entregue objetos e não altere nada fora do registro. Proteja a chamada com pcall. Compare uma chave ausente com uma leitura que falhou."], "199": ["Uma nova tentativa imediata pode piorar a disputa por recursos.", "No adaptador, recuse as duas primeiras gravações. Defina um limite de três tentativas e aumente o intervalo após cada falha transitória. Registre cada chamada e interrompa ao obter sucesso."], "200": ["O encerramento não é garantia de que todos os dados serão gravados a tempo.", "Use BindToClose para identificar os perfis ainda pendentes. Compare com a lista já salva na saída de cada jogador. Marque as operações em andamento e evite iniciar outra gravação igual."], "201": ["Uma sessão antiga pode reaparecer após outra assumir o registro.", "Guarde uma geração com o perfil. Quando uma sessão assumir, aumente esse número. Na alteração atômica, recuse uma escrita se a geração do autor não for mais a atual."], "202": ["Uma migração pode ser chamada mais de uma vez.", "Crie um perfil de versão 1 com uma arma. Transforme a arma em uma lista de itens apenas se a versão ainda for 1. Atualize a versão no mesmo resultado e repita a conversão."], "206": ["Uma vaga temporária precisa expirar mesmo quando a pessoa não avisa que saiu.", "Guarde o prazo de Ana em uma tabela. Passe instantes 19 e 20 para a função de limpeza. Remova a entrada quando o instante alcançar o prazo."], "215": ["Receber dados é diferente de receber um preço utilizável.", "Guarde o último catálogo válido. Antes de substituí-lo verifique a estrutura, o tipo, a faixa e se o número é finito. Simule uma resposta sem preço."], "217": ["A célula precisa ter um único dono mesmo com dois pedidos muito próximos.", "Use o nome A1 como chave em uma tabela no servidor. Consulte e reserve sem espera entre as duas ações. Repita com outro construtor na mesma célula e compare o ocupante."], "224": ["Um relógio que você pode substituir torna o limite reproduzível.", "Faça a regra receber uma função em vez de consultar a hora diretamente. Passe primeiro uma que devolva 4 e depois outra que devolva 5. Use o mesmo prazo."], "233": ["Uma regra pode ser verdadeira para muitos pares de entrada, mesmo sem uma lista de resultados pronta.", "Varie a vida entre 0 e 10 e o dano entre 0 e 12. Para cada par, use assert para exigir vida restante entre zero e o valor anterior. Guarde os dois números na mensagem de falha."], "240": ["Uma boa verificação falha quando a regra deixa de funcionar.", "Use a função de vida da aula 30. Confira os pares vida e dano (10,3), (3,8) e (0,1). Escreva uma verificação para cada saída. Troque temporariamente o limite inferior por 5 e descubra qual caso acusa primeiro."], "250": ["O alvo mais próximo pode estar na célula ao lado.", "Divida a posição por 10 e use math.floor. Classifique −1, 0, 9 e 10. Compare as posições 9 e 10 antes de limitar a busca à célula atual."], "258": ["Uma versão antiga pode não entender o formato novo.", "Em uma cópia com saldo 85 e versão 2, faça o leitor da versão 1 identificar a incompatibilidade e encerrar sem escrever. Compare a cópia antes e depois."], "260": ["A pergunta decide quem entra no denominador.", "Registre dez entradas, oito visitas à loja e quatro compras. Faça uma função que divida compras pela população escolhida e trate uma população vazia."], "292": ["O deslocamento é contado em bytes e começa em zero.", "Reserve quatro bytes com buffer.create. Use writeu32 no início e leia com readu32 no mesmo deslocamento. Compare o retorno com 300."], "295": ["Decoração e terreno não devem disputar a mesma sequência de sorteios.", "Crie dois objetos Random com sementes fixas diferentes. Gere uma altura, sorteie árvores no segundo fluxo e gere a próxima altura no primeiro. Repita com mais árvores."], "301": ["Uma decisão previsível precisa de um critério de desempate.", "Compare pontuações de perigo e vantagem. Escolha uma ação para o empate e registre três situações em que uma troca de decisão seria justificável."], "309": ["Uma lista de tamanho fixo volta à primeira posição quando enche.", "Use o resto de (sequência menos um) por quatro e some um para obter o índice. Guarde os números de 1 a 5 e recupere a sequência válida do mais antigo ao novo."], "313": ["Listar os alvos primeiro permite avaliar a operação sem alterar o cenário.", "Percorra GetDescendants de Workspace. Restrinja a BasePart, procure o atributo Porta e mostre GetFullName de quem ainda tiver o nome padrão."], "321": ["A mesma interface pode representar ausência, carregamento ou uma coleção preenchida.", "Receba os itens numa função. Separe nil de lista vazia antes de contar elementos. Devolva só uma legenda. Aplique-a ao botão da mochila."], "328": ["Um recibo repetido pode chegar após o reinício. A marca e o benefício precisam persistir juntos.", "Use dados locais de estudo. Crie um registro de IDs processados. Simule r1, r1 e r2, com cinco moedas cada. Depois represente uma interrupção e a recuperação do registro."], "331": ["Girar a porta pelo centro desloca as duas bordas. Uma dobradiça precisa ficar no lugar.", "Selecione a peça. Em Model, edite o pivô e leve-o até a borda vertical. Termine a edição e gire 90 graus. Compare a posição dessa borda antes e depois."], "13": ["O terceiro erro já bloqueia a entrada. O símbolo de igualdade decide se o 3 está incluído.", "Declare tentativas com o número de erros anteriores. Mostre no Output o resultado de tentativas >= 3. Depois remova apenas o igual e repita."], "15": ["Um cofre bloqueado deve recusar até quem tem uma chave. Quando está livre, senha ou chave bastam.", "Guarde três booleanos, bloqueado, chave e senhaOk. Agrupe as duas formas de entrar entre parênteses com or. Use and para exigir também que o cofre esteja livre."], "16": ["Em Luau, uma string vazia ainda existe. Uma decisão baseada só na existência deixa passar texto vazio.", "Crie entrada com aspas vazias. Compare um if que usa entrada sozinha com outro que exige entrada diferente de \"\". Em Luau, ~= significa diferente."], "64": ["Um índice de sala guarda só as saídas existentes.", "Dê a A duas saídas, para B e C. B leva a C. C não tem saída. Percorra apenas a lista de A e mostre os vizinhos."], "69": ["Uma função que usa dois-pontos recebe o próprio objeto como self.", "Crie um equipamento com nível 3. Declare o método ler com dois-pontos e devolva self.nivel. Compare com uma chamada por ponto passando o item como primeiro argumento."], "70": ["Quando a chave falta no item, __index pode indicar onde consultar o padrão.", "Guarde a raridade comum numa tabela base. Use setmetatable para apontar __index do item para essa tabela. Leia a raridade antes e depois de defini-la diretamente."], "77": ["A busca pode falhar porque a peça ainda não chegou ou porque o nome está errado.", "Consulte Porta no Workspace com WaitForChild e limite de três segundos. Se o retorno for nil, avise e saia antes de acessar qualquer propriedade."], "87": ["Uma tarefa adiada dá à instrução atual a chance de terminar primeiro.", "Agende uma mensagem com task.defer e escreva outra logo depois, fora da função agendada. Compare a ordem das mensagens."], "105": ["O primeiro deslocamento muda o ponto em torno do qual você gira.", "Crie uma rotação de 90 graus em Y e um deslocamento de 5 studs em X. Multiplique as transformações nas duas ordens e compare Position."], "171": ["O primeiro sorteio de dois geradores iguais deve coincidir.", "Crie dois geradores com Random.new usando a mesma semente. Chame NextInteger no mesmo intervalo em cada um e altere a ordem de uma chamada."], "212": ["Interpretar JSON só verifica o formato da mensagem. O valor do preço ainda pode estar errado.", "Use JSONDecode do HttpService sobre um texto local. Proteja a conversão com pcall. No caminho de sucesso verifique se o custo existe e é numérico antes de atualizar o catálogo."], "230": ["O limite de compra é o menor saldo aceito. O caso exatamente no limite distingue > de >=.", "Crie uma função que recebe saldo e devolve se pode comprar por 10. Use assert para declarar o resultado esperado para 9 e 10. Troque o operador e observe a primeira falha."]}
const milestones=["Na sua sala de fuga, deixe as duas paredes lado a lado. Salve antes de alterar a primeira. Atravesse uma e confirme que a outra bloqueia.", "Exiba no Output o custo de uma chave e o saldo restante. Mude apenas o preço e confira se a conta acompanha.", "Use uma combinação fictícia na sala. Três erros anteriores devem bloquear até uma combinação correta.", "Ligue o cofre à placa da sala. Uma senha errada não abre a porta mesmo que os dois pés toquem a placa.", "Faça a primeira queda da torre retirar vida. Uma proteção absorve exatamente uma queda e desaparece.", "Ligue o temporizador a dois pisos de durações diferentes. Reiniciar a torre deve invalidar ambos os temporizadores.", "Guarde os fragmentos da torre numa lista. Colete três, reinicie e confira que não restou nenhum.", "Troque a receita da forja por uma proteção feita de três fragmentos. Uma tentativa com dois não consome nada.", "Registre dois equipamentos com o mesmo nome e IDs diferentes. Só a chave de ID correto abre a saída do labirinto.", "Crie uma fila de salas descobertas e um conjunto das já visitadas. Duas portas para a mesma sala geram uma só entrada.", "Dê ao labirinto um caminho curto bloqueado e um desvio longo. Verifique a rota antes e depois de pegar a chave.", "Adicione uma nova chave ao catálogo sem editar o algoritmo de navegação. Registre o caminho com e sem a chave.", "Gere a primeira sala da arena. Mantenha o modelo original disponível para a segunda rodada.", "Aplique o mesmo comportamento às portas de três salas com tempos de abertura diferentes. Remova uma e conte quantas respondem.", "Ligue a contagem ao desastre da arena. Interrompa a rodada um segundo antes do fim. Nada deve disparar na próxima.", "Execute duas rodadas completas da arena. A segunda deve começar sem sinais da sala anterior.", "Mostre em que ponto o leitor do laboratório detecta um alvo lateral. Confirme o limite com dois ângulos próximos.", "Leve a plataforma até o refletor. Um ponto marcado no piso deve chegar sempre à mesma altura.", "Faça o projétil atingir um alvo de treino sem empurrar a base. Compare o efeito com duas massas.", "Deixe a saída bloqueada até o último reflexo atingir o alvo. Mova um espelho e confira o novo trajeto.", "Separe dois aliados de um adversário. Depois do renascimento, o placar continua associado à equipe correta.", "Substitua o botão por duas placas. Exija participantes distintos e anule a autorização se um deles sair antes da captura.", "Use o identificador da rodada para impedir uma segunda recompensa pela mesma bandeira. Recomece com outro ID.", "Entre com o segundo jogador depois de uma captura. Confira o dono atual e o total de pontos nos dois clientes.", "Transforme o avatar durante a rodada e reinicie o personagem. Verifique se a habilidade antiga parou de responder.", "Reutilize o mesmo pedido de dash no teclado e no toque. Um menu aberto deve impedir o disparo.", "Mostre a recarga sem depender de cor. Troque de dispositivo durante a espera sem reiniciar o contador.", "Interrompa a preparação. Remova partículas e som pendentes e repita com os efeitos de câmera reduzidos.", "Defina os pesos dos itens do chefe. Use uma semente para reproduzir uma sequência de recompensas.", "Interrompa um ataque do chefe antes do impacto. O dano agendado deve ser cancelado.", "Crie uma segunda fase ao atingir metade da vida. Bloqueie a rota principal e registre como o chefe reage.", "Exija dois ingredientes da expedição. Uma nova tentativa de entregar a mesma missão não concede um segundo prêmio.", "Defina o perfil do RPG. Depois de carregar a mochila, reconstrua cada item por ID sem depender de uma peça antiga.", "Interrompa a gravação da recompensa. Repita a operação pelo mesmo ID, reabra o perfil e confira o saldo.", "Coloque a equipe do RPG numa fila com prazo. Simule uma transferência parcial e devolva os jogadores restantes à fila.", "Simule um catálogo indisponível durante o retorno. Preserve o último preço válido sem duplicar o item comprado.", "Escolha uma regra antiga e descreva três comportamentos que devem sobreviver à reforma. Registre um cenário que não vai atender.", "Isole o armazenamento atrás de funções de leitura e gravação. Alterne entre dois repositórios sem editar a regra.", "Reproduza um defeito do sistema antigo. A mesma verificação deve falhar antes da alteração e passar depois.", "Outra pessoa deve conseguir voltar à versão anterior. Faça primeiro o ensaio numa cópia e registre cada passo.", "Escolha um aparelho e um limite de tempo de quadro. Compare versões com os mesmos jogadores e o mesmo número de entidades.", "Aumente o cenário sem alterar o trajeto usado para medir. Registre quando um objeto distante volta a ser interativo.", "Prepare uma cópia privada de lançamento. Verifique direitos dos recursos, acessibilidade e compatibilidade da versão anterior.", "Registre um incidente simulado, reverta a alteração e demonstre a recuperação com o mesmo indicador que detectou a falha.", "Guarde o primeiro protótipo jogável. Escolha uma trilha que reduza o maior risco e preserve uma sessão de referência.", "Integre o recurso da trilha. Demonstre começo, decisão, consequência e reinício sem instruções externas.", "Faça uma cópia identificada com a versão. Outro jogador deve conseguir repetir o percurso documentado antes da mudança.", "Mostre o mesmo recurso antes e depois. Reabra os dados antigos e prove que uma regra fora do pedido continua igual.", "Troque uma regra do protótipo pela biblioteca tipada. Compare o resultado e meça o custo de inicialização.", "Substitua uma sala do protótipo por uma versão gerada. A mesma semente deve restaurar a entrada e a saída.", "Integre um grupo de agentes. Compare o maior atraso de reação com e sem atualizações distribuídas.", "Use o controlador na parte mais difícil do percurso. Observe dois clientes e registre correções de posição.", "Rode o inspetor sobre o protótipo. Guarde o número de problemas corrigidos e desfaça uma edição em lote.", "Substitua um painel do protótipo. Mostre a mesma seleção antes e depois da reordenação de itens.", "Inclua um benefício fictício no protótipo. O jogador que recusou a oferta ainda deve completar o ciclo principal.", "Integre uma fachada ou porta ao protótipo. Repita o trajeto com a mesma câmera e compare custo e legibilidade."]
mods[47].goal='Entregue uma mudança solicitada após a versão de referência.'
mods[55].goal='Monte e otimize uma cena com peças nativas e orçamento explícito.'
mods[55].less[0]='Ajuste escala, origem e pivô no Studio'
mods[55].less[1]='Confira dimensões e eixos ao transportar uma peça'
mods[55].less[2]='Compare materiais, iluminação e escala de textura'
mods[25].less[0]='Separe ações e controles com Input Action System'
mods[42].less[3]='Diferencie TextChatService e filtragem de texto personalizado'
mods[13].less[4]='Gerencie conexões e eventos adiados com Disconnect'
mods[39].less[4]='Audite dependências e permissões de scripts'
const reading={
 19:['projects/data-model','Hierarquia','Localize Porta e Placa em Workspace. Qual delas contém o Script?'],
 22:['scripting/events','Eventos','Conectar uma função registra uma reação. Chamar a função naquele momento executaria a reação antes do toque.'],
 47:['studio/debugging','Depurador','Adicione uma expressão à janela Watch. Use Step Over para avançar sem entrar na função chamada. Observe o primeiro ponto em que o valor muda.'],
 49:['scripting/module','ModuleScript','O Script inicia a ação. O módulo devolve um valor para quem o importa. Evite fazer dois módulos exigirem um ao outro durante a inicialização.'],
 75:['projects/data-model','Contextos de execução','LocalScript é executado no cliente em locais apropriados. Confira também RunContext em Scripts. Mova apenas uma cópia de estudo e confira onde o Output aparece.'],
 83:['scripting/events/deferred','Eventos adiados','Um evento adiado pode rodar só no próximo ponto de retomada. Não dependa de uma chamada já ter alterado a variável na linha seguinte. Guarde a conexão e desconecte ao remover o componente.'],
 85:['performance-optimization/microprofiler/task-scheduler','Agendador','Antes da simulação é possível preparar uma força. Depois dela, leia o resultado. Reserve o trabalho anterior à renderização para ajustes visuais que dependem desse momento.'],
 121:['studio/testing-modes','Servidor e Clientes','Inicie duas janelas de cliente e localize a janela do servidor. Compare a mesma propriedade nas três. Uma leitura só da visão local é insuficiente para saber o que foi replicado.'],
 128:['scripting/events/remote','RemoteEvent','FireServer envia ao servidor. FireClient escolhe um destinatário. FireAllClients envia a todos. Retorno de uma chamada local não comprova recebimento pela outra máquina.'],
 134:['scripting/security/client-server-boundary','Validação no servidor','Para cada pedido, confira formato, permissão, estado atual e frequência. Um identificador válido não comprova que o personagem está perto do baú.'],
 151:['input/input-action-system','Input Action System','A ação descreve a intenção. Os vínculos traduzem teclado, controle ou botão de tela. Associe o botão de toque pela propriedade UIButton e teste cada dispositivo disponível.'],
 162:['production/publishing/accessibility','Acessibilidade','Amplie o texto, desligue o som e reduza o movimento. Mantenha legível o aviso de recarga. Confira se o foco não fica preso quando um item some.'],
 183:['characters/pathfinding','PathfindingService','Crie o caminho, calcule a rota e confira o status antes de seguir os pontos. Se o sinal Blocked indicar um ponto à frente, recalcule. Remova as conexões da rota abandonada.'],
 198:['cloud-services/data-stores','Armazenamento','O acesso do Studio pode atingir os mesmos dados da experiência publicada. Mantenha o ensaio conectado em uma experiência de desenvolvimento distinta.'],
 201:['cloud-services/data-stores/best-practices','Posse de sessão','Compare o identificador de sessão dentro da atualização. Libere a posse ao sair e defina recuperação quando o servidor anterior não encerra normalmente.'],
 239:['scripting/capabilities','Permissões de scripts','Antes de integrar uma dependência, identifique o que ela executa, quais recursos acessa e se realmente precisa disso. Mantenha uma versão conhecida para reversão.'],
 241:['performance-optimization/microprofiler','MicroProfiler','Reveja a seção sobre tempo por quadro. A altura de cada coluna representa tempo em milissegundos.'],
 242:['performance-optimization/identify','Identificação de gargalos','Separe custo do primeiro carregamento, pior quadro isolado e lentidão persistente. Cada padrão sugere um experimento diferente.'],
 243:['performance-optimization/microprofiler/tag-table','Referência de tarefas','Escolha o nome observado na captura. Consulte só essa entrada e anote que ação da sua cena pode afetá-la.'],
 244:['studio/optimization/memory-usage','Memória','Compare períodos equivalentes. Um pico logo após criar objetos não prova que eles ficaram retidos.'],
 245:['studio/optimization/scriptprofiler','Script Profiler','O Script Profiler fica na Developer Console e ajuda a localizar funções por custo de CPU. Use o MicroProfiler para localizar o momento de uma ocorrência.'],
 246:['performance-optimization/microprofiler','Leitura de capturas','Conserve uma captura de referência e anote o aparelho e a cena antes de comparar.'],
 247:['workspace/streaming','Streaming','A referência local pode desaparecer e voltar. Separe o estado que o servidor conserva da representação temporária no cliente. Recrie os indicadores sem duplicar conexões.'],
 252:['scripting/multithreading','Parallel Luau','Confirme a indicação de segurança de cada membro na referência da API. Calcule em paralelo apenas onde for permitido. Sincronize antes de modificar o mundo quando necessário.'],
 256:['ui/text-filtering','Filtragem','Para mensagens entre jogadores, consulte também as <a class="link" href="https://create.roblox.com/docs/pt-br/chat/guidelines" target="_blank" rel="noopener">diretrizes de chat</a>. Use TextChatService para chat. Para uma placa com texto fornecido por jogador, filtre no servidor para o público correto antes de exibir. Se falhar, não mostre o original.']
}
function docs(id){
 if(!reading[id])return ''
 const [url,label,desc]=reading[id]
 return '<details><summary>'+label+' · guia do Roblox</summary><p>'+desc+'</p><p><a class="link" href="https://create.roblox.com/docs/pt-br/'+url+'" target="_blank" rel="noopener">Abrir documentação ↗</a></p></details>'
}
const shortRefs={
 11:'Experimente <code>tonumber("35")</code>. Depois coloque <code>{saldo}</code> entre as crases da sua mensagem.',
 12:'O trecho <code>local preco</code> só reserva o nome. O que aparece se você o mostrar antes da atribuição?',
 14:'Esqueleto de um ramo: <code>if condição then</code>. Um <code>elseif</code> só é avaliado se o ramo anterior não foi escolhido.',
 19:'A abertura da função é <code>local function abrir()</code>. A chamada é <code>abrir()</code>. Elas têm papéis diferentes.',
 20:'O parâmetro recebe a peça. <code>return peca.CanCollide</code> devolve um valor para quem chamou.',
 23:'Consulte <code>modelo:FindFirstChildOfClass("Humanoid")</code>. Se a busca falhar, saia sem abrir a porta.',
 24:'Um retorno antecipado evita o segundo acionamento. <code>if aberta then return end</code> precisa vir antes da mudança na porta.',
 28:'A função interna pode usar bonus mesmo depois que a função externa termina. Crie outra função com um bônus diferente e compare.',
 39:'Em <code>for i, item in itens do</code>, i recebe a posição e item o valor guardado nela.',
 41:'No laço <code>for i = #itens, 1, -1 do</code>, o terceiro número define o passo.',
 49:'O módulo deve terminar devolvendo o catálogo. No Script que chama, <code>require(script.Parent.Arsenal)</code> recebe o valor devolvido.',
 65:'Se a distância de uma sala não está mais vazia, ela já entrou na fila. Só a primeira visita escreve a distância.',
 184:'No índice 3, procure os filhos em 6 e 7. Se faltar o 7, compare apenas com o 6.',
 185:'O custo novo de uma vizinha é o custo para chegar à sala atual mais o peso da saída. Guarde o menor valor conhecido.',
 198:'A função passada para UpdateAsync recebe o valor atual da chave. Se devolver nil, a gravação é cancelada. Um erro no serviço exige tratamento separado.'
}
Object.assign(coaching,{
 "60": [
  "Monte uma fila de 500 IDs em ordem inversa. Use os mesmos alvos nas duas buscas.",
  "Cronometre com os.clock. Some o tempo de ordenar ao da busca binária apenas uma vez por lote."
 ],
 "62": [
  "Marque a entrada como visitada antes de colocá-la na fila. Desenhe um corredor circular.",
  "Cada sala deve entrar uma vez. Sem novas salas, a fila esvazia e a exploração termina."
 ],
 "71": [
  "Equipe duas espadas com a mesma regra de ataque e cargas diferentes.",
  "Faça a regra receber o estado de uma espada. Gastar uma carga deve preservar a segunda arma."
 ],
 "73": [
  "Insira uma Part em uma pasta Sala dentro de Workspace. Compare Name, ClassName e Parent na Saída.",
  "Renomeie a peça como Tesouro. A classe continua Part e o caminho agora termina em Tesouro."
 ],
 "75": [
  "Coloque um Script em ServerScriptService e um LocalScript em StarterPlayerScripts. Identifique cada mensagem com o nome do script.",
  "Em Play, separe as mensagens por origem. Inspecione RunContext no Script antes de experimentar outra configuração."
 ],
 "78": [
  "Procure Clone na referência de Instance. Localize o tipo devolvido e leia a observação sobre Archivable.",
  "Duplique uma sala em Play e confira Parent na cópia antes de colocá-la em Workspace."
 ],
 "79": [
  "Dê à porta um atributo Duracao com valor 2. Guarde aberta como estado separado.",
  "A função abrir consulta Duracao. Mudar o tempo de uma porta deve preservar o estado da vizinha."
 ],
 "81": [
  "Marque duas peças com a tag Porta. Passe cada resultado de GetTagged para uma função registrar.",
  "Conecte essa função a GetInstanceAddedSignal para receber uma terceira porta criada durante o jogo. Evite registrar duas vezes."
 ],
 "83": [
  "Guarde a conexão de Touched em uma tabela indexada pela porta.",
  "Quando GetInstanceRemovedSignal avisar, chame Disconnect e retire a entrada. Reaplicar a tag deve produzir um único aviso."
 ],
 "84": [
  "Crie uma função de preparo que encontra as portas e outra que inicia a rodada.",
  "Chame ambas nessa ordem em um único Script. A rodada só começa quando o registro estiver completo."
 ],
 "85": [
  "Conte chamadas de Heartbeat durante um segundo. Some os intervalos recebidos em vez de presumir 60 quadros.",
  "Compare o total com os.clock e identifique onde termina a simulação de física no quadro."
 ],
 "89": [
  "Inicie duas tarefas que leem o mesmo fusível disponível e esperam antes de marcar o uso.",
  "Observe a dupla ativação. Reserve o fusível antes da espera e repita com as mesmas tarefas."
 ],
 "90": [
  "Numere cada bomba armada. Capture o número dentro da tarefa agendada.",
  "Desarme e rearme antes do prazo. A tarefa antiga só pode agir se seu número ainda for o atual."
 ],
 "92": [
  "Deixe apenas o controlador escrever o estado da rodada. O placar recebe uma consulta de leitura.",
  "Faça o relógio pedir o encerramento duas vezes. O controlador aceita só a primeira transição."
 ],
 "93": [
  "Use uma chamada direta para perguntar quantos jogadores faltam.",
  "Quando a rodada iniciar, dispare um BindableEvent para o placar e o áudio no servidor. Desligar o áudio deve preservar o placar."
 ],
 "94": [
  "Faça a regra receber estado e segundos restantes como parâmetros. Use 1, 0 e −1 sem esperar.",
  "Conecte o relógio real só depois de confirmar que o prazo vencido encerra a rodada."
 ],
 "95": [
  "Registre rodada, estado anterior, evento e estado seguinte na mesma linha.",
  "Provoque dois avisos de fim. Procure a primeira linha que tenta sair de um estado já encerrado."
 ],
 "96": [
  "Monte uma tabela com início válido, início duplicado e fim antecipado.",
  "Percorra os casos e use assert para comparar cada estado devolvido ao esperado. Inclua o nome do caso na falha."
 ],
 "97": [
  "Ponha a base da torre em (0, 5, 0). Mova o alvo dez studs em X e depois dez em Z.",
  "Observe por cima qual direção mudou. Y controla a altura."
 ],
 "99": [
  "Subtraia a posição da torre da posição do alvo. Leia Magnitude antes de usar Unit.",
  "Se a distância for zero, mantenha a orientação atual. Coloque o alvo exatamente sobre a origem para conferir."
 ],
 "101": [
  "Compare LookVector com a direção unitária do alvo usando Dot.",
  "Para uma abertura total de 90°, compare o resultado ao cosseno de 45°. Experimente um alvo atrás."
 ],
 "102": [
  "Use Cross entre a direção da mira e o eixo vertical. Verifique se o resultado é perpendicular a ambos com Dot.",
  "Ao apontar para cima, os vetores ficam paralelos. Escolha outro eixo auxiliar antes de normalizar."
 ],
 "103": [
  "Observe RightVector, UpVector e LookVector de uma plataforma antes e depois de girá-la 90° em Y.",
  "Compare as direções com as setas do Studio. O eixo vertical continua apontando para cima."
 ],
 "106": [
  "Marque o centro do modelo com o pivô. Crie uma orientação com CFrame.lookAt usando a origem e o destino.",
  "Aplique PivotTo e observe a frente local. Se o modelo andar de lado, confira a orientação do pivô."
 ],
 "107": [
  "Faça duas plataformas percorrerem dez studs. Em uma use Lerp com tempo decorrido dividido pela duração.",
  "Na outra use TweenService com duração igual. Compare as posições na metade do tempo com curvas diferentes."
 ],
 "108": [
  "A cada intervalo, atualize a velocidade pela aceleração vezes o intervalo. Depois atualize a posição pela velocidade vezes o intervalo.",
  "Compare um segundo dividido em dez e em cem passos. Meça a diferença."
 ],
 "109": [
  "Una duas peças sem âncora por WeldConstraint. Leia AssemblyMass e AssemblyCenterOfMass.",
  "Aumente a densidade de uma peça. O centro deve se aproximar do lado mais pesado."
 ],
 "111": [
  "Crie um Attachment no projétil e outro no destino fixo. Ligue ambos a AlignPosition.",
  "Solte apenas o projétil. Se não se mover, confira força máxima, âncora e referências."
 ],
 "112": [
  "Faça o projétil atravessar uma placa com CanCollide desligado. Observe Touched e um raio separadamente.",
  "Desligue CanTouch e depois CanQuery. Registre qual observação desaparece em cada mudança."
 ],
 "113": [
  "Crie grupos para projéteis e personagens no editor de colisão. Desmarque apenas a interseção desses grupos.",
  "Atribua as peças e dispare em direção à parede atrás do personagem. A parede ainda deve bloquear."
 ],
 "114": [
  "No servidor, consulte GetNetworkOwner em um projétil livre durante Play.",
  "Compare com a simulação atribuída ao servidor. Decida o dano usando a regra do servidor em ambos os casos."
 ],
 "115": [
  "Ponha uma parede entre sensor e alvo. Compare a lista de peças próximas com o primeiro impacto do raio.",
  "O alvo pode estar dentro da área e ainda assim ficar escondido atrás da parede."
 ],
 "117": [
  "Desenhe uma zona quadrada com uma Part translúcida e consulte GetPartBoundsInBox.",
  "Coloque um alvo no canto. Compare com uma consulta de raio igual à metade da largura."
 ],
 "118": [
  "Desloque uma esfera entre duas posições separadas por uma placa fina. Use Spherecast no deslocamento.",
  "Compare com um raio que passa rente à borda. A esfera tem largura e pode atingir a placa."
 ],
 "119": [
  "Calcule pontos sucessivos com posição inicial, velocidade e metade da aceleração vezes o tempo ao quadrado.",
  "Trace um raio entre cada par. Reduza o intervalo pela metade e compare o impacto."
 ],
 "120": [
  "Marque cada segmento com uma peça ancorada com CanQuery desligado. Conte os segmentos de um disparo.",
  "Limite as reflexões e remova as marcas ao terminar. Confira se o laser não detecta o próprio desenho."
 ],
 "122": [
  "No servidor, mude a cor de uma bandeira. Em um cliente, altere a cor só na cópia local.",
  "Compare os dois clientes e o servidor antes de uma nova alteração."
 ],
 "123": [
  "Guarde o placar da rodada em uma variável e os pontos pessoais em uma tabela por UserId.",
  "Marque um ponto no primeiro cliente. Ambos veem o total, mas só um registro pessoal muda."
 ],
 "124": [
  "Registre PlayerAdded e CharacterAdded separadamente. Reinicie o avatar.",
  "O personagem muda enquanto a sessão permanece. Em PlayerRemoving, descarte as conexões daquela sessão."
 ],
 "125": [
  "Deixe a bola reagir à física e mantenha o placar no servidor.",
  "Faça a bola atravessar o gol já com a rodada encerrada. O placar deve ficar igual."
 ],
 "126": [
  "Inicie Servidor e Clientes com dois jogadores. Mostre o nome de cada equipe nas três janelas.",
  "Reinicie só um avatar e compare a equipe antes e depois."
 ],
 "133": [
  "Liste o que o cliente pede ao abrir o baú e o que o servidor já conhece.",
  "Envie apenas o identificador. O servidor consulta a recompensa no próprio catálogo."
 ],
 "134": [
  "No servidor, encontre o baú pelo ID e consulte a posição do personagem que enviou o pedido.",
  "Confira dono, alcance e disponibilidade antes de conceder. Afaste o personagem e observe a recusa."
 ],
 "135": [
  "Experimente a função de validação localmente com 0, 1, 101 e math.huge para um limite de 100.",
  "Aceite apenas números finitos, inteiros e dentro da faixa. Confira também se o valor é igual a si mesmo para rejeitar NaN."
 ],
 "136": [
  "Registre o último uso por jogador e por ação usando o relógio do servidor.",
  "Com intervalo de um segundo, simule pedidos nos instantes 0, 0,2 e 1. O segundo deve ser recusado."
 ],
 "138": [
  "Conte recusas por motivo em uma tabela. Use categorias como longe e indisponível.",
  "Mostre o resumo no fim da rodada sem nomes nem conteúdo enviado pelo jogador."
 ],
 "139": [
  "Simule três avisos numerados com atrasos de 0,1, 0,4 e 0,2 segundo.",
  "Ordene pela versão e depois omita um aviso. Diferencie atraso de uma atualização ausente."
 ],
 "140": [
  "Faça uma cópia visual da bandeira mover-se até a última posição confirmada.",
  "Compare com antecipar o movimento local. Ao chegar uma correção, mantenha a posição oficial no servidor."
 ],
 "142": [
  "Ao entrar, peça o retrato completo da rodada com o número da versão.",
  "Entre depois da captura. O novo placar deve mostrar a equipe que já tem a bandeira."
 ],
 "143": [
  "Em dois clientes, interaja com a bandeira quase ao mesmo tempo. Registre a ordem no servidor.",
  "Repita com atraso simulado na entrega dos avisos. Ambos precisam terminar com o mesmo dono."
 ],
 "144": [
  "Conte os envios durante dez segundos de bandeira parada e dez em movimento.",
  "Envie mudanças de posse apenas quando o dono mudar. Compare as contagens sem perder o estado inicial."
 ],
 "146": [
  "Registre uma linha para CharacterAdded e outra para a morte do Humanoid.",
  "Reinicie o personagem duas vezes. O novo Humanoid precisa de uma conexão própria."
 ],
 "147": [
  "Encontre a cabeça pelo nome e use um Attachment como ponto de referência.",
  "Compare dois avatares de alturas diferentes. Observe se o acessório acompanha a cabeça."
 ],
 "148": [
  "Coloque duas SpawnLocations em lados opostos da arena. Defina RespawnLocation no servidor.",
  "Troque a referência e reinicie. Confirme onde o personagem aparece antes de liberar o movimento."
 ],
 "149": [
  "Crie uma Tool sem cabo com RequiresHandle desligado. Conte cada Activated.",
  "Equipe e desequipe três vezes. Um clique deve gerar uma linha. Confira onde conectou o evento."
 ],
 "150": [
  "Toque a animação ao usar a ferramenta e aguarde a decisão do servidor para alterar a vida.",
  "Use a ferramenta fora de alcance. A animação pode começar, mas a vida continua intacta."
 ],
 "152": [
  "Dê o nome Dash à ação. Faça teclado e botão de toque chamarem a mesma função.",
  "Observe as entradas pelo UserInputService e retire qualquer segunda chamada para o mesmo gesto."
 ],
 "153": [
  "Mude o ícone da ação quando a entrada preferida mudar. Mantenha o tempo de recarga fora da interface.",
  "Troque de controle durante a recarga. A indicação muda e o prazo permanece."
 ],
 "154": [
  "Coloque uma TextBox na tela e use a tecla do dash enquanto escreve.",
  "Ignore entradas consumidas e confira GetFocusedTextBox. Feche a caixa e use a mesma tecla."
 ],
 "155": [
  "Pegue a posição da câmera e gere um raio com ViewportPointToRay no centro da tela.",
  "Marque o primeiro impacto. Gire a câmera sem mover o personagem e acompanhe a marca."
 ],
 "156": [
  "Aproxime a câmera de uma parede e verifique o espaço entre o avatar e a posição desejada.",
  "Aproxime a câmera ao encontrar obstáculo. Compare com o efeito de tremor desligado."
 ],
 "158": [
  "Centralize um Frame usando AnchorPoint e Position em 0,5 nos dois eixos.",
  "Adicione UIListLayout aos itens. Reduza a largura e confira se a ordem se mantém."
 ],
 "159": [
  "Crie uma ScrollingFrame com dez itens e tamanho vertical automático do conteúdo.",
  "No emulador, alcance o último item em retrato sem encobrir o botão de voltar."
 ],
 "160": [
  "Mostre o item como pendente ao tocar. Altere a quantidade apenas na resposta do servidor.",
  "Simule uma recusa. O indicador de espera deve sumir e a quantidade permanecer igual."
 ],
 "161": [
  "Marque o item equipado com texto e contorno. Percorra a lista sem mouse.",
  "Aumente o tamanho das letras. Verifique se a seleção continua visível e o texto cabe."
 ],
 "162": [
  "Compare 0, 1 e 2 unidades usando frases completas em dois idiomas.",
  "Troque a língua no emulador e examine a frase mais longa na menor largura."
 ],
 "163": [
  "Use uma animação de sua autoria compatível com o rig. Carregue-a uma vez pelo Animator.",
  "Guarde a faixa devolvida. Inicie, interrompa e reproduza novamente sem acumular faixas."
 ],
 "164": [
  "Adicione um marcador no instante do impacto e observe GetMarkerReachedSignal.",
  "Misture a ação com a corrida e confira se o marcador corresponde ao golpe visível."
 ],
 "165": [
  "Use o marcador para disparar uma faísca. Decida o dano com a regra no servidor.",
  "Desative a faísca. O resultado da ação precisa continuar igual."
 ],
 "166": [
  "Coloque o som em um Attachment da peça e caminhe para longe dela.",
  "Ajuste a distância de atenuação e agrupe efeitos semelhantes para controlar o volume."
 ],
 "167": [
  "Ligue dois Attachments por um Beam e use Emit para uma rajada curta.",
  "Compare com uma Trail em movimento. Ao encerrar, confira se todos os efeitos desaparecem."
 ],
 "169": [
  "Faça o jogador escolher um baú e observar a recompensa. Deixe claro como iniciar a próxima tentativa.",
  "Registre o tempo até a primeira decisão e o que muda na tentativa seguinte."
 ],
 "170": [
  "Dê ao jogador três tentativas. Defina a vitória antes de descontar a tentativa final.",
  "Experimente ganhar no último baú e perder os três. Exiba só um resultado por rodada."
 ],
 "173": [
  "Use um baú que dá 10 moedas em um quarto das aberturas e zero nas demais.",
  "A média prevista é 2,5. Para a variância, pondere os quadrados das distâncias de cada prêmio até a média."
 ],
 "174": [
  "Use uma semente fixa e conte prêmios em 100 e 10 mil aberturas simuladas.",
  "Divida o saldo pelo número de tentativas. Repita com outras sementes para verificar a variação."
 ],
 "175": [
  "Registre alcance, dano e recarga em uma tabela. Passe essa ficha à função de ataque.",
  "Crie uma segunda habilidade mudando apenas o alcance. Use o mesmo alvo nas duas."
 ],
 "177": [
  "No servidor, meça a distância entre atacante e alvo. Trace um raio até o alvo ignorando o atacante.",
  "Ponha uma parede no caminho. Mesmo dentro do alcance, o golpe deve parar nela."
 ],
 "178": [
  "Comece com dano 12 e defesa 5. Aplique um bônus de defesa 2 durante três segundos.",
  "Compare um golpe durante o efeito e outro após expirar. A defesa original deve voltar a 5."
 ],
 "179": [
  "Numere cada preparação de ataque. Antes do impacto, compare o número e o personagem atual.",
  "Interrompa o golpe trocando de personagem. A tarefa anterior deve sair sem aplicar dano."
 ],
 "180": [
  "Mostre a preparação imediatamente e espere o servidor confirmar para exibir o número de dano.",
  "Compare um ataque válido e outro bloqueado. Limpe o indicador em ambos."
 ],
 "181": [
  "Dê ao guardião um alvo visível e uma posição lembrada. Esconda o alvo atrás de uma parede.",
  "Ao perder a visão, caminhe até a última posição conhecida. Apague a lembrança após o prazo."
 ],
 "183": [
  "Crie um caminho com CreatePath. Use ComputeAsync entre o guardião e o destino e confira Status antes dos pontos.",
  "Bloqueie um trecho ainda à frente. Recalcule a rota a partir da posição atual."
 ],
 "186": [
  "Divida doze guardiões em quatro grupos e atualize um grupo por quadro.",
  "Conte decisões por quadro. Compare o tempo de reação com atualizar todos juntos."
 ],
 "187": [
  "Crie uma definição de espada e duas cópias com identificadores próprios.",
  "Reduza a durabilidade de uma. O nome compartilhado permanece e só uma cópia se desgasta."
 ],
 "188": [
  "Defina capacidade cinco e tente adicionar três poções quando já há quatro.",
  "Escolha entre recusar e aceitar parcialmente. Informe quanto entrou antes de equipar."
 ],
 "190": [
  "Ligue duas missões iniciais a uma terceira que exige ambas. Marque apenas uma como feita.",
  "Libere a terceira só após a segunda conclusão. Detecte ciclos antes de iniciar o diário."
 ],
 "191": [
  "Simule cinco rodadas com ganho de dez e gasto de oito moedas por rodada.",
  "Compare o saldo final com um gasto de doze. Registre quando o jogador não consegue pagar."
 ],
 "192": [
  "Separe a contagem da equipe da contribuição individual. Use um identificador para a rodada.",
  "Entregue itens com dois jogadores. Ao reiniciar, confirme que entregas antigas não alteram o novo total."
 ],
 "194": [
  "Substitua a referência à espada por seu ID em uma cópia do perfil. Converta a posição em três números.",
  "Reconstrua a posição e consulte o catálogo com o ID. Compare com o objeto original."
 ],
 "195": [
  "Monte uma tabela por jogador e um índice separado por equipe.",
  "Troque um jogador de equipe. Confira se o índice antigo ainda o encontra."
 ],
 "203": [
  "Simule um débito concluído e uma entrega pendente em duas tabelas. Use um ID por operação.",
  "Reprocesse a pendência duas vezes. A entrega deve ocorrer uma única vez e o débito permanecer igual."
 ],
 "204": [
  "Separe duas cópias fictícias de um perfil com saldos diferentes. Compare versão, itens e operações.",
  "Restaure apenas uma terceira cópia. Anote quais operações precisariam ser reaplicadas."
 ],
 "205": [
  "Classifique moedas, vaga temporária e resultado de uma consulta recente pelo que deve sobreviver ao fechamento do servidor.",
  "Simule a perda do cache. O saldo durável deve continuar disponível."
 ],
 "207": [
  "Modele duas salas e envie um aviso de nova rodada com versão. Desligue uma das ouvintes.",
  "Ao voltar, a sala consulta o estado atual. Não dependa de receber avisos antigos."
 ],
 "208": [
  "Simule uma lista de doze pontuações em páginas de cinco. Comece com a maior.",
  "Consulte a página atual e avance só se houver outra. A última deve conter dois resultados."
 ],
 "209": [
  "Simule a saída de uma sala para outra com dois participantes e um ID de sessão.",
  "No destino, confirme a participação no servidor antes de liberar a partida. Use um simulador local para a transição."
 ],
 "210": [
  "Faça o segundo participante falhar na primeira tentativa de transporte.",
  "Mantenha a vaga até o prazo e repita só para quem ficou. Confirme que ninguém aparece duas vezes."
 ],
 "211": [
  "Em uma tabela de teste, simule respostas 200 com JSON, 404 e 200 com conteúdo inválido.",
  "Verifique o status antes de decodificar. Separe falha de leitura de item inexistente."
 ],
 "213": [
  "Desenhe o caminho de uma mudança de catálogo criada fora do jogo até o servidor.",
  "Marque onde o dado cruza a fronteira do jogo. Simule a resposta externa com uma tabela local."
 ],
 "214": [
  "Use um catálogo fictício e deixe a decisão de acesso no servidor. Não coloque credenciais no exemplo.",
  "Liste apenas os campos do produto que o cliente precisa receber."
 ],
 "216": [
  "Crie três registros fictícios com data e finalidade. Dê um prazo de retenção a cada categoria.",
  "Avance o relógio simulado e confira quais registros foram removidos dos índices e das cópias de teste."
 ],
 "218": [
  "Escreva a ação de construir uma torre com custo 50. Defina o resultado com saldo 49, 50 e 51.",
  "Inclua um terreno ocupado. A recusa deve preservar o saldo."
 ],
 "219": [
  "Defina um limite de tempo para colocar a torre e uma carga fixa de unidades.",
  "Meça várias construções e registre a mais lenta junto ao consumo de memória observado."
 ],
 "220": [
  "Trace a construção do clique até o desconto. Marque quem valida posição e saldo.",
  "Retire a interface do desenho e verifique se a regra ainda pode ser executada no servidor."
 ],
 "221": [
  "Separe construção, economia e efeitos em cartões. Ligue cada cartão aos dados que usa.",
  "Mova o custo de uma torre e conte quantos cartões precisam mudar."
 ],
 "222": [
  "Registre por que escolheu uma fila única ou uma por equipe. Inclua uma consequência observável.",
  "Descreva em que volume de jogadores valeria rever a decisão."
 ],
 "223": [
  "Conte quantos módulos importam Combate e quantas responsabilidades ele acumula.",
  "Isole o cálculo de dano e observe se ele ainda depende de sons ou interface."
 ],
 "225": [
  "Passe a regra de dano como função, avise ouvintes após o golpe e adapte o formato antigo na entrada.",
  "Desligue um ouvinte. O cálculo deve continuar funcionando."
 ],
 "226": [
  "Comece no ponto em que a vida diminui. Siga os chamadores até encontrar a entrada do ataque.",
  "Registre o valor do dano em cada passagem e localize a primeira transformação."
 ],
 "227": [
  "Grave o resultado atual de um ataque comum, um bloqueio e um golpe fatal.",
  "Rode os mesmos casos depois da reforma. Separe diferenças intencionais das regressões."
 ],
 "228": [
  "Mantenha a assinatura antiga chamando a regra nova por dentro. Migre um chamador por vez.",
  "Retire a ponte somente após confirmar que nenhum chamador depende dela."
 ],
 "229": [
  "Para uma mochila de capacidade dez, compare quantidades 0, 1, 9, 10 e 11.",
  "Registre o limite exato em que a resposta muda e confira que a recusa preserva o saldo."
 ],
 "231": [
  "Passe uma função de relógio à regra. Faça a função devolver 9 e depois 10 para um prazo de 10.",
  "Substitua também o sorteio por uma sequência fixa e simule um armazenamento que falha uma vez."
 ],
 "232": [
  "Percorra compra, débito, inventário e atualização da tela com um pedido identificado.",
  "Interrompa a entrega e confira se a tela consegue reconciliar o saldo ao retomar."
 ],
 "234": [
  "Registre a sequência de eventos com número de rodada. Remova efeitos até sobrar o menor caso que ainda falha.",
  "Pause na primeira divergência e examine os chamadores."
 ],
 "235": [
  "Em uma cópia de estudo, divida a cena em cenário e lógica. Defina quem revisa cada mudança.",
  "Identifique uma versão anterior no histórico e anote como recuperá-la sem alterar o jogo publicado."
 ],
 "236": [
  "Em uma cópia local versionada, crie uma branch para alterar uma regra de dano.",
  "Revise o diff antes do commit. Explique na revisão qual caso comprova a mudança."
 ],
 "237": [
  "Em duas branches de treino, altere o mesmo limite. Compare os dois resultados ao unir as versões.",
  "Resolva preservando o requisito escolhido e valide a recuperação com um revert na cópia."
 ],
 "238": [
  "Mapeie um ModuleScript para o arquivo correspondente em um projeto de exemplo.",
  "Compare o caminho no Explorer e no disco. Defina qual origem prevalece antes de sincronizar."
 ],
 "239": [
  "Escolha uma biblioteca candidata e anote versão, licença e dependências indiretas.",
  "Compare a lista com a versão fixada pelo projeto antes de aceitar uma atualização."
 ],
 "247": [
  "Marque os objetos interativos de um bairro. Registre quando cada peça aparece e desaparece do cliente.",
  "Atravesse o bairro duas vezes e conte conexões ativas por peça. Remova as antigas quando ela sair."
 ],
 "248": [
  "Escolha uma loja distante e exiba uma indicação provisória enquanto sua peça estiver ausente.",
  "Defina um prazo de espera e aceite a chegada posterior. A interface precisa continuar respondendo."
 ],
 "249": [
  "Separe a cidade em três anéis de distância. Atualize os letreiros próximos com maior frequência.",
  "Afaste a câmera aos poucos e compare o número de atualizações em cada anel."
 ],
 "251": [
  "Cronometre dois cálculos iniciados com task.spawn. Observe onde cada um cede a execução.",
  "Compare com tarefas em Actors separados usando a linha do tempo. Iniciar duas tarefas não garante execução simultânea."
 ],
 "252": [
  "Divida pontos do mapa em dois lotes. Entregue cada lote a um Actor para calcular distâncias.",
  "Use apenas operações permitidas em paralelo. Sincronize antes de escrever nas peças e compare com o resultado serial."
 ],
 "253": [
  "Rotule três ambientes e dê ao protótipo um conjunto próprio de dados fictícios.",
  "Mostre o nome do ambiente antes de gravar. Interrompa a simulação se o destino estiver indefinido."
 ],
 "254": [
  "Liste os sons, malhas e animações da cena com origem e permissão de uso.",
  "Troque um recurso indisponível por uma peça de autoria própria e confira a cena em uma sessão de teste."
 ],
 "255": [
  "Percorra o jogo sem áudio, com teclado e em tela estreita. Anote onde uma ação ficou impossível.",
  "Relacione o conteúdo realmente presente à classificação e aos dispositivos que pretende oferecer."
 ],
 "256": [
  "Use o fluxo padrão de conversa do TextChatService em uma sessão de teste.",
  "Verifique se sua interface preserva as restrições de comunicação. Nunca redistribua o texto bruto por um evento próprio."
 ],
 "257": [
  "Compare a promessa da capa com os primeiros trinta segundos da partida.",
  "Escolha uma captura real e verifique se o jogador consegue encontrar a ação representada."
 ],
 "259": [
  "Pergunte onde ocorre a desistência entre entrar, iniciar e terminar. Dê um nome estável a cada evento.",
  "Registre uma sessão fictícia na Saída. Procure eventos duplicados antes de integrar AnalyticsService."
 ],
 "261": [
  "Compare uma vitória em duas partidas com cinquenta em cem. Ambas as taxas são iguais.",
  "Acrescente uma derrota a cada grupo e recalcule. Observe qual estimativa oscila mais."
 ],
 "262": [
  "Divida perfis fictícios entre duas versões de tutorial. Mantenha a versão na segunda visita.",
  "Compare conclusão e tempo até a primeira ação. Decida quando interromper uma variante prejudicial."
 ],
 "263": [
  "Simule uma configuração de evento com ligado e duração. Defina um padrão local seguro.",
  "Passe um valor ausente e uma duração inválida antes de ligar ao serviço. Verifique como desligar o evento."
 ],
 "264": [
  "Simule recompensas duplicadas. Registre o primeiro aviso, o impacto e o momento em que desativou a entrega.",
  "Reproduza uma compra de teste após a correção e registre como detectar uma repetição."
 ],
 "265": [
  "Escolha um público concreto, como quem joga no celular por cinco minutos.",
  "Descreva a primeira decisão que essa pessoa deve conseguir tomar sem instruções externas."
 ],
 "266": [
  "Desenhe três ações em ciclo. Por exemplo, explorar, coletar e melhorar uma ferramenta.",
  "Retire loja e placar temporariamente. Confira se o jogador ainda tem motivo para repetir."
 ],
 "267": [
  "Escolha a mecânica que pode inviabilizar o projeto. Isole-a em uma Baseplate.",
  "Defina uma alternativa menor caso o protótipo falhe no dispositivo escolhido."
 ],
 "268": [
  "Escolha um dispositivo de referência e uma cena repetível. Registre quantidade de jogadores, duração e limite de tempo por quadro.",
  "Guarde a primeira medição para comparar com a versão jogável."
 ],
 "269": [
  "Divida o projeto em três entregas jogáveis. Dê a cada uma uma dependência e uma condição de conclusão.",
  "Se trabalhar sozinho, reserve uma sessão independente para revisar cada entrega."
 ],
 "270": [
  "Use peças simples para montar a ação mais incerta. Faça uma tentativa válida, uma inválida e um reinício.",
  "Escolha a especialização que resolve a maior limitação observada. Salve o protótipo para levar à trilha."
 ],
 "271": [
  "Construa apenas a rota entre nascimento, primeira decisão e fim da partida.",
  "Percorra a rota com um avatar novo e remova qualquer obstáculo que dependa de conhecimento externo."
 ],
 "272": [
  "Faça uma função receber estado e ação e devolver o próximo estado. Ligue uma única entrada à regra.",
  "Mostre na tela o resultado devolvido. Trocar o botão não deve exigir mudar a regra."
 ],
 "273": [
  "Faça o cliente solicitar a ação. Valide no servidor e devolva o resultado confirmado.",
  "Use primeiro um perfil fictício. Reconecte e compare o progresso com o último estado salvo."
 ],
 "274": [
  "Sinalize uma ação disponível com texto e ícone. Ao concluir, combine mudança visual e som.",
  "Desative o áudio e use apenas o teclado. Confirme que o resultado ainda fica claro."
 ],
 "275": [
  "Observe a primeira tentativa sem indicar o caminho. Com consentimento, anote apenas ações e hesitações.",
  "Se estiver sozinho, reveja a sua própria sessão e registre que já conhecia o percurso."
 ],
 "276": [
  "Agrupe os problemas por impacto e frequência. Corrija primeiro um bloqueio de progresso.",
  "Refaça o trecho nas mesmas condições e registre se o bloqueio desapareceu."
 ],
 "277": [
  "Relacione cada requisito à cena em que é demonstrado. Verifique separadamente os acessos de teste.",
  "Procure ferramentas de depuração ainda expostas e confira o comportamento com um jogador comum."
 ],
 "278": [
  "Simule dois clientes tentando a mesma ação com o armazenamento temporariamente indisponível.",
  "Restabeleça o serviço e confira se houve perda ou duplicação do resultado."
 ],
 "279": [
  "Repita a cena da aula 268 com a mesma carga. Compare mediana, p95 e memória.",
  "Identifique a maior regressão e salve uma captura do trecho correspondente."
 ],
 "280": [
  "Trabalhe com cópias fictícias de dois perfis antigos. Aplique a migração duas vezes.",
  "Compare os saldos e restaure uma terceira cópia. Registre quais campos foram transformados."
 ],
 "281": [
  "Escreva os passos para iniciar a partida, localizar um erro e voltar à versão anterior.",
  "Siga as instruções em uma sessão limpa e complete o primeiro passo que precisou adivinhar."
 ],
 "282": [
  "Demonstre uma partida do início ao fim e uma falha recuperável. Salve a versão de referência antes de continuar.",
  "Registre um limite conhecido, como a maior carga já medida, e onde vê-lo no Studio."
 ],
 "283": [
  "Pegue um exemplo real da versão salva e escreva o resultado antigo e o novo para a mesma entrada.",
  "Defina o que deve acontecer se a mudança chegar no meio de uma rodada."
 ],
 "284": [
  "Localize cada leitor e cada escritor do campo afetado. Inclua interface e dados antigos.",
  "Separe o que precisa mudar do que apenas precisa de verificação."
 ],
 "285": [
  "Abra um perfil fictício criado antes do pedido. Aplique um padrão explícito ao campo ausente.",
  "Carregue o mesmo perfil duas vezes e verifique se o valor continua estável."
 ],
 "286": [
  "Rode as mesmas entradas nas versões anterior e nova. Marque as diferenças exigidas pelo pedido.",
  "Investigue qualquer diferença fora dessa lista antes de aprovar a mudança."
 ],
 "287": [
  "Escolha uma alternativa que também resolva o pedido. Compare ambas com a mesma carga e os mesmos perfis.",
  "Explique qual medida mudaria sua escolha e como obtê-la."
 ],
 "288": [
  "Organize uma demonstração curta com problema, decisão e evidência de resultado.",
  "Retire nomes, chaves e recursos sem autorização. Inclua uma limitação e o próximo experimento."
 ],
 "289": [
  "Escolha uma função numérica e identifique entradas, operações e retorno no código fonte.",
  "Separe o trabalho de preparar a função do custo de executá-la muitas vezes. Não atribua ganhos ao compilador sem medir."
 ],
 "290": [
  "Modele uma árvore de habilidades com um tipo recursivo e uma folha sem filhos.",
  "Compare uma transformação simples de tipo com a declaração manual. Observe o diagnóstico ao inserir uma folha inválida."
 ],
 "291": [
  "Crie duas instâncias com a mesma metatabela e compare identidade e métodos acessíveis.",
  "Registre uma delas em uma tabela de valores fracos. Remova referências fortes sem presumir quando ocorrerá a coleta."
 ],
 "293": [
  "Aceite apenas comandos de uma lista fechada, como somar e limitar, seguidos de um número.",
  "Separe os tokens, valide a quantidade e interprete cada operação. Rejeite texto desconhecido sem executá-lo."
 ],
 "294": [
  "Use a mesma lista de números em duas versões da função crítica e compare as saídas antes dos tempos.",
  "Se a opção nativa estiver disponível, alterne as execuções. Registre a indisponibilidade quando necessário."
 ],
 "296": [
  "Consulte math.noise com coordenadas de mundo divididas por uma escala fixa. Separe água e terra por um limite.",
  "Altere só a escala e observe como muda o tamanho das regiões."
 ],
 "297": [
  "Gere duas regiões de dezesseis células usando coordenadas globais.",
  "Produza as regiões em ordem inversa e compare as alturas na fronteira."
 ],
 "298": [
  "Crie uma sala por nó e conecte cada sala nova a uma já acessível.",
  "Acrescente um atalho e confira se a saída ainda exige passar pela chave."
 ],
 "299": [
  "Percorra o mapa a partir da entrada e conte salas alcançadas e células ocupadas.",
  "Repita com sementes conhecidas e guarde a primeira que deixar a saída isolada."
 ],
 "300": [
  "Gere o mundo com a mesma semente e registre apenas os IDs de baús já abertos.",
  "Recrie o terreno e reaplique as diferenças. Confira se a recompensa continua indisponível."
 ],
 "302": [
  "Divida o chefe em fases por vida e ações por fase. Faça a troca ocorrer durante a preparação de um ataque.",
  "Ao sair da fase, cancele a ação pendente antes de ativar a nova."
 ],
 "303": [
  "Marque a saída com custo zero e espalhe custos crescentes pelos vizinhos livres.",
  "Faça os agentes escolherem vizinhos mais baratos. Use desvio local ao disputar uma célula."
 ],
 "304": [
  "Guarde posição e velocidade por ID. Atualize só os IDs presentes nas duas coleções.",
  "Retire a velocidade de um agente. Apenas ele deve ficar parado."
 ],
 "305": [
  "Atualize agentes distantes em intervalos maiores e use o tempo acumulado para calcular o deslocamento.",
  "Aproxime a câmera e observe a passagem ao ritmo normal."
 ],
 "306": [
  "Reproduza a mesma onda com cada abordagem. Compare tempo por quadro e agentes que chegaram ao destino.",
  "Uma melhora de tempo acompanhada de agentes presos exige revisão da rota."
 ],
 "307": [
  "Meça distância de frenagem em piso plano e em uma rampa. Use a mesma velocidade inicial.",
  "Compare a normal da superfície com a direção desejada antes de projetar o movimento no chão."
 ],
 "308": [
  "Mostre a posição antecipada no cliente e a confirmada pelo servidor com duas marcas.",
  "Simule atraso e observe como cresce a distância entre as marcas."
 ],
 "310": [
  "Guarde comandos numerados. Receba uma posição confirmada e reaplique apenas entradas posteriores à confirmação.",
  "Suavize a apresentação visual e preserve o estado corrigido para a próxima simulação."
 ],
 "311": [
  "Registre posições em uma janela curta de tempo do servidor. Consulte uma posição dentro dela e outra anterior.",
  "Limite a consulta ao histórico permitido e compare a percepção dos dois jogadores."
 ],
 "312": [
  "Registre a versão do Studio e as opções de autoridade disponíveis no projeto de teste.",
  "Compare as responsabilidades documentadas com seu controlador e mantenha uma opção funcional sem o recurso experimental."
 ],
 "314": [
  "No plugin, leia Selection:Get() e mostre o caminho completo das peças selecionadas.",
  "Troque a seleção por um modelo e depois limpe tudo. A lista deve acompanhar as três situações."
 ],
 "315": [
  "Crie um botão na barra do plugin que alterna a visibilidade de uma janela.",
  "Abra, feche e reabra. O mesmo botão deve controlar uma única janela."
 ],
 "316": [
  "Inicie uma gravação no ChangeHistoryService antes de renomear três peças. Confirme ao terminar.",
  "Use desfazer uma vez e confira os três nomes. Depois refaça e compare."
 ],
 "317": [
  "Associe cada linha de aviso à referência do objeto. Use a seleção do Studio para localizar a peça.",
  "Crie dois objetos com nomes iguais. O aviso precisa selecionar exatamente o que falhou."
 ],
 "318": [
  "Liste o que o plugin lê e altera. Desligue-o durante uma inspeção e limpe conexões pendentes.",
  "Registre os passos para voltar à versão anterior sem perder o trabalho do criador."
 ],
 "319": [
  "Defina cores de superfície e texto, um espaçamento e dois tamanhos de fonte em uma tabela.",
  "Troque o tema nessa tabela e confira dois componentes diferentes."
 ],
 "320": [
  "Crie um botão com estados disponível, selecionado e indisponível.",
  "Receba texto e ação como parâmetros. Mostre as três variantes lado a lado."
 ],
 "322": [
  "Derive o total visível da lista de itens. Atualize a lista e observe o novo total.",
  "Desmonte a janela e verifique se o evento deixou de atualizar a interface antiga."
 ],
 "323": [
  "Guarde o ID do item selecionado e altere o preço de outro item.",
  "Conte quantas linhas foram reconstruídas e confira se a seleção permaneceu no mesmo botão."
 ],
 "324": [
  "Monte uma galeria com lista vazia, nome longo, quantidade máxima e texto em dois idiomas.",
  "Use o menor tamanho de tela previsto e verifique o acesso ao último controle."
 ],
 "325": [
  "Modele três direitos fictícios. Compare acesso permanente, item consumível e benefício por período.",
  "Simule nova entrada e fim do período. Anote quais direitos permanecem disponíveis."
 ],
 "326": [
  "Crie uma oferta fictícia com item, quantidade, duração e preço legíveis juntos.",
  "Feche a oferta sem escolher nada. A partida deve continuar normalmente."
 ],
 "327": [
  "Simule três respostas de elegibilidade. Permitida, restrita e indisponível.",
  "Exiba a oferta apenas quando houver permissão aplicável. Consulte as regras oficiais antes de publicar."
 ],
 "329": [
  "Simule a entrega de um recibo fictício duas vezes. Registre o identificador junto ao benefício concedido.",
  "Reconecte o perfil e confira se houve exatamente uma entrega."
 ],
 "330": [
  "Compare duas partidas simuladas com e sem o benefício. Meça o tempo até o mesmo objetivo.",
  "Se uma rota ficar inviável sem compra, ajuste os ganhos básicos e repita."
 ],
 "332": [
  "Use uma malha de sua autoria. Confira escala, pivô e orientação após a importação.",
  "Em um rig próprio, reproduza uma pose conhecida e examine a articulação mais distante da raiz."
 ],
 "333": [
  "Aplique uma textura quadriculada para localizar distorções de UV. Depois altere somente a rugosidade.",
  "Gire a luz e compare o reflexo nas duas superfícies."
 ],
 "334": [
  "Coloque uma peça perto da câmera e outra atrás. Mude o campo de visão mantendo as posições.",
  "Desloque a câmera lateralmente e compare como a peça próxima encobre a distante."
 ],
 "335": [
  "Crie versões próxima e distante do mesmo efeito. Reduza primeiro a emissão de partículas.",
  "Observe a transição em movimento e confira se a ação continua reconhecível."
 ],
 "336": [
  "Compare uma cena com geometria simples e outra com camadas transparentes na mesma câmera.",
  "Registre o tempo por quadro em cada dispositivo disponível. Separe resultados medidos dos ainda desconhecidos."
 ]
})
function plan(id){
 const pair=coaching[id]
 return pair?para(pair[0])+para(pair[1]):''
}
function refHint(id,fallback){
 return shortRefs[id]?'<p>'+shortRefs[id]+'</p>':fallback
}
function adjustBeginning(){
 for(let id=1;id<=10;id++)for(let part of courseSteps[id-1]){
  const t=document.createElement('div');t.innerHTML=part[2]
  t.querySelectorAll('.snippet5 button,.snippet5 output').forEach(x=>x.remove())
  part[2]=t.innerHTML
 }
 courseSteps[2][3][2]=para('Pare a partida. Abaixo da sua primeira mensagem, use o mesmo comando para anunciar “Entrada secreta”. Rode de novo. Troque a ordem das duas linhas e observe o Output.')
 courseSteps[5][1][2]=para('Em Sala-02, mantenha Parede e Passagem lado a lado. Edite apenas o Script de Parede. Ela deve desaparecer e continuar impedindo a passagem. Escolha os dois valores da aula anterior.')+outcome('Ao caminhar pelo espaço vazio, o personagem para.')
 courseSteps[5][2][2]=para('No Script de Passagem, faça o contrário. A peça deve continuar visível e deixar o personagem atravessar. Altere uma propriedade por vez e caminhe até cada parede.')+outcome('O espaço vazio bloqueia. A parede visível deixa passar.')
 courseSteps[6][1][2]=para('Em Loja, escreva uma mensagem de abertura com print. Na linha seguinte, mostre o texto “Saldo disponível” e, separado por vírgula, o número 100. Rode com Play.')+outcome('A abertura aparece primeiro e o saldo depois. O número ficou fora das aspas.')
 courseSteps[6][3][2]=para('Pare o jogo e restaure a ordem inicial. Acrescente uma mensagem sua para avisar que o estoque chegou. Confira a ordem das três mensagens no Output.')
 courseSteps[7][1][2]=plan(8)
 courseSteps[8][1][2]=plan(9)
 courseSteps[9][1][2]=para('Mantenha a conta da etapa anterior. Mostre o mesmo preço usando duas funções. math.floor arredonda para baixo e math.ceil arredonda para cima. Passe o preço entre os parênteses de cada função.')+outcome('Compare 34 e 35. Nossa loja vai cobrar o menor valor.')
 courseSteps[9][2][2]=para('Guarde o preço já arredondado para baixo. A expressão 100 % preco calcula o resto da divisão. Mostre o preço e esse resto juntos no Output.')+outcome('Duas espadas custam 68 moedas. Sobram 32.')
}
adjustBeginning()
function guided(n){
 const id=n+1
 let a=special[id]?special[id].map(part=>part.slice()):n<10?courseSteps[n].map(part=>part.slice()):n<24?firstPractice(n):laterSteps(n)
 if(id>=11&&id<=24){
  a[0][1]=['Transforme a etiqueta em preço','Descubra por que o preço sumiu','Encontre o limite de erros','Decida qual regra vem primeiro','Combine duas formas de entrar','Separe vazio de ausente','Organize as quatro situações','Localize o primeiro erro','Faça a porta obedecer','Consulte a colisão de outra peça','Guarde a ação para depois','Escute a placa','Separe um pé de um bloco','Evite abrir a porta duas vezes'][id-11]
  a[1][1]=['Converta o texto da etiqueta','Acompanhe a variável','Inclua o terceiro erro','Dê prioridade ao bloqueio','Agrupe as alternativas','Compare as duas condições','Preveja as combinações','Trate a conversão inválida','Separe definição e chamada','Devolva uma resposta','Guarde a função','Conecte o evento','Identifique o personagem','Guarde o estado entre contatos'][id-11]
  a[1][2]=plan(id)+para('Rode no Studio e acompanhe o Output.')
  a[1][3]=shortRefs[id]?'Pista de sintaxe':'O que observar?'
  a[1][4]=refHint(id,a[1][4])
  if(id===23){
   a[1][1]='Suba do pé até o personagem'
   a[2][2]=para('Com o jogo parado, ponha um bloco comum acima da placa. Desative Anchored só no bloco. Aperte Play e espere o bloco cair. Depois pise no lado livre da placa.')+outcome('O bloco não deve abrir a porta. Quando o personagem pisa, aparecem mensagens. Mais de um contato na mesma pisada é normal.')
   a[3][2]=para('Tire o bloco. Confirme que o filtro continua identificando personagens mesmo quando a peça que toca muda. Agora observe a quantidade de mensagens geradas por uma pisada.')
  }
  if(id===24)a[2][2]=para('Pise com os dois pés e volte à placa. A porta deve abrir uma vez nessa partida. Se ela voltar a abrir, confira se o estado foi criado dentro da função e reiniciado a cada contato.')
  if(id===20)a[3][2]=a[3][2].replace('Use a mesma função em uma segunda peça e mantenha a original intacta.','Compare a Porta com a Passagem da aula 6. Mostre as duas respostas sem alterar as peças.')
 }
 if(id===270)a[3][2]+=trailPicker()
 if(special[id]&&fieldCases[id]){
  const [heading,trial,result]=fieldCases[id]
  a[2][2]+='<details><summary>'+escapeLuau(heading)+'</summary>'+para(/[.?!]$/.test(trial)?trial:trial+'.')+outcome(result)+'</details>'
 }
 if(id>=283&&id<=288){
  const edge=[
    'Inclua um aliado que entra depois do início e repita a entrada após o fim da rodada.',
    'Troque um aliado de equipe enquanto o benefício está ativo. Confira o acesso anterior e o da nova equipe.',
    'Faça dois aliados solicitarem a última carga no mesmo instante. Confira o saldo e as respostas dos dois.'
  ]
  a[2][2]+=journal.frozen?para(edge[Number(journal.variant||1)-1]):briefFor(id)
 }
 if(id===127)a[0][2]+='<p><a class="link" href="#/aula/121">Rever cliente e servidor</a></p>'
 if(practicalNotes[id])a[0][2]+=para(practicalNotes[id])
 a[0][2]+=docs(id)
 if(id===22)a[2][2]=a[2][2].replace('Substitua o conteúdo do Script em Placa. ','')
 
 if(id===128)a[2][2]+=para('Para encontrar o evento, peça ReplicatedStorage com GetService e procure Confirmar com WaitForChild. Os nomes devem coincidir com o Explorer.')

 return a
}

Object.assign(reading,{
  7:['scripting/locations','Onde o script executa','Insira um Script em ServerScriptService. Confirme a origem da mensagem no Output. Um LocalScript no mesmo lugar não executa a interface de um jogador.'],
  93:['scripting/events/bindable','BindableEvent','Em um mesmo lado, faça o controlador avisar dois ouvintes independentes sobre o fim da rodada. Remova o ouvinte de áudio. O placar continua funcionando. Para atravessar a rede é preciso outro mecanismo.'],
  114:['physics/network-ownership','Propriedade de rede','Uma peça solta pode ser simulada pelo cliente. Compare seu movimento nas duas janelas e deixe a decisão de pontuar no servidor.'],
  116:['workspace/raycasting','RaycastParams','Faça o raio ignorar o modelo de origem usando um filtro de exclusão. Compare o primeiro acerto e a normal da superfície. Use a normal para prever a direção do reflexo.'],
  153:['studio/controller-emulator','Controller Emulator','No emulador de controle, navegue até o botão sem mouse e ative-o. Feche o painel e confirme que o foco retorna a um controle útil.'],
  161:['production/localization/translate-dynamic-content','Localização','Use uma frase com um parâmetro de quantidade. Compare duas traduções com ordens diferentes. Evite formar a mensagem por concatenação de palavras isoladas.'],
  165:['animation/events','Marcadores de animação','Dê um nome ao instante de impacto na sua animação. Observe GetMarkerReachedSignal e interrompa a faixa antes da marca. A decisão de dano permanece no servidor.'],
  166:['audio/objects','Áudio espacial','Identifique a fonte de áudio, o Wire que carrega o sinal e o AudioEmitter que o emite na cena. Compare uma fonte próxima e outra distante, usando áudio próprio.'],
  205:['cloud-services/memory-stores','MemoryStoreService','Separe vagas temporárias de fila do inventário persistente. Simule o vencimento de uma vaga e prove que o perfil permanece inalterado.'],
  209:['projects/teleport','TeleportService','No Studio, use uma função de transporte simulada que devolve sucesso ou falha. O teleporte real deve ser validado no aplicativo Roblox com uma experiência de teste publicada. Não confie em dados de transferência para conceder itens.'],
  235:['projects/collaboration','Colaboração','Registre quem pode editar e quem pode publicar. Em uma cópia, ensaie restaurar uma mudança e identifique qual versão estava em uso.'],
  328:['production/monetization/developer-products','ProcessReceipt','Para produtos de desenvolvedor, o servidor processa o recibo. Fechar uma janela de compra não prova que o benefício foi concedido. No ensaio local, repita o identificador e observe a quantidade final.']
})
const practicalNotes={
  75:'Descubra o lado antes de depurar. No Explorer, confira a classe e a localização do Script. Observe se a mensagem apareceu na janela do cliente ou do servidor.',
  83:'Quando o componente sair, desligue as conexões que pertencem a ele. Depois recrie a porta. Uma ação repetida é uma pista de que um ouvinte antigo continuou vivo.',
  114:'Não use apenas a posição enviada pelo cliente como prova. Defina uma margem de movimento plausível e confirme o resultado de jogo no servidor.',
  134:'Confira primeiro se o pedido faz sentido. Depois, se o jogador tem direito à ação naquele instante. Só então escreva o novo estado.',
  153:'Use o emulador de controle do Studio caso não tenha o dispositivo. Identifique no registro que a sessão foi emulada.',
  162:'Além do texto longo, verifique contraste, foco, som desligado e animações reduzidas. Registre qual pista continua funcionando em cada situação.',
  183:'Na navegação do Roblox, separe criar o caminho, calcular a rota e seguir os pontos. Recomece do ponto atual quando uma obstrução adiante invalidar a rota.',
  209:'Nesta aula trabalhe com uma transferência simulada no Studio. Um resultado local não comprova um teleporte real. Veja no guia como separar os dois ensaios.',
  239:'Confira quais recursos a dependência pode acessar e se cada permissão é necessária. Faça a revisão da origem e da versão antes de integrar.',
  247:'Não trate a ausência de uma peça no cliente como prova de destruição no servidor. Confira o objeto nas duas perspectivas.',
  252:'Consulte o indicador de segurança de acesso na referência de cada membro da API antes de usá-lo em paralelo.',
  256:'Para chat, use o fluxo de TextChatService. Para uma placa personalizada, faça a filtragem no servidor antes de exibir o texto. Se o filtro falhar, deixe a placa vazia ou use uma mensagem neutra.',
  328:'Use apenas um simulador de recibos. Em um produto real, ProcessReceipt no servidor e o registro persistente são essenciais para impedir concessões repetidas.'
}
courseSteps[7][0][2]=para('No Script Loja, guarde o número 100 com o nome saldo. A palavra local cria a variável. Um único sinal de igual atribui o valor.')+para('Escreva a declaração e use print para mostrar o nome que você criou, sem aspas. Ao rodar, o Output deve mostrar 100.')
courseSteps[7][0][4]=para('A declaração começa com local saldo = e termina com a quantidade de moedas. Em print, use saldo sem aspas para mostrar o valor.')
courseSteps[8][0][2]=para('No Script Loja, comece com 100 moedas e faça uma compra de 35. O sinal de menos calcula a diferença. Guarde o resultado no próprio saldo e mostre o que restou.')+outcome('Depois da compra, o Output deve mostrar 65.')
courseSteps[8][0][3]='Como atualizar a própria variável?'
courseSteps[8][0][4]='<p>Comece com <code>saldo =</code>. À direita, use o valor que saldo já tem e subtraia o preço. O cálculo acontece antes da substituição.</p>'
courseSteps[9][0][2]=para('Uma espada custa 43 moedas. O desconto é de 20%. Sobra pagar 80% do preço. Em Luau, o asterisco multiplica. Guarde em preco o resultado de multiplicar 43 por 0.8.')+para('Use print para conferir o preço. Você deve encontrar 34,4. Na próxima etapa decida como cobrar moedas inteiras.')
courseSteps[9][2][2]=courseSteps[9][2][2].replace('Guarde o preço já arredondado para baixo.', 'Mantenha o cálculo do desconto. Guarde em preco o valor arredondado para baixo com math.floor.')
courseSteps[6][1][4]=para('A vírgula deixa a mensagem e o número na mesma saída. Use uma mensagem entre aspas e, depois da vírgula, o número sem aspas.')


parts1[0][2]='<p>No <b>Roblox Studio</b>, crie um projeto <b>Baseplate</b>. Deixe o jogo parado. Vamos pintar o chão sem mudar a plataforma branca.</p>'
parts1[1][2]='<p>No <b>Explorer</b> (Explorador), abra a seta ao lado de <b>Workspace</b> e selecione <b>Baseplate</b>.</p><figure class="sceneGuide" aria-label="Esquema do Explorer e da cena"><div class="scenePanel"><b>Explorer</b><span>▾ Workspace</span><span class="child sel"><i></i>Baseplate</span><span class="child">SpawnLocation</span></div>'+grayScene+'</figure>'
parts1[2][2]='<p>Com o chão selecionado, abra <b>Properties</b> (Propriedades). Clique na amostra de <b>Color</b> e escolha um azul vivo.</p><figure class="sceneGuide" aria-label="Esquema da propriedade Color e seu efeito na cena"><div class="scenePanel"><b>Properties</b><span>▾ Appearance</span><span class="child sel">Color <i class="blue"></i></span></div>'+blueScene+'</figure>'
parts1[3][2]='<p>Use <b>Ctrl + Z</b> ou <b>⌘ + Z</b> no Mac para desfazer a mudança.</p><figure class="undoScene"><div>'+blueScene+'Antes</div><div>'+grayScene+'Depois de desfazer</div></figure><p>Abra <b>Output</b> (Saída) para ver as mensagens dos próximos scripts. Deixe o projeto aberto.</p>'
parts1[3][4]+='<p>No <b>Explorer</b> você escolhe a peça. Em <b>Properties</b> você muda a aparência dela.</p>'
const wallSteps=courseSteps[1]
wallSteps[0][2]='<p>Com o jogo parado, escolha <b>Part → Block</b> no Studio. Esse bloco vai virar sua primeira parede.</p><p>Selecione a peça no <b>Explorer</b>, pressione <b>F2</b> e renomeie para <b>Parede</b>. Confirme com Enter.</p>'
wallSteps[1][1]='Dê forma à muralha'
wallSteps[1][2]='<p>Selecione <b>Parede</b>. Em <b>Properties</b>, abra <b>Size</b> e ajuste as três medidas.</p><figure class="sceneGuide wallGuide" aria-label="Medidas da parede em studs"><div class="scenePanel"><b>▾ Size</b><span><em>X</em> Largura <strong>16</strong></span><span><em>Y</em> Altura <strong>10</strong></span><span><em>Z</em> Espessura <strong>1</strong></span></div>'+$('wallSize').innerHTML+'</figure>'
wallSteps[1][3]='Como saber qual medida faz o quê?'
wallSteps[1][4]='<p>Aumente só <b>Z</b> de 1 para 4. Olhe a parede de lado. Ela ficou mais grossa. Volte para 1 antes de continuar. Se a parede entrou no chão, você vai ajustar a posição na próxima etapa.</p>'
wallSteps[2][1]='Encaixe a parede no chão'
wallSteps[2][2]='<p>Use <b>Move</b> e arraste a seta vertical até a base da parede tocar o chão. Deixe espaço para o personagem sair da plataforma.</p><figure class="sceneGuide wallGuide"><div class="scenePanel"><b>Properties</b><span class="lock"><em>✓</em>Anchored</span><span class="lock"><em>✓</em>CanCollide</span></div>'+$('wallMove').innerHTML+'</figure><p>Marque <b>Anchored</b> para fixar a parede e <b>CanCollide</b> para bloquear a passagem.</p>'
wallSteps[2][3]='E se parte da parede estiver enterrada?'
wallSteps[2][4]='<p>O bloco cresce a partir do centro. Se a base ficou enterrada, arraste a seta verde para cima. Se estiver flutuando, arraste para baixo. A ferramenta Move muda a posição sem alterar o tamanho.</p>'
wallSteps[3][1]='A muralha aguenta?'
wallSteps[3][2]='<p>Aperte <b>Play</b> e corra direto para a parede.</p>'+$('wallHit').innerHTML+'<p class="result5">Se o personagem parou e a parede ficou no lugar, as duas propriedades funcionaram.</p><p>Aperte <b>Stop</b>. Guarde a parede para a próxima aula.</p>'
wallSteps[3][3]='Atravessei a parede ou empurrei o bloco'
wallSteps[3][4]='<p>Se atravessou, confira <b>CanCollide</b>. Se a parede se moveu, confira <b>Anchored</b>. Se nasceu preso, afaste a parede de <b>SpawnLocation</b>. Rode novamente.</p>'

const icons24={
convert:'<path d="M9 25a28 28 0 0 1 49-7l5-5v22H41l9-9a17 17 0 0 0-30 2Z" fill="#347bd6"/><path d="M63 47a28 28 0 0 1-49 7l-5 5V37h22l-9 9a17 17 0 0 0 30-2Z" fill="#169a7a"/>',
wall:'<path fill="#7c8bb8" d="M7 15l50-5 10 7v39l-51 7-9-8z"/><path fill="#becbe6" d="M16 22l51-5v39l-51 7z"/><path fill="#eef6ff" d="M7 15l50-5 10 7-51 5z"/><path stroke="#8297c0" stroke-width="3" d="M16 35l51-6M16 48l51-6M32 20v13m18-15v13M23 35v12m18-15v13m17-15v13M32 47v14m18-16v14"/>',
paper:'<path fill="#7189dc" d="M13 6h34l13 13v47H13z"/><path fill="white" d="M16 5h30l12 13v43H16z"/><path fill="#b2c6fd" d="M45 5v15h13z"/><path d="M25 28h23M25 37h16M25 46h20" stroke-width="4" stroke="#6280d8" stroke-linecap="round"/>',
speech:'<path fill="#3681dc" d="M6 12h60v38H40L20 66V50H6z"/><path fill="#7fcaff" d="M6 8h60v37H36L23 56V45H6z"/><path stroke="#22417b" d="M20 27h1m14 0h1m14 0h1" stroke-linecap="round" stroke-width="7"/>',
coin:'<g transform="rotate(15 35 35)"><circle fill="#d47711" cx="36" cy="39" r="29"/><circle fill="#ffe96b" cx="36" cy="34" r="29"/><circle fill="#ffad14" stroke="#ee8811" stroke-width="2" cx="36" cy="34" r="23"/><path fill="#ffeb79" d="M36 14l6 13 14 2-10 10 2 14-12-7-13 7 3-14-11-10 15-2z"/></g>',
blade:'<path fill="#466ac3" d="M12 48L51 8l16-4-4 17-39 39z"/><path fill="#d8fbff" d="M12 47L51 8l16-4-49 49z"/><path fill="#77d7ff" d="M18 53L67 4l-8 16-37 37z"/><path stroke="#804325" stroke-width="8" d="M9 63l15-15"/><path stroke="#ffb629" stroke-linecap="round" stroke-width="9" d="M10 36l26 26M7 62l3 3"/><path fill="#fff09b" d="M25 40l7 8-8 8-8-8z"/>',
shield:'<path fill="#dd9328" d="M36 5L6 17q0 37 30 51 30-14 30-51z"/><path fill="#ffdf74" d="M36 3L6 15q0 34 30 49 30-15 30-49z"/><path fill="#3969c9" d="M36 11L13 20q0 24 23 36 23-12 23-36z"/><path fill="#6fcaff" d="M36 11L13 20q0 24 23 36z"/>',
lock:'<path fill="none" stroke="#8594bd" stroke-width="9" d="M19 34V24a17 17 0 0 1 34 0v10"/><rect fill="#be3538" x="8" y="28" width="56" height="38" rx="9"/><rect fill="#fa6554" x="8" y="25" width="56" height="36" rx="9"/><circle fill="#712941" cx="36" cy="39" r="6"/><path stroke="#712941" stroke-width="6" d="M36 41v10"/>',
key:'<g transform="rotate(-40 36 36)"><path stroke="#d68917" stroke-width="10" d="M30 39h39m-7 0v13m-12-13v9"/><path stroke="#ffdd56" stroke-width="10" d="M30 35h39m-7 0v13m-12-13v9"/><circle cx="19" cy="36" r="13" fill="none" stroke="#ffce35" stroke-width="10"/></g>',
ok:'<circle cx="36" cy="38" r="29" fill="#067666"/><circle cx="36" cy="33" r="29" fill="#26bf92"/><path d="M20 34l11 11 21-24" fill="none" stroke="white" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
no:'<circle cx="36" cy="39" r="29" fill="#ac323a"/><circle cx="36" cy="34" r="29" fill="#f45850"/><path d="M24 22l24 24m0-24L24 46" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
door:'<path fill="#72558c" d="M9 65V8h54v57z"/><path fill="#423456" d="M16 65V16h40v49z"/><path fill="#ffd67d" d="M19 65V19h35v46z"/><path fill="#ce6e41" d="M19 19l24 6v45l-24-5z"/><circle cx="36" cy="47" r="4" fill="#ffe09b"/>',
plate:'<path fill="#485279" d="M3 35l32-14 34 14v10L36 60 3 45z"/><path fill="#8899c3" d="M3 35l32-14 34 14-33 15z"/><path fill="#1a9672" d="M10 29l25-11 26 11v7L36 47 10 36z"/><path fill="#76f49f" d="M10 29l25-11 26 11-25 11z"/><path fill="#eeffb8" d="M21 28l14-6 15 6-15 6z"/>',
block:'<path fill="#9172c5" d="M8 20L35 7l29 13v32L36 66 8 52z"/><path fill="#dbc5ff" d="M8 20L35 7l29 13-28 14z"/><path fill="#6c50a6" d="M36 34l28-14v32L36 66z"/>',
hero:'<path fill="#273050" d="M21 46h30v21H38V55h-4v12H21z"/><path fill="#ec5345" d="M9 30h54v20H9z"/><path fill="#ffc944" d="M8 45h11v11H8zm45 0h11v11H53z"/><rect x="21" y="6" width="30" height="29" rx="6" fill="#ffd04e"/><path fill="#713824" d="M18 18V9l9-5 2-4 6 4 15-1 5 11-8 5-3-7-11 6 1-6z"/><path d="M30 21v2m12-2v2m-9 4q3 4 7 0" fill="none" stroke="#482725" stroke-width="2.5" stroke-linecap="round"/>',
heart:'<path d="M36 65L8 36C-7 12 22-3 36 17 50-3 79 12 64 36Z" fill="#bc2a49"/><path d="M36 58L9 32C-5 11 22-3 36 17 50-3 77 11 63 32Z" fill="#ff5363"/><path d="M14 23q2-9 10-8" stroke="#ffb8b8" stroke-width="5" fill="none" stroke-linecap="round"/>'
}
function token24(id){
 return '<svg aria-hidden="true" class="token24" viewBox="0 0 72 72">'+icons24[id]+'</svg>'
}
function board24(title,...items){
 return '<figure class="board24"><figcaption>'+title+'</figcaption><div class="strip24">'+items.map(([im,name,sub])=>'<div>'+token24(im)+'<b>'+name+'</b><small>'+sub+'</small></div>').join('')+'</div></figure>'
}
function result24(title,rows){
 return '<figure class="board24"><figcaption>'+title+'</figcaption>'+rows.map(([im,label,value])=>'<div class="line24">'+token24(im)+'<span>'+label+'</span><b>'+value+'</b></div>').join('')+'</figure>'
}
function code24(text){return '<code>'+text+'</code>'}
function output24(...lines){
 return '<figure class="terminal24"><figcaption>Output <span>· Exemplo</span></figcaption>'+lines.map((x,i)=>'<div><span>'+(i+1)+'</span>'+escapeLuau(x)+'</div>').join('')+'</figure>'
}
function tree24(title,pairs){
 return '<figure class="board24"><figcaption>'+title+'</figcaption><div class="strip24">'+pairs.map(([icon,name,sub])=>'<div class="branch24"><b>'+token24(icon)+name+'</b><small>└ '+token24('paper')+sub+'</small></div>').join('')+'</div></figure>'
}
function enrich24(id,steps){
 if(id<3||id>24)return steps
 const a=steps.map(s=>s.slice())
 const b=board24,r=result24,o=output24,t=tree24
 function set(k,label,h,html,q,tip){
 const z=a[k-1]
 z[0]=label;z[1]=h;z[2]=html
 if(q){z[3]=q;z[4]='<p>'+tip+'</p>'}
 }
 const p=x=>'<p>'+x+'</p>'
 const finish=()=>logbook(id)
 const flow=(...items)=>b(...items)
 switch(id){
 case 3:
 set(2,'Mensagem','Dê uma fala à parede',p('Apague a linha inicial. Escreva <code>print</code> e abra os parênteses. Dentro deles, escreva <code>"Parede pronta"</code> com as aspas. Feche os parênteses.')+'<img class="sceneLesson" src="assets/campus/6d59efec7c5a0f32.webp" alt="O monitor ao lado da parede mostra a mensagem Parede pronta.">'+p('O monitor representa a janela <b>Saída</b> do Studio. É lá que a frase vai aparecer quando você der Play. A parede continua igual.'),'Como juntar as partes?','Experimente <code>print("Parede pronta")</code>. Agora troque só o texto entre as aspas e rode de novo.')
 set(3,'Output','Encontre a voz da parede',p('Abra <b>Output</b> (Saída) e aperte <b>Play</b>. Procure a frase que você escolheu.')+o('Parede pronta')+p('A mensagem aparece para quem programa. O personagem não vê um balão.'))
 set(4,'Ordem','Faça a parede falar duas vezes',p('Pare o jogo. Acrescente uma segunda mensagem e rode de novo. Depois inverta as duas linhas.')+o('Entrada secreta','Parede pronta'),'O que devo comparar?','O Script lê as instruções de cima para baixo. A primeira mensagem do seu Script acompanha a primeira chamada de print.')
 break
 case 4:
 set(2,'Parent','Descubra de quem é o Script',p('No Script de <b>Parede</b>, mostre o nome da peça com <code>print(script.Parent.Name)</code>.')+b('O caminho da leitura',['paper','script','Onde começo'],['wall','Parent','Peça acima'],['speech','Name','Parede'])+p('Aperte <b>Play</b>. Procure o nome no Output.'))
 set(3,'Cópia','Duplique a peça inteira',p('Use <b>Stop</b>. Duplique Parede, afaste a cópia e renomeie a nova peça para <b>Passagem</b>. Expanda as duas no Explorer.')+t('Explorer · Workspace',[['wall','Parede','Script'],['wall','Passagem','Script']]))
 set(4,'Resumo','Um código, dois nomes',p('Aperte <b>Play</b>. Cada Script consulta o nome da peça que o contém.')+o('Parede','Passagem')+p('Pare o jogo e mantenha as duas peças. Na próxima aula, edite apenas o Script de <b>Parede</b>.'))
 break
 case 5:
 a[1][2]+=b('O que o personagem encontra',['hero','Caminhe','Até a parede'],['wall','Invisível','Transparency = 1'],['lock','Bloqueado','CanCollide = true'])
 set(3,'Passagem secreta','Atravesse uma parede visível',p('Aperte <b>Stop</b>. Inverta os dois valores no Script de Parede.')+r('Duas mudanças, dois efeitos',[['wall','Transparency → 0','Visível'],['door','CanCollide → false','Passagem livre']])+p('Aperte <b>Play</b> e caminhe pelo centro da parede.'))
 set(4,'Resumo','Escolha a regra da parede',r('O que vejo e por onde passo',[['lock','Invisível e sólida','1 · true'],['door','Visível e livre','0 · false']])+p('O primeiro valor é <code>Transparency</code>. O segundo é <code>CanCollide</code>. Pare o jogo e guarde a combinação que preferir.'))
 break
 case 6:
 set(2,'Barreira','Bloqueie o caminho vazio',p('Na <b>Sala-02</b>, deixe as peças lado a lado. Edite apenas o Script de <b>Parede</b>. Ela deve sumir e continuar bloqueando.')+b('Primeiro caminho',['wall','Parede','Desaparece'],['hero','Personagem','Tenta passar'],['lock','Resultado','Para no lugar']),'Onde começar?','Na parede invisível, use transparência total. Mantenha a colisão ligada. Confira o nome da peça antes de editar.')
 set(3,'Passagem','Atravesse o que parece sólido',p('No Script de <b>Passagem</b>, faça o contrário. Altere uma propriedade por vez e compare os dois caminhos com Play.')+r('Sala-02 · resultado esperado',[['lock','Parede invisível','Bloqueia'],['door','Passagem visível','Libera']]))
 set(4,'Entrega','Abra as duas versões',p('Pare e salve Sala-02. Abra Sala-01 para rever o estado anterior e volte à segunda versão.')+r('Sua sala de treino',[['paper','Sala-01','Referência'],['wall','Sala-02','Duas regras']])+p('Agora crie uma terceira parede. Ela deve ser translúcida e impedir a passagem. Preserve as duas anteriores.')+finish())
 break
 case 7:
 set(2,'Mensagens','Anuncie a abertura',p('No Script <b>Loja</b>, use um print para a abertura. No seguinte, separe o texto do número com uma vírgula.')+o('Abrindo loja','Saldo disponível    100')+p('Rode com Play e confira as duas mensagens.'))
 set(3,'Ordem','Inverta as duas linhas',p('Use <b>Stop</b>. Mova o anúncio de saldo para cima e rode novamente.')+o('Saldo disponível    100','Abrindo loja')+p('As duas mensagens mudaram de posição pelo mesmo motivo que as falas da parede.'))
 set(4,'Resumo','Agora avise sobre o estoque',p('Restaure a ordem inicial. Acrescente uma terceira mensagem avisando que os produtos chegaram.')+b('Sequência de abertura',['door','1 · Loja','Aberta'],['coin','2 · Saldo','100 moedas'],['blade','3 · Estoque','Carregado']))
 break
 case 8:
 set(2,'Produto','Monte a vitrine',p('No Script <b>Loja</b>, mantenha saldo e crie mais duas variáveis com <code>local</code>.')+b('Um tipo para cada valor',['coin','saldo','100'],['blade','item','"Espada"'],['ok','disponivel','true'])+p('Mostre os três valores no Output. Só o texto usa aspas.'))
 set(3,'Estoque','Troque o produto da loja',p('Mude o produto, o saldo e a disponibilidade. Rode o Script outra vez.')+b('Novo estoque',['coin','saldo','80'],['shield','item','"Escudo"'],['no','disponivel','false']))
 set(4,'Tipos','Quando 100 vira texto',p('Mostre <code>type(saldo)</code> com print. Compare uma execução sem aspas e outra com aspas.')+r('Mesmo visual, tipos diferentes',[['coin','100','number'],['paper','"100"','string']])+p('Deixe um número no saldo para a próxima compra.'))
 break
 case 9:
 set(2,'Atribuição','Acompanhe as moedas',p('Mostre o saldo antes e depois da compra. A expressão à direita de <code>=</code> ainda usa o saldo antigo.')+b('Uma compra',['coin','100','Antes'],['blade','−35','Espada'],['coin','65','Depois']),'Por que o saldo antigo mudou?','A atribuição guarda o resultado no mesmo nome. O próximo print já lê o valor atualizado.')
 set(3,'Comparação','Confira o troco',p('Use print para descobrir se <code>saldo == 65</code>.')+r('Um símbolo faz diferença',[['paper','=','Atribui'],['ok','==','Compara']])+p('Se aparecer <b>true</b>, a loja devolveu o valor esperado.'))
 set(4,'Variação','E se a espada ficar mais cara?',p('Troque 35 por 40. Mantenha a comparação com 65 e rode outra vez.')+r('Confira depois de tentar',[['coin','Saldo restante','60'],['no','Ainda é 65?','false']]))
 break
 case 10:
 set(2,'Arredondamento','Escolha o preço inteiro',p('Passe o preço com desconto para <code>math.floor</code> e <code>math.ceil</code>. Compare os valores no Output.')+r('Preço calculado · 34,4 moedas',[['coin','math.floor · para baixo','34'],['coin','math.ceil · para cima','35']])+p('A loja vai cobrar o menor deles.'))
 set(3,'Resto','Quantas moedas sobraram?',p('Guarde o preço arredondado para baixo em <b>preco</b>. Mostre o resultado de <code>100 % preco</code>.')+b('100 moedas na carteira',['blade','34','1ª espada'],['blade','34','2ª espada'],['coin','32','Resto']),'O que o símbolo % faz aqui?','Ele calcula o resto da divisão inteira. Depois de comprar duas espadas, 32 moedas não compram outra.')
 set(4,'Resumo','Mude o preço da vitrine',p('Troque o preço inicial de 43 para 50. Mantenha o desconto de 20% e compare o resultado.')+b('Novo recibo',['blade','50','Preço inicial'],['coin','40','Com desconto'],['coin','20','Após duas compras']))
 break
 case 11:
 set(1,'Etiqueta','O preço chegou como texto',p('No Script <b>Loja</b>, imagine que alguém digitou <code>"35"</code> numa caixa de texto. Antes de calcular o troco, descubra se esse texto representa um número.'),'Como converter?','A função <code>tonumber</code> tenta ler um número no texto. Se não conseguir, devolve <code>nil</code>, que indica ausência de valor.')
 set(2,'Conversão','Leia o preço da etiqueta',p('No Script Loja, guarde 100 em <b>saldo</b> e o texto <code>"35"</code> em <b>etiqueta</b>. Passe etiqueta para <code>tonumber</code> e guarde a resposta em <b>preco</b>.')+b('O caminho do preço',['paper','"35"','Texto'],['convert','tonumber','Conversão'],['coin','35','Número'])+p('Mostre o tipo de cada valor no Output.'),'Como conferir o tipo?','Use <code>type(etiqueta)</code> e <code>type(preco)</code>. Se os dois aparecerem como string, confira se guardou o retorno da conversão.')
 set(3,'Falha','E se a etiqueta vier errada?',p('Mude o texto para <code>"abc"</code>. Mostre o preço convertido antes de fazer qualquer conta.')+r('O que tonumber devolve',[['coin','"35"','35'],['no','"abc"','nil']])+p('Sem um número válido, pare antes da subtração.'),'Por que não usar zero?','Preço zero significa produto gratuito. Uma etiqueta inválida não informa o preço.')
 set(4,'Recibo','Faça um recibo que se atualiza',p('Volte ao texto <code>"35"</code>. Desconte o valor convertido e escreva uma mensagem entre crases. Coloque <code>{saldo}</code> onde o valor deve aparecer.')+o('Saldo: 65 moedas')+p('Altere só a etiqueta para <code>"42"</code>. O recibo deve acompanhar a mudança.'),'Como funcionam as crases?','Em <code>`Preço: {preco}`</code>, o Luau calcula o que está dentro das chaves. Troque o nome pelo valor que você quer exibir.')
 break
 case 12:
 set(1,'Mistério','A espada é grátis?',p('O lojista esqueceu de preencher a etiqueta. No Script <b>Loja</b>, descubra o que acontece quando você cria uma variável e ainda não dá um valor a ela.'),'Qual a diferença entre zero e nil?','Zero é um número que pode participar da conta. Nil representa a ausência de valor.')
 set(2,'Preço','Inspecione antes de cobrar',p('Declare <code>local preco</code> sem atribuir um valor. Mostre preco no Output. Depois atribua 35 e mostre de novo.')+r('A mesma variável em dois momentos',[['paper','Logo após a declaração','nil'],['coin','Após receber o preço','35']]),'O que fazer com o cálculo?','Deixe a subtração para depois da atribuição. Caso contrário, o Script tenta descontar um valor que ainda não existe.')
 set(3,'Compra','Finalize a venda',p('Comece com 100 moedas. Depois de definir o preço, calcule o novo saldo. Exiba nome, preço e saldo em um recibo.')+b('Loja de equipamentos',['blade','Espada','Produto'],['coin','35','Preço'],['coin','65','Restam']),'Como encontrar a linha certa?','Leia o Script de cima para baixo. Localize a última atribuição de preco antes da compra.')
 set(4,'Entrega','Venda outro equipamento',p('Agora faça a loja vender um escudo por 18 moedas. O cliente começa com 50. Monte o recibo usando o mesmo cálculo.')+o('Escudo    18 moedas','Saldo: 32 moedas')+p('Troque apenas o preço e confira se o saldo acompanha a mudança.')+finish(),'Como conferir a venda?','Some o saldo final e o preço cobrado. O total precisa ser igual ao saldo inicial.')
 break
 case 13:
 set(1,'Regra','Na terceira falha, o cofre trava',p('Crie um Script chamado <b>Cofre</b> em <b>ServerScriptService</b>. Use nele uma variável chamada erros para representar as falhas anteriores.'),'O Script já vai contar as tentativas?','Por enquanto você escolhe o valor de erros a cada execução. Nas próximas aulas vamos fazer o cofre decidir o que acontece em cada situação.')
 set(2,'Limite','Inclua o terceiro erro',p('Defina erros como 3. Mostre no Output o resultado da comparação <code>erros &gt;= 3</code>. Depois retire só o sinal de igual.')+r('Quando erros vale 3',[['lock','3 ≥ 3','true'],['no','3 > 3','false']]),'Por que o igual importa?','Maior que três só começa em quatro. Para travar no terceiro erro, inclua o limite.')
 set(3,'Tentativas','Encontre a última chance',p('Compare 2, 3 e 4 erros, uma execução por vez. Mantenha a regra de bloqueio igual.')+b('Erros anteriores',['heart','2 erros','Ainda tenta'],['lock','3 erros','Bloqueado'],['lock','4 erros','Bloqueado']),'E se aparecer false com três erros?','Verifique se usou maior ou igual. Não coloque o número entre aspas.')
 set(4,'Inversão','Mostre quem ainda pode tentar',p('Agora use uma comparação que devolva verdadeiro quando ainda há chances. Rode com 2 e depois com 3 erros.')+r('A pergunta mudou',[['ok','Ainda pode com 2 erros?','Sim'],['no','Ainda pode com 3 erros?','Não']]),'Uma pista','Se o bloqueio começa em três, a quantidade de erros precisa ser menor que três para liberar outra tentativa.')
 break
 case 14:
 set(1,'Prioridade','Senha certa sempre abre?',p('No Script <b>Cofre</b>, use a senha fictícia <code>"lua"</code>. Guarde o que foi digitado em entrada. A regra mais importante é bloquear quem já errou três vezes.'),'Por que conferir o bloqueio primeiro?','Uma cadeia de condições executa apenas o primeiro caminho verdadeiro. Se a senha for conferida antes do limite, alguém bloqueado pode entrar.')
 set(2,'Decisão','Escolha uma única resposta',p('Monte a decisão no Script. Escreva uma mensagem para cada caminho e use um único <code>end</code> para fechar a sequência.')+r('Leia de cima para baixo',[['lock','if · três erros ou mais','Bloqueado'],['key','elseif · senha correta','Aberto'],['no','else · outros casos','Senha incorreta']]),'Onde uso then?','Escreva <code>then</code> depois da condição de if e de elseif. O ramo else já recebe tudo o que sobrou.')
 set(3,'Bloqueio','Use a senha certa duas vezes',p('Mantenha entrada igual a <code>"lua"</code>. Execute primeiro com 2 erros e depois com 3.')+r('Mesma senha, outra decisão',[['door','2 erros · lua','Aberto'],['lock','3 erros · lua','Bloqueado']]),'Abriu nas duas vezes?','A condição de bloqueio precisa vir antes da comparação com a senha.')
 set(4,'Variação','Mude apenas a senha',p('Com um erro anterior, alterne entre <code>"lua"</code> e <code>"sol"</code>. Veja se o cofre anuncia só uma resposta por execução.')+o('Senha incorreta')+p('Esse é o resultado esperado para “sol”. Mantenha o bloqueio para a próxima aula.'),'Como comparar os textos?','Use dois sinais de igual na condição. Um único sinal atribui um valor a uma variável.')
 break
 case 15:
 set(1,'Alternativa','A chave também abre',p('O cofre ganhou uma chave reserva. Quem tem a chave pode entrar sem acertar a senha, desde que o cofre esteja desbloqueado.'),'O que preciso guardar?','Use três booleanos. bloqueado indica o limite de erros, senhaOk indica o acerto e chave indica a posse da chave.')
 set(2,'Agrupamento','Duas opções, uma trava',p('Use <code>or</code> para juntar senhaOk e chave entre parênteses. Fora deles, use <code>and</code> para exigir também que bloqueado seja falso.')+b('Acesso ao cofre',['key','Senha ou chave','Uma basta'],['lock','Sem bloqueio','Obrigatório'],['door','Entrada','Só com ambos']),'Como negar uma condição?','<code>not bloqueado</code> indica que a trava está desligada. Aplique essa exigência às duas formas de entrada.')
 set(3,'Chave','Tente entrar sem a senha',p('Defina senhaOk como falso e chave como verdadeiro. Alterne apenas o bloqueio.')+r('Com a chave na mão',[['door','Sem bloqueio','Abre'],['lock','Com bloqueio','Recusa']]),'A chave ignorou o bloqueio','Se o or ficou fora do grupo, a chave pode ter virado um caminho independente. Confira os parênteses.')
 set(4,'Variação','Guarde a chave',p('Deixe o cofre livre e retire a chave. Comece com a senha errada. Depois mude só senhaOk.')+r('Sem chave e sem bloqueio',[['no','Senha errada','Recusa'],['door','Senha certa','Abre']]),'O que muda se eu usar and no lugar de or?','O cofre exigiria a senha correta e a chave ao mesmo tempo. Experimente e volte à regra original.')
 break
 case 16:
 set(1,'Entrada','O campo parece vazio',p('No Script <b>Cofre</b>, atribua <code>""</code> a entrada. Há um texto ali, mesmo sem letras dentro dele.'),'E se eu não der valor à variável?','Uma variável declarada sem valor começa com nil. Uma caixa de texto vazia fornece uma string de comprimento zero.')
 set(2,'Condição','Compare existência e conteúdo',p('Crie duas decisões separadas. Na primeira, use a própria entrada como condição. Na segunda, compare a string com <code>""</code> usando <code>~=</code>. Identifique cada resposta no Output.')+r('Quando entrada vale ""',[['ok','if entrada','Entra no ramo'],['no','if entrada ~= ""','Não entra']]),'O que significa ~= ?','Significa diferente. A segunda comparação presume que a entrada já é uma string. Para receber qualquer valor, confira também o tipo.')
 set(3,'Espaço','Uma tecla faz diferença',p('Digite um único espaço entre as aspas. Compare o comprimento dos dois textos com o operador <code>#</code>.')+r('Comprimento em bytes',[['paper','Texto vazio','0'],['paper','Um espaço','1']]),'Um espaço é uma senha válida?','Ele conta como conteúdo. Exigir uma senha específica ainda é responsabilidade da regra de acesso.')
 set(4,'Resumo','Zero também entra no ramo',p('Repita a primeira condição com 0, false e nil. Observe em quais execuções a mensagem aparece.')+b('Como o if interpreta os valores',['ok','0','Verdadeiro'],['no','false','Falso'],['no','nil','Falso']),'O que devo usar para conferir moedas?','Compare a quantidade com o custo. Usar o saldo sozinho como condição não rejeita o número zero.')
 break
 case 17:
 set(1,'Cenários','Imagine quatro tentativas',p('Por enquanto, guarde a chave reserva. Sobram duas perguntas. O cofre está bloqueado? A senha está correta? Cada resposta pode ser sim ou não.'),'Por que quatro?','Para cada um dos dois estados do cofre, há duas possibilidades de senha. Isso gera quatro combinações.')
 set(2,'Previsão','Faça uma tabela no Script',p('Em quatro comentários, anote o estado do cofre e da senha. Escreva a sua previsão antes de rodar.')+r('As quatro combinações',[['key','Livre','Senha certa'],['no','Livre','Senha errada'],['lock','Bloqueado','Senha certa'],['lock','Bloqueado','Senha errada']]),'Como faço um comentário?','Comece cada linha de anotação com <code>--</code>. O Luau ignora o restante dessa linha.')
 set(3,'Resultado','Compare com o Output',p('Use bloqueado e senhaOk no Script. Rode cada combinação e compare com a sua previsão.')+r('Regra sem chave reserva',[['door','Livre · certa','Abre'],['no','Livre · errada','Recusa'],['lock','Bloqueado · certa','Bloqueia'],['lock','Bloqueado · errada','Bloqueia']]),'Mais de uma combinação abriu','Confira se você exigiu ausência de bloqueio junto com a senha correta.')
 set(4,'Variação','Recoloque a chave reserva',p('Repita os quatro casos com chave verdadeira. Encontre a única combinação que mudou de recusa para abertura.')+b('A situação que muda',['no','Senha errada','Sem bloqueio'],['key','Chave','Presente'],['door','Resultado','Abre']),'Como ampliar a tabela?','Duplique as quatro linhas, uma série com chave e a outra sem. O bloqueio continua valendo para as oito situações.')
 break
 case 18:
 set(1,'Diagnóstico','Encontre a primeira falha',p('Guarde uma cópia da regra do cofre. No Script de estudo, compare o texto <code>"3"</code> com o número <code>3</code> usando <code>&gt;=</code>. Rode e localize o primeiro erro no Output.'),'Como encontro a linha?','Procure o nome do Script e o número da linha na mensagem. Verifique o tipo dos dois valores usados na comparação.')
 set(2,'Correção','Converta antes de comparar',p('Use <code>tonumber</code> para converter a quantidade de erros. Antes de testar o limite, separe o caso em que a conversão retorna nil.')+r('Entrada recebida',[['coin','Texto "3"','Número 3'],['no','Texto "abc"','nil']]),'O que faço quando aparecer nil?','Informe que a quantidade é inválida e encerre esse caminho. Nunca trate uma falha de leitura como zero erros.')
 set(3,'Regra','Reconstrua a decisão',p('No Script Cofre, junte o limite de erros e a senha fictícia da aula 14. Rode as quatro situações sem chave reserva.')+r('Casos de referência',[['door','1 erro · lua','Aberto'],['no','1 erro · sol','Senha incorreta'],['lock','3 erros · lua','Bloqueado'],['no','Erros ilegíveis','Entrada inválida']]),'Qual condição deve vir primeiro?','Confirme que a quantidade é válida antes de compará-la. Em seguida verifique o bloqueio e só depois a senha.')
 set(4,'Entrega','Entregue o cofre com senha',p('Acrescente a chave reserva sem remover a trava. Troque os valores simulados e mostre que nem a senha correta nem a chave abrem o cofre bloqueado.')+b('O que preservar',['paper','Entrada','Validade'],['lock','Limite','Prioridade'],['key','Acesso','Duas opções'])+p('Guarde a regra. Você vai reutilizá-la na sala de fuga da aula 24.')+finish(),'Preciso criar um cofre em 3D?','Nesta etapa basta demonstrar a decisão pelo Output. A peça que vai reagir a essa decisão será a porta da sala.')
 break
 case 19:
 set(1,'Montagem','Prepare a saída da sala',p('Em <b>Workspace</b>, crie duas peças com <b>Anchored</b> ativado. Nomeie a primeira <b>Porta</b>. Deixe a segunda baixa e larga no chão e chame de <b>Placa</b>. Insira um Script dentro de Placa.'),'Onde posicionar a placa?','Deixe a placa alguns passos antes da porta e fora da plataforma de nascimento. Mantenha CanTouch ligado. Use a mesma montagem até a aula 24.')
 set(2,'Função','Dê um nome à ação',p('No Script da Placa, comece com <code>local function abrir()</code>. Dentro da função, altere duas propriedades de <b>workspace.Porta</b>. Feche com <code>end</code>.')+r('A ação abrir',[['door','CanCollide','false'],['wall','Transparency','0.6']]),'Por que usar workspace.Porta?','O Script está dentro de Placa. Se usar script.Parent, você muda a própria placa. A porta está diretamente em Workspace.')
 set(3,'Chamada','Faça a porta obedecer',p('Aperte Play. A porta ainda deve estar fechada. Pare e escreva <code>abrir()</code> depois do end. Inicie de novo.')+b('Dois momentos',['paper','Definir','Guarda a ação'],['key','Chamar','Executa'],['door','Resultado','Porta livre']),'Por que pisar ainda não abre a porta?','A chamada está no início da partida. Na aula 22 você vai ligar uma função ao toque.')
 set(4,'Variação','Passe pela porta visível',p('Troque a transparência por zero e mantenha a colisão desligada dentro da função. Compare uma partida com a chamada e outra sem ela.')+r('Com a porta fechada no editor',[['lock','Só a definição','Bloqueia'],['door','Com a chamada','Permite passar']])+p('Guarde a função e retire a chamada automática para continuar.'),'O resultado não mudou','Confirme que CanCollide está ativo na Porta quando o jogo está parado. Rode novamente depois de cada mudança.')
 break
 case 20:
 set(1,'Pergunta','A porta bloqueia agora?',p('Continue no Script da <b>Placa</b>. Preserve a função abrir. Agora crie outra função, <b>bloqueia</b>, para consultar a colisão sem mudar nenhuma peça.'),'Para que uma segunda função?','Abrir muda a cena. Consultar apenas devolve uma resposta. Assim você pode descobrir o estado antes de agir.')
 set(2,'Parâmetro','Escolha a peça na chamada',p('Dê à função bloqueia um parâmetro chamado <b>peca</b>. Dentro dela, use <code>return</code> para devolver o valor de CanCollide dessa peça.')+b('O caminho da resposta',['wall','Porta','Entrada'],['paper','bloqueia','Consulta'],['lock','true','Se está sólida']),'Como acessar a propriedade?','Em <code>peca.CanCollide</code>, peca é o nome local da referência recebida. A próxima chamada pode receber outra peça.')
 set(3,'Retorno','Mostre a resposta',p('Use print para mostrar o retorno de <code>bloqueia(workspace.Porta)</code>. Depois chame abrir e consulte a porta de novo.')+r('A mesma função, em dois instantes',[['lock','Antes de abrir','true'],['door','Depois de abrir','false']]),'Por que a resposta mudou?','A consulta leu o valor da propriedade naquele momento. Entre as duas chamadas, abrir desligou a colisão.')
 set(4,'Variação','Consulte a passagem secreta',p('Sem alterar a função, consulte a peça <b>Passagem</b> da aula 6 e a <b>Placa</b>. Confira as respostas com o estado de cada peça durante a partida.')+b('Duas entradas possíveis',['wall','Passagem','Peça da aula 6'],['plate','Placa','Peça da sala'])+p('Remova as chamadas de demonstração. Guarde as duas funções.'),'As duas peças deram o mesmo resultado','Elas podem ter o mesmo valor de CanCollide. Observe também se o Script de Passagem já executou. Não dependa da ordem de scripts separados.')
 break
 case 21:
 set(1,'Espera','Prepare a ação sem abrir a porta',p('No Script da Placa, deixe a função abrir definida. Queremos escolher a ação agora e executá-la quando alguém pisar.'),'Como reconhecer uma chamada?','Os parênteses depois do nome pedem que a função execute. Sem eles, podemos guardar a própria função.')
 set(2,'Referência','Guarde uma função pelo nome',p('Crie uma função avisar que mostra “Contato” no Output. Fora dela, atribua <b>avisar</b> a uma variável local chamada acao. Não use parênteses nessa atribuição.')+r('Observe a diferença',[['paper','avisar','A função'],['speech','avisar()','A execução']]),'O que deve aparecer no Output?','Ainda nada dessa função. Até aqui você apenas guardou uma referência a ela.')
 set(3,'Execução','Escolha a hora do aviso',p('Chame <code>acao()</code> no fim do Script. Rode primeiro com uma chamada e depois com duas.')+o('Contato','Contato'),'O Output disse que tentei chamar nil','Se você atribuiu avisar() em vez de avisar, a função já executou. Como ela não devolve um valor, a variável ficou sem uma função.')
 set(4,'Troca','Abra a porta em vez de avisar',p('Mantenha uma única chamada de acao. Troque a função guardada por abrir e compare o resultado.')+r('A chamada não muda',[['speech','acao guarda avisar','Mensagem'],['door','acao guarda abrir','Passagem']])+p('Retire a chamada automática antes de trabalhar com o toque.'),'Por que guardar uma ação assim?','O evento da placa precisa receber uma função que poderá chamar depois. Na próxima aula, o próprio contato determina o momento.')
 break
 case 22:
 set(1,'Contato','Faça a placa escutar',p('Abra o Script da <b>Placa</b> e mantenha a função abrir. A peça tem um evento chamado <code>Touched</code>. Ele avisa quando outra peça encosta nela.'),'O que preciso conferir antes?','Placa deve estar fixa e acessível, com CanTouch ativo. Deixe o ponto de nascimento fora dela.')
 set(2,'Conexão','Ligue o toque a uma função',p('Crie a função tocou com o parâmetro <b>parte</b>. Dentro dela, mostre parte.Name. Depois do end, conecte tocou ao Touched da placa usando <code>Connect</code>.')+b('A ordem dos acontecimentos',['hero','Pé','Encosta'],['plate','Touched','Avisa'],['speech','tocou','Mostra o nome']),'Como registrar a função sem chamá-la?','Se o Script estiver na Placa, use <code>script.Parent.Touched:Connect(tocou)</code>. O evento entrega a peça ao chamar tocou.')
 set(3,'Pisada','Conte os contatos',p('Abra o Output e caminhe sobre a placa uma vez. Compare a quantidade de mensagens com a quantidade de passos.')+o('LeftFoot','RightFoot')+p('Os nomes variam com o avatar. Cada parte do corpo pode provocar um contato.'),'Não apareceu nada','Confira CanTouch e a posição do Script. Caminhe de fora para dentro da placa em vez de iniciar a partida sobre ela.')
 set(4,'Variação','Deixe um bloco cair',p('Pare a partida. Crie um bloco solto logo acima da placa. Desative Anchored apenas nele. Rode e espere a queda antes de pisar.')+r('O que Touched percebe',[['block','Bloco solto','Contato'],['hero','Personagem','Contato']]),'Como parar de escutar?','Guarde a conexão devolvida por Connect e chame Disconnect nela quando não precisar mais do evento. Mantenha a conexão para a aula seguinte.')
 break
 case 23:
 set(1,'Filtro','Quem deve abrir a porta?',p('Na aula anterior, tanto o pé quanto o bloco acionaram a placa. Agora a porta deve responder apenas a partes de um personagem.'),'Por que não olhar só o nome do pé?','Os avatares podem ter nomes e partes diferentes. Procure um sinal comum no modelo que contém a peça.')
 set(2,'Modelo','Suba um nível no Explorer',p('Durante a execução, expanda seu personagem no Explorer. Procure uma parte do corpo e o objeto <b>Humanoid</b> no mesmo modelo.')+r('Onde procurar o Humanoid',[['hero','Pé → personagem','Encontrado'],['block','Bloco → Workspace','Ausente']]),'Como chegar ao modelo?','O evento entrega a parte que tocou. Consulte <code>parte.Parent</code>. Se não houver um objeto acima, saia da função.')
 set(3,'Decisão','Ignore o bloco solto',p('Em tocou, guarde o objeto acima da parte em modelo. Procure um <b>Humanoid</b> nele. Use return para sair se não encontrar. Só depois mostre o nome do modelo.')+b('O filtro do contato',['plate','Toque','Recebe a peça'],['paper','Modelo','Procura Humanoid'],['door','Aceito','Segue a ação']),'Como procurar pela classe?','Use <code>modelo:FindFirstChildOfClass("Humanoid")</code>. Um modelo de NPC também pode conter um Humanoid. Aqui estamos reconhecendo personagens, não a identidade do jogador.')
 set(4,'Verificação','Compare os dois visitantes',p('Rode com o bloco acima da placa. Espere a queda. Depois pise no lado livre. Retire o bloco no fim da experiência.')+r('Resultado no Output',[['block','O bloco cai','Silêncio'],['hero','Você pisa','Nome do modelo']])+p('Se o nome apareceu mais de uma vez, a próxima aula resolve isso.'),'Ainda apareceu o nome do bloco','Confira se o print está depois do filtro. Não deixe a mensagem de diagnóstico da aula 22 antes do return.')
 break
 case 24:
 set(1,'Memória','Dois pés, uma única abertura',p('Reutilize <b>Porta</b>, <b>Placa</b> e o Script da aula 23. Agora cada personagem aceito pelo filtro pode chamar abrir. Precisamos impedir que o segundo pé abra a porta de novo.'),'Preciso criar outra porta?','Não. Mantenha uma única Porta e uma única função abrir. Trabalhe na função tocou que já está conectada à placa.')
 set(2,'Estado','Lembre a primeira pisada',p('Antes da função tocou, declare <b>aberta</b> com o valor false. No início da função, saia se a porta já estiver aberta. Depois de validar o personagem, marque aberta como true e só então chame abrir.')+r('Uma variável entre dois contatos',[['plate','Primeiro pé · false','Abre'],['hero','Segundo pé · true','Ignora']]),'Por que declarar fora da função?','Se você criar aberta dentro de tocou, cada contato começa com false. Fora dela, os dois contatos consultam a mesma variável.')
 set(3,'Cofre','Combine senha e pisada',p('Traga para o Script da Placa a decisão do cofre da aula 18. Guarde o resultado em <b>permitido</b>. Verifique a permissão antes de marcar a porta como aberta.')+r('A saída exige as duas condições',[['lock','Senha errada + pisada','Fechada'],['key','Senha certa sem pisada','Fechada'],['door','Senha certa + pisada','Aberta']])+p('Use um print dentro de abrir para contar as aberturas. Pise duas vezes na mesma partida.'),'Posso ler uma variável local do outro Script?','Uma variável local do Script Cofre não aparece automaticamente no Script da Placa. Recrie a decisão com valores fictícios no mesmo Script. Na aula 49 você vai aprender a compartilhar regras com módulos.')
 set(4,'Entrega','Sua primeira sala de fuga',p('Organize uma rota com a passagem secreta, a regra do cofre e a porta de saída. Faça o percurso completo no Studio.')+b('Projeto da fase 1',['wall','Passagem','Atravesse'],['key','Cofre','Libere o acesso'],['plate','Placa','Abra uma vez'] )+p('<b>Última mudança.</b> Crie uma segunda placa sem duplicar o Script. Faça apenas a nova placa abrir a mesma porta. Caminhe sobre as duas e confira que há uma única abertura por partida.')+finish(),'Como mudar o acionador sem reescrever a função?','Se a conexão usa script.Parent, mova o único Script para a nova placa. Caso use uma referência fixa, troque apenas a referência. Confira também se existem outras conexões com a placa antiga.')
 break
 }
 if(id%6!==0&&id>=11)a[3][2]+='<details><summary>Como isso entra no projeto?</summary>'+para(milestones[mid(id-1)])+'</details>'
 if(id===7)a[1][3]='Por que usar uma vírgula?'
 if(id===19)a[0][2]+=docs(19)
 if(id===22)a[0][2]+=docs(22)
 return a
}




Object.assign(icons24,{
gem:'<path fill="#883dbb" d="M5 27L20 9h32l15 18-31 39z"/><path fill="#da9aff" d="M5 27L20 9h32l15 18z"/><path fill="#b36bf7" d="M5 27h18l13 39z"/><path fill="#673ebc" d="M49 27h18L36 66z"/><path fill="#f5d9ff" d="M20 9h32L36 27z"/><path fill="#ce8aff" d="M23 27h26L36 66z"/>',
iron:'<path fill="#536686" d="M5 42L15 23l38-12 14 18v12L25 60 5 54z"/><path fill="#dae6fa" d="M15 23l38-12 9 10-38 16z"/><path fill="#97add0" d="M24 37l38-16 5 17-42 17z"/><path fill="#8292ad" d="M5 46l10-23 9 14 1 18z"/><path stroke="#fff" stroke-width="3" d="M17 24L51 14"/>',
clock:'<path stroke="#8053a9" stroke-width="8" d="M36 12V2M26 4h20"/><circle cx="36" cy="39" r="30" fill="#8654c7"/><circle cx="36" cy="36" r="25" fill="#f3edff"/><path d="M36 15v22l14 8" stroke="#503979" stroke-linejoin="round" stroke-linecap="round" stroke-width="5" fill="none"/><circle cx="36" cy="37" r="4" fill="#ec684e"/>',
potion:'<path fill="#a67642" d="M25 3h22v15H25z"/><path fill="#bbdbff" d="M22 9h28v10h-5v7a22 22 0 1 1-18 0v-7h-5z"/><path fill="#d13961" d="M17 41q7-6 19-1t19-1a20 20 0 1 1-38 2"/><path stroke="#fff" stroke-width="5" stroke-linecap="round" d="M23 45v6m10-21v1"/>',
bag:'<rect x="25" y="4" width="22" height="16" rx="5" stroke="#7d482a" stroke-width="6" fill="none"/><rect x="6" y="29" width="60" height="32" rx="7" fill="#884926"/><rect x="13" y="11" width="46" height="55" rx="10" fill="#c87531"/><rect x="13" y="11" width="46" height="22" rx="8" fill="#f2a647"/><rect x="19" y="40" width="34" height="21" rx="5" fill="#914b28"/><path stroke="#ffe186" stroke-width="6" d="M25 27v10m22-10v10"/>',
fire:'<path fill="#ef5930" d="M15 27q3 7 8 8Q17 16 39 2q-2 18 12 24l6-8q0 10 6 21 5 29-28 29Q-1 65 15 27"/><path fill="#ffcd45" d="M25 44l7 6q-3-11 8-19 0 9 8 16 9 15-11 20-19-3-12-23"/>'
})
mods[4].goal='Separe o cálculo de dano da mudança de vida e experimente bônus diferentes.'
mods[5].goal='Faça os pisos caírem em sequência e restaure o percurso ao fim da rodada.'
mods[6].goal='Colete itens, encontre uma posição e remova apenas o que foi usado.'
mods[7].goal='Construa uma forja com estoque independente e uma fila de pedidos.'
const phaseTwo={}
function forgeLesson(id,rows){
 phaseTwo[id]=rows.map(([label,heading,body,visual,question,tip,after],index)=>{
 const para=t=>t.split('|').map(x=>'<p>'+x+'</p>').join('')
 return [label,heading,para(body)+(visual||'')+(after?para(after):''),question,para(tip)]
 })
}
{
const l=forgeLesson,b=board24,r=result24,o=output24
l(25,[
['Preparação','Dois golpes com o mesmo nome','Abra uma <b>Baseplate</b> no Studio e salve como <b>Torre</b>. Em <b>ServerScriptService</b>, crie os Scripts <b>Treino</b> e <b>Torre</b>. Deixe Torre vazio por enquanto.|Em Treino, crie uma variável local chamada <b>dano</b> com o valor 10. Mostre o valor no Output.',null,'Por que dois Scripts?','Treino serve para experimentos curtos. Guarde em Torre as funções que passaram nos seus testes. Um Script não enxerga as variáveis locais do outro.'],
['Escopo','Dê um bônus temporário','Abaixo do primeiro print, abra um bloco com <code>do</code> e feche com <code>end</code>. Dentro dele, declare <b>outro</b> dano local com valor 20. Mostre dano dentro e depois do bloco.',b('Qual variável o Script encontra?',['blade','Antes','10'],['fire','Dentro','20'],['blade','Depois','10']),'O que é escopo?','É a região onde um nome pode ser consultado. Dentro do bloco, a nova declaração esconde temporariamente o nome de fora.'],
['Mudança','Retire uma única palavra','Pare a partida. Remova só o segundo <code>local</code>, deixando a atribuição a dano. Rode de novo.',o('10','20','20'),'Por que o último valor mudou?','Sem uma nova declaração, a atribuição modifica a variável que já existia. O fim do bloco encerra o escopo, mas não desfaz essa mudança.'],
['Aplicação','Evite uma espada sempre crítica','Dê nomes diferentes aos valores. Guarde o dano normal em <b>base</b>. Dentro do bloco, calcule <b>critico</b> como o dobro de base.',r('Troque o valor inicial para 7',[['blade','Golpe normal','7'],['fire','Crítico','14'],['blade','Próximo golpe','7']]),'Como verificar sem decorar a saída?','Mude apenas a base. Se o crítico continuar igual, procure um número fixo que deveria usar a variável.']
])
l(26,[
['Defesa','Um escudo pode curar?','Um golpe de 8 encontra uma defesa de 10. A subtração dá −2. Se descontar esse valor da vida, o personagem ganha dois pontos.|No Script <b>Treino</b>, crie uma função chamada <b>calcularDano</b> com os parâmetros ataque e defesa.',null,'O que a função deve devolver?','A quantidade de vida a descontar. Quando o escudo absorve tudo, essa quantidade é zero.'],
['Saída','Interrompa a conta na hora certa','Dentro da função, compare defesa e ataque. Se defesa alcançar ou superar ataque, devolva zero com <code>return</code>. Depois do fim do if, devolva a diferença.',b('Um ataque bloqueado',['blade','Ataque','8'],['shield','Defesa','10'],['heart','Dano','0']),'Por que o segundo retorno não roda?','Return encerra aquela chamada. As instruções abaixo só são alcançadas quando a condição de bloqueio é falsa.'],
['Limite','Confira os dois lados da defesa','Chame sua função três vezes com ataque 8. Mostre os resultados, alterando só a defesa.',r('Defesa em torno do limite',[['blade','Defesa 7','1 de dano'],['shield','Defesa 8','0 de dano'],['shield','Defesa 9','0 de dano']]),'Como mostro o resultado?','Passe a chamada para print. Uma chamada como <code>calcularDano(8, 7)</code> entrega o número que sua função devolveu.'],
['Entrada','Separe bloqueio de valor inválido','Uma defesa negativa não faz parte deste jogo. Antes da regra de bloqueio, devolva <code>nil</code> se uma das entradas for negativa. Compare com um escudo válido.',r('Duas respostas com motivos diferentes',[['no','Ataque 8 · defesa −1','nil'],['shield','Ataque 8 · defesa 10','0']]),'Quando usar nil?','Zero é uma conta válida. Nil avisa que faltou um resultado utilizável. Quem chamou a função deve tratar isso antes de calcular a vida.']
])
l(27,[
['Contrato','Quanto do golpe passou?','O placar precisa da quantidade de dano. O som do escudo precisa saber se o golpe foi bloqueado. Reaproveite <b>calcularDano</b> para responder às duas perguntas.',null,'O que acontece se a entrada for inválida?','Preserve a saída antecipada com nil. Na função que recebe a resposta, confira o primeiro valor antes de usar o segundo.'],
['Retornos','Entregue duas respostas','Nos caminhos válidos, devolva o dano e um booleano, separados por vírgula. No bloqueio, os resultados são <code>0, true</code>. Se houver dano, o segundo valor é false.',b('Ataque 12 contra defesa 5',['blade','12 − 5','Cálculo'],['heart','7','Dano'],['shield','false','Bloqueio total']),'Como receber os dois valores?','À esquerda da atribuição, use dois nomes como <code>local pontos, bloqueado</code>. À direita, chame a função uma vez. A ordem importa.'],
['Padrão','E se o alvo não tiver escudo?','Chame a função só com o ataque. O parâmetro de defesa chega como nil. Antes de comparar números, trate a ausência como defesa zero.',r('Um argumento opcional',[['blade','Só ataque 12','12 · false'],['shield','Ataque 12 · defesa 12','0 · true']]),'Onde tratar a ausência?','Logo no começo, antes de verificar valores negativos. Uma condição que compara defesa com nil resolve o caso sem alterar uma defesa informada.'],
['Resposta','Mude o aviso da arena','Fora da função, leia as duas respostas. Mostre “Entrada inválida” se faltarem pontos, “Escudo!” em bloqueio total ou o dano recebido no outro caso.',o('Escudo!','7 de dano','Entrada inválida'),'Por que não escrever print dentro da função?','Devolvendo dados, a mesma conta pode alimentar um aviso, uma animação ou o placar. A escolha do aviso fica com quem fez a chamada.','Use, nessa ordem, os pares (8, 10), (12, 5) e (8, −1).']
])
l(28,[
['Duas armas','Faça uma espada lembrar do bônus','A espada de cobre acrescenta 2 ao ataque. A de cristal acrescenta 5. Você quer escolher a arma uma vez e passar só o dano base nos golpes seguintes.|Em <b>Treino</b>, crie uma função <b>criarArma</b> que recebe bonus.',null,'O que ela vai produzir?','Uma função de ataque. Como na aula 21, você pode guardar uma função sem executá-la imediatamente.'],
['Captura','Crie uma função dentro da outra','Dentro de criarArma, defina uma função local chamada golpear. Ela recebe base e devolve a soma de base e bonus. Depois do end de golpear, devolva a própria função pelo nome.',b('A arma de cristal',['gem','Bônus 5','Ao criar'],['blade','Base 10','Ao atacar'],['fire','15','Resultado']),'Como ela ainda sabe o bônus?','A função interna conserva acesso à variável do escopo onde nasceu. Chamamos essa função com o ambiente que ela guarda de closure.'],
['Alternância','Troque de espada a cada golpe','Guarde o resultado de <code>criarArma(2)</code> em cobre e o de <code>criarArma(5)</code> em cristal. Chame cobre, cristal e cobre, sempre com base 10.',r('Cada criação tem seu bônus',[['blade','Cobre','12'],['gem','Cristal','15'],['blade','Cobre de novo','12']]),'Apareceu um número em vez de uma função','Confira o retorno de criarArma. Devolver golpear conserva a função. Usar golpear() tenta executá-la naquele momento.'],
['Variação','Forje uma terceira arma','Sem editar criarArma, produza uma arma de treino sem bônus. Compare as três usando base 4.',b('A mesma base em três armas',['blade','Treino','4'],['iron','Cobre','6'],['gem','Cristal','9']),'Todas ficaram com o último bônus?','Verifique se bonus é parâmetro de criarArma. Uma variável compartilhada fora dela faria as três armas consultarem o mesmo valor.']
])
l(29,[
['Estratégia','Quem decide o bônus?','Na torre, uma rodada dobra o ataque. Outra acrescenta 3. O cálculo de defesa continua igual.|Mantenha calcularDano. Em Treino, escreva duas funções curtas, <b>dobrar</b> e <b>somarTres</b>. Cada uma recebe um número e devolve outro.',null,'Preciso sortear o crítico?','Não. Escolha qual função usar em cada execução. Assim fica fácil repetir a mesma situação.'],
['Callback','Passe a regra como argumento','Crie uma função atacar com três parâmetros, base, defesa e regra. Dentro dela, chame <code>regra(base)</code>. Passe o resultado e a defesa para calcularDano e devolva as respostas.',b('A ordem muda o resultado',['blade','Base 8','Entrada'],['fire','Dobrar','16'],['shield','Defesa 3','13 de dano']),'O que é um callback?','É uma função entregue a outra para ser chamada por ela. Aqui, atacar chama a regra que recebeu. Você já fez algo parecido ao conectar o toque da placa.'],
['Comparação','Troque só o terceiro argumento','Use 8 de base e 3 de defesa. Chame atacar uma vez com dobrar e outra com somarTres. Passe os nomes das funções sem parênteses.',r('Dano depois da defesa',[['fire','Dobrar · 16 − 3','13'],['blade','Somar três · 11 − 3','8']]),'Por que apareceu 10 em vez de 13?','Você pode ter descontado a defesa antes de dobrar. A regra desta rodada transforma a base primeiro.'],
['Combinação','Use uma arma da aula anterior','Passe a função de cristal como regra de ataque. Use base 8 e defesa 3. Não altere atacar.',b('A espada lembra do bônus',['gem','Cristal','+5'],['blade','Ataque','13'],['shield','Dano','10']),'Apareceu uma tentativa de chamar um número','Certifique-se de passar cristal, a função. O resultado de cristal(8) já é um número.']
])
l(30,[
['Projeto','Monte a calculadora da torre','No Script <b>Torre</b>, reúna as funções que calculam o bônus e o dano. Seu próximo passo é fazer a vida diminuir sem ficar negativa.|Em <b>Treino</b>, mantenha apenas os experimentos que ainda precisa repetir.',null,'Em que ordem escrevo as funções?','Defina calcularDano antes de atacar. Escreva cada função local antes do primeiro trecho que usa seu nome.'],
['Função pura','Calcule sem mudar o jogador','Escreva <b>vidaDepois</b>. Ela recebe vida e dano válidos. Devolve a diferença ou zero, o que for maior. Não escreva em nenhuma variável externa.',r('Casos para experimentar',[['heart','Vida 10 · dano 3','7'],['shield','Vida 5 · dano 0','5'],['fire','Vida 5 · dano 8','0']]),'Como escolher o maior?','Use uma condição ou <code>math.max</code>. Uma função pura devolve o mesmo resultado para os mesmos números e não modifica o resto do jogo.'],
['Estado','Quando a vida realmente muda?','Crie uma variável vida com 10 fora da função. Chame vidaDepois com dano 3 duas vezes sem guardar o retorno. Agora atribua o retorno a vida e repita a atribuição.',r('Leia a variável após cada par',[['paper','Sem atribuir','10'],['heart','Duas atribuições','4']]),'Como conectar ao ataque?','Use o primeiro retorno de atacar como dano. Se vier nil, preserve a vida e indique a entrada inválida.'],
['Entrega','Prepare o dano de queda','Use a calculadora com duas regras de bônus, uma defesa maior que o golpe e um golpe fatal. Depois prepare o caso da torre. Comece com 3 vidas e faça cada queda custar 1.',b('Três quedas sem proteção',['heart','1ª queda','2 vidas'],['heart','2ª queda','1 vida'],['no','3ª queda','0 vidas']),'Como guardar o que funcionou?','Mantenha vidaDepois em Torre e salve o projeto. Isole as chamadas de demonstração para que a partida não comece com vida zero.','Confira uma quarta queda. A vida permanece em zero. Salve Torre para o próximo módulo.']
])

l(31,[
['Montagem','Construa o primeiro andar','Acima da Baseplate, faça uma fileira de três Parts fixas em <b>Workspace</b>. Dê a elas os nomes <b>Piso1</b>, <b>Piso2</b> e <b>Piso3</b>. Deixe uma plataforma de partida estável antes da fileira.|Use o Script Treino para experimentar. Salve as versões que funcionarem em Torre.',null,'Como decidir a distância?','Use Play para conferir se consegue pular de um piso ao outro. Deixe a Baseplate embaixo para receber quem cair. Não renomeie a plataforma de partida como Piso.'],
['Repetição','Visite três pisos com um laço','Em Treino, comece com <code>for i = 1, 3 do</code>. Dentro do laço, mostre o índice i com print. Feche com end. Rode uma vez.',b('Um único laço',['plate','i = 1','Piso1'],['plate','i = 2','Piso2'],['plate','i = 3','Piso3']),'De onde vem i?','O for numérico cria o contador. Sem passo explícito, soma um por volta e inclui o limite final quando o alcança.'],
['Nomes','Encontre a peça certa','Dentro do laço, forme o nome juntando o texto "Piso" ao índice com o operador de concatenação (<code>..</code>). Guarde o nome. Use esse valor entre colchetes em Workspace e mostre o Name da peça encontrada.',o('Piso1','Piso2','Piso3'),'Por que usar colchetes?','<code>workspace[nome]</code> usa o conteúdo da variável. Já workspace.nome procuraria uma peça chamada literalmente nome. Confira as maiúsculas.'],
['Passo','Deixe só os pisos ímpares translúcidos','Duplique dois pisos e nomeie as cópias Piso4 e Piso5. Agora visite de 1 até 5 com passo 2. Mude a transparência dos visitados para 0.5.',r('Os pisos que devem mudar',[['plate','1, 3 e 5','Translúcidos'],['block','2 e 4','Opacos']]),'Onde coloco o passo?','O terceiro valor do for numérico é o tamanho do passo. Para percorrer de trás para frente, comece em 5 e use passo negativo.','Guarde os cinco pisos. Confira a fileira durante o Play.']
])
l(32,[
['Contagem','Dê tempo para o primeiro salto','No Script Treino, crie um contador local chamado segundos com valor 3. Antes de executar o laço, defina quando ele termina e qual instrução o aproxima desse fim.',null,'Por que pensar na saída primeiro?','Se a condição continuar verdadeira para sempre, a contagem nunca termina. Uma pausa sozinha diminui o ritmo, mas não altera o contador.'],
['Antes','Faça a torre contar até um','Abra um laço com <code>while segundos &gt; 0 do</code>. Mostre segundos, espere um segundo com <code>task.wait(1)</code> e reduza o contador em um. Feche com end. Depois do laço, anuncie a largada.',o('3','2','1','Valendo!'),'Como reduzir o contador?','<code>segundos -= 1</code> desconta uma unidade da variável. Confira se a redução ficou dentro do laço antes de rodar.'],
['Depois','Comece com zero','Rode o while começando em zero. Depois faça uma versão com <code>repeat</code> no início e <code>until segundos &lt;= 0</code> no fim, mantendo a redução. Execute separadamente.',r('Quantas vezes entra com zero?',[['clock','while · confere antes','0 vezes'],['clock','repeat · confere depois','1 vez']]),'Por que repeat mostrou zero?','Repeat executa o corpo antes da primeira verificação. Until encerra quando a condição se torna verdadeira.'],
['Escolha','Dê a largada sem atraso extra','Em Torre, crie uma função de contagem com o número inicial como parâmetro. Use o laço que aceita uma largada imediata quando recebe zero.',b('Início da rodada',['clock','3','Espere'],['clock','1','Último aviso'],['ok','0','Valendo!']),'A espera garante um segundo exato?','Não. O motor retoma a execução quando puder depois do prazo. Na aula 36 você vai medir o intervalo de verdade.','Chame a função com 3 e depois com 0. Cada chamada deve anunciar a largada apenas uma vez.']
])
l(33,[
['Exceção','Nem todo piso deve cair','Na fileira de cinco pisos, o segundo serve de refúgio. Reutilize o for da aula 31 com passo 1. Comece mostrando os nomes em vez de mudar a cena.',null,'Por que voltar ao passo 1?','O passo 2 excluiria todos os pares. Agora só o segundo piso é especial.'],
['Pular','Proteja o segundo piso','Antes do print, abra um if para o índice 2. Use <code>continue</code> nesse ramo. Rode com Play e veja qual nome desapareceu.',o('Piso1','Piso3','Piso4','Piso5'),'O terceiro piso não apareceu','Continue pula apenas o resto da volta atual. Confira se usou continue em vez de break e se o print está depois da condição.'],
['Parar','Encerre ao encontrar a saída','Mantenha o refúgio. Antes do print, teste também se o índice é 4. Nesse caso, use <code>break</code>.',r('O que o laço ainda alcança',[['plate','Piso1 e Piso3','Mostra'],['shield','Piso2','Pula'],['no','Piso4 e Piso5','Não mostra']]),'O que acontece com o resto do Script?','Break termina o laço atual. Uma instrução depois do end do laço ainda executa. Acrescente um print ali para verificar.'],
['Aplicação','Mude o refúgio de lugar','Crie as variáveis refugio e saida antes do laço. Use os números 3 e 5. Marque os pisos visitados ajustando Transparency para 0.5.',r('Percurso esperado',[['plate','1, 2 e 4','Marcados'],['shield','3','Seguro'],['door','5','Saída']]),'Como aproveitar isso no jogo?','Guarde o número do refúgio fora do laço e mude uma vez por rodada. Para o próximo experimento, mantenha todos os cinco pisos no cenário.']
])
l(34,[
['Nomes','Descubra o índice pelo nome','Imagine que uma peça acaba de ser tocada. Seu Script recebe a peça, mas a regra precisa saber se ela é o piso número 3.|Em Treino, consulte o Name de Piso3. Primeiro trabalhe com esse texto, sem conectar eventos.',null,'Por que não ler só a última letra?','Piso12 terminaria em 2. A torre precisa reconhecer todos os dígitos do número.'],
['Padrão','Separe letras e dígitos','Use <code>string.match</code> com o nome e o padrão <code>"^Piso(%d+)$"</code>. O trecho entre parênteses captura um ou mais dígitos. Converta a resposta com tonumber apenas se houver uma captura.',r('Experimente nomes fictícios',[['plate','Piso3','"3"'],['plate','Piso12','"12"'],['no','Piso3Extra','nil']]),'Para que servem ^ e $?','O primeiro exige o início e o segundo, o fim do texto. Assim, uma peça com caracteres sobrando não entra por engano.'],
['Texto','Conte o que existe em “Chão”','No Output, compare o comprimento obtido por <code>#</code> com o resultado de <code>utf8.len</code> para a palavra “Chão”. Use o ã já acentuado.',r('Uma string, duas medidas',[['paper','Bytes em UTF-8','5'],['speech','Pontos de código','4']]),'Por que cinco bytes?','C, h e o ocupam um byte cada. O ã pré-composto usa dois. Em outros textos, um símbolo visível pode reunir vários pontos de código.'],
['Filtro','Deixe a decoração de fora','Crie uma função que receba o nome e devolva o índice numérico ou nil. Experimente com as peças da torre e com o nome da plataforma de partida.',b('Nome até a regra',['paper','Piso3','Nome'],['convert','3','Número'],['shield','Refúgio','Índice 3']),'E se aparecer Piso0 ou Piso99?','O padrão só reconhece o formato. Confira separadamente se o número está entre 1 e a quantidade de pisos que realmente existem.']
])
l(35,[
['Aviso','Faça o chão avisar antes de cair','Em Treino, guarde uma referência ao <b>Piso1</b>. Aumente um pouco sua transparência para avisar que ele vai desaparecer.|O jogador deve ter tempo de saltar. Depois, a peça precisa voltar para a próxima tentativa.',null,'Quais propriedades devo revisar?','Na aula 5, Transparency mudou o que você via e CanCollide mudou por onde podia passar. Aqui as duas devem mudar em conjunto.'],
['Pausa','Dê um segundo ao jogador','Crie uma função que receba um piso. Mostre o aviso, aguarde um segundo com <code>task.wait(1)</code> e só depois deixe a peça invisível e sem colisão.',b('Ordem da queda',['plate','Aviso','Translúcido'],['clock','Espera','1 segundo'],['no','Queda','Sem colisão']),'O jogo todo para durante a espera?','A tarefa que chamou wait cede a execução. Seu personagem pode continuar andando e outros scripts continuam trabalhando.'],
['Retorno','Programe a volta do chão','Defina uma função restaurar que recebe o piso e recupera a opacidade e a colisão. Depois da queda, agende essa função para dois segundos mais tarde.',r('O que fica esperando?',[['clock','task.wait','A tarefa atual'],['plate','task.delay','A função agendada']]),'Como entregar a peça à função?','Com <code>task.delay(2, restaurar, piso)</code>, o segundo argumento é a função sem parênteses. O terceiro é a peça que ela receberá.','Logo após agendar, mostre “Próximo piso”. A mensagem deve sair antes da restauração.'],
['Sequência','Acione três pisos', 'Use o laço para chamar a queda nos três primeiros pisos. Compare os instantes dos avisos e das restaurações. Pare a execução e confirme que o cenário de edição continua intacto.',r('Linha do tempo aproximada',[['clock','Primeira queda','1 s'],['clock','Segunda queda','2 s'],['plate','Primeiro retorno','3 s']]),'Dois eventos aconteceram quase juntos','Uma restauração e a queda de outra peça podem ficar prontas no mesmo quadro. Não faça uma depender da ordem da outra.']
])
l(36,[
['Projeto','Faça o percurso desmoronar','Em Torre, junte a contagem e a queda dos pisos. Comece com uma rodada curta. Use a plataforma fixa para observar sem cair.|O objetivo é terminar com todos os pisos restaurados, mesmo se outra rodada começar cedo.',null,'Como organizar o Script?','Deixe as funções no começo. Depois da contagem, percorra os cinco pisos. Para manter um refúgio, pule o terceiro com continue.'],
['Relógio','Meça a espera real','Guarde <code>os.clock()</code> imediatamente antes da sequência. Leia o relógio outra vez após as quedas. Subtraia o início do fim e exiba o intervalo.',r('Exemplo de uma execução',[['clock','4 avisos de 1 segundo','4 s previstos'],['clock','Tempo observado','4,08 s']]),'Meu número foi diferente','Os tempos do desenho são ilustrativos. Uma espera pode durar mais que o intervalo pedido. Use o tempo medido, sem exigir uma diferença exata.','Se a partida tiver prazo fixo, compare o relógio atual com o prazo em vez de contar quantas esperas terminaram.'],
['Reinício','Evite o retorno de um piso antigo','Numere as rodadas. Ao iniciar uma, aumente o número, restaure o percurso e guarde o número local daquela execução. Depois de cada espera e antes de restaurar, compare a cópia com o número atual.',b('Uma tarefa atrasada',['clock','Rodada 1','Agendou'],['convert','Rodada 2','Reiniciou'],['no','Aviso antigo','Ignorado']),'Como testar duas rodadas?','Agende a segunda chamada de iniciar antes de executar a primeira. Dentro de cada tarefa atrasada, saia se a rodada mudou. A referência local guarda o número daquela chamada.'],
['Entrega','Recomece com o chão inteiro','Ao encerrar, invalide as tarefas da rodada e restaure todos os pisos. Espere mais que o maior atraso agendado e confira que nenhuma peça muda sozinha.',r('Antes de salvar',[['shield','Piso de refúgio','Permanece'],['plate','Pisos ativos','Caem e voltam'],['ok','Após reiniciar','Todos sólidos']]),'Como preparar a perda de vida?','Crie uma Part fixa e larga chamada Queda abaixo do percurso e acima da Baseplate. Mantenha CanTouch ativo. Na aula 48 ela vai chamar sua regra de dano.','Guarde a sequência numa função iniciar. Até o projeto final, deixe a chamada automática desativada enquanto trabalha em Treino.']
])

l(37,[
['Mochila','O que tem no primeiro bolso?','Em <b>Treino</b>, imagine que o jogador acabou de pegar um cristal vermelho. Guarde o nome dele numa lista chamada <code>mochila</code>.|Para criar uma lista com um item, coloque o texto entre chaves, como em <code>{"Cristal"}</code>.',null,'Por que usar chaves?','Elas criam uma tabela. Você pode guardar vários itens na mesma variável e usar a posição para escolher qual deles ler.'],
['Posição','Abra o bolso 1','Mostre <code>mochila[1]</code> na Saída. Troque o índice por zero e rode outra vez.',o('Cristal','nil'),'O cristal sumiu?','Volte ao índice 1. Ler uma posição vazia não altera o conteúdo. Em Luau, o primeiro valor de uma lista criada assim vai para a posição 1.'],
['Troca','Mude só uma posição','Acrescente uma chave na lista inicial, depois da vírgula. Atribua o texto Poção à posição 1. Mostre os dois bolsos.',b('Depois da troca',['potion','Bolso 1','Poção'],['key','Bolso 2','Chave']),'Como escrever no bolso?','Use a mesma expressão que leu o item, agora à esquerda do sinal de igual. Coloque o novo texto entre aspas à direita.'],
['Ordem','Deixe os bolsos juntos','Coloque um mapa logo depois da chave. Depois, experimente colocá-lo na posição 4 em vez de 3. Leia as quatro posições.',r('Com uma lacuna',[['key','Posição 2','Chave'],['no','Posição 3','nil'],['paper','Posição 4','Mapa']]),'Por que evitar buracos?','A próxima aula usa o comprimento da lista para decidir se cabe outro item. Com lacunas, esse comprimento pode não representar a quantidade de itens.','Antes de seguir, deixe o mapa na posição 3 e confira que não sobrou uma segunda cópia.']
])
l(38,[
['Capacidade','Cabe mais um cristal?','Em Treino, comece com dois itens em uma lista e defina a capacidade da mochila como três. Tente guardar um cristal azul e depois um vermelho.|Só o azul deve entrar.',null,'Preciso criar três posições?','Não. Guarde a capacidade em uma variável separada. Uma tabela cresce conforme você acrescenta itens.'],
['Contagem','Conte os bolsos ocupados','Mostre <code>#mochila</code>. O operador # mede o comprimento da lista contínua. Agora use <code>table.insert(mochila, "Azul")</code> e meça de novo.',b('Inserção no fim',['bag','Antes','2 itens'],['gem','Entrada','Azul'],['bag','Depois','3 itens']),'E se eu inserir outro?','A tabela aceita. O limite é uma regra do seu jogo e precisa ser verificado pelo seu Script.'],
['Limite','Recuse o quarto item','Passe a inserção para uma função guardar que recebe o item. Antes de inserir, devolva false se o comprimento já atingiu ou passou da capacidade. Devolva true após inserir.',r('Partindo de dois itens',[['gem','Guardar azul','true'],['no','Guardar vermelho','false'],['bag','Total','3']]),'Por que usar maior ou igual?','Se a capacidade cair de três para dois, uma mochila com três itens continua cheia. Testar apenas igualdade deixaria outro entrar.'],
['Resposta','Avise quando estiver cheia','Use o retorno de guardar para escolher a mensagem na Saída. Rode outra vez com capacidade quatro.',o('Azul entrou','Vermelho entrou','Total: 4'),'O azul aparece duas vezes','Remova a inserção de teste que ficou fora da função. Comece cada execução com os mesmos dois itens.','Guarde a função. Você vai usá-la para decidir quando um cristal pode desaparecer do mapa.']
])
l(39,[
['Revista','Confira a mochila inteira','Em Treino, coloque Chave, Poção e Mapa nessa ordem. Você quer mostrar uma linha por item, mesmo que amanhã a mochila tenha vinte bolsos.',null,'Por onde começar?','Faça uma linha para o primeiro item. Separe mentalmente o que muda a cada linha, a posição e o nome.'],
['Percurso','Receba posição e item','Abra um laço com <code>for indice, item in mochila do</code>. Dentro dele, mostre as duas variáveis. Feche o laço com end.',o('1  Chave','2  Poção','3  Mapa'),'De onde vem o índice?','A cada volta o Luau entrega a chave da entrada e seu valor. Nessa lista sem lacunas, as chaves são os números de 1 até o comprimento.'],
['Filtro','Mostre só as poções','Adicione outra Poção no fim. No laço, use continue quando o nome for diferente de Poção. Observe os números das linhas que sobraram.',b('Posições originais',['potion','Bolso 2','Poção'],['potion','Bolso 4','Poção']),'O filtro removeu a chave?','Mostre o comprimento depois do laço. O continue pulou a exibição daquela linha e manteve a chave no primeiro bolso.'],
['Total','Conte uma vez por poção','Crie um contador antes do laço. Aumente-o depois do filtro. Só mostre o total quando terminar de percorrer a mochila.',r('Duas execuções',[['potion','Com duas poções','2'],['bag','Com lista vazia','0']]),'O total fica em 1','Se você iniciou o contador dentro do laço, cada volta apaga a contagem anterior. Confira o escopo da variável.']
])
l(40,[
['Sumiço','Por que a chave sumiu?','Monte uma lista com Poção e Chave em Treino. O jogador quer usar um escudo. Antes de mexer na lista, descubra se ele existe.|A chave no último bolso vai ajudar a detectar uma remoção errada.',null,'Qual é o risco?','Quando você não fornece uma posição válida de busca e passa nil como índice opcional de table.remove, a operação pode remover o último item.'],
['Busca','Procure antes de tirar','Use <code>table.find(mochila, "Escudo")</code> e mostre o retorno. Repita com Chave.',r('Resultado da busca',[['shield','Escudo','nil'],['key','Chave','2']]),'E se houver duas chaves?','A busca devolve a primeira posição encontrada. Maiúsculas, minúsculas e acentos contam na comparação de textos.'],
['Guarda','Interrompa a remoção','Crie a função retirar. Guarde a posição encontrada. Se for nil, encerre a função com false. Só depois use <code>table.remove(mochila, posicao)</code> e devolva true.',b('Pedido de escudo',['no','Ausente','nil'],['lock','Saída cedo','false'],['key','Preservada','Chave']),'Por que não passar a busca direto?','Você perderia a oportunidade de tratar a ausência antes de alterar a mochila. Inspecione a posição antes da remoção.'],
['Conferência','Faça dois pedidos seguidos','Peça o escudo e mostre a lista. Depois peça a poção e mostre a lista outra vez. Verifique a posição da chave.',o('Escudo: false','1 Poção   2 Chave','Poção: true','1 Chave'),'Por que a chave mudou de bolso?','Ao remover uma posição, table.remove desloca os itens seguintes para a esquerda. Procure de novo antes da próxima retirada.']
])
l(41,[
['Vizinhas','Uma poção escapou','Em Treino, use duas poções seguidas e uma chave no fim. O jogador quer entregar todas as poções de uma vez.|Use um for numérico crescente e remova a posição atual quando encontrar Poção. Observe o que sobra.',null,'Como reproduzir o problema?','Comece no índice 1 e termine em #mochila. Leia a posição atual a cada volta. Para esta experiência, faça uma remoção por volta.'],
['Rastro','Siga a segunda poção','Mostre o índice e o conteúdo do primeiro bolso logo depois de remover a primeira poção. Veja qual posição o laço visita em seguida.',b('Após remover o índice 1',['potion','Novo 1','Segunda poção'],['key','Novo 2','Chave']),'Por que ela escapou?','O laço avançou para 2 enquanto a segunda poção deslizou para 1. A posição 1 já tinha sido visitada.'],
['Volta','Comece pelo fim','Inverta o percurso. Em <code>for i = #mochila, 1, -1 do</code>, o último número faz o índice diminuir a cada volta. Mantenha a condição e a remoção.',r('Ordem de visita',[['key','3 · Chave','Fica'],['potion','2 · Poção','Sai'],['potion','1 · Poção','Sai']]),'Por que funciona?','Só os itens à direita mudam de posição após a remoção. Todos eles já foram examinados.'],
['Entrega','Confira o que sobrou','Conte quantas poções saíram. Mova a chave para o meio da lista inicial e repita. Por fim, execute a limpeza duas vezes na mesma lista.',o('Primeira limpeza: 2','Segunda limpeza: 0','1 Chave'),'Posso atribuir nil?','Isso deixaria uma lacuna se houvesse itens depois. Use table.remove para manter a sequência contínua.']
])
l(42,[
['Organização','Arrume a vitrine da mochila','Em Treino, guarde os cristais Verde, Azul e Rubi nessa ordem. A vitrine deve mostrar os nomes em ordem alfabética, mas a forja precisa saber qual chegou primeiro.',null,'Como representar a fila?','Insira cada pedido no fim. Para atender o mais antigo, retire a posição 1 se houver pedidos.'],
['Vitrine','Ordene uma cópia','Use <code>table.clone(mochila)</code> para criar a vitrine. Aplique <code>table.sort(vitrine)</code> e exiba as duas listas.',r('Dois primeiros lugares',[['bag','Primeiro coletado','Verde'],['gem','Primeiro na vitrine','Azul']]),'A vitrine ficou nil','table.sort reorganiza a própria tabela. Guarde a cópia antes de ordenar e leia essa mesma cópia depois.'],
['Critério','Troque a regra de ordem','Passe uma função de comparação como segundo argumento de table.sort. Ela recebe dois nomes e devolve true quando o primeiro deve vir antes. Para inverter a ordem, compare com <code>a &gt; b</code>.',o('Verde','Rubi','Azul'),'Posso usar maior ou igual?','Nomes iguais não devem vir antes um do outro. Use uma comparação estrita. Confira também que o primeiro pedido da fila continua Verde.'],
['Coleta','Leve três cristais para a torre','Em Torre, crie três peças ancoradas chamadas Fragmento1, Fragmento2 e Fragmento3 ao alcance da plataforma inicial. Deixe CanCollide desligado e CanTouch ligado.|Crie uma lista vazia e adapte guardar para aceitar até três fragmentos.',b('Cada cristal',['hero','Toque','Personagem'],['bag','Entrou','+1 fragmento'],['gem','Coletado','Ocultar']),'Como evitar vários itens por toque?','Crie uma função que recebe a peça e conecta Touched uma vez. Só aceite partes cujo Parent tenha um Humanoid. Consulte um atributo Coletado na peça. Se já estiver marcado, saia. Ao guardar com sucesso, marque o atributo e oculte a peça, sem esperar entre essas ações.','Conecte as três peças. Em Play, volte ao primeiro cristal antes de pegar o terceiro. A Saída deve mostrar 1, 2 e 3, uma vez cada. Para reiniciar, limpe a lista com table.clear, desmarque Coletado e restaure a visibilidade.']
])

l(43,[
['Identidade','Renomeie o minério','Em Treino, imagine que a loja passou a chamar Ferro de Minério de ferro. Se a receita procurar pelo nome antigo, o jogador perde acesso à forja.|Separe o que o jogador lê da informação que a receita usa.',null,'O que deve ficar igual?','Escolha um identificador curto e fixo, como ferro. A descrição pode mudar ou ser traduzida.'],
['Registro','Dê dois campos ao item','Crie uma tabela chamada mineral com os campos <code>id = "ferro"</code> e <code>nome = "Ferro"</code> entre chaves, separados por vírgula. Mostre os dois campos usando o ponto.',b('Um único registro',['iron','mineral.id','ferro'],['paper','mineral.nome','Ferro']),'Cadê o índice 1?','Cada campo tem sua própria chave de texto. Para ler o nome, use mineral.nome. O campo não ocupa o índice numérico 1.'],
['Etiqueta','Troque o texto da loja','Mude apenas o campo nome. Compare o id com o texto ferro e mostre o resultado junto com a nova etiqueta.',o('Minério de ferro','true'),'Meu resultado deu false','Confira se comparou o campo id e se escreveu ferro em minúsculas. O identificador é sensível a maiúsculas.'],
['Catálogo','Encontre o item pelo id','Crie uma tabela vazia chamada catalogo. Use <code>catalogo[mineral.id]</code> à esquerda do sinal de igual para guardar o registro. Consulte a entrada ferro e leia seu nome.',r('Consulta por chave',[['iron','ferro','Minério de ferro'],['no','ouro','nil']]),'Por que usar colchetes?','Eles avaliam a expressão e usam seu resultado como chave. catalogo.id procuraria a palavra id. Confira se a entrada existe antes de ler o nome.']
])
l(44,[
['Estoque','Conte barras de ferro','Volte ao catálogo em Treino. Agora você quer saber se há ferro suficiente para uma espada. Crie uma tabela vazia chamada estoque e guarde nela quantidades por identificador.',null,'Por que outra tabela?','O nome pertence ao catálogo. A quantidade pertence ao jogador. Duas pessoas podem ver o mesmo nome e ter quantidades diferentes.'],
['Contador','Some a primeira barra','Leia <code>estoque[id] or 0</code> dentro de uma função coletar que recebe o id. Some uma unidade e grave o resultado na mesma chave. Chame a função três vezes com ferro.',o('ferro: 1','ferro: 2','ferro: 3'),'Por que não usar #estoque?','A chave ferro é texto. O operador # mede uma sequência numérica. Leia a quantidade pela chave ferro.'],
['Permissão','Desbloqueie a espada','Crie uma tabela de receitas conhecidas. Use espada como chave e true como valor para marcar o desbloqueio. Remova a permissão atribuindo nil à chave.',b('Um conjunto de receitas',['blade','espada','true'],['shield','escudo','nil']),'Como verificar a permissão?','Consulte a chave pelo id da receita. Aqui só existem dois estados, true para conhecida e nil para ausente.'],
['Decisão','Separe saber de poder','Crie uma função que consulta a permissão e compara o estoque com o custo de três barras. Faça três tentativas, sem consumir nada ainda.',r('Quando liberar a forja',[['lock','3 barras · bloqueada','Não'],['iron','2 barras · conhecida','Não'],['blade','3 barras · conhecida','Sim']]),'Como devolver sempre um booleano?','Compare a permissão com true antes de usar and. Se você usar nil diretamente, a expressão pode devolver nil.']
])
l(45,[
['Duplicata','Duas mochilas gastam juntas','Em Treino, comece com uma tabela chamada ana contendo três ferros. Atribua ana a uma nova variável chamada bia. Tire um ferro de bia e confira as duas quantidades.',null,'O que preciso mostrar?','Mostre ana.ferro e bia.ferro antes e depois do gasto. Observe qual variável aparece na linha que altera o estoque.'],
['Referência','Por que as duas veem o mesmo saldo?','No Studio, mostre <code>ana == bia</code> na Saída. O resultado é <code>true</code> porque <code>bia = ana</code> copiou a referência à mesma tabela.|Quando Bia usa uma das três barras, <code>ana.ferro</code> e <code>bia.ferro</code> passam a mostrar 2.','<figure class="board24"><img style="display:block;width:100%;height:auto;border-radius:14px" width="1450" height="483" alt="Ana e Bia apontam para o mesmo baú com duas barras de ferro." src="assets/campus/40d0652d7b5cb37b.webp"><figcaption style="margin:12px 0 0;text-align:center">Um baú, duas barras no total.</figcaption></figure>','E se eu trocar bia por outra tabela?','A atribuição troca a referência guardada em bia. A variável ana continua apontando para o estoque anterior.'],
['Igualdade','Crie estoques separados','Crie duas tabelas novas usando dois pares de chaves, ambas com três ferros. Compare as tabelas e depois compare seus campos ferro.',o('Mesma tabela? false','Mesma quantidade? true'),'Por que os valores iguais não bastam?','Nessas tabelas simples, == compara se as referências apontam para a mesma tabela. Para comparar quantidades, leia os campos.'],
['Fábrica','Dê uma mochila a cada jogador','Escreva uma função que cria e devolve uma tabela nova a cada chamada. Chame uma vez para Ana e outra para Bia. Gaste um ferro só de Bia.',r('Após o gasto',[['bag','Ana','3 ferros'],['bag','Bia','2 ferros']]),'As duas continuam mudando','Confira se a tabela nasce dentro da função. Retornar sempre uma tabela criada fora dela volta a compartilhar o estoque.']
])
l(46,[
['Prévia','Simule a compra sem cobrar','Em Treino, crie uma tabela jogador com o campo moedas valendo 10 e outro campo, estoque, contendo uma tabela com três ferros. Faça uma prévia com table.clone.|Desconte uma moeda e um ferro apenas na prévia. Leia o original.',null,'Como acessar o ferro?','Use jogador.estoque.ferro. Cada ponto entra em mais um nível da estrutura.'],
['Camadas','Encontre o elo que sobrou','Compare o jogador com a prévia. Depois compare os dois campos estoque. Uma cópia rasa cria uma nova tabela externa e mantém referências internas.',r('O original depois da simulação',[['coin','Moedas','10'],['iron','Ferro','2'],['bag','Mesmo estoque','true']]),'O que significa rasa?','Apenas o primeiro nível foi copiado. A quantidade de moedas é um número. O campo estoque contém uma referência.'],
['Isolamento','Copie também o estoque','Reinicie com três ferros. Antes do desconto, atribua uma cópia de jogador.estoque ao campo estoque da prévia. Repita o gasto.',b('Após a compra simulada',['bag','Original','3 ferros'],['iron','Prévia','2 ferros']),'Isso já é uma cópia profunda?','Para este formato, sim. Se o estoque também contivesse tabelas, seria preciso copiar os níveis mutáveis que ainda estivessem compartilhados.'],
['Proteção','Trave o custo da receita','Crie uma receita com uma tabela interna de custos. Use <code>table.freeze(receita)</code> e confira os dois níveis com table.isfrozen. Depois congele a tabela de custos também.',o('Receita congelada: true','Custos congelados: false','Após congelar os custos: true'),'Devo congelar a mochila?','O inventário precisa mudar. Congele a configuração fixa da receita. O congelamento de uma tabela não se propaga automaticamente às outras.']
])
l(47,[
['Pista','Um ferro a menos','Em Treino, crie uma função gastar que desconta uma barra do estoque. Faça uma função comprar que chama gastar duas vezes de propósito. Comece com três barras e compre uma vez.|A Saída mostra uma barra. Você esperava duas. Localize as duas cobranças enquanto o Script roda.',null,'Por que criar um erro?','Você conhece o resultado certo. Assim consegue conferir se o depurador mostra exatamente onde a segunda barra saiu.'],
['Pausa','Pare antes da cobrança','Clique na margem ao lado da linha que desconta o ferro para criar um ponto de interrupção. Dê Play. Quando o Studio pausar, abra Watch e adicione <code>estoque.ferro</code> no escopo de gastar.',b('Primeira pausa',['clock','Antes da linha','3 ferros'],['iron','Após Step Over','2 ferros']),'O Studio não pausou','Confira se Treino está habilitado, se comprar é chamada e se o ponto está numa linha executável. Use o contexto do servidor para esse Script.'],
['Origem','Descubra quem chamou gastar','Continue a execução até a segunda pausa. Em Call Stack, selecione a chamada de comprar logo abaixo de gastar. Observe qual linha levou você de volta ao desconto.',r('Pausa no depurador',[['iron','Watch · estoque.ferro','2'],['paper','Call Stack · comprar','Segunda chamada']]),'O valor sumiu do Watch','Ao trocar de função, as variáveis locais visíveis mudam. Volte ao quadro de gastar para acompanhar o estoque recebido.'],
['Correção','Elimine a segunda cobrança','Pare a execução. Retire a chamada duplicada em comprar. Rode outra vez com o mesmo ponto de interrupção e continue até o fim.',r('Uma única compra',[['clock','Pausas no desconto','1'],['iron','Saldo final','2']]),'Por que não devolver um ferro no fim?','Uma compensação esconderia a segunda chamada. Ela ainda poderia disparar sons ou recompensas duplicadas. Remova o ponto de interrupção ao terminar.']
])

l(48,[
['Receita','Forje uma espada por três ferros','Em Treino, transforme a decisão da aula 44 em uma função forjar. Passe o estoque e o pedido. Recuse receitas desconhecidas e material insuficiente com false e uma mensagem.|Só depois dessas verificações, desconte três ferros, acrescente uma espada e devolva true. Não faça esperas entre essas alterações.',null,'Como evitar um desconto parcial?','Primeiro percorra todos os ingredientes e confirme cada quantidade. Faça um segundo percurso para descontar. Para uma espada que ainda não existe no estoque, comece a contagem em zero.'],
['Fila','Atenda dois pedidos em ordem','Coloque dois pedidos de espada na fila e comece com quatro ferros. Retire o primeiro pedido, processe e repita enquanto houver pedidos. Confira o saldo depois de cada um.',r('Uma barra deve sobrar',[['blade','Primeiro pedido','1 espada'],['no','Segundo pedido','Falta ferro'],['iron','Estoque final','1 ferro']]),'Quando usar assert?','Use uma condição que sempre deve valer, como <code>assert(estoque.ferro &gt;= 0)</code> após o gasto. Se ela falhar, existe um erro de programação. Recusar um pedido caro é um resultado normal.','Repita com seis ferros. Agora os dois pedidos precisam dar certo.'],
['Falha','Isole uma leitura com defeito','Antes de processar a fila, simule uma função lerReceita que chama <code>error("Leitura falhou")</code>. Receba os dois retornos de <code>pcall(lerReceita)</code>. O primeiro informa se a chamada terminou sem erro.',b('Se a leitura falhar',['paper','Leitura','Erro'],['lock','Pedido','Na fila'],['iron','Saldo','Intacto']),'Por que passar a função sem parênteses?','pcall precisa chamar a função para capturar a falha. Se você a executar antes, o erro acontece fora da proteção. pcall não desfaz mudanças no estoque.','Se falhar, exiba o segundo retorno e pare o processamento antes de retirar o pedido. Troque o erro pela receita válida e rode novamente.'],
['Torre','Sobreviva à próxima queda','Desative Treino. Em Torre, troque a receita da espada por um escudo de três fragmentos. Use a lista da aula 42 como estoque. Quando entrar o terceiro fragmento, consuma os três e ative a proteção.',r('Duas quedas seguidas',[['gem','3 fragmentos','1 escudo'],['shield','Primeira queda','3 vidas'],['heart','Segunda queda','2 vidas']]),'Como provar que o escudo funcionou?','Comece outra rodada e caia antes de coletar. A primeira queda já deve deixar duas vidas. Depois confira se é possível coletar os mesmos três cristais outra vez.','Abra os passos da montagem abaixo e faça uma alteração por vez no Studio.']
])
const tower=phaseTwo[48][3]
const guides=[
['1 · Prepare a rodada','Use Play com um jogador. Dê o nome Partida à plataforma fixa. Acrescente uma plataforma fixa Chegada após o último piso. Crie a peça Queda abaixo dos pisos se ainda não existir. Ligue CanTouch nas três peças. Declare vidas, protegido, emQueda e rodadaAtiva no escopo do Script, antes das funções que os usam.'],
['2 · Ative a proteção','Guarde apenas fragmentos nessa lista. Assim que guardar devolver true e #mochila chegar a três, use table.clear na lista e marque protegido como true. Mantenha os cristais coletados invisíveis até a próxima rodada. Mostre o saldo e a proteção na Saída.'],
['3 · Desconte uma vez','Conecte Queda.Touched uma única vez, fora de iniciar. Aceite apenas o personagem com Humanoid durante a rodada ativa. Ignore o toque se emQueda já estiver marcado. Marque emQueda antes de calcular. Se houver proteção, desative-a. Caso contrário, guarde em vidas o retorno de vidaDepois(vidas, 1).'],
['4 · Volte à partida','Use PivotTo no modelo do personagem com o destino Partida.CFrame + Vector3.new(0, 5, 0). Zere a velocidade da HumanoidRootPart com AssemblyLinearVelocity igual a Vector3.zero. Libere emQueda só quando esse personagem tocar Partida. Confira se as duas peças estão bem separadas.'],
['5 · Reinicie sem sobras','Ao entrar em iniciar, invalide a sequência antiga, restaure os pisos, limpe a lista e torne cada cristal visível com Coletado igual a false. Comece com três vidas, sem proteção e sem queda pendente. Só então ative a rodada. Ignore coletas fora dela.'],
['6 · Termine a travessia','Repita a sequência de pisos enquanto a rodada estiver ativa e o número ainda for o mesmo. Ao tocar uma plataforma fixa Chegada ou perder a última vida, desative a rodada, invalide o número e restaure os pisos. Leve o personagem à Partida. Agende outra chamada de iniciar após a pausa e confira se a rodada ainda é a mesma antes de executá-la. Para dar a primeira largada, chame iniciar uma vez ao final do Script, após conectar os eventos.']
]
tower[2]=tower[2].replace('<p>Abra os passos da montagem abaixo e faça uma alteração por vez no Studio.</p>',guides.map(([name,body])=>'<details><summary>'+name+'</summary><p>'+body+'</p></details>').join(''))
}


special[49]=[
 ['Arsenal','Quem decide o preço da espada?',para('A espada custa 40 moedas. Amanhã ela entra em promoção. Se cada loja guardar o próprio preço, você vai precisar lembrar de alterar todas.')+'<img class="sceneLesson" src="'+ 'assets/campus/46eaea731c5bbeca.webp' +'" alt="Espadas encantadas disponíveis no Arsenal.">'+para('No Studio, abra uma Baseplate. Em ServerScriptService, crie um Script chamado Loja e um ModuleScript chamado Arsenal.'),'Preciso construir a loja inteira?',para('A janela Saída vai representar o balcão. Os dois scripts ficam lado a lado. O Script inicia a consulta e o ModuleScript fornece o catálogo.')],
 ['Catálogo','Guarde o preço em um só lugar',para('Abra Arsenal. Use a tabela do modelo inicial ou crie uma tabela vazia chamada catalogo. Escolha um nome e use o mesmo até o fim.')+para('Antes do retorno final, defina uma função da tabela com a abertura <code>function catalogo.preco()</code>. Faça a função devolver 40 e feche com <code>end</code>.')+para('A última instrução do módulo deve devolver a tabela inteira.'),'Por que dois retornos?',para('O retorno dentro da função fornece o preço. O retorno no fim do módulo fornece a tabela que contém essa função.')],
 ['Consulta','Consulte o catálogo',para('No Script Loja, guarde em uma variável chamada catalogo o resultado de <code>require(script.Parent.Arsenal)</code>. Agora você tem acesso à tabela.')+para('Consulte o preço com <code>catalogo.preco()</code>. Mostre o resultado dessa chamada com print e dê Play. Confira o preço na Saída.')+output24('40'),'Apareceu uma função na Saída?',para('Sem os parênteses você mostra a função. Com os parênteses você a executa e recebe o preço.')],
 ['Promoção','Mude a etiqueta das duas lojas',para('Pare o jogo. Duplique Loja e dê à cópia o nome Quiosque. No Arsenal, troque 40 por 25. Rode de novo sem editar os dois Scripts.')+result24('Na Saída, confira a origem de cada linha',[['coin','Loja','25'],['coin','Quiosque','25']])+para('Se as duas mudaram juntas, você encontrou o lugar certo para a próxima promoção.'),'O que acontece com a tabela?',para('No mesmo ambiente do servidor, as duas chamadas a require para esse módulo recebem a mesma tabela. É a mesma ideia do baú compartilhado na aula 45.')]
]
const modulePictures=["assets/campus/46eaea731c5bbeca.webp", "assets/campus/870bf4956269393d.webp", "assets/campus/116c5b804581a458.webp", "assets/campus/9755cc2f10e2c538.webp", "assets/campus/7898833422d10467.webp", "assets/campus/d1fe6ce0087a166b.webp", "assets/campus/475bbc07c2d80899.webp", "assets/campus/77c13d2bb9484917.webp", "assets/campus/d1fceb04a7a7c25b.webp", "assets/campus/a49fc6202abdc729.webp", "assets/campus/b84a32cce5517816.webp", "assets/campus/6f6397bf82badec9.webp", "assets/campus/08f4bd3ffcc83431.webp", "assets/campus/d841ab2f5930eed5.webp", "assets/campus/ce7bd4ef9a3dd1c7.webp", "assets/campus/7474130e21d17e32.webp", "assets/campus/e9a12f6a38e95e99.webp", "assets/campus/24f9f773409d5db8.webp", "assets/campus/3034ffb00e86b913.webp", "assets/campus/a009d29085bdb281.webp", "assets/campus/1fdb932bc6279a30.webp", "assets/campus/59f3bfc8cac6196b.webp", "assets/campus/8dc744073dced0bf.webp", "assets/campus/c3ee67d28349fa1f.webp", "assets/campus/c7c1db9c189182e5.webp", "assets/campus/5a7cde19dfab0349.webp", "assets/campus/2d4cc19c8bb8fd79.webp", "assets/campus/0b4d3f4715ed08fd.webp", "assets/campus/1cec6674c6ba47c6.webp", "assets/campus/5c8fd38cf17c4008.webp", "assets/campus/1b45c660edabf6b8.webp", "assets/campus/e5104cc69108184c.webp", "assets/campus/67b59b17bf68bf38.webp", "assets/campus/dd9fde3eb71c464b.webp", "assets/campus/92be4178a6b857f9.webp", "assets/campus/40af24ce8b3fe1c1.webp", "assets/campus/a72d19202025b64c.webp", "assets/campus/35e6079895732b3a.webp", "assets/campus/508e6458967da015.webp", "assets/campus/1d2d487a8482b4cc.webp", "assets/campus/f304235a905c3270.webp", "assets/campus/8c91cb4bd8c391a5.webp", "assets/campus/9c440e03d272cc6c.webp", "assets/campus/9a7fb6d656ac6df9.webp", "assets/campus/bb3777bd61e7be16.webp", "assets/campus/aa559044ad4008d8.webp", "assets/campus/e3ee5d7ff2d8d9b8.webp", "assets/campus/79825f79954fab1c.webp"]
const checkpoints={"195": "A consulta por ID e os índices de equipe devem localizar Ana apenas no time Verde após a mudança.", "205": "Ao descartar o cache local, confira que as moedas continuam disponíveis e que a vaga depende do prazo.", "207": "A sala reconectada deve recuperar a revisão atual mesmo sem receber o aviso perdido.", "208": "Com 25 pontuações em páginas de dez, espere 10, 10 e 5 resultados, sem repetir IDs.", "211": "Separe produto válido, item ausente e falha de decodificação pelo status e pelo conteúdo.", "212": "O catálogo só muda se a conversão funcionar e o custo for numérico.", "213": "Identifique quem pode alterar o catálogo e quem apenas consulta a revisão publicada.", "214": "Confira se a resposta pública contém somente os campos aprovados para a vitrine.", "218": "Confira quais saldos permitem construir e se toda recusa preserva saldo e terreno.", "219": "Compare a medição mais lenta com a meta e registre carga, memória e pedidos concluídos.", "220": "Aponte em qual etapa o servidor rejeita uma célula ocupada sem descontar moedas.", "221": "Conte quantos cartões precisam mudar para atualizar o preço e quais só consultam o valor.", "222": "Registre qual medida de espera justificaria trocar a organização das filas.", "223": "Confira se o cálculo de dano ainda exige carregar áudio ou interface.", "225": "Desligue o aviso e confira se o mesmo ataque continua causando o mesmo dano.", "226": "Marque a primeira passagem em que o dano muda e a regra responsável.", "227": "Compare vida final e confirmações de impacto antes e depois da reforma.", "122": "Compare a cor da bandeira nos dois clientes e no servidor. Apenas o cliente que fez a alteração local deve ver a nova cor.", "123": "Confira o mesmo total nos dois clientes e apenas um registro pessoal alterado no servidor.", "124": "Reinicie um avatar. Espere outro CharacterAdded para o mesmo Player, sem novo PlayerAdded.", "125": "Com dois jogadores disputando uma vaga, confirme uma admissão e uma recusa. A equipe deve terminar dentro da capacidade.", "126": "Compare a equipe dos dois jogadores antes e depois de reiniciar apenas um avatar.", "133": "Confira se o ID do baú leva ao prêmio definido no catálogo do servidor.", "134": "Confirme que sair do alcance antes da decisão impede a concessão.", "135": "Aceite apenas quantidades inteiras de 1 a 100 e preserve o inventário nas recusas.", "136": "Confira que a recusa em 0,2 segundo não adia a liberação em 1 segundo.", "137": "Retomar 128 · Uma resposta que demora", "138": "Confira se cada recusa do baú aparece em uma única categoria."}
const teachingNotes={
 "1": [
  3,
  "Do nome à superfície",
  "Baseplate e SpawnLocation ficam dentro de Workspace. Ao clicar em uma delas no Explorer, você escolhe de qual peça Properties vai mostrar os valores. Antes de mudar Color, leia Name no painel. Depois selecione a outra peça e compare as amostras. Cada peça guarda sua própria cor."
 ],
 "2": [
  3,
  "A altura parte do centro",
  "Imagine a parede em pé, sem rotação. Position.Y indica a altura do centro. Metade dos 10 de Size.Y fica abaixo dele. Se a superfície do chão estiver em Y igual a zero, use 5 em Position.Y. Olhe de lado e confira se a borda inferior encosta no chão."
 ],
 "3": [
  4,
  "Siga a ordem das falas",
  "Escolha duas falas que permitam reconhecer a ordem, como Cheguei e Entrei. Cada chamada de print envia ao Output o texto entre aspas quando a execução chega àquela linha. Antes de inverter as linhas, preveja qual fala virá primeiro. Use Stop antes de editar e compare a próxima partida."
 ],
 "4": [
  2,
  "Leia o caminho por partes",
  "Substitua as duas falas pelo anúncio do nome. Comece em script e suba um nível no Explorer para encontrar Parent. Leia Name nesse objeto. Se aparecer Workspace, o Script está diretamente dentro dele. Ao duplicar a parede inteira, cada cópia do Script começa esse percurso em um lugar diferente."
 ],
 "5": [
  3,
  "Separe visão e colisão",
  "Primeiro volte Transparency para 0 e mantenha CanCollide ligado. Caminhe até o centro da parede e observe onde o personagem para. Depois use Stop e mude somente CanCollide para false. Repita o trajeto. Como a aparência ficou igual nas duas partidas, a diferença no movimento revela o efeito da colisão."
 ],
 "6": [
  4,
  "O que a cópia executa",
  "Duplique uma das peças e afaste a cópia das duas anteriores. Antes de apertar Play, leia o Script que veio junto. Ao iniciar, ele pode substituir o valor escolhido em Properties. Ajuste nele Transparency para um valor entre 0 e 1 e mantenha CanCollide ligado. Confira se consegue ver através da peça sem atravessá-la."
 ],
 "7": [
  2,
  "Identifique a origem das mensagens",
  "Comece as duas mensagens com a palavra Loja. Dentro do segundo print, separe o texto e a quantidade com uma vírgula. Assim a função recebe dois valores e os mostra juntos. No Output, procure a marca Loja e compare a ordem dessas duas mensagens. Outros Scripts também podem escrever nessa janela."
 ],
 "8": [
  4,
  "O tipo vem do valor",
  "Mantenha a consulta type(saldo) igual nas duas execuções. Mude apenas a atribuição de saldo, primeiro com 100 e depois com \"100\". As aspas transformam os dígitos em texto. Se colocar as aspas ao redor do nome saldo dentro de type, você estará examinando a palavra saldo em ambas as partidas."
 ],
 "9": [
  1,
  "Reconstitua o saldo inicial",
  "Localize a declaração de saldo e restaure o valor numérico 100. Mostre saldo imediatamente antes do desconto. Na atribuição, leia primeiro o lado direito usando as moedas disponíveis e só depois substitua o valor guardado. Se sobrarem 45 moedas após gastar 35, procure onde o saldo ainda começa em 80."
 ],
 "10": [
  2,
  "Compare a mesma entrada",
  "Passe o valor original de preco para math.floor e para math.ceil antes de atualizar a variável. Cada função recebe 34.4 e devolve um inteiro. Se guardar 34 em preco logo após a primeira chamada, a segunda vai receber um inteiro e também devolver 34. Só guarde a cobrança depois de comparar."
 ],
 "11": [
  3,
  "Leia a conversão isoladamente",
  "Nesta etapa, deixe o Script terminar logo depois de mostrar o retorno de tonumber. Execute com \"abc\" e depois com \"0\". A primeira etiqueta produz nil porque não descreve um número. A segunda produz o número zero, que pode participar da conta. Recoloque a subtração quando voltar à etiqueta válida."
 ],
 "12": [
  2,
  "Declare uma vez e acompanhe",
  "Comece o exercício sem a conversão de etiqueta da aula anterior. Declare preco uma vez e observe o primeiro print. Depois escreva a atribuição de 35 sem repetir local. Assim o segundo print lê a mesma variável em outro momento. Se a primeira leitura já mostrar 35, confira a posição dela em relação à atribuição."
 ],
 "13": [
  3,
  "Procure o ponto de mudança",
  "Recoloque o sinal de igual em >= antes de variar erros. Com dois erros, a comparação ainda devolve false. Com quatro, tanto > quanto >= devolvem true. É justamente com três que elas discordam. Para descobrir se uma regra inclui o limite, escolha o próprio limite e seus dois vizinhos."
 ],
 "14": [
  2,
  "Quando duas condições valem",
  "Imagine três erros e entrada igual a \"lua\". As duas comparações seriam verdadeiras se fossem avaliadas separadamente. Coloque o limite no if e a senha no elseif. Assim que o primeiro ramo é escolhido, o restante da sequência é ignorado. Dois blocos if independentes poderiam anunciar bloqueio e abertura juntos."
 ],
 "15": [
  2,
  "Agrupe as alternativas de acesso",
  "Resolva primeiro a pergunta entre parênteses. Se a senha falhou e a chave está presente, o or produz true. Agora combine essa resposta com not bloqueado usando and. Quando a trava está ligada, esse segundo requisito falha. Faça a mesma leitura com senha correta e chave ausente para verificar a simetria."
 ],
 "16": [
  4,
  "Isole a condição do texto",
  "Retire a medição com # antes de experimentar números, booleanos e nil. Ela exige um valor que tenha comprimento e pode interromper o Script antes da decisão. Mantenha apenas o if que recebe entrada e acrescente uma mensagem no else. Assim você distingue um ramo falso de uma execução interrompida."
 ],
 "17": [
  3,
  "Explique cada resposta",
  "Para produzir três mensagens, consulte primeiro bloqueado. Se for verdadeiro, a resposta já está decidida. Use elseif para consultar senhaOk e reserve else para a senha incorreta. Rode as quatro combinações anotadas. As duas linhas com bloqueio devem levar à mesma mensagem mesmo quando a senha muda."
 ],
 "18": [
  1,
  "Distinga leitura e execução",
  "Coloque a comparação dentro de print para que o Script tenha uma instrução executável. O Luau precisa calcular o argumento antes de chamar print. Como texto e número não podem ser ordenados diretamente entre si, a execução para nessa comparação. Localize a linha indicada e inspecione cada operando com type antes dela."
 ],
 "19": [
  1,
  "Localize a porta pela hierarquia",
  "Expanda Workspace e confira se Porta e Placa aparecem com o mesmo recuo. Expanda Placa até encontrar o Script. A partir dele, script.Parent alcança a placa. Para localizar a outra peça, comece em workspace e procure Porta pelo nome. Se Porta estiver dentro de Placa, esse caminho direto falha."
 ],
 "20": [
  4,
  "Controle o instante da leitura",
  "Antes de Play, anote CanCollide em Passagem e leia qual valor o Script dela atribui. Se forem diferentes, uma consulta na largada pode observar qualquer um deles. Para comparar peças sem essa dúvida, desative temporariamente o Script de Passagem, consulte as duas e depois reative o Script com a partida parada."
 ],
 "21": [
  3,
  "Descubra quando a função rodou",
  "Coloque uma mensagem de referência entre a atribuição de acao e a chamada final. Se Contato aparecer antes dessa marca, avisar já executou durante a atribuição. Como ela termina sem devolver uma função, acao recebe nil. Retire os parênteses da atribuição e mantenha os da chamada final."
 ],
 "22": [
  4,
  "Identifique o corpo que tocou",
  "Renomeie o bloco solto para Peso e deixe um espaço entre ele e a placa. Ao cair, ele inicia um contato físico. Touched entrega à função conectada a peça que encostou. Procure Peso em parte.Name antes de caminhar. Isso explica por que contar mensagens de toque não mede quantos jogadores chegaram."
 ],
 "23": [
  3,
  "Procure um irmão da parte",
  "Siga dois caminhos no Explorer. O pé costuma ter como Parent o modelo do personagem. O bloco solto tem Workspace como Parent. Depois de conferir se esse pai existe, use FindFirstChildOfClass nele com a classe Humanoid. A busca examina filhos diretos. Se receber nil, saia antes de anunciar ou abrir."
 ],
 "24": [
  3,
  "Reserve a abertura após validar",
  "Para comparar as senhas, deixe a chave ausente e use menos de três erros. Comece permitido em false e só libere no ramo de acesso do cofre. Em tocou, saia se faltar permissão ou personagem válido. Só então marque aberta antes de chamar abrir. Assim um contato recusado deixa a porta disponível para outra tentativa."
 ],
 "25": [
  3,
  "Siga a declaração mais próxima",
  "Comece na linha que atribui 20 e procure uma declaração de dano voltando pelo texto. Sem o segundo local, você chega à variável que começou com 10. A atribuição muda essa variável. Ao passar pelo end, o último print ainda consulta a mesma declaração, por isso mostra 20."
 ],
 "26": [
  4,
  "Escolha um caso que satisfaça duas regras",
  "Considere ataque negativo e defesa zero. A defesa supera o ataque, mas o golpe já é inválido. Se o primeiro return devolver zero, a validação nunca será alcançada. Verifique primeiro se ataque ou defesa é negativo. Compare com ataque zero e defesa zero, que formam um bloqueio válido."
 ],
 "27": [
  4,
  "Interprete os retornos em ordem",
  "Receba pontos e bloqueado na mesma atribuição. Se calcularDano devolver apenas nil, a segunda variável também ficará sem valor. Por isso, verifique primeiro se pontos é nil. Em seguida consulte bloqueado. Com ataque 8 e defesa 10, pontos vale zero e continua sendo uma resposta válida para o placar."
 ],
 "28": [
  2,
  "Separe a criação do golpe",
  "Desenhe dois momentos. Ao chamar criarArma, você informa bonus e recebe golpear. Ao chamar a função recebida, você informa base e recebe um número. Coloque o retorno da soma dentro de golpear e o retorno da função depois do primeiro end. Use type em cobre antes do golpe e espere function."
 ],
 "29": [
  2,
  "Preserve as duas respostas",
  "Depois de transformar a base com regra, devolva diretamente a chamada de calcularDano. Se guardar o resultado em uma única variável, apenas o primeiro valor será preservado. Confira recebendo duas respostas de atacar com base 8, regra dobrar e defesa 16. O resultado deve indicar zero pontos e bloqueio verdadeiro."
 ],
 "30": [
  4,
  "Separe simulação e partida",
  "Use uma variável local dentro de um bloco do para representar as três vidas do ensaio. A cada queda, passe a quantidade atual para vidaDepois e guarde a resposta nessa mesma variável. A quarta chamada recebe zero e deve devolver zero. Encerre o bloco e retire as chamadas de ensaio antes de salvar."
 ],
 "31": [
  3,
  "Construa o nome antes da busca",
  "Use dois pontos finais consecutivos para concatenar o prefixo e o índice. Mostre primeiro o texto formado para i igual a 2. Ele precisa ser exatamente Piso2, sem espaço. Depois consulte workspace[nome]. Se a busca falhar, compare o texto impresso com Name e confira se a peça está diretamente em Workspace."
 ],
 "32": [
  3,
  "Observe o contador na saída",
  "Inicie cada versão com segundos igual a zero e mostre o contador também depois do laço. O while verifica a condição antes de entrar e preserva zero. O repeat executa a redução antes de verificar until, então termina com menos um. Essa diferença explica a espera extra mesmo sem segundos restantes."
 ],
 "33": [
  4,
  "Preveja quais índices chegam à pintura",
  "Substitua o laço de pintura anterior e comece com os cinco pisos opacos. Coloque a atribuição de Transparency depois das duas decisões. Ao chegar a 3, continue transfere o controle para a próxima volta. Ao chegar a 5, break encerra o percurso. Só os índices 1, 2 e 4 alcançam a pintura."
 ],
 "34": [
  2,
  "Observe a captura antes de converter",
  "Guarde o retorno de string.match e mostre seu tipo. Para Piso12, o sinal de mais permite capturar os dois dígitos juntos, mas a captura ainda é uma string. Para Piso3Extra, o fim exigido por $ impede a correspondência. Só passe a captura para tonumber quando ela existir."
 ],
 "35": [
  3,
  "Passe a ação e o piso separadamente",
  "Defina a função local restaurar antes da função que agenda a volta. Ao chamar task.delay, entregue o atraso, o nome restaurar sem parênteses e a referência ao piso. Assim o agendador guarda o que chamar e qual peça entregar depois. Se usar parênteses em restaurar, o piso volta imediatamente."
 ],
 "36": [
  3,
  "Proteja também o fim da rodada",
  "Guarde o número da rodada dentro de iniciar antes da contagem. Depois de cada task.wait e dentro de cada função agendada com task.delay, compare a cópia com o número atual. Se diferir, saia da tarefa antiga. Faça essa verificação também antes da limpeza final, pois restaurar tudo apagaria o progresso da nova rodada."
 ],
 "37": [
  4,
  "Diferencie copiar de mover",
  "Comece cada execução com Poção e Chave. Na primeira, escreva Mapa no índice 3. Pare e troque o índice dessa mesma atribuição para 4. Se acrescentar outra atribuição, o mapa anterior continuará no terceiro bolso. Leia os índices individualmente para localizar a lacuna antes de restaurar a sequência."
 ],
 "38": [
  4,
  "Use a resposta da tentativa",
  "Chame guardar uma vez por cristal e guarde o booleano que ela devolve. Use essa resposta para escolher a mensagem. Cada nova chamada pode executar table.insert de novo. Com capacidade quatro e dois itens iniciais, mostre #mochila depois de cada tentativa. O azul deve levar o total a três e o vermelho a quatro."
 ],
 "39": [
  4,
  "Separe índice e contagem",
  "Acompanhe as poções nos bolsos 2 e 4. O índice informa onde cada uma está. Um contador iniciado em zero registra quantas passaram pelo filtro. Some uma unidade somente depois do continue. Ao terminar, o último índice visitado foi 4 e o total é 2. Com a lista vazia, nenhuma soma acontece."
 ],
 "40": [
  3,
  "Trate a ausência antes de remover",
  "Acompanhe o pedido de Escudo com Chave no último bolso. table.find devolve nil quando não encontra o nome. Como table.remove aceita uma posição opcional, deixar a posição ausente pode atingir justamente a Chave. Retorne false antes da remoção e confira se uma nova busca pela Chave ainda devolve 2."
 ],
 "41": [
  2,
  "Acompanhe os índices após a remoção",
  "O for numérico calcula o limite final quando começa. Com três itens, ele ainda tentará visitar o índice 3 mesmo que a lista encolha. Depois de table.remove no índice 1, mostre os três bolsos. A segunda poção já está no primeiro e a próxima volta vai consultar o segundo, onde agora está a chave."
 ],
 "42": [
  4,
  "Guarde a marca em cada cristal",
  "Dentro da função conectada a Touched, consulte GetAttribute na peça do cristal com o nome Coletado. Uma marca ausente devolve nil. Se a marca for verdadeira, saia. Após validar o personagem e guardar o item, use SetAttribute com o mesmo nome e true. Transparency só muda a aparência, então a marca impede uma segunda coleta."
 ],
 "43": [
  4,
  "Faça a busca em duas partes",
  "Use mineral.id como chave e guarde o registro inteiro no catálogo. Ao consultar ouro, guarde primeiro a resposta de catalogo nessa chave e mostre o valor. Se vier nil, não existe registro do qual ler nome. Repita com ferro e só acesse o campo nome depois de confirmar que encontrou o registro."
 ],
 "44": [
  2,
  "Separe a leitura da soma",
  "Leia primeiro estoque[id] or 0 e guarde a quantidade em uma variável local. Depois some um e grave na mesma chave. Se escrever a soma junto ao zero sem agrupar a leitura, a adição será calculada antes do or. Quando já houver uma barra, o valor existente vencerá e a contagem ficará parada."
 ],
 "45": [
  4,
  "Descubra onde nasce o estoque",
  "Localize as chaves que criam a tabela com três ferros. Se estiverem fora da função, cada chamada poderá entregar a mesma referência. Coloque a criação dentro da função e compare ana com bia antes de gastar. Espere false para as tabelas e true ao comparar os campos ferro. Depois desconte somente de Bia."
 ],
 "46": [
  3,
  "Desfaça o compartilhamento antes da compra",
  "Recomece com três ferros no original. Use table.clone primeiro em jogador e depois em jogador.estoque. Guarde a segunda cópia no campo estoque da prévia. Antes de descontar, compare as referências dos dois estoques e espere false. Se gastar antes de separar as tabelas, a cópia posterior já começa com dois ferros."
 ],
 "47": [
  3,
  "Leia a pilha na segunda pausa",
  "Na segunda pausa, selecione gastar em Call Stack e consulte estoque.ferro em Watch. O valor 2 mostra que uma cobrança já ocorreu. Selecione comprar para localizar a linha que iniciou a chamada atual. Esses dados vêm dos painéis do depurador. Para registrar uma mensagem no Output, inclua um print explícito."
 ],
 "48": [
  4,
  "Quando guardar o número do reinício",
  "Ao terminar a travessia, desative rodadaAtiva e avance o número da rodada. Só então copie esse novo número para a função agendada com task.delay. Antes de chamar iniciar, confira se o número continua igual e a rodada permanece inativa. Comparar com o número anterior impediria o reinício até quando ninguém começou outra partida."
 ],
 "49": [
  4,
  "Uma carga, duas consultas",
  "No Arsenal, coloque uma mensagem antes da definição da função e outra dentro dela. Inicie o jogo e conte as mensagens na Saída do servidor. A primeira aparece uma vez porque require reutiliza o resultado do módulo. A segunda aparece duas vezes porque cada loja faz sua própria consulta."
 ],
 "50": [
  3,
  "Desenhe as dependências",
  "Loja é um Script que inicia a consulta. Para experimentar dependências entre módulos, crie no Explorer dois ModuleScripts, Arsenal e Promocoes. Se cada um esperar pelo retorno do outro, nenhum consegue terminar. Coloque o preço base em um terceiro módulo, Dados, e faça os dois consultarem Dados sem que ele importe nenhum deles."
 ],
 "51": [
  2,
  "Leia o aviso antes do Play",
  "No editor do Studio, passe o mouse sobre a atribuição sublinhada e procure os tipos esperado e recebido. As aspas fazem de “40” uma sequência de caracteres, mesmo que você consiga ler um preço ali. Retire apenas as aspas e confira se o aviso desaparece sem iniciar o jogo."
 ],
 "52": [
  2,
  "Duas ausências diferentes",
  "No Script de teste, consulte uma espada de dano 8 sem bônus e depois um ID inexistente. Confira primeiro se a consulta devolveu uma arma, pois tentar ler um campo de nil interrompe a execução. Só então substitua o bônus ausente por zero. Na Saída, espere 8 para a espada e “Indisponível” para o outro ID."
 ],
 "53": [
  2,
  "O que ok garante",
  "No editor, anote o resultado como a união dos dois formatos. Use true como tipo de ok no sucesso e false na falha. Se ambos aceitarem qualquer booleano, o valor não identifica o formato. Com strict ativo, tente ler preco no ramo de falha e confira o diagnóstico antes de mover a leitura."
 ],
 "54": [
  2,
  "Verificar sem converter",
  "No Studio, envie à mesma função o número 4 e o texto “4”. Mostre na Saída o tipo da entrada e o resultado da validação, pois os dois valores impressos sozinhos parecem iguais. O teste de tipo libera operações de texto apenas no ramo correspondente. O número deve sair como nil."
 ],
 "55": [
  3,
  "Conte só o espaço extra",
  "No Script Fila, procure um nome ausente em uma lista de 12 pessoas. Anote na Saída quantas visitas ocorreram e quais variáveis você criou durante a busca. Um contador continua ocupando uma posição mesmo após 12 incrementos. Já uma lista que guarda cada nome visitado precisa de uma posição por visita."
 ],
 "56": [
  4,
  "Conte as divisões",
  "No Script Fila, comece com oito candidatos e registre o tamanho restante após cada divisão por dois. Pare quando sobrar um. A sequência 8, 4, 2, 1 contém três cortes. Com 16, surge apenas um corte a mais porque a primeira divisão já leva ao problema anterior. Compare com ler diretamente uma posição conhecida."
 ],
 "57": [
  4,
  "Teste a volta à fila",
  "No Studio, inscreva Ana e Bia, retire Ana e tente inscrevê-la de novo. Mostre a lista e a marca de presença de Ana após cada ação. A consulta usa o conjunto, por isso uma marca esquecida bloqueia o retorno. Ao cancelar, remova a chave correspondente. A nova ordem deve ser Bia, Ana."
 ],
 "58": [
  3,
  "Leia a partir do início",
  "Depois da chegada de Dani, imprima no Script Fila as posições físicas de 1 a 3. Você verá Dani, Bia e Caio. Agora percorra três vagas começando na posição 2 e voltando à primeira depois da terceira. Como o início avançou junto com a substituição, a ordem de atendimento é Bia, Caio e Dani."
 ],
 "59": [
  2,
  "Quando os limites se cruzam",
  "No Script Fila, use os preços 2, 4, 8 e 16. Procure 5 e mostre os índices inicial, central e final antes de cada comparação. O preço 4 empurra o início para 3. O preço 8 recua o fim para 2. Como nenhum índice satisfaz os dois limites, encerre a busca com nil."
 ],
 "60": [
  2,
  "Compare lotes equivalentes",
  "Prepare os mesmos alvos no Studio antes de iniciar cada medição. Para a busca binária, ordene uma cópia uma vez por lote, pois repetir a ordenação a cada consulta muda o custo que você quer medir. Mostre os tempos só depois de parar o relógio. Confira também se ambas as buscas encontraram a mesma quantidade de IDs."
 ],
 "61": [
  4,
  "Procure um desvio",
  "No Script do mapa, registre um alçapão de A para B e deixe B sem saídas. Comece em B e confira que A fica fora do alcance. Depois acrescente passagens de B para C e de C para A. Agora existe retorno por C, embora o alçapão continue funcionando em um só sentido."
 ],
 "62": [
  3,
  "Na fila ou já explorada?",
  "No Studio, mostre uma mensagem quando uma sala entrar na fila e outra quando você examinar suas portas. Partindo de A, coloque B e C nessa ordem. Ao examinar B, você encontrará a porta para C. Como C já tem uma vaga na fila, pule essa inclusão. Conte uma única entrada para C."
 ],
 "63": [
  4,
  "Guarde o próximo ramo",
  "No Explorer, crie as pastas B e C dentro de A e uma pasta D dentro de B. No Script, empilhe C e depois B. Ao retirar B, acrescente D ao topo. C continua esperando enquanto você explora D, assim como esperaria o retorno da chamada recursiva. Confira a ordem A, B, D, C na Saída."
 ],
 "64": [
  2,
  "Uma sala vazia existe",
  "No Script do mapa, registre C com uma lista vazia e deixe D fora da tabela. Mostre na Saída o resultado de consultar cada chave. Em C, percorrer os vizinhos termina sem nenhuma visita. Em D, a consulta devolve nil porque a sala não foi cadastrada. Verifique a existência da lista antes de percorrê-la."
 ],
 "65": [
  4,
  "Siga os pais até A",
  "No Studio, confira se o destino recebeu uma distância antes de montar a rota. Se D recebeu distância 2, siga os pais e anote D, B, A. Inverta essa lista para exibir a viagem. Pare em A porque a origem não precisa de pai. Se o destino for a própria A, o trajeto contém uma única sala."
 ],
 "66": [
  2,
  "Acompanhe a volta da busca",
  "No Script, registre a entrada e a saída de cada chamada. Crie as setas de A para B, de B para C e de C para A. Ao examinar a última seta, A ainda espera a conclusão de B, por isso há um ciclo. Remova essa seta e confira os encerramentos na ordem C, B, A."
 ],
 "67": [
  2,
  "Descubra o tipo de T",
  "No editor com strict ativo, passe uma lista de níveis à função e deixe o mouse sobre a variável que recebe o primeiro elemento. Espere number?, pois uma lista de números também pode estar vazia. Repita com nomes e procure string?. Cada chamada determina seu próprio T a partir dos elementos da lista."
 ],
 "68": [
  3,
  "Onde foi parar o bônus?",
  "No Script de teste, repasse “Espada”, 0 e true. Primeiro guarde a chamada em uma variável e mostre seu conteúdo. Depois receba a mesma chamada em três variáveis e imprima as três. A atribuição descarta os retornos excedentes quando faltam destinos. O zero ocupa a segunda posição e o booleano chega à terceira."
 ],
 "69": [
  2,
  "Troque o receptor",
  "No Studio, crie um segundo equipamento de nível 7. Chame o método ler do primeiro usando ponto e passe o segundo como argumento. A Saída deve mostrar 7 porque self recebe a tabela fornecida na chamada. Depois use dois-pontos no primeiro equipamento e confira que o nível dele continua sendo 3."
 ],
 "70": [
  2,
  "Descubra onde está a raridade",
  "No Studio, compare a leitura comum da raridade com uma consulta por rawget no próprio item. Antes de personalizar a espada, espere “comum” na primeira e nil na segunda. Isso acontece porque rawget ignora o caminho indicado por __index. Defina “rara” diretamente na espada e confira que as duas leituras agora coincidem."
 ],
 "71": [
  3,
  "Uma variável por varinha",
  "No Script, crie uma função que monta varinhas. Declare as cargas dentro dela e devolva uma função de uso que consulta e altera essa variável. Cada execução da montagem cria uma variável própria, preservada pela função devolvida. Monte duas varinhas separadamente e use só a primeira duas vezes. Confira os saldos 1 e 3."
 ],
 "72": [
  2,
  "Confira a recusa completa",
  "No Studio, equipe um capacete de defesa 5 e anote o item e a defesa total. Tente ocupar a mesma vaga com outro de defesa 8. Confira o retorno falso, a identidade do primeiro capacete e a defesa inalterada. Faça a verificação de ocupação antes de aplicar bônus, pois uma tentativa recusada também poderia alterar os atributos."
 ],
 "73": [
  3,
  "Mesmo tesouro, novo caminho",
  "No Script, guarde a referência de Tesouro e mostre seu caminho com GetFullName. Mude o Parent para a pasta Cofre e peça o caminho outra vez à mesma variável. A hierarquia mudou, por isso a busca pelo nome dentro de Sala agora falha. Compare a referência guardada com a peça encontrada em Cofre."
 ],
 "74": [
  4,
  "Compare cliente e servidor",
  "Crie uma descrição em um StringValue dentro de ReplicatedStorage. Durante o teste, alterne entre servidor e cliente e procure a descrição e o molde no Explorer. O cliente recebe a descrição, mas ela não desenha nada no cenário. O molde fica disponível só no servidor. Para ver a sala, coloque a cópia perto do personagem em Workspace."
 ],
 "75": [
  2,
  "Siga a cópia do jogador",
  "Durante o Play, abra Players no Explorer do cliente, expanda seu jogador e procure PlayerScripts. Ali fica a cópia recebida de StarterPlayerScripts. Peça ao LocalScript que mostre seu caminho completo na Saída. O nome do jogador aparece porque cada cliente executa sua própria cópia. Compare com o caminho do Script em ServerScriptService."
 ],
 "76": [
  3,
  "Conte pelo Explorer",
  "No Script do servidor, dê às cópias os nomes Sala1, Sala2 e Sala3 antes de colocá-las em Workspace. Elas podem ocupar exatamente o mesmo lugar porque a clonagem preserva a posição das peças. Guarde a referência de Sala2 e destrua apenas essa cópia. No Explorer, confira as duas restantes e o molde em ServerStorage."
 ],
 "77": [
  2,
  "Confira o pai da porta",
  "No Explorer, coloque Porta dentro de Sala e Sala dentro de Workspace. Tente aguardar Porta diretamente em Workspace. O prazo termina porque WaitForChild procura um filho direto do objeto consultado. Localize Sala primeiro e faça a segunda espera nela. Confira cada retorno antes de continuar, inclusive quando a peça estiver visível na cena."
 ],
 "78": [
  3,
  "O que está ausente?",
  "No Studio, ative Archivable no molde e mostre primeiro o resultado de Clone. Se houver uma instância, examine o Parent dela. Um Parent igual a nil explica por que a cópia ainda não aparece no Explorer. Desative Archivable na raiz e repita. Agora falta a própria cópia, então interrompa o teste antes de ler Parent."
 ],
 "79": [
  2,
  "Quem está aberta?",
  "No Script, mantenha uma tabela de estados usando cada porta como chave. Abra a primeira e tente abrir a segunda antes que a primeira feche. Mostre os dois estados na Saída. Uma única variável aberta poderia bloquear a segunda tentativa porque representaria o conjunto inteiro. Leia Duracao na peça que recebeu cada pedido."
 ],
 "80": [
  2,
  "Leia antes da primeira mudança",
  "Defina Duracao como 2 em Properties antes do Play. No Script, conecte a função que lê o atributo e chame essa função uma vez durante a preparação. O sinal avisa sobre mudanças futuras, então o valor existente precisa dessa leitura inicial. Na visão do servidor, troque 2 por 5 e confira os dois registros na Saída."
 ],
 "81": [
  2,
  "Nome e etiqueta independentes",
  "No Explorer, crie duas peças chamadas Porta e marque apenas uma com a tag Porta. Marque também uma peça chamada Portao. No Script, mostre o caminho das peças encontradas por GetTagged e coloque as homônimas em pastas diferentes para distingui-las. Espere dois resultados, incluindo Portao, porque a consulta seleciona pela etiqueta."
 ],
 "82": [
  4,
  "Feche a janela entre consultas",
  "No Studio, conecte o sinal e marque uma porta antes de listar as existentes. A mesma peça pode chegar pelos dois caminhos. Na função de registro, consulte o dicionário e marque a peça antes de qualquer espera. Mostre uma mensagem apenas ao instalar o comportamento. Mesmo com duas tentativas, deve aparecer uma única instalação."
 ],
 "83": [
  3,
  "Conte conexões separadamente",
  "No Studio, registre o nome da porta quando conectar e quando desconectar Touched. Remova a tag, espere o aviso de limpeza e recoloque a tag. Confira se existe uma única conexão guardada para a peça. Para testar o contato, use uma peça solta, pois várias partes do personagem podem tocar a porta e gerar eventos distintos."
 ],
 "84": [
  2,
  "Quando o preparo terminou?",
  "No Script de início, mostre quantas portas foram registradas logo antes de começar a rodada. Se o preparo apenas agendar o registro para depois, a função pode retornar com zero portas prontas. Registre diretamente as três portas existentes antes do retorno e deixe o sinal cuidar das futuras. Confira a contagem já no primeiro Play."
 ],
 "85": [
  2,
  "O último intervalo conta",
  "No Script do servidor, acumule os intervalos de Heartbeat e desconecte a contagem quando atingir ou ultrapassar um segundo. Se a soma estiver em 0,99 e chegarem mais 0,02, o total será 1,01. Isso ocorre porque a verificação acontece após a simulação daquele quadro. Na Saída, compare o total com a diferença entre duas leituras de os.clock."
 ],
 "86": [
  2,
  "Quanto vale cada passo?",
  "No Studio, simule dois percursos somando primeiro 0,2 stud por passo. Em 30 passos você chega a 6 e em 60 chega a 12. Isso acontece porque cada passo recebeu a mesma distância apesar de durar menos no segundo percurso. Zere a posição e multiplique a velocidade 6 pela duração de cada passo. Compare os totais."
 ],
 "87": [
  3,
  "Marque o início da tarefa",
  "No Script de teste, mostre “antes”, agende uma função que imprime “dentro” e mostre “depois” sem nenhuma espera. Experimente task.spawn e task.defer em execuções separadas. Com spawn, “dentro” aparece antes de “depois” porque a função começa imediatamente. Com defer, a execução atual termina primeiro. Agora insira uma espera dentro da função e compare a conclusão."
 ],
 "88": [
  2,
  "Mensagem e estado do pavio",
  "No Studio, guarde os dois primeiros retornos de resume e consulte coroutine.status separadamente. Na primeira retomada, espere true e “Armada”. O estado será suspended porque yield devolveu a mensagem e pausou a função. Na segunda retomada, deixe a função terminar sem outra pausa. Confira que o estado passou a dead mesmo com sucesso na execução."
 ],
 "89": [
  2,
  "Registre quem fez a reserva",
  "No Script, identifique os pedidos como A e B. Mostre o nome e a disponibilidade lida antes da espera, depois registre quem recebeu o prêmio. Se ambos lerem verdadeiro, a pausa permitiu que a segunda tarefa entrasse antes da reserva. Reinicie o teste marcando o fusível como ocupado logo após aceitar o primeiro pedido, sem esperar."
 ],
 "90": [
  2,
  "Guarde o número ao armar",
  "No Script, copie a geração atual para uma variável local de cada chamada que arma a bomba, antes de agendar o aviso. Se você ler o número só quando o aviso executar, ele já poderá pertencer à próxima bomba. Na Saída, mostre o número guardado e o atual. Ao comparar 7 com 8, preserve a cor da peça."
 ],
 "91": [
  4,
  "Use os mesmos nomes",
  "No controlador, escolha Espera, Jogo e Resultado para identificar as fases. Use esses mesmos textos na tabela e nos pedidos, pois Luau trata Jogo e Rodada como chaves diferentes. Na Saída, mostre a fase atual, o destino permitido e o solicitado. Partindo de Espera, recuse Resultado e confira se o pedido seguinte ainda permite Jogo."
 ],
 "92": [
  2,
  "O que o placar recebe?",
  "No ModuleScript, mantenha a tabela da rodada em uma variável local e faça a consulta devolver apenas o nome da fase. Se o placar receber a tabela original, poderá alterar seus campos diretamente. No Script de teste, troque o texto guardado pelo placar e consulte novamente o controlador. A fase original deve permanecer intacta."
 ],
 "93": [
  2,
  "Desligue só o áudio",
  "No Explorer, crie um BindableEvent para a largada. No Script do servidor, conecte duas funções ao sinal Event e guarde cada conexão separadamente. Dispare o aviso com Fire e confira as mensagens de áudio e placar. Desconecte apenas a conexão de áudio e dispare novamente. O placar continua recebendo avisos porque mantém sua própria conexão."
 ],
 "94": [
  3,
  "Do prazo ao saldo",
  "No Script de teste, fixe o prazo em 10 segundos. Subtraia do prazo o instante atual antes de chamar a regra que espera segundos restantes. Para 9,9, 10 e 10,1, confira saldos próximos de 0,1, zero e menos 0,1. Teste cada caso com a rodada ativa, pois um encerramento anterior poderia esconder o resultado seguinte."
 ],
 "95": [
  2,
  "Dê visibilidade à recusa",
  "No controlador, guarde a fase anterior antes de avaliar cada pedido e registre a decisão mesmo quando nada mudar. Simule o relógio encerrando a rodada 3 e uma eliminação chegando depois. Na Saída, procure Resultado como origem e destino da segunda tentativa. Essa linha mostra que o pedido chegou e foi recusado. Confira se houve apenas um prêmio."
 ],
 "96": [
  3,
  "Conte também os prêmios",
  "No Script de testes, inicie uma rodada, finalize e guarde o total de prêmios entregues. Envie outro pedido de fim e use assert para exigir que a fase continue em Resultado e o total permaneça em um. Uma atribuição repetida pode manter o mesmo nome de fase enquanto a função de premiação executa duas vezes."
 ],
 "97": [
  2,
  "Leia a mudança por eixo",
  "Em Properties, anote Position de Alvo antes de mover a peça. Some dez apenas a X e depois dez apenas a Z. Subtraia a posição inicial da final. O resultado (10, 0, 10) descreve a viagem inteira. Para subir cinco studs a partir daí, preserve X e Z e acrescente cinco ao Y atual."
 ],
 "98": [
  2,
  "De onde saem os cinco studs?",
  "Defina Position de Torre como (1, 0, 1) e de Alvo como (4, 0, 5). Subtraia Torre de Alvo componente por componente. O deslocamento (3, 0, 4) forma um triângulo retângulo. Magnitude calcula a raiz de 9 mais 16. Inverter a subtração preserva os cinco studs, mas faz Unit apontar de volta à torre."
 ],
 "99": [
  2,
  "Mesmos X e Z ainda permitem distância",
  "Deixe Torre em (0, 5, 0) e Alvo em (0, 2, 0). O deslocamento ainda mede três studs e Unit aponta para baixo. Agora iguale também Y. Com Magnitude zero, dividir pelo comprimento produz componentes inválidos. Interrompa a atualização antes de ler Unit para preservar o último CFrame válido."
 ],
 "100": [
  2,
  "Use a torre como centro",
  "Numere os pontos de zero a sete. Multiplique cada índice por 45 e converta com math.rad. Monte um Vector3 com dez vezes math.cos do ângulo em X, zero em Y e dez vezes math.sin em Z. Some Torre.Position. Confira a distância ao centro com Magnitude. Incluir 360 graus repetiria o primeiro ponto."
 ],
 "101": [
  2,
  "Por que aceitar produtos maiores?",
  "Leia Torre.CFrame.LookVector e normalize o deslocamento até Alvo depois de descartar distância zero. Quanto mais alinhadas as direções, mais perto de 1 fica Dot. Aceite valores maiores ou iguais a math.cos de 45 graus convertidos por math.rad. Compare 44 e 46 graus à mesma distância. Só o primeiro passa pelo critério angular."
 ],
 "102": [
  2,
  "Evite um eixo lateral nulo",
  "Normalize a mira válida e compare o valor absoluto de seu Dot com Vector3.yAxis. Perto de 1, até uma mira quase vertical produz um Cross muito pequeno. Experimente trocar o auxiliar por Vector3.xAxis quando o valor passar de 0,99. Normalize o produto e confira que seu Dot com cada entrada fica próximo de zero."
 ],
 "103": [
  2,
  "Separe a frente da posição",
  "Comece com Orientation em (0, 0, 0). Leia LookVector no CFrame da plataforma e marque um ponto dois studs nessa direção a partir de Position. Gire 90 graus positivos em Y e recalcule a marca. A frente passa de −Z para −X. UpVector continua vertical porque a rotação ocorreu em torno desse próprio eixo."
 ],
 "104": [
  2,
  "Recalcule o ponto após o giro",
  "Guarde (0, 0, −2) como deslocamento local. Após cada mudança da base, use o CFrame atualizado em PointToWorldSpace e atribua o resultado a Position do marcador. VectorToWorldSpace aplica apenas a rotação. Se usar esse segundo método, some a posição da base para obter o mesmo ponto. Uma base longe da origem evidencia a diferença."
 ],
 "105": [
  2,
  "Descubra em quais eixos andou",
  "Parta de CFrame.identity. Crie a rotação com CFrame.Angles e math.rad e a translação com CFrame.new. Com a rotação à esquerda, os cinco studs em X seguem o eixo já girado e terminam em (0, 0, −5). Com a translação à esquerda, o centro fica em (5, 0, 0). Compare Position com pequena tolerância."
 ],
 "106": [
  2,
  "Isole o erro da cabine",
  "Leia a posição inicial com GetPivot e use esse ponto como primeiro argumento de CFrame.lookAt. Passe a posição de um alvo distinto como segundo argumento. Depois de PivotTo, compare o LookVector do novo pivô com a direção unitária até o alvo usando Dot. Um valor próximo de 1 indica que a mira acertou. Confira então a frente desenhada."
 ],
 "107": [
  2,
  "Metade do tempo vale quanto?",
  "Guarde o CFrame inicial antes de conectar RunService.Heartbeat. Acumule os segundos recebidos, divida pela duração positiva e limite o fator entre zero e um com math.clamp. Use sempre o início salvo em Lerp. Para a outra peça, configure TweenInfo.new com Enum.EasingStyle.Quad e Enum.EasingDirection.In. Na metade do tempo ela percorre 2,5 studs dos dez, enquanto a linear percorre cinco."
 ],
 "108": [
  2,
  "Meça o erro da posição",
  "Parta da posição zero, em repouso, com aceleração de quatro studs por segundo ao quadrado. Simule um segundo atualizando primeiro a velocidade. Com dez passos, a posição chega a 2,2. Com cem, chega a 2,02. A velocidade final vale quatro nos dois casos. Usar a velocidade do fim de cada intervalo superestima o avanço durante a aceleração."
 ],
 "109": [
  2,
  "Localize o centro entre os blocos",
  "Ligue Part0 e Part1 do WeldConstraint aos dois blocos. Desative Anchored e Massless em ambos. Alinhe os centros em X igual a zero e seis, com a mesma altura. Massas iguais colocam AssemblyCenterOfMass em X igual a três. Dobre apenas a densidade do bloco da direita em CustomPhysicalProperties. A média ponderada desloca o centro para quatro."
 ],
 "110": [
  2,
  "Calcule a mudança desejada",
  "Leia AssemblyLinearVelocity antes do lançamento. Para chegar a uma velocidade vertical específica, subtraia a componente Y atual da desejada. Multiplique essa diferença por AssemblyMass e aplique o impulso vertical com ApplyImpulse. Dobrar a massa exige dobrar o impulso para obter a mesma mudança. Se comparar muito depois do disparo, a gravidade já terá reduzido a velocidade vertical."
 ],
 "111": [
  4,
  "Faça a prancha girar pela borda",
  "Coloque um Attachment na borda da prancha e outro no apoio ancorado. Faça WorldPosition coincidir e alinhe WorldAxis ao longo da borda. Ligue os dois a Attachment0 e Attachment1 de HingeConstraint. Retire AlignPosition da prancha para evitar forças concorrentes. Ative LimitsEnabled e ajuste LowerAngle e UpperAngle. Observe CurrentAngle ao soltar a prancha."
 ],
 "112": [
  2,
  "Separe toque e consulta",
  "Mantenha a placa com CanCollide desligado e comece com CanTouch e CanQuery ligados. Conecte Touched e faça uma peça solta atravessá-la por movimento físico. Lance também um workspace:Raycast pela placa sem o projétil no caminho. Ao desligar CanTouch, o raio ainda encontra a placa. Desligue CanQuery para removê-la também da consulta."
 ],
 "113": [
  4,
  "Leia a matriz por pares",
  "Crie os grupos Projeteis e Decoracao e mantenha a ponte em Default. Atribua CollisionGroup a cada BasePart dos enfeites, inclusive às peças internas de modelos. Desmarque apenas o cruzamento Projeteis com Decoracao. Se a esfera também atravessar a ponte, confira CanCollide em ambas e a interseção de Projeteis com Default."
 ],
 "114": [
  2,
  "Descubra quem simula a bola",
  "Num Script do servidor, consulte CanSetNetworkOwnership na esfera solta. Se permitido, observe GetNetworkOwner durante a movimentação automática. Um retorno nil indica simulação pelo servidor. Use SetNetworkOwner com nil para fixar essa condição e SetNetworkOwnershipAuto para restaurar a escolha automática. Em ambos os casos, confira no servidor se a rodada está ativa e o alvo é válido antes de pontuar."
 ],
 "115": [
  2,
  "Procure o primeiro obstáculo",
  "Inclua Alvo no alcance de workspace:GetPartBoundsInRadius e procure a peça na lista com table.find. Para verificar a visão, passe a workspace:Raycast a posição do sensor e a diferença entre as posições do alvo e do sensor. Exclua o emissor com RaycastParams. Se o resultado existir, leia Instance. A parede pode aparecer primeiro mesmo com o alvo na lista."
 ],
 "116": [
  4,
  "Inverta apenas a componente normal",
  "Configure RaycastParams.FilterType com Enum.RaycastFilterType.Exclude e inclua o emissor em FilterDescendantsInstances. Se workspace:Raycast retornar um impacto, use Normal como eixo. Multiplicar essa normal pelo produto Dot da direção com ela extrai a parte perpendicular à superfície. Subtrair essa parte uma vez deixa só o movimento tangente. Subtrair novamente inverte a componente perpendicular e preserva o comprimento."
 ],
 "117": [
  3,
  "Dê espaço à quina",
  "Use uma zona de tamanho (10, 2, 10) sem rotação. Coloque um cubo de lado 0,5 a quatro studs em X e Z do centro, na mesma altura. GetPartBoundsInBox inclui o cubo. GetPartBoundsInRadius com raio cinco o exclui porque até a quina mais próxima está além de cinco. Um cubo maior pode entrar nas duas consultas."
 ],
 "118": [
  4,
  "Confira a partida antes da varredura",
  "Com a esfera ainda na posição anterior, use workspace:GetPartsInPart e filtre o próprio projétil com OverlapParams. Resolva qualquer contato inicial antes de avançar. Spherecast procura impactos ao longo do movimento e pode ignorar peças já sobrepostas na origem. Passe o centro anterior, o raio e o deslocamento inteiro. Usar Unit reduziria a viagem consultada a um stud."
 ],
 "119": [
  2,
  "Use o mesmo instante de referência",
  "Guarde posição e velocidade de lançamento. Para cada instante desde o disparo, some à origem a velocidade inicial multiplicada pelo tempo e metade da aceleração multiplicada pelo tempo ao quadrado. Em Y, use o negativo de workspace.Gravity. Passe a workspace:Raycast o ponto anterior e a diferença até o próximo. Encurtar o intervalo aproxima cada reta da curva."
 ],
 "120": [
  2,
  "Impeça o laser de atingir o desenho",
  "Em cada Part de visualização, ative Anchored e desligue CanCollide antes de desligar CanQuery. A exclusão das consultas depende dessa combinação. A cada impacto, desconte RaycastResult.Distance do alcance restante e conte o segmento. Três reflexões permitem até quatro segmentos, incluindo o inicial. Ao encerrar, use Destroy nas marcas para que o disparo seguinte comece com a cena limpa."
 ],
 "121": [
  2,
  "Separe jogador de personagem",
  "Crie um Script em ServerScriptService e defina uma função que receba um Player. Conecte-a a Players.PlayerAdded e percorra Players:GetPlayers para incluir quem já entrou. Guarde os jogadores já processados para evitar inscrições duplicadas. Vincule a equipe ao Player. CharacterAdded pode ocorrer várias vezes para a mesma pessoa e serve para preparar cada novo avatar."
 ],
 "122": [
  2,
  "Isole a mudança local",
  "Crie uma Part ancorada chamada Bandeira em Workspace. Defina Color no servidor e espere a mesma cor aparecer nos dois clientes. Altere Color só no contexto do primeiro cliente. Se um LocalScript em StarterPlayerScripts fizer isso sem condição, ele rodará nos dois. Restrinja a alteração ao LocalPlayer escolhido e compare as três janelas antes da próxima mudança do servidor."
 ],
 "123": [
  2,
  "Publique o total da rodada",
  "Mantenha os pontos pessoais numa tabela do servidor indexada por Player.UserId. Quando o servidor conceder um ponto ao primeiro jogador, incremente também o total e publique esse valor com SetAttribute em ReplicatedStorage. Em cada cliente, conecte GetAttributeChangedSignal ao atributo e leia o valor inicial com GetAttribute. Assim, quem abrir o painel depois também vê o total acumulado."
 ],
 "124": [
  2,
  "Troque o ouvinte da vida",
  "Em PlayerAdded, conecte CharacterAdded uma vez e trate também o Character já existente. Para cada avatar, encontre Humanoid com WaitForChild e guarde a conexão de HealthChanged. Em CharacterRemoving, use Disconnect nessa conexão. Mantenha o ouvinte de CharacterAdded até PlayerRemoving. Reiniciar o avatar deve trocar a origem da leitura de vida sem criar outra inscrição na equipe."
 ],
 "125": [
  4,
  "Conte as vagas na hora da troca",
  "No servidor, confira se a rodada permite trocas e se Player.Team já corresponde ao destino. Conte os membros com Team:GetPlayers e compare com a capacidade definida para a equipe. Se houver vaga, atribua Player.Team antes de iniciar qualquer espera. Assim, o próximo pedido encontra a vaga ocupada mesmo que os dois avatares tenham chegado juntos à área."
 ],
 "126": [
  4,
  "Associe cada equipe ao seu retorno",
  "Crie dois objetos Team em Teams com TeamColor diferentes. Para cada equipe, prepare um SpawnLocation habilitado em Workspace, desative Neutral e copie o TeamColor correspondente. Atribua Player.Team no servidor e confira Player.Neutral. Reinicie um avatar. Se a equipe permanecer correta e o ponto mudar, procure outro SpawnLocation neutro ou um Player.RespawnLocation definido anteriormente."
 ],
 "127": [
  3,
  "Rastreie os dois parâmetros",
  "No Script Votos, conecte receber ao OnServerEvent do RemoteEvent Confirmar. O Roblox fornece o Player que enviou a mensagem e coloca os dados enviados depois dele. Por isso, quando o botão enviar apenas o número 1, receber verá um jogador e um número. A tabela que impedirá votos repetidos entra na aula 130. Aqui basta identificar o remetente."
 ],
 "128": [
  4,
  "Compare com o pedido ainda pendente",
  "Conecte OnClientEvent uma vez, fora da função de Activated. Antes de chamar FireServer, guarde o novo número como pendente e altere Text para Aguardando. Se o clique 2 substituir o 1, a resposta 1 deve deixar a espera intacta. Só a resposta correspondente limpa a pendência e muda Text para Recebido. Conectar a cada clique acumularia ouvintes."
 ],
 "129": [
  2,
  "Proteja o brilho mais recente",
  "Guarde BackgroundColor3 original antes do primeiro efeito. A cada resposta válida, incremente um contador de efeitos e copie seu valor para a função agendada por task.delay. Restaure a cor apenas se a cópia ainda corresponder ao contador atual. Assim, uma espera antiga não encurta o brilho novo. Atualize Text independentemente da cor, pois a votação ainda será construída."
 ],
 "130": [
  3,
  "Conte pessoas e responda a cliques",
  "Depois de validar o número recebido em OnServerEvent, procure o Player na tabela de confirmados. Se estiver ausente, registre a chave e aumente o total. Deixe FireClient fora dessa condição. Assim, os pedidos 1 e 2 da mesma pessoa recebem respostas distintas e somam um voto. Outra pessoa pode enviar 1 e aumentar o total para dois."
 ],
 "131": [
  3,
  "Separe revisão de confirmação",
  "Comece sem pedido pendente, usando nil. Em OnClientEvent, compare a revisão recebida com a última exibida antes de atualizar TextLabel. Aceite revisão igual para reconstruir uma legenda apagada. Em seguida, verifique separadamente se o número é positivo e corresponde ao clique pendente. O zero de FireAllClients pode atualizar a contagem enquanto o botão continua aguardando sua resposta."
 ],
 "132": [
  2,
  "Dê um prazo a cada pedido",
  "Guarde o número do clique em uma variável local antes de agendar task.delay por três segundos. Quando a função rodar, compare esse número com o pedido pendente. Se forem iguais, encerre aquela espera, envie zero com FireServer e ofereça nova tentativa. O total consultado pode incluir outra pessoa. A repetição é segura porque o servidor registra cada Player uma vez."
 ],
 "133": [
  2,
  "Siga o ID até o catálogo",
  "No Script do servidor, monte uma tabela em que a chave madeira aponta para uma recompensa de cinco moedas. No OnServerEvent, use o Player recebido e procure o ID solicitado nessa tabela. Se a chave faltar, encerre o pedido antes de alterar o saldo. O servidor conhece a rodada e o valor, portanto o botão só precisa identificar o baú."
 ],
 "134": [
  3,
  "Meça entre as mesmas referências",
  "No servidor, procure HumanoidRootPart no Character atual com FindFirstChild. Se faltar, recuse a ação. Use a posição dessa peça e a de uma Part de referência do baú. Calcule Magnitude da diferença no momento da confirmação. Para isolar o limite de oito studs, mantenha Y e Z iguais. Uma diferença de altura também aumenta a distância medida."
 ],
 "135": [
  2,
  "Valide a quantidade antes da conta",
  "Para uma pilha de uma a cem unidades, confira primeiro se typeof retorna number. Rejeite um valor diferente de si mesmo, pois essa é a propriedade de NaN. Exija depois a faixa inclusiva de 1 a 100, que também exclui os infinitos. Por último, confira o resto da divisão por um. O valor 1,5 passa pela faixa e falha nessa etapa."
 ],
 "136": [
  2,
  "Diferencie ausência de tempo zero",
  "Use uma tabela por Player e uma chave por operação. Leia os.clock no servidor e aceite a primeira tentativa quando a chave estiver ausente. Nas demais, subtraia o instante aceito anteriormente. Com intervalo mínimo de um segundo, aceite em zero, recuse em 0,2 e aceite em um. Gravar a recusa como último uso empurraria a liberação para 1,2."
 ],
 "137": [
  2,
  "Guarde o recibo junto do saldo",
  "No servidor, localize o registro pelo UserId, pela rodada e pelo ID do baú. Se já existir, devolva o recibo salvo. Caso contrário, valide a concessão, atualize o saldo e guarde o resultado antes de qualquer task.wait. Uma espera entre consulta e gravação permitiria que duas chamadas encontrassem o mesmo registro vazio e creditassem o prêmio duas vezes."
 ],
 "138": [
  2,
  "Escolha um motivo por tentativa",
  "Defina uma ordem para as verificações do servidor. Ao encontrar a primeira falha, incremente apenas o contador correspondente e encerre a análise daquele pedido. Use chaves fixas como longe e recarga. Percorra a tabela com pairs ao fim da rodada. Duas recusas por distância e uma por recarga devem somar três, mesmo quando um pedido falha em dois critérios."
 ],
 "139": [
  2,
  "Registre a chegada antes de ordenar",
  "Agende três chamadas locais com task.delay a partir do mesmo instante. Dentro de cada chamada, registre a revisão e o tempo decorrido com os.clock. Com atrasos de 0,1, 0,4 e 0,2 segundo, espere a sequência 1, 3, 2. Repita omitindo a segunda chamada. Só ao fim do ensaio conhecido dá para distinguir a omissão programada do atraso."
 ],
 "140": [
  3,
  "Calcule para onde corrigir",
  "Subtraia a posição prevista da confirmada. Ao prever X igual a 12 e receber 10, a correção vale −2. Atualize imediatamente a referência lógica para 10. Na cópia visual local, use Vector3:Lerp entre as duas posições com fator 0,5 para exibir 11 no meio da transição. O placar aguarda a decisão do servidor mesmo durante o movimento."
 ],
 "141": [
  3,
  "Decida se pode pular uma revisão",
  "Em um LocalScript, percorra a sequência 4, 6, 5, 6 com ipairs. Se cada mensagem trouxer dono e placar completos, aplique 4 e 6 e ignore as demais. Se a versão 6 apenas acrescentar um ponto ao resultado da 5, aplicá-la sobre 4 pode perder pontos. Suspenda essa alteração e solicite o estado completo ao servidor com FireServer."
 ],
 "142": [
  2,
  "Conecte o painel antes de consultar",
  "No LocalScript do painel, conecte OnClientEvent antes de pedir o estado com FireServer. No servidor, responda com FireClient ao jogador que chegou, incluindo rodada, revisão, dono, posição e placar da mesma leitura. Se uma captura mais recente já atualizou o painel nessa rodada, descarte o retrato atrasado. Reinicie a comparação de revisões ao iniciar uma nova rodada confirmada."
 ],
 "143": [
  3,
  "Registre o vencedor antes de esperar",
  "No OnServerEvent, verifique a elegibilidade e se a bandeira ainda está livre. Grave o dono e incremente a revisão antes de qualquer espera. Para simular atraso, use task.delay apenas na entrega de uma cópia da decisão. Compare a ordem registrada no servidor com as telas. O vencedor pode variar entre partidas, mas os dois clientes devem concordar na mesma disputa."
 ],
 "144": [
  4,
  "Separe ocupação, captura e envio",
  "Para cada placa, use workspace:GetPartsInPart e identifique os jogadores com Players:GetPlayerFromCharacter a partir dos modelos dos avatares. Agrupe as partes por Player para que dois pés contem uma vez. Exija aliados distintos em placas diferentes. Registre a rodada pontuada antes de anunciar a captura. Conte FireAllClients por mudança de dono e FireClient de entrada separadamente. Reconstruir o painel não deve conceder pontos."
 ],
 "145": [
  2,
  "Mesmo nome, outro corpo",
  "Dois modelos podem ter o mesmo nome e ocupar o mesmo lugar no Explorer. Durante Play, guarde a referência ao primeiro Character no LocalScript. Ao renascer, compare o modelo recebido com a referência guardada e imprima o resultado no Output. A comparação deve dar falso, mesmo que o nome continue igual."
 ],
 "146": [
  3,
  "Conte por vida",
  "Dê um número a cada nascimento e guarde esse número dentro da função que acompanha aquela vida. No Studio, registre o número quando Died disparar. Se a segunda morte imprimir duas vezes o número dois, procure duas inscrições no mesmo Humanoid. Um contador global atualizado depois esconderia essa diferença."
 ],
 "147": [
  2,
  "Coordenadas da cabeça",
  "A posição de um Attachment é medida em relação à peça que o contém. No Explorer, expanda Head e selecione o encaixe do chapéu. Durante Play, faça o avatar pular e registre Position e WorldPosition no Output. A primeira pode permanecer igual enquanto a segunda sobe junto com a cabeça."
 ],
 "148": [
  4,
  "Quando guardar a velocidade",
  "Uma perna e depois a outra podem tocar a zona. Se a primeira entrada trocar a velocidade de 16 para 24, a segunda pode salvar 24 como valor original. No Studio, conte os contatos por personagem. Guarde a velocidade no primeiro contato e restaure quando sair a última parte."
 ],
 "149": [
  2,
  "Siga a ferramenta",
  "Durante Play, expanda a Backpack do jogador e o modelo do personagem no Explorer. Equipe a ferramenta e veja onde ela aparece. Guardar a Tool muda seu pai e preserva os ouvintes da mesma instância. Conecte Activated uma vez na inicialização da ferramenta e use Equipped para atualizar a aparência."
 ],
 "150": [
  3,
  "Resposta atrasada",
  "Imagine que o brilho começou, o jogador renasceu e só então chegou a recusa. Aplicar a resposta ao Character atual afetaria outra vida. No Studio, atrase a resposta de teste e reinicie o avatar. Guarde o modelo que iniciou o pedido e confira se ainda é o atual antes de atualizar a aparência."
 ],
 "151": [
  2,
  "Uma recarga por ação",
  "Se cada botão guardar seu próprio prazo, o toque estará livre logo depois de usar o teclado. No Studio, conecte a função de pedido ao Pressed da ação Dash. No servidor, guarde o próximo instante permitido por jogador e ação. Alterne os botões rapidamente e conte quantas esquivas o servidor aceitou."
 ],
 "152": [
  3,
  "Rastreie o pedido",
  "Um toque pode passar pelo UserInputService e também ativar um botão vinculado à ação. No LocalScript, dê nomes diferentes aos registros de entrada bruta, ação reconhecida e pedido enviado. Durante Play, toque uma vez. Se aparecerem dois envios, siga as chamadas até encontrar qual observador também está pedindo a esquiva."
 ],
 "153": [
  2,
  "Prazo fora do ícone",
  "Guarde o instante de término em uma variável do controlador da ação. A interface calcula o tempo restante subtraindo o instante atual desse prazo. No Studio, inicie uma recarga de cinco segundos e troque para o controle após dois. O novo ícone deve mostrar cerca de três segundos restantes."
 ],
 "154": [
  2,
  "Quem recebe a tecla",
  "Um botão de menu pode consumir um gesto mesmo sem uma caixa de texto em foco. No Studio, registre no InputBegan o indicador gameProcessedEvent e o resultado de GetFocusedTextBox. Compare digitar na caixa com clicar no menu. Para um atalho lido nesse evento, descarte o gesto se qualquer verificação indicar uso pela interface."
 ],
 "155": [
  2,
  "Do raio ao impacto",
  "ViewportPointToRay fornece um raio com direção de comprimento unitário. Para procurar uma parede a dez studs, use a origem do raio e multiplique a direção por vinte na consulta Workspace:Raycast. No Studio, coloque a parede diante da câmera e marque a posição retornada. Se a consulta retornar nil, esconda a marca anterior."
 ],
 "156": [
  3,
  "Retorno suave da câmera",
  "Quando surge uma parede, a distância segura pode cair de oito para dois studs em um quadro. Na câmera personalizada, limite imediatamente a distância ao espaço livre e suavize o aumento quando a passagem abrir. No Studio, recue até uma parede e saia de lado. Observe se a câmera revela o outro lado durante a manobra."
 ],
 "157": [
  2,
  "Qual botão recebe o clique?",
  "Para este teste, coloque o LocalScript dentro do TextButton em StarterGui. Assim, durante Play, script.Parent aponta para o botão da cópia em PlayerGui. Imprima o caminho completo do botão no Output e confira o nome do jogador. Se usar StarterPlayerScripts, procure o botão em PlayerGui a partir do jogador local."
 ],
 "158": [
  2,
  "O ponto que fica imóvel",
  "Position escolhe um ponto no pai e AnchorPoint escolhe qual ponto do próprio painel vai coincidir com ele. No Studio, deixe a posição no centro e aumente a largura do painel. Com âncora horizontal zero, ele cresce para a direita. Com âncora de metade da largura, as duas bordas se afastam igualmente."
 ],
 "159": [
  2,
  "Janela e conteúdo",
  "Pense na lista como uma folha comprida atrás de uma janela para quatro linhas. No Studio, mantenha Size da ScrollingFrame limitado e ajuste AutomaticCanvasSize para Y. Organize os botões com UIListLayout e deixe a altura inicial de CanvasSize em zero. Adicione uma quinta linha e confira se consegue alcançá-la rolando."
 ],
 "160": [
  3,
  "Para onde vai o foco?",
  "Ao consumir a última poção, o botão que recebia os comandos pode desaparecer. Antes de atualizar a lista, guarde a posição selecionada. No Studio, use o controle para consumir o item e direcione GuiService.SelectedObject ao botão que ocupou aquela posição. Se a lista esvaziar, escolha o botão de fechar."
 ],
 "161": [
  3,
  "Navegar sem equipar",
  "Passar pela espada a caminho do escudo deve mover apenas o contorno. No Studio, use SelectionGained e SelectionLost dos botões para mostrar e ocultar essa borda. Mantenha o rótulo de equipamento ligado ao item confirmado. Percorra três botões com o controle sem ativar nenhum e confira se o rótulo ficou no lugar."
 ],
 "162": [
  1,
  "Quantidade dentro da frase",
  "Uma frase como “Resta 1 poção” muda tanto o verbo quanto o nome quando restam duas. Na tabela de localização, prepare mensagens completas com espaço para a quantidade e escolha a forma adequada ao idioma. No emulador do Studio, confira também zero, pois a concordância pode variar entre os idiomas."
 ],
 "163": [
  2,
  "Animação e reprodução",
  "A Animation identifica o gesto e a AnimationTrack guarda o andamento daquela reprodução. No Studio, registre TimePosition da faixa durante o gesto e após reiniciá-lo. Para descobrir se carregou outra faixa por engano, compare a referência usada no segundo início com a primeira. Duas faixas distintas podem usar o mesmo AnimationId."
 ],
 "164": [
  3,
  "Pernas livres para correr",
  "Até uma pose parada das pernas pode competir com a corrida se houver chaves para essas articulações. No editor de animações, abra uma cópia do ataque e remova as chaves das pernas. Dê ao ataque prioridade superior à corrida e teste em movimento. Observe os passos enquanto o braço executa o golpe."
 ],
 "165": [
  2,
  "Faísca de contato",
  "Uma faísca na lâmina pode indicar o instante de maior velocidade, enquanto um número sobre o alvo comunica dano confirmado. No Studio, coloque um boneco fora do alcance e execute o golpe. Ligue a faísca ao marcador e mostre o número somente ao receber a confirmação do servidor. Depois aproxime o boneco e compare."
 ],
 "166": [
  2,
  "Localize a fonte sonora",
  "Para testar com um objeto Sound, coloque esse objeto dentro do Attachment do sino e ajuste RollOffMinDistance e RollOffMaxDistance em Properties. A primeira distância indica onde começa a atenuação. Durante Play, afaste a câmera além desse limite. Se estiver usando áudio modular, procure o AudioEmitter para localizar o ponto de emissão."
 ],
 "167": [
  2,
  "Quem emite a rajada?",
  "Cada efeito precisa de um componente próprio. No Explorer, adicione um ParticleEmitter ao Attachment da ponta da espada e desligue Enabled para evitar emissão contínua. Chame Emit nesse emissor para soltar cinco partículas. Desative o Beam e repita o teste. A rajada continua aparecendo porque o feixe apenas liga os dois pontos."
 ],
 "168": [
  2,
  "Quanto dura a última partícula?",
  "Lifetime pode sortear durações diferentes para partículas da mesma rajada. Se uma durar três segundos e o emissor desaparecer em dois, ela será cortada. Em Properties, ajuste o máximo para um segundo e meio. Agende a remoção da cópia pelo Debris para dois segundos após a emissão e observe o fim da rajada."
 ],
 "169": [
  4,
  "Meça a melhoria",
  "Se o baú custa seis fragmentos, uma ferramenta que coleta dois por vez exige três ações. Uma que coleta três exige duas. No Studio, registre no Output cada coleta até liberar o baú, antes e depois da melhoria. Compare as contagens para explicar por que alguém gastaria fragmentos na ferramenta."
 ],
 "170": [
  2,
  "Uma decisão por rodada",
  "Na última abertura, o objetivo pode estar completo e o saldo de tentativas pode ser zero ao mesmo tempo. No servidor, avalie primeiro o objetivo e consulte o saldo apenas se ele falhar. No Studio, force o prêmio na terceira abertura e tente abrir novamente. Confira se o resultado encerrado permanece intacto."
 ],
 "171": [
  3,
  "Sorteios independentes",
  "Dois sorteios seguidos podem dar o mesmo prêmio, escondendo uma chamada extra. No Studio, registre a ordem das chamadas e o motivo de cada uma. Depois reserve um gerador para recompensas e outro para efeitos. Repita com a mesma semente de recompensas e desligue os efeitos. Compare a sequência inteira de baús."
 ],
 "172": [
  4,
  "O novo total de pesos",
  "Imagine retirar os setenta bilhetes comuns de uma urna. Sobram vinte e cinco de um tipo e cinco do outro. No Studio, renumere os restantes de um a trinta e teste os limites 25, 26 e 30. Se continuar sorteando até cem sem repetir resultados excluídos, haverá números sem prêmio definido."
 ],
 "173": [
  2,
  "Por que elevar ao quadrado?",
  "Monte no Studio uma lista com três zeros e um prêmio de dez. Subtraia a média de 2,5 de cada entrada e some os desvios no Output. A soma dá zero porque os sinais se compensam. Eleve cada desvio ao quadrado antes de calcular a média dos quatro valores e confira os 18,75."
 ],
 "174": [
  3,
  "Compare proporções",
  "Em cem tentativas, trinta prêmios representam 30%. Em dez mil, 2.550 representam 25,5%. O segundo lote tem mais prêmios acima do previsto, mas está mais perto dos 25% em proporção. No Studio, imprima a frequência de cada lote ao lado da contagem e compare a diferença em pontos percentuais."
 ],
 "175": [
  3,
  "Onde guardar o prazo?",
  "Em Luau, passar a mesma tabela para duas funções preserva a referência. Se uma delas escrever o prazo na ficha do golpe, o outro herói também verá esse valor. No Studio, mantenha os prazos em uma tabela separada por jogador e habilidade. Teste com dois clientes atacando no mesmo instante."
 ],
 "176": [
  2,
  "O instante de liberação",
  "Se o prazo é cinco, a pergunta é se o relógio ainda marca menos de cinco. Incluir a igualdade na recusa prolonga o bloqueio. No Studio, passe instantes simulados ao teste do servidor e registre o prazo após cada tentativa. A recusa em 4,9 deve preservar cinco como instante de liberação."
 ],
 "177": [
  2,
  "Direção até o alvo",
  "A direção precisa descrever o deslocamento desde o atacante. Subtraia a posição de origem da posição do alvo para obter um vetor cujo comprimento já corresponde à distância. No Studio, mova os dois bonecos juntos para longe da origem do mapa. Imprima a primeira peça atingida e confira se o resultado se mantém."
 ],
 "178": [
  3,
  "Defesa sem desconto duplo",
  "Guarde a defesa base separada dos bônus ativos e calcule a soma no instante do golpe. Assim, remover um bônus que já saiu da lista preserva a base. No Studio, simule duas tentativas de remover o mesmo bônus de dois pontos. Com base cinco, confira se a defesa continua cinco após ambas."
 ],
 "179": [
  2,
  "Cancelamento sem renascer",
  "Imagine que o ataque A foi cancelado e o B já começou quando chega o instante de impacto de A. Ambos pertencem ao mesmo corpo. No Studio, guarde o identificador de cada uso na tarefa agendada e compare com o uso ativo. Registre também se a tarefa antiga apagou por engano o indicador de B."
 ],
 "180": [
  4,
  "Defesa no limite",
  "Escolha se a defesa ainda vale no instante exato de término. Por exemplo, com término em três segundos, aceite o bloqueio apenas antes desse instante. No Studio, simule impactos em 2,9 e 3 no relógio do servidor. Compare o resultado recebido com o indicador local e encerre a prévia quando a resposta chegar."
 ],
 "181": [
  2,
  "Uma lembrança imóvel",
  "Ao enxergar o jogador, copie o valor de Position da peça central para a memória do guardião. Guardar a própria peça permitiria ler uma posição mais recente mesmo atrás da parede. No Studio, coloque uma marca no ponto salvo e caminhe escondido. A marca deve permanecer imóvel até o próximo contato visual."
 ],
 "182": [
  3,
  "Duas condições verdadeiras",
  "Com pouca vida e um alvo visível, tanto fugir quanto perseguir parecem válidos. Na máquina de estados, verifique de quais estados é possível entrar em recuo. Na árvore, teste primeiro o ramo de recuo em um seletor que reavalia prioridades. No Studio, reduza a vida durante a perseguição e registre a próxima decisão."
 ],
 "183": [
  1,
  "Quando abandonar a rota",
  "Os índices dos pontos indicam a ordem do trajeto. Se o próximo ponto é o quarto, fechar uma porta no segundo trecho deixa o restante livre. No Studio, registre o índice recebido em Blocked e o próximo índice esperado. Feche a porta do quarto ponto e confira se a nova rota começa junto ao guardião."
 ],
 "184": [
  1,
  "Uma fila sem ordem total",
  "Um heap mínimo pode guardar os custos 2, 8 e 5 nessa ordem. O oito pode vir antes do cinco porque os dois são filhos do dois e nenhum é pai do outro. No Studio, imprima a tabela após cada inserção e confira cada filho contra seu pai antes de testar as retiradas."
 ],
 "185": [
  1,
  "Quanto falta até a saída?",
  "Num labirinto com passos horizontais ou verticais de custo mínimo um, conte as colunas e linhas que separam duas salas. Três colunas e duas linhas exigem pelo menos cinco passos. No Studio, use essa soma como estimativa e compare com a busca de estimativa zero. Uma passagem diagonal barata poderia invalidar esse limite."
 ],
 "186": [
  1,
  "Quadros em segundos",
  "Decidir a cada quatro quadros significa esperar cerca de 67 milissegundos entre decisões a 60 quadros por segundo. A 30, o intervalo dobra. No Studio, registre o instante de duas decisões consecutivas do mesmo guardião e calcule a diferença. Compare esse intervalo com a duração de uma passagem rápida do jogador pelo corredor."
 ],
 "187": [
  2,
  "Duas fichas independentes",
  "Em Luau, duas variáveis podem apontar para a mesma tabela. Mudar o identificador por uma delas também altera o que a outra lê. No Studio, crie uma tabela nova para cada espada e guarde em ambas o mesmo identificador de catálogo. Compare as referências no Output antes de aplicar o primeiro desgaste."
 ],
 "188": [
  4,
  "Quanto cabe na pilha?",
  "Imagine três espaços ocupados e uma pilha com quatro poções de um máximo de cinco. Ainda cabe uma poção nessa pilha. No Studio, simule a entrada de três pela política parcial. Calcule primeiro a capacidade livre nas pilhas compatíveis, depois procure espaços vazios. Confira se duas poções continuam disponíveis para coleta."
 ],
 "189": [
  4,
  "Cópia que preserva o original",
  "Se cada ingrediente ocupa uma tabela com quantidade, table.clone aplicado apenas à mochila mantém referências às mesmas tabelas internas. No Studio, copie também as pilhas que serão alteradas. Simule uma fabricação sem espaço para o produto e imprima a quantidade original de ferro. Ela deve continuar igual mesmo após os descontos simulados."
 ],
 "190": [
  2,
  "Detecte a volta ao início",
  "Ao explorar dependências, marque quais missões estão no caminho atual e quais já foram verificadas por completo. Encontrar uma missão ainda no caminho indica uma volta. No Studio, faça B e C dependerem de A e confirme que ambas passam na verificação. Depois faça A depender de B e registre a volta até A."
 ],
 "191": [
  2,
  "Gasto previsto e realizado",
  "Se a compra exige doze moedas e o jogador ganhou dez, recusar a compra preserva as dez. Na rodada seguinte, o novo ganho eleva o saldo a vinte e permite pagar doze. No Studio, registre em colunas separadas o preço pedido e o gasto efetivo. Confira se a segunda rodada termina com oito moedas."
 ],
 "192": [
  4,
  "Dois participantes, um prêmio",
  "Se os dois jogadores já cumpriram os requisitos individuais, registre ambos como elegíveis antes de processar a entrega final. No servidor, marque a missão da equipe naquela rodada como concluída antes de iniciar qualquer espera. No Studio, simule duas entregas consecutivas com dois clientes e confira uma única concessão coletiva com os dois identificadores."
 ],
 "193": [
  3,
  "Duas entradas na mesma execução",
  "Crie a tabela de perfis fora da função que simula a entrada. Chame essa função duas vezes com o número 7 e nomes diferentes. Na primeira chamada, guarde a espada. Na segunda, consulte o inventário antes de inserir qualquer item. Parar o servidor apagaria a tabela e confundiria perda de memória com erro de identidade."
 ],
 "194": [
  2,
  "Reconstrução por ID",
  "Guarde um modelo da espada em ServerStorage e associe seu ID a esse modelo num dicionário. Use Clone para criar a espada da cena. Ao removê-la com Destroy, preserve o modelo. Na leitura, procure o ID, clone novamente e aplique a durabilidade salva. Reconstrua a posição com Vector3.new na ordem X, Y e Z."
 ],
 "195": [
  2,
  "Uma mudança em três lugares",
  "Use o ID de Ana como chave tanto nos perfis quanto no conjunto de cada equipe. Guarde a equipe anterior antes de alterar o perfil. Se parar nesse ponto, a busca direta dirá Verde e o índice ainda dirá Azul. Remova a chave do Azul, insira no Verde e repita as consultas."
 ],
 "196": [
  2,
  "Dois retornos, três situações",
  "Passe a função de leitura para pcall. Na primeira execução, use error dentro do leitor. O primeiro retorno será falso e o segundo explicará a falha. Na segunda, devolva 10. Depois consulte uma chave ausente. Agora o primeiro retorno continua verdadeiro, mas o segundo é nil. Só esse último par permite criar o perfil."
 ],
 "197": [
  2,
  "Crédito e recibo juntos",
  "Parta do saldo 10 e aplique o pedido A de 2. Passe o resultado inteiro ao pedido B de 3. Guarde cada ID junto do saldo atualizado. Se usar table.clone no perfil, copie também o dicionário de recibos, pois ele continua compartilhado. Repetir B deve encontrar o recibo e conservar 15."
 ],
 "198": [
  2,
  "Leitura inicial e nova tentativa",
  "Separe o ensaio de leitura do ensaio de crédito. Na leitura, uma falha de pcall impede inicializar o perfil. No crédito simulado, entregue à transformação de B primeiro o saldo 10 e depois 12, já com A registrado. Descarte o primeiro resultado de B. Essa repetição explica por que entregar itens dentro da transformação de UpdateAsync poderia duplicar a recompensa."
 ],
 "199": [
  3,
  "Quando ainda cabe outra tentativa",
  "Numere as chamadas a partir de 1. Após uma falha temporária, confira se ainda resta uma tentativa antes de calcular a espera. Para quatro chamadas, some 1, 2 e 4 ao relógio fictício. As chamadas começam em 0, 1, 3 e 7 segundos. Se a terceira funcionar, a espera de 4 desaparece."
 ],
 "200": [
  2,
  "Qual revisão foi salva?",
  "Prepare dois perfis fictícios com IDs distintos. Ao iniciar a gravação, anote a revisão enviada e marque o ID como ocupado. Faça uma alteração que avance a revisão local. Quando a gravação terminar, limpe a pendência somente se as revisões coincidirem. Assim, Players.PlayerRemoving e game:BindToClose podem consultar o mesmo controle sem descartar mudanças recentes."
 ],
 "201": [
  3,
  "A geração acompanha o pedido",
  "Registre A como responsável pela geração 1 até o instante 30. Prepare uma escrita de A com essa geração. No instante 31, transfira a posse para B e avance para 2. Só então processe a escrita atrasada. Compare dono e geração dentro da transformação de UpdateAsync. Devolver nil cancela a gravação incompatível."
 ],
 "202": [
  4,
  "Migrar sem somar de novo",
  "Defina o significado de cada versão. Na primeira, moedas guarda o saldo. Na segunda, carteira contém esse valor. Leia a versão antes de criar a carteira, copie o saldo uma vez e avance a versão junto com a mudança. Na segunda passagem, compare saldo e quantidade de itens campo a campo. Tabelas distintas podem representar o mesmo perfil."
 ],
 "203": [
  2,
  "Quem confirma a entrega?",
  "Na origem, grave o débito de 10 junto com o ID pendente. No destino, guarde o ID recebido junto com o item. Imagine que a confirmação se perdeu depois da entrega. Ao retomar, consulte os recibos do destino antes de creditar. Encontrar o ID permite concluir a pendência na origem sem entregar outra unidade."
 ],
 "204": [
  3,
  "Reconstituir a venda inteira",
  "Comece pela cópia de saldo 50 e duplique também as tabelas de itens e recibos para preservar a referência. Localize no histórico o ID da venda de 15. Se ainda estiver ausente na cópia, retire a quantidade vendida, credite 15 e registre o ID. Confira saldo 65 e estoque contra a referência antes de aceitar a recuperação."
 ],
 "205": [
  2,
  "O que apagar ao encerrar A",
  "Crie os servidores A e B com caches próprios. Fora deles, mantenha um dicionário de perfis e outro de vagas com prazo. Descarte A e consulte os dois dicionários por B. Avance o relógio até vencer a vaga. O saldo continua legível porque sua tabela independe tanto do servidor quanto do prazo da fila."
 ],
 "206": [
  3,
  "Recalcular a validade da vaga",
  "Faça duas simulações com prazo inicial 20. Na primeira, consulte a vaga em 19 e remova quando o instante atingir 20. Na segunda, renove em 19 por mais 20 segundos contados da renovação. A limpeza deve consultar o prazo atual, agora 39. Se apagar em 20, provavelmente usou o prazo antigo."
 ],
 "207": [
  2,
  "A versão fica fora do aviso",
  "Mantenha uma tabela compartilhada com a rodada e sua revisão. Atualize essa tabela antes de chamar as funções que simulam ouvintes de MessagingService. Pule B na revisão 3. Ao religar B, leia a tabela mesmo sem aviso novo. Compare com a revisão local antes de aplicar mudanças. Um aviso repetido não deve reiniciar a rodada."
 ],
 "208": [
  2,
  "Ordenar antes de recortar",
  "Use table.sort para ordenar as doze pontuações inteiras da maior para a menor. Em empates, compare os IDs na simulação. Só depois separe páginas de cinco. Some ao índice local a quantidade já lida. Em OrderedDataStore, GetSortedAsync devolve páginas. Leia com GetCurrentPage e consulte IsFinished antes de chamar AdvanceToNextPageAsync."
 ],
 "209": [
  3,
  "Validar a lista no destino",
  "No servidor fictício de destino, guarde os IDs de Ana e Bia sob o ID da sessão. Ao simular cada chegada, procure a sessão e depois o UserId de quem chegou. Registre a confirmação por usuário. Caio pode apresentar o mesmo código, mas sua ausência na lista impede que ele consuma a vaga de Bia."
 ],
 "210": [
  3,
  "Uma reserva por tentativa",
  "Associe os quatro inscritos à mesma partida e guarde as confirmações por UserId. No vencimento, percorra as reservas e devolva à fila somente quem ainda está pendente. Marque a reserva devolvida como encerrada. Uma chegada tardia vinculada a essa reserva já não pode ocupar uma vaga nem apagar uma inscrição nova."
 ],
 "211": [
  2,
  "Leia a resposta em camadas",
  "Monte uma tabela local com StatusCode e Body, como na resposta de HttpService:RequestAsync. Confira primeiro se o código é 200. Depois proteja HttpService:JSONDecode com pcall e valide os campos do produto. Um 503 pode trazer texto legível sobre a falha. Interpretar esse texto como produto substituiria o catálogo por uma mensagem de erro."
 ],
 "212": [
  3,
  "Quando substituir a lista",
  "Guarde a lista aprovada com o instante 0. Aos 2 segundos, sua idade ainda é menor que 5, então devolva a cópia. Aos 5, consulte o adaptador fictício e decodifique em uma tabela temporária. Percorra os itens com ipairs e verifique cada preço. Se algum vier como texto, preserve a lista anterior e seu horário original."
 ],
 "213": [
  3,
  "Separar publicação e leitura",
  "Represente a ferramenta externa por uma função que altera preço e revisão no catálogo central. Dê a cada servidor uma cópia dos valores anteriores. Atualize apenas A e compare as revisões. Se B também mudou antes de ler, ambos compartilham a mesma tabela. Faça B consultar a fonte e envie à vitrine somente os campos públicos."
 ],
 "214": [
  2,
  "Montar a vitrine campo a campo",
  "Em ServerScriptService, crie um produto fictício com nome, preço e uma anotação interna. Monte outra tabela copiando somente nome e preço. Percorra as chaves da resposta com pairs. Se a anotação aparecer, a vitrine recebeu dados extras. Acrescente outro campo interno ao produto e observe por que selecionar os campos permitidos evita exposições futuras."
 ],
 "215": [
  2,
  "Um preço que pode ser cobrado",
  "Depois de confirmar que o produto é uma tabela, use type para exigir um preço numérico. Rejeite um valor diferente de si mesmo, sinal de NaN. Exija também preço entre zero e um teto finito definido pela loja. Só atualize o instante da leitura válida junto com o preço aprovado. Uma falha posterior não rejuvenesce a cópia."
 ],
 "216": [
  2,
  "Seguir o ID até a última cópia",
  "Em cada registro, some o prazo da categoria ao instante de criação. Avance o relógio e reúna os IDs vencidos. Antes de apagar a origem, localize as entradas correspondentes no índice e no cache. Remova essas referências e consulte novamente pelos dois caminhos. Se a busca ainda mostrar o item, identifique qual cópia alimentou a resposta."
 ],
 "217": [
  2,
  "Dois candidatos à mesma A1",
  "Mantenha A1 como chave nas duas tentativas e altere apenas o identificador do construtor. Adote a regra de que vence o primeiro pedido válido. No servidor, confira saldo e ocupação, reserve e desconte sem chamar task.wait entre essas ações. Uma pausa permitiria a outro pedido observar a célula ainda livre. Confira também o saldo do perdedor."
 ],
 "218": [
  3,
  "Isole uma condição por vez",
  "Recrie a célula livre antes de cada tentativa com 49, 50 e 51 moedas. Registre aceitação, saldo final e dono. Se mantiver a torre do caso 50, a tentativa com 51 falhará por ocupação. Depois fixe o saldo em 51 e ocupe a célula antes do pedido. A recusa deve preservar as 51 moedas."
 ],
 "219": [
  2,
  "Onde começa a espera?",
  "No Script do servidor, leia os.clock imediatamente antes da validação e depois de registrar a torre. Multiplique a diferença por mil para obter milissegundos. Mantenha fixa a quantidade de unidades e anote o pico de memória observado no Developer Console. Esse intervalo exclui a viagem do pedido. Para medir a espera do jogador, cronometre do clique à confirmação no cliente."
 ],
 "220": [
  3,
  "Reconstruir a confirmação",
  "Desenhe o pedido com ID da operação e célula. Em RemoteEvent.OnServerEvent, identifique o autor pelo Player recebido e consulte custo e saldo no servidor. Registre a decisão por jogador e operação. Se a tela fechar antes da resposta, consulte o registro ao reabrir. Reenviar a ordem sem reconhecer o ID poderia cobrar novamente."
 ],
 "221": [
  3,
  "Uma origem para o preço",
  "Guarde o custo em um ModuleScript de catálogo usado pelo servidor. Faça a economia consultar o valor pelo ID da torre e a vitrine receber o preço para exibição. Mude 50 para 60 na origem. Se a vitrine continuar em 50, siga o caminho da atualização antes de alterar a função que desenha a prévia."
 ],
 "222": [
  4,
  "Quando a grade basta?",
  "Registre no documento de decisão se cada torre ocupa uma célula conhecida. Nesse caso, uma consulta pela chave A1 resolve a ocupação. Compare com Workspace:GetPartBoundsInBox, que retorna peças cujas caixas delimitadoras intersectam a região consultada. Se surgirem torres que atravessam células, indique como essa mudança afeta a escolha e quais peças precisariam ser filtradas."
 ],
 "223": [
  2,
  "Mapear o golpe existente",
  "Na cópia da aula 180, encontre o trecho que confirma o impacto, mesmo que esteja em um Script. Siga cada require e desenhe uma seta de quem carrega para quem é carregado. Conte separadamente os chamadores e as tarefas do trecho. Se calcular dano exige carregar áudio, extraia primeiro a operação numérica e compare os mesmos golpes."
 ],
 "224": [
  2,
  "Passar a função de relógio",
  "Fixe o fim da recarga no instante 5. Entregue à regra uma função sem argumentos que devolve o instante atual. A regra chama essa função ao decidir se o prazo foi atingido. Com retorno 4 ainda falta um segundo. Com 5 a igualdade já libera o ataque. Passar o resultado antecipadamente congelaria a leitura."
 ],
 "225": [
  2,
  "Do pedido antigo ao aviso",
  "Converta primeiro o campo antigo de força para o formato esperado pelo cálculo. Passe a função que determina o bônus e aplique o resultado à vida uma única vez. Depois avise a barra por BindableEvent:Fire no mesmo lado da execução. Use Disconnect na conexão do ouvinte. Se o dano desaparecer, a aplicação ficou indevidamente no observador."
 ],
 "226": [
  3,
  "Rastrear um único impacto",
  "Inclua o mesmo ID de golpe em cada print, junto com a etapa e o dano. Separe os registros do cliente e do servidor. Para o mesmo ID, marque a passagem de 5 para 10 como bônus previsto. Coloque um ponto de interrupção antes da aplicação de 20 e examine os argumentos e a pilha de chamadas."
 ],
 "227": [
  2,
  "O que registrar antes da reforma",
  "Recrie vida, defesa e estado de bloqueio antes de cada golpe. Anote esses valores, o dano retornado, a vida final e quantas vezes o impacto foi confirmado. Repita com a versão reorganizada. Mesmo com vida final idêntica, duas confirmações podem disparar duas recompensas. Documente qualquer comportamento inesperado antes de decidir se deve corrigi-lo."
 ],
 "228": [
  4,
  "Comparar sem aplicar duas vezes",
  "Separe o cálculo da alteração do alvo. Entregue os mesmos números às funções antiga e nova, compare os retornos com assert e escolha uma única saída para atualizar a vida. Se a entrada antiga já encaminha para a nova, use os resultados registrados na aula 227 como referência independente. Comparar a função consigo mesma esconderia regressões."
 ],
 "229": [
  2,
  "O que significa o dez?",
  "Fixe a entrada em uma unidade e varie a ocupação inicial. Some antes de comparar com a capacidade. Partindo de 9, o resultado 10 cabe. Partindo de 10, o resultado 11 exige recusa. Registre aceitação e quantidade final, pois ambos terminam em 10. Trate um estoque inicial de 11 como estado já inválido."
 ],
 "230": [
  2,
  "A igualdade revela o defeito",
  "Carregue o ModuleScript com require em um Script separado. Compare o retorno para saldo 9 com false e o de 10 com true. Passe cada comparação a assert junto com uma mensagem que identifique o saldo. Ao trocar a condição para maior estrito, 9 continua recusado. Só a falha em 10 localiza a igualdade perdida."
 ],
 "231": [
  2,
  "Controle o avanço de cada dublê",
  "Guarde o instante em uma variável lida pela função de relógio. Avance de 9 para 10 manualmente. Para o sorteio, avance um índice a cada chamada. No repositório, conte tentativas e recuse somente a primeira. Ao repetir o cenário, recrie as três variáveis. Reutilizar o contador faria a primeira gravação seguinte parecer bem-sucedida."
 ],
 "232": [
  3,
  "Saldo ausente não significa zero",
  "Guarde o ID enviado pela vitrine. Ao receber a confirmação, confira o ID e verifique se o saldo existe antes de atualizar a tela. Se faltar, mantenha a compra pendente na interface e consulte o registro do servidor pelo mesmo ID. Compare o débito e a quantidade na mochila antes de exibir sucesso. Recomprar poderia gerar outro débito."
 ],
 "233": [
  3,
  "Encontrar a ação que rompe a regra",
  "Crie um gerador com Random.new e uma semente anotada. Use NextInteger para escolher ações e registre cada escolha. Após cada ação, confira se o item equipado ainda pertence à mochila. Ao falhar, reproduza a lista desde uma mochila vazia. Retire uma ação por vez e mantenha a remoção somente se a mesma falha persistir."
 ],
 "234": [
  3,
  "Contar concessões por rodada",
  "Use o par jogador e rodada como chave se a regra permitir um prêmio por rodada. Registre com print a chegada de cada pedido e o instante da concessão. Pause na segunda concessão e inspecione a pilha. Se ambos consultaram a chave antes de uma espera, marque a concessão antes de ceder a execução e repita a sequência."
 ],
 "235": [
  2,
  "Restaurar cenário e regra juntos",
  "Identifique duas cópias locais como anterior e alterada. Na segunda, mude a cor da porta e a regra que permite abri-la. Reabra a anterior e confira as duas características. Recuperar apenas o texto do Script deixaria a cor alterada. Registre qual arquivo contém o par original e quem revisaria cada mudança antes da publicação."
 ],
 "236": [
  3,
  "Separar preço e nome",
  "Na cópia de trabalho, anote o preço inicial e altere apenas esse valor. Registre qual saldo passou a ser insuficiente. Depois renomeie a função e atualize os chamadores. Restaure somente o preço anterior e repita a compra pelo nome novo. Esse resultado mostra quais linhas pertencem à regra e quais pertencem à renomeação."
 ],
 "237": [
  3,
  "A ordem muda o dano",
  "Considere um golpe de 12, defesa 3 e teto 10. Aplicar o teto antes da defesa produz 7. Descontar a defesa antes do teto produz 9. Consulte o requisito para decidir se o limite vale para o ataque bruto ou para o dano recebido. Registre o resultado escolhido e preserve também os casos das duas versões."
 ],
 "238": [
  2,
  "Ler o caminho de origem",
  "Desenhe no papel uma árvore com ServerScriptService e o ModuleScript Inventario. Em um exemplo de projeto Rojo, localize a entrada correspondente em tree e siga o campo $path até a origem no disco. Se estiver trabalhando só no Studio, registre o mapeamento proposto e compare o conteúdo das cópias antes de escolher qual preservar."
 ],
 "239": [
  4,
  "Até onde o manifesto comprova",
  "Comece pelas dependências diretas declaradas em wally.toml. Para cada uma, diferencie a faixa de versões aceita da versão resolvida em wally.lock, quando disponível. Siga as dependências transitivas e consulte a licença de cada pacote. Se tiver somente o manifesto inicial, marque versões e licenças desconhecidas como pendentes. A ausência de informação impede concluir a revisão."
 ],
 "240": [
  2,
  "Por que a segunda verificação falha",
  "Recupere vidaDepois da aula 30. Compare os três retornos com 7, 0 e 0, nessa ordem, usando assert. Com o piso de math.max alterado para 5, o primeiro resultado continua 7. O segundo passa a 5 e interrompe o Script antes do terceiro. Coloque o print de conclusão após as verificações para indicar que todas terminaram."
 ],
 "241": [
  3,
  "Quanto tempo a imagem ficou parada?",
  "Se o próximo quadro leva 42 ms em vez de 16 ms, a imagem anterior permanece na tela por cerca de 26 ms extras. No Studio, gire a câmera diante de uma coluna da arena e pause o MicroProfiler após um salto. Subtraia o tempo de um vizinho típico do tempo do pico."
 ],
 "242": [
  3,
  "Conte posições na amostra",
  "Cada quadro ocupa uma posição, mesmo quando vários têm a mesma duração. Para vinte medidas, multiplique 20 por 0,95 e conte até a posição 19 na lista crescente. No Studio, copie os tempos de uma captura e circule o último valor. Aumentar apenas esse máximo deixa o p95 do exemplo intacto."
 ],
 "243": [
  3,
  "A busca ficou mais frequente?",
  "Uma busca de 2 ms pode ocupar 8 ms se for chamada quatro vezes em sequência. No Studio, amplie um quadro normal e outro lento na mesma escala. Conte as barras da busca na mesma linha e compare suas larguras. Se a largura individual permanecer igual, investigue quem passou a solicitar buscas adicionais."
 ],
 "244": [
  2,
  "Quem ainda escuta o botão?",
  "Mudar Visible preserva o botão e as conexões feitas nele. Se cada abertura conectar outra função ao mesmo botão, três aberturas podem produzir três respostas. No Studio, registre a abertura que criou cada conexão e mostre esse número no Output ao clicar. Experimente conectar uma vez durante a criação da interface."
 ],
 "245": [
  4,
  "Desafie o filtro de alvos",
  "Se o inimigo mais próximo estiver ativo, uma busca que ignora o estado dele pode acertar por acaso. No Studio, coloque um inimigo inativo a dois studs e outro ativo a cinco. Compare o alvo escolhido pelas duas versões e depois reative o primeiro. A escolha deve mudar antes de você avaliar o ganho de tempo."
 ],
 "246": [
  2,
  "O ganho aparece de novo?",
  "O tempo pode variar entre partidas porque outras tarefas também ocupam o computador. No Studio, alterne as versões e anote o p95 de cada percurso. Se a primeira varia de 20 a 24 ms e a segunda de 21 a 23 ms, faça mais passagens antes de atribuir a diferença à mudança."
 ],
 "247": [
  2,
  "Uma conexão por peça presente",
  "A varredura inicial e o aviso de chegada podem encontrar a mesma porta. Use uma tabela local com a própria peça como chave e guarde a conexão apenas se a chave estiver livre. Na saída, desconecte e apague a entrada. No Studio, acompanhe pelo Output a sequência de registro, remoção e novo registro."
 ],
 "248": [
  3,
  "A qual consulta pertence a resposta?",
  "Imagine abrir a loja A e escolher B antes de A aparecer. O mapa continua aberto, então conferir apenas Visible deixaria A substituir B. No Studio, numere cada seleção e guarde o número com a consulta. Ao receber a fachada, atualize o marcador somente se o número ainda corresponder à seleção atual."
 ],
 "249": [
  3,
  "A faixa guarda a escolha anterior",
  "Ative a fachada detalhada ao chegar a 40 studs e simplifique ao recuar até 50. Entre esses limites, conserve a versão atual. Isso evita trocas causadas por pequenos movimentos. No Studio, pare a 45 studs vindo de longe e depois de perto. Observe como o caminho determina a fachada exibida."
 ],
 "250": [
  3,
  "Das bordas aos índices",
  "Uma busca centrada em X igual a 9 com raio 3 cobre de 6 a 12. Dividindo as extremidades por 10 e arredondando para baixo, você obtém as células 0 e 1. Repita em Z. No Studio, coloque uma peça no canto do retângulo e confira se o filtro circular a exclui quando estiver além do raio."
 ],
 "251": [
  2,
  "Onde o cálculo começa em paralelo",
  "Um Script dentro de um Actor ainda pode executar na fase serial. No Studio, coloque um Script em cada um de dois Actors e use task.desynchronize antes do cálculo numérico em cada Script. Marque os cálculos com nomes distintos no MicroProfiler. Procure intervalos sobrepostos em linhas de execução diferentes para verificar se houve simultaneidade."
 ],
 "252": [
  3,
  "Preserve o endereço de cada ponto",
  "O primeiro item do segundo lote pode representar o ponto 51 do mapa. Se ambos os lotes devolverem apenas o índice local 1, um resultado pode apagar o outro. No Studio, envie o identificador original junto com cada posição. Reúna os lotes em ordem inversa e confira os pontos 1, 51 e 100."
 ],
 "253": [
  3,
  "Conte tentativas de gravação",
  "Um aviso na tela pode aparecer mesmo que o programa continue até a gravação. No Studio, substitua o armazenamento por uma função de teste que apenas conte chamadas. Inicie com o ambiente vazio e depois com o nome escrito errado. O contador deve continuar em zero até você selecionar o ambiente fictício reconhecido."
 ],
 "254": [
  2,
  "Rastreie o recurso pelo identificador",
  "Dois sons chamados Vitória podem apontar para gravações diferentes. No Studio, selecione cada Sound no Explorer e copie o SoundId de Properties para o inventário junto com o caminho do objeto. Agrupe as linhas por identificador. Assim você encontra todas as telas que precisam de revisão se uma gravação ficar indisponível."
 ],
 "255": [
  2,
  "O toque alcança a ação?",
  "Uma dica que aparece ao passar o mouse pode ficar invisível para quem toca na tela. No emulador de dispositivos do Studio, escolha um telefone e tente equipar um item sem usar o teclado. Se a instrução só surgir com o cursor, coloque o verbo da ação no botão e repita em orientação vertical."
 ],
 "256": [
  3,
  "O que aparece durante a espera?",
  "Um nome de equipe pode ficar visível por um instante se a interface mostrar a entrada original enquanto espera pela filtragem. No Studio, simule uma resposta demorada com texto fictício. Comece com um rótulo neutro e só o substitua pelo resultado permitido. Simule também uma falha e confira se o rótulo permanece neutro."
 ],
 "257": [
  3,
  "Onde o primeiro minuto se perde?",
  "Se a pista aparece aos cinco segundos e a corrida começa aos quarenta, descubra o que ocupa o intervalo. No Studio, inicie com um perfil fictício novo e registre quando a pista fica visível, quando o botão é liberado e quando ocorre a largada. Isso separa dificuldade de orientação de uma espera imposta pelo tutorial."
 ],
 "258": [
  2,
  "Proteja a cópia após a leitura",
  "Um perfil desconhecido pode cair no mesmo caminho usado para criar uma conta nova. Se o salvamento automático rodar depois, o saldo inicial pode substituir os 85 existentes. No Studio, simule a entrada e a saída com o leitor antigo. Confira que a gravação foi bloqueada e releia o saldo com o leitor novo."
 ],
 "259": [
  2,
  "Uma sessão por etapa",
  "Um jogador que aperta Iniciar duas vezes ainda representa uma única sessão no funil. No Studio, atribua um número fictício a cada partida e marque as etapas já alcançadas nela. Simule dois cliques seguidos e uma nova partida. Confira no Output se aparecem dois inícios válidos ao longo das três tentativas."
 ],
 "260": [
  2,
  "Quando ainda não existe taxa",
  "Se ninguém visitou a loja, ainda não houve oportunidade de observar uma compra entre visitantes. Exibir 0% confundiria esse caso com uma loja visitada por oito pessoas que nada compraram. No Studio, teste a função com zero visitantes e depois com oito. Antes da divisão, trate o grupo vazio como dados insuficientes."
 ],
 "261": [
  1,
  "Quem ficou fora da pesquisa?",
  "Imagine que só os vencedores veem a pergunta sobre dificuldade. Mesmo mil respostas deixam de fora quem desistiu no primeiro obstáculo. No Studio, simule dez partidas, encerre seis antes do final e conte quantas recebem a pergunta. Compare esse grupo com todas as entradas antes de interpretar a avaliação."
 ],
 "262": [
  2,
  "Guarde o primeiro sorteio",
  "Sortear o tutorial a cada entrada permite que alguém aprenda com A antes de experimentar B. Isso dificulta atribuir o resultado ao texto exibido. No Studio, associe a primeira escolha ao identificador de um perfil fictício numa tabela mantida durante o teste. Simule duas visitas na mesma execução e confira a variante no Output."
 ],
 "263": [
  2,
  "Valide o par de valores",
  "Se o evento começar assim que chegar o valor ligado, uma duração inválida pode deixá-lo ativo sem horário de encerramento. No Studio, simule um limite de 300 segundos e teste durações de zero, 300 e 301. Confira o tipo e o intervalo antes de ativar. Apenas 300 deve passar nesses três exemplos."
 ],
 "264": [
  3,
  "Identifique cada entrega",
  "Duas vitórias podem render dez moedas cada, então comparar apenas o valor bloquearia um prêmio legítimo. No Studio, simule três avisos com identificadores A, A e B. Registre os identificadores já creditados junto ao saldo fictício. Partindo de zero, confira os saldos de dez, dez e vinte moedas após cada aviso."
 ],
 "265": [
  3,
  "O polegar alcança as duas opções?",
  "Uma escolha entre duas rotas perde sentido se apenas um botão estiver ao alcance confortável. No Studio, emule um telefone e confira se os controles de movimento cobrem alguma opção. Depois teste em aparelho físico com uma mão. Registre separadamente quando a pessoa identifica a rota e quando consegue tocar nela."
 ],
 "266": [
  2,
  "Para que serve a melhoria?",
  "Se a ferramenta melhorada só muda o número na tela, o jogador pode perder o motivo para explorar de novo. No Studio, coloque uma rocha resistente perto da entrada. Tente quebrá-la antes da melhoria e volte depois de coletar o cristal. Observe se a ferramenta abre uma nova oportunidade de exploração."
 ],
 "267": [
  3,
  "Isole o efeito da plataforma",
  "Um vão grande demais impede até o salto entre plataformas paradas. No Studio, mantenha a mesma distância inicial e faça cinco tentativas com o destino parado. Depois ative o movimento e repita com o mesmo controle. Se os erros surgirem só na segunda série, experimente reduzir a velocidade antes de encurtar o vão."
 ],
 "268": [
  2,
  "Quantos quadros podem ultrapassar a meta?",
  "Uma travessia com um único quadro de 40 ms pode passar pelo critério de p95 e falhar pelo máximo. No Studio, registre os intervalos entre quadros durante o percurso. Escolha antes se a meta de 33 ms vale para todos ou para pelo menos 95% deles. Conte os intervalos dentro do limite e divida pelo total."
 ],
 "269": [
  3,
  "Termine sem resposta do placar",
  "Se o botão de reiniciar só aparece quando o placar responde, uma demora externa prende o jogador na tela final. No Studio, substitua o envio por uma função de teste que simule indisponibilidade. Mostre o resultado da rodada assim que ela terminar e verifique se a próxima começa com a pontuação zerada."
 ],
 "270": [
  2,
  "Repita sem encerrar a sessão",
  "Parar o teste recria o mundo e pode esconder uma variável que o reinício da partida esqueceu de limpar. No Studio, colete uma chave, tente coletá-la novamente e reinicie pelo controle do próprio jogo. Confira se a chave reaparece e se a próxima coleta concede exatamente uma unidade."
 ],
 "271": [
  2,
  "Confira a passagem com o avatar",
  "Visto de cima, um corredor pode parecer largo mesmo quando o avatar esbarra ao virar. No Studio, monte uma curva com blocos ancorados e percorra o trecho em Play nos dois sentidos. Se a câmera esconder a saída, afaste uma parede por vez e marque a menor largura que permite enxergar a decisão seguinte."
 ],
 "272": [
  3,
  "Dois testes com o mesmo saldo",
  "Em Luau, atribuir uma tabela a outra variável mantém as duas ligadas aos mesmos dados. Se a primeira compra descontar moedas, a segunda pode começar com menos saldo. No Studio, crie duas tabelas independentes com dez moedas cada. Compre um item de três por cada caminho e confira se ambos terminam com sete."
 ],
 "273": [
  3,
  "Reconstrua a tela pelo saldo",
  "Uma animação interrompida deixa de mostrar o ganho, mas o servidor pode já ter registrado as moedas. No Studio, use um perfil de treino com vinte moedas e confirme um prêmio de cinco. Feche a interface antes do efeito e recrie o painel consultando o perfil. O visor deve abrir em vinte e cinco sem solicitar outro prêmio."
 ],
 "274": [
  4,
  "Mostre o que falta para agir",
  "Se a porta apenas piscar em vermelho, o jogador pode tentar abri-la várias vezes sem entender o requisito. No Studio, associe um cadeado fechado ao texto “Falta uma chave”. Depois da coleta, troque o ícone e mostre “Abrir porta”. Teste sem som e confira se o texto acompanha o estado da porta."
 ],
 "275": [
  3,
  "O que aconteceu depois da pausa?",
  "Parar diante da ponte pode indicar dúvida sobre o caminho ou espera pela plataforma. Durante um teste consentido no Studio, anote a posição da plataforma e a ação seguinte do jogador. Se ele avançar assim que ela encostar, observe outra travessia antes de concluir que falta uma seta."
 ],
 "276": [
  2,
  "Conte as oportunidades de falha",
  "Se duas pessoas alcançaram o portão e ambas ficaram presas, registrar dois casos em dez partidas esconde a gravidade naquele ponto. No Studio, marque a chegada ao portão e a passagem para a próxima sala. Compare quantas tentativas chegaram e quantas passaram, repetindo o percurso após a correção."
 ],
 "277": [
  2,
  "Revise quem autoriza o bônus",
  "Um botão de treino pode desaparecer enquanto a função que concede moedas continua ativa. No Studio, localize o trecho do servidor que altera o saldo e confira onde ele verifica a permissão. Use um perfil comum de teste numa cópia privada e simule o pedido pelo fluxo de treino. O saldo deve permanecer igual."
 ],
 "278": [
  3,
  "O pedido chegou antes da falha?",
  "Imagine que o armazenamento registrou a coleta, mas a confirmação se perdeu. Repetir a entrega pode conceder o mesmo prêmio duas vezes. No Studio, faça o armazenamento fictício guardar a coleta e omitir a primeira resposta. Com dois clientes, tente pegar o mesmo item único e confira se o servidor registra apenas um vencedor."
 ],
 "279": [
  3,
  "Piorou e ainda cabe no limite?",
  "Se o limite escolhido foi 25 ms, um p95 de 22 ms ainda deixa 3 ms de margem. A versão anterior, com 16 ms, deixava 9 ms. No Studio, repita o percurso e subtraia cada p95 do limite original. Uma margem negativa indica que a versão ultrapassou a meta."
 ],
 "280": [
  2,
  "Confira se a cópia é independente",
  "Em Luau, table.clone copia a tabela externa, mas uma tabela interna de itens continua compartilhada. No Studio, altere a quantidade de uma poção no perfil de teste e inspecione a reserva antes da migração. Se a quantidade também mudou ali, recrie as tabelas internas separadamente e repita o teste de isolamento."
 ],
 "281": [
  3,
  "Deixe um resultado para conferir",
  "Abrir a versão anterior pode parecer suficiente mesmo quando o perfil continua incompatível. No Studio, carregue uma cópia de treino com três itens conhecidos e siga o procedimento de recuperação. Acrescente ao manual onde conferir a versão no Output e quais itens devem aparecer na mochila depois de entrar novamente."
 ],
 "282": [
  2,
  "Escolha a hora da interrupção",
  "Interromper uma rodada antes ou depois da confirmação da recompensa exige verificações diferentes. No Studio, faça o servidor de teste registrar a confirmação no Output e atrase a apresentação do resultado. Feche o painel nesse intervalo e abra novamente. Inclua na demonstração o saldo anterior e o saldo recuperado para revelar qualquer duplicação."
 ],
 "283": [
  3,
  "Quem chega depois também abre?",
  "Se a chave pertence à equipe durante a rodada, alguém que chega depois da coleta pode ter direito à porta. Se o bônus vale só para os presentes, o resultado muda. No Studio, simule a coleta com um cliente e coloque o segundo na equipe depois. Anote qual resultado o pedido exige antes de implementar."
 ],
 "284": [
  2,
  "Siga a consulta até a porta",
  "Uma porta pode chamar uma função de permissão sem mencionar a chave diretamente. No Studio, use a busca em todos os scripts para localizar o campo individual. Depois procure quem chama cada função que lê esse campo. Marque separadamente a abertura decidida no servidor e o aviso visual, pois ambos dependem da mesma regra."
 ],
 "285": [
  3,
  "Quando false já é uma resposta",
  "Em Luau, o operador or usa a alternativa tanto para nil quanto para false. Se o padrão de uma preferência for verdadeiro, isso pode reativar uma opção desligada pelo jogador. No Studio, compare um perfil sem a preferência com outro que guarda false. Aplique o padrão somente quando o campo for nil."
 ],
 "286": [
  4,
  "Teste também a outra equipe",
  "Uma variável única para a partida pode abrir a porta para todos e ainda passar no teste de quem coletou a chave. No Studio, inicie dois clientes em equipes diferentes. Faça apenas a equipe azul coletar e tente abrir a porta com ambos. Reinicie a rodada e repita antes de qualquer coleta para conferir a expiração."
 ],
 "287": [
  3,
  "Separe coleta e entrada tardia",
  "Com oito integrantes, gravar a chave em cada ficha exige oito escritas na coleta. Um registro por equipe exige uma, embora as telas ainda precisem receber a mudança. No Studio, conte separadamente as escritas no servidor e os avisos enviados aos clientes. Depois adicione o nono integrante e registre o trabalho extra nas duas soluções."
 ],
 "288": [
  3,
  "Mostre a mesma porta duas vezes",
  "Se o coletor sempre abre a porta, filmar apenas esse jogador esconde a mudança. No Studio, use dois clientes da mesma equipe e mostre a tentativa do colega antes e depois da alteração, mantendo a câmera no mesmo lugar. Encerre com a rodada seguinte para mostrar quando o acesso termina. Oculte nomes nas capturas."
 ],
 "289": [
  3,
  "O que o relógio inclui",
  "O primeiro require de um ModuleScript executa seu corpo e guarda o retorno naquele ambiente. Um segundo require pode só consultar esse cache. Meça o primeiro intervalo com os.clock, guarde a função retornada e cronometre um lote de chamadas. Divida pelo número de chamadas para estimar o custo médio. Nenhum desses intervalos isola a compilação."
 ],
 "290": [
  2,
  "Onde termina a árvore",
  "Declare em modo --!strict um tipo Habilidade com nome string e filhos do tipo {Habilidade}. Uma lista vazia encerra o ramo. Insira um número entre os filhos e procure o diagnóstico no editor. Para comparar, use uma type function que combine dois tipos com types.unionof e confira se a união manual aceita os mesmos valores."
 ],
 "291": [
  3,
  "O lado fraco da entrada",
  "Use setmetatable em duas tabelas de cache. Com __mode igual a v, o valor pode ser coletado. Com k, a chave pode ser coletada. No segundo caso, use uma tabela como chave e true como valor. Enquanto uma variável ainda apontar para a tabela, essa referência forte mantém a chave viva."
 ],
 "292": [
  3,
  "Como ler um sinal isolado",
  "Um byte comporta oito bits. Combine 1 e 4 com bit32.bor e grave o resultado com buffer.writeu8 no deslocamento zero de um buffer de um byte. Recupere com buffer.readu8. bit32.band preserva apenas os bits comuns ao valor e à máscara. Com 2 retorna zero, com 4 retorna 4. Compare explicitamente com zero, pois zero é verdadeiro em Luau."
 ],
 "293": [
  4,
  "Qual operação vira a raiz",
  "Para entender 2 + 3 * 4, transforme cada número numa folha. Agrupe primeiro as multiplicações e use o produto como filho direito da soma. Avalie os filhos antes do pai para obter 14. Se obtiver 20, você agrupou a soma primeiro. Antes de avaliar, confira se todos os símbolos foram consumidos e se cada operador tem dois operandos."
 ],
 "294": [
  2,
  "Como comparar execução nativa",
  "No servidor, duplique o ModuleScript da regra e coloque a diretiva --!native no início de uma cópia. Carregue ambas antes de medir os lotes com os.clock. Alterne a ordem e confira os totais para a mesma entrada. A diretiva solicita geração nativa. Uma diferença de tempo sozinha não confirma qual caminho foi usado."
 ],
 "295": [
  2,
  "Cada sorteio avança um fluxo",
  "Random.new cria um gerador com estado próprio. Cada chamada a NextInteger avança esse estado, mesmo quando você descarta o resultado. Recrie os dois geradores com suas sementes originais antes da segunda rodada. Entre duas alturas, faça um sorteio extra apenas no gerador de árvores. Compare a sequência inteira de alturas para detectar dependências."
 ],
 "296": [
  4,
  "Duas amostras por célula",
  "Calcule altura com math.noise usando x e z divididos pela escala e uma terceira coordenada fixa. Para umidade, mude essa terceira coordenada para amostrar outra fatia do ruído. Classifique primeiro a água pela altura e depois a terra pela umidade. Se tudo parecer uniforme, inspecione as amostras. Coordenadas todas inteiras produzem zero."
 ],
 "297": [
  3,
  "Borda comum e células vizinhas",
  "Multiplique o índice da região por 16 e some a coluna local. Assim, a coluna 0 da segunda região corresponde a 16 no mundo. As células 15 e 16 são vizinhas e podem ter alturas diferentes. Compare cada uma com math.noise na sua posição global. Exija igualdade entre regiões apenas quando ambas calcularem o mesmo vértice."
 ],
 "298": [
  2,
  "Duas buscas para validar a porta",
  "Monte uma fila com a entrada e marque cada sala ao inseri-la para evitar ciclos. Na primeira busca, ignore a ligação da porta trancada. A chave precisa aparecer entre as visitadas e a saída deve ficar de fora. Limpe as marcas e repita com a porta aberta. Agora a saída deve aparecer. Um atalho pode quebrar a primeira condição."
 ],
 "299": [
  2,
  "Densidade e alcance medem coisas diferentes",
  "Conte uma vez cada célula ocupada e divida pelo total de células da grade. Para medir alcance, parta da entrada e visite apenas vizinhos transitáveis ainda sem marca. Duas grades com igual ocupação podem divergir porque um único obstáculo fecha um corredor. Registre semente, densidade e presença da saída entre as visitadas antes de limpar a grade."
 ],
 "300": [
  2,
  "Como reconhecer o mesmo baú",
  "Forme o ID com coordenadas da sala e posição fixa do baú dentro dela. A ordem de criação pode mudar quando regiões carregam em outra sequência. Guarde os IDs abertos como chaves de uma tabela. Ao reconstruir, confira versão e semente antes de consultar esse conjunto. Bloqueie a recompensa no servidor mesmo se o modelo ainda parecer fechado."
 ],
 "301": [
  3,
  "Empate e margem de troca",
  "Um desempate resolve valores iguais. Se o ataque alternar entre 49 e 51 enquanto a fuga vale 50, a escolha ainda oscila. Guarde a ação atual e só permita a troca quando a concorrente superar sua pontuação por uma margem definida, por exemplo três pontos. Essa dependência da decisão anterior se chama histerese."
 ],
 "302": [
  2,
  "Por que um golpe antigo ainda dispara",
  "Um golpe agendado com task.delay pode executar depois da troca de fase. Guarde a thread retornada e cancele a espera pendente com task.cancel ao sair. Incremente também um contador de fase. Antes de aplicar dano, compare o contador capturado na preparação com o atual. A reação compartilhada de interrupção pode usar a mesma invalidação."
 ],
 "303": [
  2,
  "Como o custo se espalha",
  "Com passos de custo unitário, coloque a saída numa fila e atribua zero a ela. Retire a primeira célula e acrescente ao fim cada vizinha livre ainda sem custo, atribuindo o custo atual mais um. A fila visita distâncias crescentes. Uma célula sem custo ao final é inalcançável. Reserve cada destino escolhido para evitar duas ocupações simultâneas."
 ],
 "304": [
  2,
  "O ID liga os componentes",
  "Use o mesmo ID como chave nos mapas de posição e velocidade. Percorra posições com pairs e procure a velocidade pela chave. Quando existir, some velocidade multiplicada pelo tempo em segundos. Atribua nil à velocidade para retirar o componente. table.remove deslocaria índices posteriores numa lista e poderia associar um agente à velocidade de outro."
 ],
 "305": [
  2,
  "Tempo que sobra na troca de ritmo",
  "No servidor, use a distância ao personagem mais próximo para decidir a frequência compartilhada. A câmera pertence ao cliente. Acumule os segundos recebidos em RunService.Heartbeat por agente. Ao atualizar, multiplique a velocidade pelo intervalo acumulado e zere o contador. Se o agente ficar próximo antes do prazo, consuma também o tempo pendente para evitar perda de deslocamento."
 ],
 "306": [
  3,
  "Quanto custa cada atualização",
  "Marque o início e o fim da atualização dos agentes com debug.profilebegin e debug.profileend. Localize a faixa no MicroProfiler e compare os picos com a duração total dos quadros. Use a mesma janela de observação para contar chegadas únicas por ID. Uma versão que deixa agentes parados pode gastar menos simplesmente porque processa menos movimento."
 ],
 "307": [
  3,
  "Retire a componente normal",
  "Use Workspace:Raycast para baixo e confira se houve contato antes de ler RaycastResult.Normal. O produto da direção com a normal por Vector3:Dot mede quanto do avanço aponta para fora ou para dentro do piso. Multiplique a normal por esse escalar e subtraia da direção. Só use Unit se a Magnitude restante superar uma pequena tolerância."
 ],
 "308": [
  2,
  "O que significa a distância entre marcas",
  "Num LocalScript, mantenha uma marca visual prevista e outra com a última posição confirmada. Use task.delay para adiar a apresentação de uma cópia da confirmação. A 10 studs por segundo, 0,2 segundo de atraso representa cerca de 2 studs de separação em movimento uniforme. Compare posições da mesma sequência para distinguir atraso de previsão incorreta."
 ],
 "309": [
  2,
  "Índice físico e ordem temporal",
  "Guarde o número da última sequência e a quantidade válida, limitada a quatro. Subtraia a quantidade da última sequência e some um para achar a mais antiga. Percorra os números em ordem crescente e aplique o cálculo do índice a cada leitura. Depois da quinta gravação, os índices lidos serão 2, 3, 4 e 1."
 ],
 "310": [
  2,
  "Duas posições após a correção",
  "Recomece na posição confirmada e aplique uma vez cada comando posterior em ordem de sequência. Guarde esse resultado como base da próxima simulação. Calcule a diferença entre a posição desenhada antes da correção e a nova base. Reduza apenas essa diferença com Vector3:Lerp em direção a Vector3.zero. Assim a imagem converge sem reaplicar movimento."
 ],
 "311": [
  3,
  "Quais instantes podem ser consultados",
  "Registre cada amostra com Workspace:GetServerTimeNow no servidor. Calcule a idade na mesma escala e converta 150 ms para 0,15 segundo. Rejeite instantes futuros ou anteriores ao limite antes de buscar as amostras vizinhas. Usar automaticamente a amostra mais antiga para um pedido de 220 ms avaliaria outra posição e poderia mudar o resultado junto à cobertura."
 ],
 "312": [
  3,
  "Meça a correção no mesmo instante",
  "Para cada confirmação numerada, registre a posição visual anterior e a posição reconstruída após reaplicar comandos pendentes. Calcule a Magnitude da diferença antes de suavizar. Guarde o maior valor por cliente e compare a posição final após a última confirmação. Clientes podem observar instantes diferentes, então a distância entre suas telas não mede diretamente uma correção."
 ],
 "313": [
  2,
  "Qual porta entra na prévia",
  "Crie três objetos Part em Workspace e marque dois com o atributo booleano Porta. Renomeie um dos marcados. Percorra Workspace:GetDescendants e filtre por IsA de BasePart, GetAttribute de Porta igual a true e Name igual a Part. Só o marcado sem renomeação deve aparecer. GetFullName ajuda a localizar a pasta sem alterar a peça."
 ],
 "314": [
  2,
  "Reconstrua a lista ao mudar a seleção",
  "No plugin local em modo de edição, obtenha Selection com game:GetService. Crie uma rotina que limpe as linhas, consulte Selection:Get() e exiba GetFullName apenas de objetos que passam em IsA de BasePart. Conecte essa rotina a Selection.SelectionChanged e chame uma vez ao iniciar. Um Model selecionado sozinho não seleciona automaticamente cada peça descendente."
 ],
 "315": [
  3,
  "Quem controla o estado do botão",
  "Crie a janela uma vez com plugin:CreateDockWidgetPluginGuiAsync e um identificador estável. No evento Click do PluginToolbarButton, inverta Enabled da janela existente. Observe Enabled com GetPropertyChangedSignal e passe seu valor a SetActive do botão, inclusive na inicialização. Assim o fechamento pelo canto também atualiza o indicador e o próximo clique reabre a mesma janela."
 ],
 "316": [
  2,
  "Quando começar a renomear",
  "Prepare a lista de nomes antes de chamar ChangeHistoryService:TryBeginRecording no plugin. Se não receber um identificador, saia sem editar. Com o identificador válido, renomeie as três peças dentro de uma única gravação. Finalize com FinishRecording usando o mesmo identificador e Enum.FinishRecordingOperation.Commit. Gravar cada peça separadamente exigiria três comandos de desfazer."
 ],
 "317": [
  2,
  "O caminho é uma legenda",
  "Guarde em cada aviso a própria Instance que falhou e use GetFullName apenas para exibir o caminho. Até irmãos podem ter nomes iguais. Ao clicar, confira com IsDescendantOf se a peça continua em Workspace e reavalie a regra. Se ainda falhar, passe a Selection:Set uma lista contendo essa instância. Caso contrário, retire o aviso."
 ],
 "318": [
  2,
  "Como interromper a inspeção",
  "Separe a varredura da aplicação das mudanças. Enquanto examina peças, acumule apenas propostas. Conecte plugin.Unloading a uma rotina que invalide a varredura e chame Disconnect nas conexões guardadas. Ao retomar depois de uma pausa, confira se a tarefa ainda é válida antes de publicar avisos. Ao reabrir, consulte Selection:Get() novamente para evitar alvos antigos."
 ],
 "319": [
  3,
  "Por que a cor antiga permanece",
  "Quando você atribui um Color3 a BackgroundColor3, o botão recebe o valor daquele instante. Alterar a tabela depois não dispara uma nova atribuição. Crie uma função que receba o tema e aplique a cor aos dois botões e à aba. Execute novamente após a troca e compare cada propriedade com o novo token."
 ],
 "320": [
  4,
  "Bloqueie a segunda ativação",
  "Trate seleção e disponibilidade separadamente. Um botão selecionado ainda pode estar ocupado. Centralize a ação em GuiButton.Activated e consulte o estado antes de chamar a função recebida. Marque ocupado antes de qualquer espera e ajuste Interactable. Ao terminar, inclusive em caso de erro, recalcule a disponibilidade. Duas ativações próximas devem iniciar apenas uma operação."
 ],
 "321": [
  3,
  "Qual linha sobrevive à remoção",
  "Comece com IDs A, B e C. Na versão manual, guarde as linhas por ID, destrua B e ajuste LayoutOrder de C. Se React Lua já estiver no projeto, monte a tabela de filhos de React.createElement usando os IDs como chaves. Ao retirar B, C continua com a mesma chave. Usar a posição poderia transferir o estado de B para C."
 ],
 "322": [
  3,
  "Fechar e desmontar são operações distintas",
  "Definir Visible como false só oculta o painel. Uma conexão com um evento externo continua recebendo sinais. Guarde o retorno de Connect e chame Disconnect ao desmontar. Em React Lua, retorne essa limpeza de React.useEffect. Conte respostas no início do ouvinte, pois vários ouvintes podem escrever o mesmo texto e esconder a duplicação."
 ],
 "323": [
  2,
  "Foco pertence ao botão",
  "No cliente, leia GuiService.SelectedObject e guarde a referência do botão junto com o ID do item. Altere o Text do preço na linha afetada e use LayoutOrder para reordenar as linhas existentes. Compare a referência selecionada antes e depois. Se o ID continua correto mas o foco desaparece, investigue se a linha foi destruída e recriada."
 ],
 "324": [
  3,
  "Como uma tradução empurra o próximo botão",
  "Fixe a largura do TextButton, habilite TextWrapped e use AutomaticSize no eixo Y. Organize os controles com UIListLayout para que o crescimento do primeiro desloque o seguinte. Compare AbsoluteContentSize.Y do layout com a altura disponível. Se faltar espaço, permita rolagem vertical em um ScrollingFrame com AutomaticCanvasSize no eixo Y e tente alcançar a última ação."
 ],
 "325": [
  2,
  "O que muda quando o jogador volta",
  "Modele um perfil fictício com três campos distintos. Um booleano indica o passe, um contador registra cargas e um instante marca o fim do período. Ao simular nova entrada, recalcule o acesso comparando o relógio fictício ao vencimento. Consumir uma carga reduz apenas o contador. Reconectar não deve repor cargas nem reiniciar a duração."
 ],
 "326": [
  3,
  "Em que momento o saldo muda",
  "Guarde a oferta selecionada separada do perfil fictício. Abrir preenche o painel com preço, quantidade e duração. Voltar apenas limpa a seleção e devolve o foco ao controle anterior. Concentre a alteração do saldo na confirmação válida. Compare saldo e inventário antes de abrir e depois de cancelar para localizar qualquer alteração antecipada."
 ],
 "327": [
  2,
  "Uma resposta vale para qual oferta",
  "Use uma tabela de respostas fictícias por tipo de oferta. Só habilite a ação quando a resposta daquela modalidade for explicitamente permitida. Em Luau, até a string restrita é verdadeira numa condição simples. Compare o valor exato também na confirmação simulada. Troque a resposta para indisponível com a tela aberta e preserve o acesso aos itens básicos."
 ],
 "328": [
  2,
  "Uma concessão por compra",
  "No simulador, dois recibos podem ter o mesmo ProductId e PurchaseId diferentes. Use PurchaseId como chave para reconhecer repetições. Prepare uma cópia do saldo e do conjunto de IDs, aplique a concessão e substitua o registro inteiro antes de confirmar. Se salvar só o saldo, uma repetição paga de novo. Se salvar só o ID, a recuperação pula o pagamento."
 ],
 "329": [
  3,
  "Qual etapa ficou pendente",
  "Separe o direito pendente do benefício já registrado. Ao reabrir o perfil fictício, procure o PurchaseId no conjunto de concessões aplicadas. Se estiver pendente, registre o efeito e a marca juntos. Se já estiver aplicado, reconstrua a tela a partir da quantidade guardada. Somar uma unidade ao redesenhar transforma cada reconexão em nova entrega."
 ],
 "330": [
  3,
  "Onde a progressão para",
  "Registre o instante e o saldo ao chegar a cada obstáculo nas duas partidas. Subtraia os tempos de chegada consecutivos para comparar trechos. Se a rota básica para numa porta, compare o preço com a soma disponível antes dela e procure fontes renováveis. Registre uma rota bloqueada separadamente de uma partida concluída devagar."
 ],
 "331": [
  2,
  "O ponto que deve ficar imóvel",
  "Numa Part de quatro studs de largura, a borda esquerda fica dois studs à esquerda do centro no eixo local X. Desloque PivotOffset até ali e leia GetPivot antes de girar. Aplique a rotação local com PivotTo em torno desse pivô. O centro descreve um arco enquanto a posição do pivô permanece constante."
 ],
 "332": [
  2,
  "Como separar escala de orientação",
  "Use uma porta de Parts com uma marca na frente e outra na dobradiça. Compare as dimensões retornadas por Model:GetBoundingBox e a direção LookVector do pivô em relação ao batente antes e depois da cópia. Dimensões iguais com a marca voltada para trás indicam rotação incorreta. Se tiver um rig próprio, compare também as poses."
 ],
 "333": [
  2,
  "Forma do padrão e brilho",
  "Comece com duas Parts sob a mesma luz e compare materiais nativos. Essa troca pode alterar várias propriedades juntas. Para isolar rugosidade numa MeshPart própria com SurfaceAppearance, mantenha ColorMap e NormalMap e varie apenas RoughnessMap. Áreas mais ásperas espalham o reflexo. Se o quadriculado já aparece esticado de frente, investigue o mapeamento UV."
 ],
 "334": [
  2,
  "Por que a coluna próxima se desloca mais",
  "Num LocalScript, fixe Workspace.CurrentCamera com CameraType igual a Enum.CameraType.Scriptable. Use WorldToViewportPoint para registrar a posição projetada do centro de cada coluna. Alterar FieldOfView muda a escala da imagem. Deslocar a câmera de lado sem girar produz maior deslocamento aparente na coluna próxima. Estar dentro da tela não garante visibilidade através de uma parede."
 ],
 "335": [
  3,
  "Emissão contínua e rajada",
  "ParticleEmitter.Rate controla a emissão contínua por segundo. Se a explosão nasce de uma chamada a Emit, reduza a quantidade passada nessa chamada. Mantenha Speed e Lifetime iguais nas duas versões para preservar o alcance aproximado. Observe se a borda do efeito ainda comunica a área atingida quando há menos partículas para desenhá-la."
 ],
 "336": [
  3,
  "Como separar dois custos de desenho",
  "Monte uma cena de referência e duas variações. Na primeira, aumente só os triângulos. Na segunda, sobreponha superfícies translúcidas na mesma área da tela. Cada camada pode exigir novo processamento dos mesmos pixels. Compare os tempos de quadro de cada variação com a referência no MicroProfiler, mantendo câmera, iluminação, resolução e dispositivo constantes."
 ]
}
function teach(number,step,content){
 const [at,heading,explanation]=teachingNotes[number]
 if(at!==step+1)return content
 const text=escapeLuau(explanation).replace(/`([^`]+)`/g,'<code>$1</code>')
 const note='<section class="teacher"><h2>'+escapeLuau(heading)+'</h2><p>'+text+'</p></section>'
 const boundary=content.search(/<details|<div class="record"|<fieldset/)
 return boundary<0?content+note:content.slice(0,boundary)+note+content.slice(boundary)
}
function renderFive(k=step5,moving=false){
 const number=activeLesson+1,parts=phaseTwo[number]||enrich24(number,guided(activeLesson)),lessonName=nameOf(activeLesson)
 step5=k>=0&&k<4&&Number.isInteger(k)?k:0
 try{localStorage.setItem('campus.step'+number,step5)}catch{}
 const [label,title,lessonBody,tip,help]=parts[step5]
 const delivery=step5===3&&number%6===0
 const extension=delivery?'<details><summary>Agora tente sem roteiro</summary>'+para(independent[mid(activeLesson)])+para('Guarde uma primeira tentativa antes de consultar as pistas. Reproduza o caso depois de reiniciar e explique o que mudou.')+'</details>':''
 const phaseLink=delivery&&number<=288&&number%24===0?'<a class="phaseChallenge" href="#/desafio/'+(number/24)+'">Desafio da fase · '+missions[number/24-1][0]+' →</a>':''
 const more=step5===3?projectOrder.filter(i=>requirements[i].includes(number)&&!missing(i).length).map(i=>'<a class="phaseChallenge" href="#/projeto/'+(i+1)+'">Projeto · '+games[i][0]+' →</a>').join(''):''
 const gradAction=number>=265&&number<=288&&step5===3?'<a class="phaseChallenge" href="#/graduacao">Projeto de graduação · Meu jogo →</a>':''
 const body=teach(number,step5,lessonBody)+extension+phaseLink+more+gradAction+(phaseTwo[number]&&number%6===0&&step5===3?logbook(number):''),yes=done.has(activeLesson),pos=step5+1
 app.innerHTML='<div id="rail5"><button class="mobile5" aria-controls="fiveMenu" aria-expanded="false" data-click="this15">'+lessonName+' <small>Etapa '+pos+'/4 ▾</small></button><div class="desk5"><div class="label5">Aula '+pad(number)+'</div><p class="lessonname">'+lessonName+'</p><div class="progress5"><span>Etapa atual</span><span>'+pos+' de 4</span></div></div><div class="bar5" aria-hidden="true"><div style="width:'+pos*25+'%"></div></div><div id="fiveMenu" class="steps5" role="navigation" aria-label="Etapas da aula">'+parts.map((part,i)=>'<button '+(i===step5?'aria-current="step"':'')+' data-click="step" data-step="'+i+'"><span>'+(i+1)+'</span>'+part[0]+'</button>').join('')+'</div><div class="module5"><a href="#/f/'+(mods[mid(activeLesson)].f+1)+'">← '+modCode(mid(activeLesson))+'</a><small>'+count(mid(activeLesson))+' de 6 aulas concluídas · '+pct(6-count(mid(activeLesson)),6)+' restante</small></div></div>'+
 '<article id="text5" aria-keyshortcuts="ArrowLeft ArrowRight" aria-labelledby="title5">'+(step5===0?(number>=50?'<img class="art" alt="" src="'+modulePictures[mid(activeLesson)-8]+'"><p class="mission">Projeto · '+escapeLuau(modTasks[mid(activeLesson)].name)+'</p>':($('art'+number)?.innerHTML||'')):'')+'<div class="chapterTitle"><div class="label5">Etapa '+pos+' de 4 &nbsp; / &nbsp; '+label+'</div><button id="focusMode5" class="quietToggle" data-click="mode16" title="Ocultar imagem e navegação"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M8 12h8"/></svg><span><span class="long5">Modo </span>foco</span></button></div><h1 id="title5" tabindex="-1"><span class="vh5">Aula '+number+', '+lessonName+'. Etapa '+pos+' de 4. </span>'+title+'</h1><div class="reading5">'+body+'<details><summary>'+tip+'</summary>'+help+'</details></div><div class="foot5">'+(step5?'<button class="prev5" data-click="renderFive17">← Etapa anterior</button>':'')+(step5<3?'<button class="btn" data-click="renderFive18"><span class="vh5">Próximo passo, </span>'+parts[step5+1][0]+' '+ic('arrow')+'</button>':(yes?'<button class="prev5" data-click="complete19">✓ Concluída · desfazer</button>':'<button class="btn" data-click="complete20">Concluir aula '+ic('tick')+'</button>'))+'</div>'+lessonPager(activeLesson)+'</article>'
 if(moving){window.scrollTo(0,0);focus5()}
}

const games=[
 [
  "Flecha de plasma",
  "Jogo completo",
  "120,135,179",
  "Domine o skillshot. Acerte um rival em movimento com um disparo que leva tempo para chegar. Dê ao adversário a chance de desviar.",
  [
   "Parede bloqueia o disparo",
   "Um alvo que sai da rota escapa",
   "Pedido repetido não gasta outra carga"
  ],
  "Adicione uma habilidade que atravessa um alvo e para no segundo. Demonstre que várias partes do mesmo avatar contam uma vez.",
  "",
  "Arena",
  "O servidor deve determinar o acerto mesmo quando o alvo muda de direção durante o voo."
 ],
 [
  "Linha de visão",
  "Jogo completo",
  "116,135,155,177",
  "Construa um estande em primeira pessoa com alvos, cobertura, munição e recarga. Compare o que a câmera enxerga com o que a ferramenta alcança. O pente comporta seis disparos.",
  [
   "A cobertura bloqueia mesmo com a câmera livre",
   "O sétimo disparo sem recarga falha",
   "Renascer cancela a recarga antiga"
  ],
  "Crie placas móveis que valem pontos durante uma janela curta. Explique como o servidor resolve um disparo no instante em que a janela fecha.",
  "",
  "FPS",
  "Dois clientes devem concordar sobre um impacto quando só a câmera do atirador ultrapassa a cobertura."
 ],
 [
  "Volta perfeita",
  "Jogo completo",
  "104,111,114,126",
  "Construa um kart e uma pista com curvas, parciais e reinício. A passagem pela chegada só vale após completar o percurso.",
  [
   "Quatro rodas cruzando não quadruplicam a parcial",
   "Um atalho não completa a volta",
   "Dois pilotos mantêm tempos independentes"
  ],
  "Crie uma prova contra seu próprio fantasma. A reprodução deve manter o ritmo em duas taxas de quadros sem interferir na corrida.",
  "",
  "Corrida"
 ],
 [
  "Expresso entre mundos",
  "Sistema",
  "198,209,210",
  "Leve dados entre places. Escolha uma pista no lobby e apareça em outro place da mesma experiência. Leve o nome da pista e preserve as moedas mesmo se a viagem falhar.",
  [
   "Entrar direto escolhe a pista padrão",
   "O destino ignora saldo recebido no pacote",
   "Falhar libera nova tentativa sem duplicar prêmio"
  ],
  "Transporte uma dupla. Uma pessoa chega e outra fica no lobby. Recupere a vaga sem criar uma segunda partida nem conceder a recompensa duas vezes.",
  "",
  "Sistemas",
  "Use dois Places publicados da mesma experiência. A viagem deve funcionar no cliente Roblox e nenhuma moeda pode depender da chegada ao destino."
 ],
 [
  "Vale das torres",
  "Jogo completo",
  "65,117,186",
  "Tower defense. Defenda um portal com torres que escolhem alvos e gastam energia. Priorize quem avançou mais no trajeto.",
  [
   "Uma célula comporta uma torre",
   "Uma derrota encerra a onda",
   "A seleção respeita o progresso"
  ],
  "Adicione uma bifurcação em que o caminho mais curto é o mais lento.",
  "",
  "Estratégia",
  "A decisão de alvo deve ser determinística para duas unidades com o mesmo progresso."
 ],
 [
  "Coração de pedra",
  "Jogo completo",
  "179,183,192",
  "Derrote um chefe em duas fases com uma equipe e distribua recompensas.",
  [
   "Colunas bloqueiam a visão",
   "O golpe antigo perde efeito",
   "A repetição preserva o saldo"
  ],
  "Faça dois chefes compartilharem uma barra de energia e lidarem com a saída de um aliado.",
  "",
  "RPG",
  "Cada membro elegível recebe uma única recompensa, inclusive se o chefe trocar de fase durante o último golpe."
 ],
 [
  "Gol de ouro",
  "Jogo completo",
  "99,110,125",
  "Monte uma partida curta de futebol com chute carregado e placar.",
  [
   "Bola por fora não pontua",
   "Um lance vale um gol",
   "O apito encerra o placar"
  ],
  "Adicione passes que estimam a posição futura do companheiro.",
  "",
  "Esporte"
 ],
 [
  "Salto nas nuvens",
  "Jogo completo",
  "36,106,156",
  "Crie um obby com plataformas móveis e pontos de retorno.",
  [
   "Quedas preservam o último marco",
   "Reiniciar não cria ouvintes extras",
   "As duas rotas chegam ao fim"
  ],
  "Crie um trecho com gravidade simulada só para o obstáculo, sem alterar o restante do mapa.",
  "",
  "Plataforma",
  "O retorno de um jogador não pode deslocar o outro em uma plataforma compartilhada."
 ],
 [
  "Estação das sementes",
  "Mecânica",
  "44,86,202",
  "Plante, espere e colha em terrenos persistentes.",
  [
   "Planta imatura não rende fruto",
   "Mochila cheia preserva a planta",
   "Reentrar mantém o estágio"
  ],
  "Inclua uma estação que altera a velocidade sem apagar o crescimento anterior.",
  "",
  "Simulação",
  "A colheita deve considerar tempo fora do jogo e duas tentativas concorrentes na mesma planta."
 ],
 [
  "Fábrica em cadeia",
  "Sistema",
  "58,89,191",
  "Construa um tycoon com esteiras e gargalos.",
  [
   "Fila respeita o limite",
   "Repetir a venda não paga duas vezes",
   "A melhoria reduz a fila"
  ],
  "Ligue duas fábricas a uma única doca com atendimento justo.",
  "",
  "Simulação",
  "Limite o estoque intermediário a cinco itens sem perder materiais quando a esteira parar."
 ],
 [
  "Luzes apagadas",
  "Jogo completo",
  "116,166,181",
  "Crie suspense com som espacial, cobertura e um guardião.",
  [
   "A parede bloqueia visão",
   "O sinal funciona sem áudio",
   "A busca expira"
  ],
  "Faça dois guardiões compartilharem um alerta sem conhecer a posição atual do jogador escondido.",
  "",
  "Aventura",
  "O guardião não pode reagir a posições que ainda não percebeu. A partida precisa ser jogável sem áudio."
 ],
 [
  "Disfarce perfeito",
  "Jogo completo",
  "124,146,150",
  "Monte uma rodada de esconde-esconde com objetos de cenário.",
  [
   "Somente modelos permitidos aparecem",
   "Revelar exige linha de visão",
   "Reinício limpa o disfarce"
  ],
  "Crie uma troca de papel no meio da partida sem perder a pontuação.",
  "",
  "Arena",
  "Um cliente não pode escolher um objeto fora da lista da rodada nem revelar um adversário através de uma parede."
 ],
 [
  "Rotas do vento",
  "Mecânica",
  "100,104,111",
  "Pilote um barco entre ilhas usando vento e orientação.",
  [
   "Mudança de rumo altera o avanço",
   "Entrega no porto errado falha",
   "O retorno não duplica moedas"
  ],
  "Introduza correnteza lateral em uma região e desenhe o rumo de compensação.",
  "",
  "Aventura"
 ],
 [
  "Minas profundas",
  "Mecânica",
  "64,119,250",
  "Escave uma caverna de blocos sem percorrer o mapa inteiro por golpe.",
  [
   "Um golpe remove uma célula",
   "Células vazias não dão minério",
   "Limites da grade não geram erro"
  ],
  "Gere túneis por região e preserve blocos removidos ao voltar.",
  "",
  "Aventura"
 ],
 [
  "Plantão na cidade",
  "Sistema",
  "91,136,192",
  "Coordene uma central de resgate em uma cidade de roleplay.",
  [
   "Não há duas reservas",
   "Saída libera o chamado",
   "Pagamento exige retorno"
  ],
  "Crie atendimento conjunto de duas equipes com papéis diferentes.",
  "",
  "Simulação",
  "Dois socorristas podem disputar a mesma ocorrência. Uma desistência não pode gerar pagamento."
 ],
 [
  "Ilha das marés",
  "Jogo completo",
  "44,189,203",
  "Sobreviva coletando madeira e construindo abrigo antes da maré.",
  [
   "Receita incompleta preserva estoque",
   "A maré muda por prazo",
   "Retomar não duplica abrigo"
  ],
  "Permita doações simultâneas à construção de uma ponte.",
  "",
  "Aventura",
  "A reconstrução de uma sessão deve preservar a próxima maré e os materiais já gastos."
 ],
 [
  "Câmara dos espelhos",
  "Mecânica",
  "102,116,120",
  "Abra uma câmara redirecionando luz por espelhos móveis.",
  [
   "Dois espelhos opostos não travam",
   "Paredes interrompem o raio",
   "Mover o espelho fecha a saída"
  ],
  "Crie um divisor de luz com orçamento compartilhado entre dois feixes.",
  "",
  "Estratégia"
 ],
 [
  "Fronteiras de cristal",
  "Jogo completo",
  "65,184,220",
  "Comande unidades em um mapa com custos de terreno.",
  [
   "O menor custo vence",
   "Unidades não ocupam a mesma casa",
   "Destino isolado não trava"
  ],
  "Crie uma formação de cinco unidades que atravessa um corredor estreito.",
  "",
  "Estratégia"
 ],
 [
  "Duelo elemental",
  "Mecânica",
  "176,178,180",
  "Implemente combos com preparação, defesa e recuperação.",
  [
   "Ataque fora da janela reinicia o combo",
   "Defesa de costas falha",
   "Morte cancela o impacto"
  ],
  "Crie uma esquiva perfeita que devolve energia uma única vez.",
  "",
  "Arena",
  "A janela de defesa deve durar o mesmo tempo a 30 e a 60 FPS."
 ],
 [
  "Companheiros alados",
  "Mecânica",
  "187,201,305",
  "Equipe criaturas que seguem o avatar e evoluem sem duplicação.",
  [
   "Um ID não ocupa duas vagas",
   "Evolução é individual",
   "A distância não altera o bônus"
  ],
  "Inclua uma fusão que consome dois exemplares e tolera repetição do pedido.",
  "",
  "RPG"
 ],
 [
  "Cozinha em equipe",
  "Jogo completo",
  "58,89,130",
  "Entregue receitas em dupla com prazo e bancadas compartilhadas.",
  [
   "Prato incompleto é recusado",
   "Prazo expirado não paga",
   "Uma entrega gera um ponto"
  ],
  "Crie uma receita com duas estações e um ingrediente substituto.",
  "",
  "Cooperação"
 ],
 [
  "Descida gelada",
  "Mecânica",
  "102,108,114",
  "Desça uma montanha com prancha, curvas e impulso.",
  [
   "Sem aderência no ar",
   "Plano reduz velocidade",
   "Fim da pista encerra a medição"
  ],
  "Adicione gelo e neve com atritos diferentes no mesmo percurso.",
  "",
  "Corrida"
 ],
 [
  "Cesta no limite",
  "Mecânica",
  "110,119,143",
  "Lance uma bola em arco. Só vale cesta quando a bola atravessa o aro de cima para baixo.",
  [
   "Subir pelo aro não pontua",
   "Queda por fora falha",
   "Uma tentativa vale uma cesta"
  ],
  "Crie um aro móvel e estime sua posição no instante da chegada.",
  "",
  "Esporte"
 ],
 [
  "Último trem",
  "Sistema",
  "93,206,209",
  "Coordene embarque, viagem entre cenários e chegada de um grupo.",
  [
   "Não há dois ocupantes por assento",
   "Atrasados aguardam o próximo trem",
   "Retorno não recria viagem"
  ],
  "Aceite passageiros em duas estações e reconcilie o manifesto no destino.",
  "",
  "Cooperação",
  "Um trem tem quatro vagas e passageiros de dois servidores podem solicitar a última ao mesmo tempo."
 ],
 [
  "Rádio da base",
  "Projeto curto",
  "1,2,3",
  "Construa uma torre Norte e outra Sul na base. Ao iniciar, cada uma deve enviar um alerta diferente à Saída.",
  [
   "As duas torres aparecem na Saída",
   "Cada alerta identifica sua origem",
   "Alterar o Sul preserva o Norte"
  ],
  "Acrescente uma estação de resgate sem mexer nas duas primeiras.",
  "Você reconheceria a torre de origem se os avisos aparecessem na ordem inversa?",
  "Projeto curto"
 ],
 [
  "Ponte de vidro",
  "Projeto curto",
  "4,5",
  "Ligue duas ilhas por duas pontes. Só a invisível deve sustentar o avatar.",
  [
   "A invisível sustenta o avatar",
   "A visível deixa cair",
   "As ilhas continuam sólidas"
  ],
  "Inverta os caminhos mudando só os valores dos dois Scripts.",
  "O que seus olhos veem e o que sustenta o avatar são a mesma coisa?",
  "Projeto curto"
 ],
 [
  "Bilheteria lunar",
  "Projeto curto",
  "7,8,9,10,11",
  "Venda duas passagens com saldo inicial de 50 moedas. Mostre destino, total e troco na Saída.",
  [
   "Duas vagas de 12 deixam 26",
   "O recibo identifica o destino",
   "Uma mudança de tarifa atualiza tudo"
  ],
  "Crie uma tarifa de ida e volta com desconto fixo por compra.",
  "Que valores do recibo dependem do preço?",
  "Projeto curto"
 ],
 [
  "Clube da meia-noite",
  "Projeto curto",
  "13,14,15,16,17,18",
  "Simule uma portaria que aceita senha correta ou convite. Uma pessoa bloqueada nunca entra.",
  [
   "Convite sozinho libera",
   "Senha vazia sozinha falha",
   "Bloqueio vence o convite"
  ],
  "Crie uma noite em que só entra quem tem convite e senha.",
  "Qual regra vence quando alguém tem convite e está bloqueado?",
  "Projeto curto"
 ],
 [
  "Alarme do museu",
  "Projeto curto",
  "19,20,21,22,23,24",
  "Faça uma placa disparar um único alarme ao primeiro visitante da sala.",
  [
   "Uma peça solta é ignorada",
   "Dois pés geram um alerta",
   "Reiniciar permite disparar de novo"
  ],
  "Transforme o alerta em uma passagem que abre uma única vez.",
  "Quantas partes de um único visitante podem tocar a placa?",
  "Projeto curto"
 ],
 [
  "Duelo de escudos",
  "Projeto curto",
  "25,26,27,28,29,30",
  "Simule um golpe de força 8 contra um alvo com 20 de vida. Cada ponto de defesa absorve um ponto de dano.",
  [
   "Com defesa 3, restam 15 de vida",
   "Defesa 12 mantém 20",
   "Com vida inicial 2 e defesa 3, restam zero"
  ],
  "Adicione um golpe crítico e escolha em que momento dobrar o ataque.",
  "O que deveria acontecer quando a defesa supera o ataque?",
  "Projeto curto"
 ],
 [
  "Pista que derrete",
  "Projeto curto",
  "31,32,35,36",
  "Crie uma travessia com três pisos que desaparecem em sequência e depois voltam.",
  [
   "A ordem é 1, 2, 3",
   "O piso oculto deixa cair",
   "A pista volta a sustentar"
  ],
  "Faça a pista voltar na ordem inversa e ajuste o intervalo para outra dificuldade.",
  "Quanto tempo separa a queda de um piso da queda do próximo?",
  "Projeto curto"
 ],
 [
  "Oficina de tochas",
  "Projeto curto",
  "37,42,44,45,46,48",
  "Dê duas madeiras e um carvão a cada jogador. Essa é a receita de uma tocha. Tente fabricar duas vezes com a primeira mochila.",
  [
   "Uma receita gera uma tocha",
   "A segunda mochila não muda",
   "Uma recusa não consome nada"
  ],
  "Adicione uma receita de fogueira que disputa a mesma madeira.",
  "Mochilas com o mesmo conteúdo são necessariamente a mesma mochila?",
  "Projeto curto"
 ],
 [
  "Resgate no túnel",
  "Projeto curto",
  "58,62,64,65,66",
  "Encontre a saída D a partir de A. Os túneis ligam A e B, B e C, C e A, C e D nos dois sentidos.",
  [
   "A saída fica a dois passos",
   "O ciclo termina",
   "Sem ligação aparece um aviso"
  ],
  "Inclua uma segunda saída e mostre a primeira alcançada.",
  "O que impede uma sala de voltar à fila para sempre?",
  "Projeto curto"
 ],
 [
  "Hotel de bolso",
  "Projeto curto",
  "73,74,75,76,77,78",
  "Crie dois quartos a partir de um único modelo guardado no servidor. Deixe a porta de apenas um deles invisível.",
  [
   "Há dois quartos distintos no Workspace",
   "Só uma porta muda",
   "O modelo permanece guardado"
  ],
  "Distribua três quartos com distância definida por uma única variável.",
  "",
  "Projeto curto"
 ],
 [
  "Reator em alerta",
  "Projeto curto",
  "85,86,87,88,89,90",
  "Simule um reator que desliga após cinco segundos de atividade. Permita pausar, retomar e desligar antes do prazo.",
  [
   "Pausar preserva o saldo",
   "Sem intervenção o tempo esgota",
   "Dois pedidos geram um fim"
  ],
  "Permita uma recarga de três segundos apenas enquanto o reator estiver ativo.",
  "",
  "Projeto curto"
 ],
 [
  "Última bandeira",
  "Projeto curto",
  "91,92,93,94,95,96",
  "Simule duas rodadas seguidas de captura de bandeira. Cada uma termina pela captura ou pelo fim do tempo, o que vier primeiro.",
  [
   "A captura pode vencer",
   "Sem captura o prazo vence",
   "Um prazo antigo não afeta a rodada nova"
  ],
  "Crie prorrogação em caso de empate sem duplicar o anúncio final.",
  "",
  "Projeto curto"
 ],
 [
  "Labirinto de mentiras",
  "Projeto curto",
  "5,6",
  "Monte um corredor com duas saídas visualmente idênticas. Só uma deve deixar o avatar passar.",
  [
   "As saídas parecem iguais",
   "Só uma é atravessável",
   "A resposta continua igual após reiniciar"
  ],
  "Crie uma terceira passagem que pareça fechada, mas esteja livre.",
  "A aparência determina a colisão?",
  ""
 ],
 [
  "Cantina espacial",
  "Projeto curto",
  "7,8,9",
  "Com 40 moedas, compre três sucos de 6 e dois lanches de 8. Mostre o saldo na Saída.",
  [
   "Sobram 6 moedas",
   "Sem sucos sobram 24",
   "Aumentar cada lanche em 1 reduz o saldo em 2"
  ],
  "Dobre a quantidade de pessoas mantendo o orçamento por pessoa.",
  "O preço de um item e o de um pedido são a mesma coisa?",
  ""
 ],
 [
  "Último coração",
  "Projeto curto",
  "13,14",
  "Modele uma tentativa de abrir um cofre. O jogador começa com três vidas e perde uma se errar o código.",
  [
   "Um acerto mantém três vidas",
   "Um erro deixa duas",
   "A Saída informa o resultado certo em cada caso"
  ],
  "Faça a tentativa valer duas vidas.",
  "Qual comparação separa um acerto de um erro?",
  ""
 ],
 [
  "Porto interditado",
  "Projeto curto",
  "15,16,17",
  "Um barco entra com licença ou escolta. Nenhum barco entra durante a tempestade.",
  [
   "Licença sozinha basta em tempo bom",
   "Sem credenciais a entrada falha",
   "A tempestade impede até a escolta"
  ],
  "Crie uma permissão especial para resgates.",
  "Qual condição afeta os dois caminhos de entrada?",
  ""
 ],
 [
  "Cortina do palco",
  "Projeto curto",
  "19,20,21",
  "Monte uma cortina que libera a passagem só depois do aviso de abertura na Saída.",
  [
   "Começa fechada",
   "O aviso precede a abertura",
   "No final é possível atravessar"
  ],
  "Faça o palco começar aberto e terminar fechado.",
  "Em que ordem o Studio lê as instruções?",
  ""
 ],
 [
  "Arena de treino",
  "Projeto curto",
  "25,26,27",
  "Compare na Saída o mesmo ataque de força 12 contra três armaduras com defesas 0, 5 e 20.",
  [
   "Sem armadura o dano é 12",
   "A defesa 5 deixa passar 7",
   "A defesa 20 não cura o alvo"
  ],
  "Crie um quarto alvo que receba metade do dano restante.",
  "O que existe em comum entre as três contas?",
  ""
 ],
 [
  "Lançamento orbital",
  "Projeto curto",
  "31,32",
  "Crie uma contagem de lançamento que comece em 5, chegue a 1 e anuncie a decolagem.",
  [
   "Cinco números em ordem",
   "A contagem não mostra zero",
   "Só há um anúncio final"
  ],
  "Permita largadas a partir de 10.",
  "Qual é o último número antes do anúncio?",
  ""
 ],
 [
  "Achados e perdidos",
  "Projeto curto",
  "37,38,39",
  "Monte uma lista de três objetos na Saída e acrescente uma bússola sem perder os anteriores.",
  [
   "Os três primeiros mantêm a ordem",
   "A bússola aparece por último",
   "Um quinto objeto também aparece"
  ],
  "Exiba os objetos na ordem inversa.",
  "Como saber se ainda existe um próximo objeto?",
  ""
 ],
 [
  "Duas vitrines",
  "Projeto curto",
  "49,50,51",
  "Faça duas lojas consultarem o preço da mesma espada. Uma mostra o preço e a outra mostra o dobro para um par.",
  [
   "Uma espada custa 15",
   "O par custa 30",
   "Alterar um único preço atualiza as duas lojas"
  ],
  "Inclua uma terceira vitrine para cinco espadas.",
  "Onde deve morar a informação compartilhada?",
  ""
 ],
 [
  "Fila da balsa",
  "Projeto curto",
  "55,56",
  "Simule o embarque de Ana, Bia e Caio em uma balsa de dois lugares. Davi chega após a partida.",
  [
   "Ana e Bia embarcam primeiro",
   "Caio mantém a preferência",
   "A próxima viagem leva Caio e Davi"
  ],
  "Reduza a lotação para uma pessoa.",
  "Chegar depois pode mudar a ordem de quem já espera?",
  ""
 ],
 [
  "Álbum de heróis",
  "Projeto curto",
  "67,68",
  "Crie duas fichas com nome, nível e uma habilidade opcional. Mostre as fichas na Saída.",
  [
   "Cada nível pertence ao herói certo",
   "A ausência da habilidade tem uma descrição legível",
   "Renomear um herói não altera o outro"
  ],
  "Permita duas habilidades por herói.",
  "Qual informação pode estar ausente em uma ficha válida?",
  ""
 ],
 [
  "Portas da estação",
  "Projeto curto",
  "79,81,82,83",
  "Faça todas as portas de embarque responderem ao sinal da estação, inclusive uma adicionada durante a sessão.",
  [
   "Portas comuns ficam paradas",
   "Uma porta nova responde",
   "Retirar uma porta não interrompe as outras"
  ],
  "Crie duas linhas de trem independentes.",
  "",
  ""
 ],
 [
  "Farol sentinela",
  "Mecânica",
  "98,101,102",
  "Crie um sensor que detecte alvos à frente em um raio de 20 studs.",
  [
   "Reconhece o alvo frontal a 19 studs",
   "Ignora o alvo atrás",
   "Ignora o alvo a 21 studs"
  ],
  "Acrescente uma zona cega central.",
  "",
  ""
 ],
 [
  "Balsa das alturas",
  "Mecânica",
  "86,107,108",
  "Transporte uma plataforma entre dois pontos em quatro segundos por trecho.",
  [
   "Alcança os dois extremos",
   "Não acumula desvio após dez viagens",
   "A duração se mantém em dois FPS diferentes"
  ],
  "Adicione uma parada intermediária.",
  "",
  ""
 ],
 [
  "Banco de ricochetes",
  "Mecânica",
  "113,115,116",
  "Acerte um alvo atrás de uma divisória com um único ricochete.",
  [
   "A parede comum absorve o tiro",
   "O painel reflete em ângulos diferentes",
   "Um segundo painel encerra o disparo"
  ],
  "Permita duas reflexões com alcance total limitado.",
  "",
  ""
 ],
 [
  "Chuva de meteoros",
  "Mecânica",
  "110,118,119",
  "Lance um meteoro em arco que marque o primeiro impacto.",
  [
   "A trajetória tem um ponto alto",
   "Uma cobertura protege o chão",
   "Um obstáculo fino intercepta o disparo rápido"
  ],
  "Faça o mesmo alvo ser atingido por dois arcos diferentes.",
  "",
  ""
 ],
 [
  "Escalada livre",
  "Mecânica",
  "103,115,146,148",
  "Permita que o avatar suba paredes sinalizadas e retorne ao chão ao perder apoio.",
  [
   "Paredes lisas não aceitam escalada",
   "Perder contato encerra a subida",
   "Renascer restaura o movimento comum"
  ],
  "Adicione um limite de resistência.",
  "",
  "",
  "Teste com dois avatares de alturas diferentes e sem alterar a gravidade do mundo."
 ],
 [
  "Passo de vento",
  "Mecânica",
  "135,151,154,156",
  "Crie um dash direcional com alcance máximo de 12 studs e recarga de dois segundos.",
  [
   "Uma parede interrompe o avanço",
   "A recarga vale em todos os controles",
   "O chat não dispara a habilidade"
  ],
  "Permita duas cargas independentes.",
  "",
  "",
  "O alcance deve ser igual na diagonal e em linha reta a 30 e a 60 FPS."
 ],
 [
  "Gancho no abismo",
  "Mecânica",
  "111,115,135,155",
  "Atravesse um vão com um gancho que só prende em pontos visíveis a até 40 studs.",
  [
   "Um ponto encoberto falha",
   "Soltar encerra a tração",
   "Um segundo lançamento não duplica a força"
  ],
  "Permita trocar de âncora no ar.",
  "",
  "",
  "O cliente não pode impor uma âncora fora do alcance nem manter o vínculo após renascer."
 ],
 [
  "Corrida na muralha",
  "Mecânica",
  "104,115,151,153",
  "Permita correr pela lateral de uma parede durante até dois segundos.",
  [
   "Funciona dos dois lados",
   "O movimento acaba na quina",
   "Sem tocar o chão não há corrida infinita"
  ],
  "Adicione um salto para longe da parede.",
  "",
  "",
  "O tempo máximo vale também se o jogador trocar de parede sem tocar o chão."
 ],
 [
  "Corte preciso",
  "Mecânica",
  "149,164,165",
  "Sincronize um golpe de espada com o instante de contato da animação.",
  [
   "A preparação não causa dano",
   "Um movimento só acerta cada alvo uma vez",
   "Desequipar cancela o golpe"
  ],
  "Crie um segundo golpe com ritmo diferente.",
  "",
  "",
  "A troca de ferramenta durante o ataque não pode transferir o impacto para outro item."
 ],
 [
  "Guarda perfeita",
  "Mecânica",
  "135,164,179,180",
  "Crie um parry frontal que devolva energia quando o golpe chega na janela válida.",
  [
   "O servidor decide o resultado",
   "Uma defesa atrasada não conta",
   "Um impacto não pode gerar duas recompensas"
  ],
  "Diferencie defesa comum e defesa perfeita.",
  "",
  "",
  "A janela de defesa dura 200 ms, independentemente da frequência de quadros."
 ],
 [
  "Rastro de perigo",
  "Mecânica",
  "129,166,167,168",
  "Sinalize uma área que será atingida em dois segundos, inclusive para quem joga sem som.",
  [
   "O aviso funciona sem áudio e sem distinguir cores",
   "Cancelar remove todos os sinais",
   "O efeito visual não decide o dano"
  ],
  "Ofereça um modo com movimento reduzido.",
  "",
  "",
  "Com efeitos reduzidos, o instante de impacto deve ser idêntico ao da apresentação completa."
 ],
 [
  "Cidade quadriculada",
  "Mecânica",
  "135,155,217",
  "Permita construir e girar peças em uma grade compartilhada.",
  [
   "Duas pessoas disputando a mesma célula não se sobrepõem",
   "O servidor rejeita posições externas",
   "A prévia local não bloqueia o outro jogador"
  ],
  "Adicione construções em L.",
  "",
  ""
 ],
 [
  "Arsenal de bolso",
  "Sistema",
  "135,149,157,162",
  "Construa uma mochila com três espaços, itens equipáveis e troca por toque, teclado e controle.",
  [
   "Um item ocupa uma única vaga",
   "A seleção é perceptível sem cor",
   "O servidor recusa equipar um item ausente"
  ],
  "Adicione um atalho favorito que sobreviva à troca de posição.",
  "",
  "",
  "A troca de dispositivo no meio da seleção deve preservar o item em foco."
 ],
 [
  "Tesouro improvável",
  "Sistema",
  "171,172,173,174",
  "Projete um sistema de raridades para recompensas gratuitas. Compare a distribuição prevista com dez mil aberturas.",
  [
   "As probabilidades declaradas somam 100%",
   "O mesmo cenário de teste é reproduzível",
   "O valor médio respeita uma tolerância definida antes do ensaio"
  ],
  "Compare duas distribuições de mesmo valor médio.",
  "",
  "",
  "O relatório deve distinguir a frequência observada do valor esperado para cada raridade."
 ],
 [
  "Mapa de histórias",
  "Sistema",
  "188,190,192",
  "Crie uma campanha com duas rotas que convergem para a mesma missão final.",
  [
   "Uma dependência circular é recusada",
   "Concluir uma rota abre o final",
   "A outra rota não duplica o prêmio"
  ],
  "Permita abandonar uma missão sem perder as anteriores.",
  "",
  "",
  "Um jogador que já recebeu a recompensa deve poder refazer a missão sem receber uma segunda cópia."
 ],
 [
  "Cofre de expedição",
  "Sistema",
  "194,197,198,201",
  "Guarde itens pessoais entre sessões e impeça que duas sessões controlem o mesmo cofre.",
  [
   "Uma leitura que falha não apaga dados",
   "Uma sessão antiga perde o direito de gravar",
   "A recuperação mantém os itens já confirmados"
  ],
  "Migre um cofre antigo que não possuía limite de vagas.",
  "",
  "",
  "Uma sessão que perdeu a posse não pode alterar o cofre nem ao encerrar o servidor."
 ],
 [
  "Feira de relíquias",
  "Sistema",
  "135,187,203,204",
  "Crie um mercado entre jogadores com anúncio, compra e cancelamento. A moeda é interna ao jogo.",
  [
   "Uma relíquia tem um único dono",
   "Uma interrupção não destrói o valor negociado",
   "Duas compras simultâneas não vendem o item duas vezes"
  ],
  "Permita retirar um anúncio durante uma oferta.",
  "",
  "",
  "O total de moedas dos participantes deve ser idêntico antes e depois de qualquer tentativa de compra sem taxas."
 ],
 [
  "Quatro na fila",
  "Sistema",
  "125,206,209,210",
  "Monte um matchmaking entre servidores que leve quatro jogadores a uma arena e recupere grupos incompletos.",
  [
   "Uma pessoa não ocupa duas vagas",
   "Uma reserva vencida deixa de contar",
   "A ausência de um jogador não prende os demais"
  ],
  "Preserve duplas durante a formação das equipes.",
  "",
  "",
  "Distribua os quatro jogadores por pelo menos dois servidores de origem. A partida só começa com quatro chegadas confirmadas."
 ],
 [
  "Pacto das ilhas",
  "Sistema",
  "193,197,205,207",
  "Construa guildas com convites, cargos e mural compartilhado entre servidores.",
  [
   "Só oficiais autorizados promovem membros",
   "Um convite antigo não restaura um cargo revogado",
   "Após perder um aviso, os servidores voltam a concordar"
  ],
  "Transfira a liderança durante uma desconexão.",
  "",
  "",
  "A remoção de um oficial deve valer também para pedidos iniciados antes da mudança e ainda não aceitos."
 ],
 [
  "Últimos dez segundos",
  "Sistema",
  "86,104,139,141,144",
  "Reproduza os dez segundos anteriores de uma disputa pela bandeira sem parar a partida.",
  [
   "O replay não altera a pontuação",
   "A ordem dos eventos é preservada",
   "A gravação não cresce indefinidamente"
  ],
  "Permita assistir à metade da velocidade.",
  "",
  ""
 ],
 [
  "Vitrine fora do ar",
  "Sistema",
  "211,212,214,215,216",
  "Exiba um catálogo externo que continue utilizável com respostas incompletas ou serviço indisponível.",
  [
   "Dados inválidos não substituem a última versão válida",
   "Nenhuma credencial chega ao cliente",
   "O jogador identifica preços desatualizados"
  ],
  "Recupere o serviço sem reiniciar a partida.",
  "",
  "",
  "Uma resposta atrasada não pode substituir uma versão mais recente do catálogo."
 ],
 [
  "Ordem de construção",
  "Sistema",
  "217,218,220,222",
  "Duas equipes disputam terreno e recursos para erguer torres. Defina o que acontece se o construtor sair.",
  [
   "Uma reserva não consome o saldo duas vezes",
   "Uma ordem cancelada deixa o terreno livre",
   "A decisão permanece verificável após a desconexão"
  ],
  "Permita que um aliado conclua a obra.",
  "",
  ""
 ],
 [
  "Masmorra sem fim",
  "Sistema",
  "65,78,171,250,252",
  "Uma equipe relata que masmorras geradas em partes perdem corredores nas divisas. Entregue um gerador procedural que preserve uma rota até a saída.",
  [
   "A mesma semente recria o mapa",
   "Há passagem válida entre regiões",
   "Voltar a uma sala mantém o estado da exploração"
  ],
  "Inclua chaves sem permitir que uma chave fique atrás da própria porta.",
  "",
  ""
 ],
 [
  "Festival relâmpago",
  "Sistema",
  "207,234,263,264",
  "Uma promoção de recompensa dupla precisa entrar e sair do ar durante partidas em andamento sem pagar duas vezes nem alterar prêmios antigos.",
  [
   "A janela de validade é demonstrável",
   "O mesmo prêmio não é repetido",
   "Desativar o evento conserva ganhos anteriores"
  ],
  "Mantenha duas promoções com públicos parcialmente sobrepostos.",
  "",
  ""
 ],
 [
  "O golpe sem autor",
  "Engenharia",
  "223,226,227",
  "Troque um sistema de combate com um colega ou retome uma versão antiga sem consultar suas notas. Um bônus altera o dano de um segundo jogador. Entregue a causa reproduzível e uma correção isolada.",
  [
   "O defeito aparece antes da alteração",
   "O segundo jogador deixa de ser afetado",
   "O bônus original continua funcionando"
  ],
  "Investigue o mesmo sintoma com uma causa diferente.",
  "",
  ""
 ],
 [
  "Cirurgia na arena",
  "Engenharia",
  "224,225,227,228",
  "Uma equipe precisa variar a defesa por partida. Reformule um combate anterior sem mudar o resultado das partidas que usam a regra antiga.",
  [
   "Os resultados antigos continuam iguais",
   "Duas regras coexistem na mesma sessão",
   "A troca não altera a interface pública"
  ],
  "Aceite uma terceira regra proposta por outra pessoa.",
  "",
  ""
 ],
 [
  "Um prêmio para dois",
  "Engenharia",
  "137,143,232,234",
  "Transforme um projeto individual de coleta em uma disputa multiplayer. Os dois jogadores chegam juntos e um se desconecta. Entregue uma partida justa e repetível.",
  [
   "Só um vencedor recebe o prêmio",
   "A saída não paralisa a próxima rodada",
   "Os clientes concordam sobre o resultado"
  ],
  "Aceite uma entrada tardia durante a disputa.",
  "",
  ""
 ],
 [
  "Atualização quebrada",
  "Engenharia",
  "235,237,239,240",
  "Uma biblioteca compartilhada mudou e um jogo antigo parou de funcionar. Entregue uma atualização compatível e uma reversão demonstrável em uma cópia de ensaio.",
  [
   "A versão antiga ainda funciona",
   "O novo comportamento está disponível",
   "Reverter recupera a experiência anterior"
  ],
  "Remova a compatibilidade em uma versão futura e documente o impacto.",
  "",
  ""
 ],
 [
  "Memória fantasma",
  "Engenharia",
  "149,241,244",
  "Após cem aberturas de uma janela, o jogo consome cada vez mais memória. Reproduza o vazamento em uma cópia de um projeto seu e entregue uma correção que resista a outra sequência de cem ciclos.",
  [
   "O crescimento inicial é mensurável",
   "A retenção deixa de crescer a cada ciclo",
   "A janela ainda responde uma vez por ação"
  ],
  "Repita a investigação após renascer dez vezes.",
  "",
  ""
 ],
 [
  "O quadro perdido",
  "Engenharia",
  "242,243,245,246",
  "Uma arena engasga quando muitos ataques coincidem. Entregue uma versão que cumpra um orçamento de tempo por quadro declarado antes da mudança, com evidências comparáveis no MicroProfiler.",
  [
   "A cena e a carga são equivalentes",
   "A captura identifica o custo dominante",
   "O resultado mantém as regras do combate"
  ],
  "Avalie o custo em um segundo dispositivo.",
  "",
  ""
 ],
 [
  "Bairro invisível",
  "Engenharia",
  "247,248,252,255",
  "Na versão móvel, o jogador chega antes de o bairro aparecer e perde a missão. Entregue uma chegada recuperável mesmo quando o destino demora a carregar.",
  [
   "O personagem não fica preso",
   "A missão mantém o progresso",
   "O consumo no dispositivo respeita o limite declarado"
  ],
  "Simule perder a conexão durante a chegada.",
  "",
  ""
 ],
 [
  "Plantão da estreia",
  "Engenharia",
  "258,269,278,280,282",
  "Uma atualização de ensaio afeta perfis antigos durante uma partida. Assuma o incidente e entregue uma versão recuperada, um relato do impacto e evidências de que a falha não voltará no mesmo cenário.",
  [
   "Os perfis antigos mantêm os itens",
   "A reversão foi demonstrada",
   "O caso original agora passa em um teste repetível"
  ],
  "Peça que outra pessoa conduza a recuperação só com seu relatório.",
  "",
  ""
 ]
]
const missions=[
 [
  "Sala de fuga",
  "Segunda placa e ativação única",
  "Troque uma placa por uma alavanca e preserve a regra da porta.",
  "A placa removida não atua e duas ativações seguidas não duplicam a abertura."
 ],
 [
  "Torre de sobrevivência",
  "Estado, coleta e reinício",
  "Uma semana depois, crie um passe de balsa com duas viagens.",
  "Contatos no mesmo embarque descontam uma vez. Saldos 1, 0 e 0. O terceiro embarque é recusado. Reiniciar restaura 2."
 ],
 [
  "Labirinto",
  "Rotas e custo de busca",
  "Resolva um mapa inédito em que um atalho exige uma chave. Depois mude o custo das passagens.",
  "Mostre rota válida, ausência de rota e justificativa de custo. Retome a versão ponderada depois da 185."
 ],
 [
  "Arena de desastres",
  "Ciclo de vida e eventos",
  "Reinicie durante uma contagem ativa e altere a sala de destino.",
  "Após dez reinícios o evento antigo não afeta a sala nova. Cada toque válido gera um efeito."
 ],
 [
  "Física",
  "Direção, reflexão e tempo",
  "Construa um sensor que resgata alvos à vista.",
  "Alvo oculto rende zero. Cada alvo visível rende um ponto por rodada a 30 e 60 passos por segundo."
 ],
 [
  "Cooperação",
  "Decisão do servidor",
  "Crie um revezamento com passagem de bastão sem indicar qual API usar.",
  "Três clientes disputam a posse. Há um portador, uma pontuação e estado correto na reconexão."
 ],
 [
  "Movimento e poderes",
  "Entradas e apresentação",
  "Troque o dispositivo de entrada durante a recarga de um poder.",
  "A recarga não reinicia. A ação funciona sem mouse e seu resultado é compreensível sem áudio."
 ],
 [
  "Expedição",
  "IA e regras de jogo",
  "Crie um chefe inédito cuja segunda fase interrompe um golpe pendente.",
  "O golpe cancelado não causa dano. A transição e o prêmio ocorrem uma vez."
 ],
 [
  "RPG persistente",
  "Dados e recuperação",
  "Em perfis fictícios, interrompa a venda de um item após o débito.",
  "Duas retomadas preservam a soma dos saldos e um único dono. A sessão antiga não consegue salvar por cima."
 ],
 [
  "Sistema legado",
  "Manutenção e trabalho em equipe",
  "Entregue ao aluno um módulo que ele nunca viu com falha de duplicação.",
  "Outro leitor reproduz a falha antes, executa a regressão depois e sabe desfazer a alteração."
 ],
 [
  "Lançamento",
  "Diagnóstico e desempenho",
  "Investigue uma cena lenta sem indicação da causa.",
  "Capture no mesmo dispositivo, câmera e carga. Compare p95, memória e comportamento com meta fixada antes do ajuste."
 ],
 [
  "Jogo autoral",
  "Integração e mudança",
  "Escolha uma mecânica por observação, reconstrua suas regras em um projeto original e receba uma mudança inédita após a entrega.",
  "Demonstre uma partida completa, uma falha recuperada, compatibilidade de dados e revisão independente de código."
 ]
]
const pictures=[
 "assets/campus/d0a5133f1a7584e0.webp",
 "assets/campus/bab38df389967b70.webp",
 "assets/campus/03214bf58ed980e6.webp",
 "assets/campus/e867298c8ef40aff.webp",
 "assets/campus/ab681f79792fb34d.webp",
 "assets/campus/4e7e28ded5a0df28.webp",
 "assets/campus/d2dd9fa788dd4906.webp",
 "assets/campus/0e04de0fa713cbdd.webp",
 "assets/campus/a6bc23a9f2d1ea82.webp",
 "assets/campus/6ff356694f52ebef.webp",
 "assets/campus/4e0700bf894398ea.webp",
 "assets/campus/1a2ea94993108afd.webp",
 "assets/campus/8908063f388f121f.webp",
 "assets/campus/7fd6eba3e72e6e95.webp",
 "assets/campus/80ef7be05e942ea8.webp",
 "assets/campus/7dc8499029f94326.webp",
 "assets/campus/f360fe0abea3052c.webp",
 "assets/campus/4a5f3253ba59be1a.webp",
 "assets/campus/7a9a36099802a6c1.webp",
 "assets/campus/3a6889fd0b17929f.webp",
 "assets/campus/91fbb516ea8cbaa0.webp",
 "assets/campus/23456df38b1bce2a.webp",
 "assets/campus/a246b3983a4b56f3.webp",
 "assets/campus/8b82d55db60659f3.webp",
 "assets/campus/d8094ee9b2e93be7.webp",
 "assets/campus/ca50147bddcc3edf.png",
 "assets/campus/c86c51a98de62566.webp",
 "assets/campus/947048c6df9167a3.webp",
 "assets/campus/c6bc0cf1456d35bf.webp",
 "assets/campus/2441c4aff820381a.webp",
 "assets/campus/638739ce28b49a00.webp",
 "assets/campus/40ce4bfd37d1b9e7.webp",
 "assets/campus/116c5b804581a458.webp",
 "assets/campus/7898833422d10467.webp",
 "assets/campus/475bbc07c2d80899.webp",
 "assets/campus/77c13d2bb9484917.webp",
 "assets/campus/f11c468fe96dc64f.webp",
 "assets/campus/f52c9fb6c7665c11.webp",
 "assets/campus/50da9ec303770594.webp",
 "assets/campus/17ba9bc9e4c3c03b.webp",
 "assets/campus/a0ff4b25d314b411.webp",
 "assets/campus/b2be6b510fe94752.webp",
 "assets/campus/82500e57c7d72948.webp",
 "assets/campus/676845d25d1939dd.webp",
 "assets/campus/46eaea731c5bbeca.webp",
 "assets/campus/870bf4956269393d.webp",
 "assets/campus/9755cc2f10e2c538.webp",
 "assets/campus/d1fe6ce0087a166b.webp",
 "assets/campus/d1fceb04a7a7c25b.webp",
 "assets/campus/a49fc6202abdc729.webp",
 "assets/campus/6f6397bf82badec9.webp",
 "assets/campus/6f6397bf82badec9.webp",
 "assets/campus/e9a12f6a38e95e99.webp",
 "assets/campus/24f9f773409d5db8.webp",
 "assets/campus/24f9f773409d5db8.webp",
 "assets/campus/24f9f773409d5db8.webp",
 "assets/campus/a009d29085bdb281.webp",
 "assets/campus/59f3bfc8cac6196b.webp",
 "assets/campus/a009d29085bdb281.webp",
 "assets/campus/1cec6674c6ba47c6.webp",
 "assets/campus/3034ffb00e86b913.webp",
 "assets/campus/1fdb932bc6279a30.webp",
 "assets/campus/c3ee67d28349fa1f.webp",
 "assets/campus/5a7cde19dfab0349.webp",
 "assets/campus/5a7cde19dfab0349.webp",
 "assets/campus/2d4cc19c8bb8fd79.webp",
 "assets/campus/2d4cc19c8bb8fd79.webp",
 "assets/campus/7474130e21d17e32.webp",
 "assets/campus/0b4d3f4715ed08fd.webp",
 "assets/campus/1cec6674c6ba47c6.webp",
 "assets/campus/dd9fde3eb71c464b.webp",
 "assets/campus/40af24ce8b3fe1c1.webp",
 "assets/campus/5c8fd38cf17c4008.webp",
 "assets/campus/5c8fd38cf17c4008.webp",
 "assets/campus/1b45c660edabf6b8.webp",
 "assets/campus/e5104cc69108184c.webp",
 "assets/campus/67b59b17bf68bf38.webp",
 "assets/campus/67b59b17bf68bf38.webp",
 "assets/campus/92be4178a6b857f9.webp",
 "assets/campus/508e6458967da015.webp"
]
const independent=[
 "Crie uma janela que permita enxergar o outro lado e ainda bloqueie a passagem. Explique as duas propriedades responsáveis.",
 "O vendedor agora devolve moedas por um item. Impeça uma segunda devolução do mesmo item.",
 "Mude o cofre para aceitar duas chaves diferentes. A trava de tentativas ainda deve funcionar.",
 "Mude o acionador para uma alavanca sem duplicar a abertura. A placa antiga fica inativa.",
 "Faça uma cura que respeite a vida máxima usando a mesma ideia de limitar o dano.",
 "Comece outra rodada no meio da queda. O aviso antigo deve perder a validade.",
 "Transforme a mochila numa fila de embarque. Retire um passageiro do meio preservando a ordem.",
 "Duas receitas disputam o último minério. Justifique por que apenas uma pode ser aceita.",
 "Acrescente uma arma que não possui munição. O restante do catálogo deve continuar válido em modo estrito.",
 "Um jogador desiste no meio da fila. Compare remover pelo ID com procurar pelo nome.",
 "Uma porta só abre depois de coletar uma chave. Revisitar a sala com a chave pode liberar outro caminho.",
 "Compare duas peças de armadura com a mesma definição e durabilidades distintas.",
 "Gere duas salas com nomes iguais em andares diferentes. Remova somente a mais antiga.",
 "Transfira a tag de uma porta para outra durante a rodada. Confira se a antiga parou de reagir.",
 "Pause a contagem por cinco segundos. O retorno deve preservar o tempo restante.",
 "Dois eventos tentam anunciar o vencedor. Mostre em qual transição a segunda decisão foi ignorada.",
 "Faça o sensor perder a visão quando o alvo cruza atrás de uma coluna.",
 "Altere o pivô de um modelo e preserve a posição de embarque no início e no fim do percurso.",
 "Troque a massa e conserve o alcance do lançamento. Identifique o que precisou mudar.",
 "Insira um segundo espelho e imponha um limite total de percurso.",
 "Mantenha a equipe ao renascer, mas limpe os pontos temporários da vida anterior.",
 "Atrase a primeira confirmação até depois da segunda. A interface não deve retroceder.",
 "Faça o mesmo prêmio chegar duas vezes em ordens diferentes e reconcilie o inventário.",
 "Interrompa a sessão do portador da bandeira. Defina como a partida continua.",
 "Reinicie o avatar no meio da transformação e mostre que o estado anterior foi descartado.",
 "Alterne toque e controle durante a recarga sem iniciar outra ação.",
 "Troque a ordem dos itens com o painel aberto e preserve o foco no mesmo exemplar.",
 "Desative áudio e partículas. Outra pessoa ainda precisa reconhecer o início e o fim do efeito.",
 "Mude a chance de um prêmio e estime a nova distribuição antes de sortear.",
 "Introduza uma interrupção no último instante da preparação e confira se houve dano indevido.",
 "Bloqueie o corredor depois de o guardião iniciar a rota. Meça quantas vezes recalculou.",
 "Acrescente uma missão opcional e mostre que o caminho obrigatório ainda pode ser concluído.",
 "Carregue uma versão antiga do inventário com um ID desconhecido. Preserve os itens válidos.",
 "Interrompa uma gravação e faça a sessão antiga tentar sobrescrever o progresso recuperado.",
 "Simule uma vaga expirada enquanto o jogador já está viajando. Defina uma saída recuperável.",
 "O serviço devolve sucesso, mas omite o preço. Preserve a última resposta válida sem permitir cobrança incerta.",
 "Uma torre agora ocupa duas células. Mostre que falhar na segunda deixa a primeira livre.",
 "Entregue o cálculo de combate para outra pessoa alterar sem precisar carregar a cena.",
 "Reproduza um erro intermitente com a menor sequência possível. Mostre um caso que falhava antes e passa depois.",
 "Peça a alguém para mudar uma regra usando apenas a documentação e desfazer a alteração.",
 "Escolha o gargalo antes de editar. Compare o mesmo trecho nas duas versões e procure regressões.",
 "Faça o jogador retornar a uma região descarregada. Os componentes devem ser ligados uma só vez.",
 "Ensaie uma reversão com uma cópia de perfil criada pela versão mais recente.",
 "Simule o encerramento de um evento com uma recompensa pendente. Explique o sinal que confirmaria a recuperação.",
 "Apresente a menor cena que pode refutar sua ideia. Registre o que faria abandonar a hipótese.",
 "Observe uma partida sem explicar os comandos. Corrija a primeira dificuldade que bloqueia o progresso.",
 "Peça a alguém para reproduzir um defeito seguindo apenas o seu relato. Compare o resultado nas duas versões.",
 "Receba uma mudança de regra de outra pessoa e entregue um exemplo antigo que continua funcionando.",
 "Troque o formato de uma expressão sem alterar o resultado das regras já salvas.",
 "Mude o gerador de decoração. A geografia de sementes antigas deve permanecer estável.",
 "Faça o chefe mudar de fase com um grupo de agentes fora do campo de visão.",
 "Simule confirmações antigas e verifique se o histórico de comandos tem limite.",
 "Execute a inspeção em dois modelos de mesmo nome. Uma correção deve poder ser desfeita em lote.",
 "Mude o idioma mantendo o foco e o estado da janela.",
 "Recupere uma entrega fictícia que foi gravada sem que a confirmação chegasse.",
 "Compare duas versões da cena sob a mesma câmera e identifique uma regressão visual que impede a troca."
]
const tracks=['Projeto curto','Mecânica','Sistema','Jogo completo','Engenharia']
const projectPhase=i=>Math.min(12,Math.ceil(Math.max(...requirements[i])/24))
let trackFilter='',phaseFilter='',onlyAvailable=false
const finalRefs=[258,264]
const gradPending=()=>finalRefs.filter(n=>!done.has(n-1))
const gradNew=()=>!gradPending().length&&!journal.gradSeen
const gradWork=[
 ['Conceito e protótipo','265–270','Qual é a promessa do jogo, para quem ele existe e o que ficou fora do escopo? Registre a hipótese mais arriscada e o que o protótipo mostrou.'],
 ['Arquitetura','271–272','Apresente as responsabilidades do cliente e do servidor, a propriedade dos dados e uma decisão que você mudaria se o público dobrasse.'],
 ['Partida completa','273–276','Identifique a versão jogável. Mostre como alguém começa, aprende, vence ou perde e joga de novo. O que uma pessoa sem instruções conseguiu fazer?'],
 ['Falhas e recuperação','277–278','Descreva uma falha reproduzível com dois jogadores, a causa encontrada e a evidência de que a correção sobrevive a uma nova tentativa.'],
 ['Desempenho e dados','279–280','Compare a mesma cena antes e depois no MicroProfiler. Registre dispositivo, carga, meta, medições e resultado da abertura de um perfil antigo.'],
 ['Publicação e operação','281–282','Registre uma versão publicada para teste privado, a validação em cliente real e o resultado de um ensaio de reversão. Identifique a versão recuperada.'],
 ['Defesa técnica','283–288','Que mudança outra pessoa pediu? Mostre o impacto, os testes repetidos, o que ela confirmou e uma limitação que ainda existe.']
]
const gradCount=()=>gradWork.filter((_,i)=>journal['grad'+i]?.trim()).length
const gradStatus=()=>gradPending().length?'Requer aulas 258 e 264':gradNew()?'Novo · começar':journal.gradFinal&&gradCount()===gradWork.length?'Entrega registrada':gradCount()+' de '+gradWork.length+' registros'
function gradLink(){
 return '<a class="gradLink" href="#/graduacao"><b>Projeto de graduação</b><span>'+gradStatus()+' →</span></a>'
}
function graduation(){
 const left=gradPending()
 if(!left.length&&gradNew()){writeNote('gradSeen',true);glow()}
 const intro='<article class="labs gamepage graduation"><div class="labhead"><a href="#/projetos" class="link">← Projetos</a><a href="#/portfolio" class="link">Meu portfólio</a></div><p class="kicker">Projeto de graduação · Fase 12</p><h1 tabindex="-1">Seu jogo, da ideia à estreia</h1><p>Crie um jogo original de gênero livre no Roblox Studio. Duas pessoas devem conseguir concluir uma partida, sair e voltar sem perder progresso. O jogo precisa funcionar no computador e no celular, inclusive sem áudio.</p><p>Escolha uma mecânica central. Defenda suas decisões com uma versão jogável, medições e uma mudança feita após receber feedback. Use as aulas 265 a 288 para desenvolver o mesmo jogo.</p>'
 if(left.length){
  app.innerHTML=intro+'<h2>Antes de começar</h2><p>Conclua '+left.map(linkLesson).join(' e ')+'. Os 80 projetos são opcionais.</p></article>'
  return
 }
 app.innerHTML=intro+'<h2>Dossiê de entrega</h2><p>As anotações ficam neste navegador. Registre evidências que outra pessoa consiga verificar. A entrega é autodeclarada e não concede certificação automática.</p><label>Nome do jogo e versão<input maxlength="120" data-grad="title"></label><p class="gradMeter" role="status"></p>'+gradWork.map(([name,range,question],i)=>'<details class="record"><summary>'+name+' · '+range+'</summary><label>'+question+'<textarea rows="4" maxlength="2400" data-grad="'+i+'"></textarea></label><a class="link" href="#/aula/'+range.split('–')[0]+'">Ir para as aulas desta entrega →</a></details>').join('')+'<label class="confirm"><input type="checkbox" data-grad="ok"> Testei a versão publicada com outra pessoa e registrei o retorno dela.</label><button class="btn" id="submitGrad">Registrar entrega</button></article>'
 const complete=()=>journal.gradtitle?.trim()&&journal.gradok&&gradCount()===gradWork.length
 function refresh(){
  $('submitGrad').disabled=!complete()||!!journal.gradFinal
  app.querySelector('.gradMeter').textContent=gradStatus()+(journal.gradFinal?' · Autoavaliação salva.':complete()?' · Tudo preenchido.':' · Informe a versão, preencha os sete registros e confirme o teste.')
 }
 for(const field of app.querySelectorAll('[data-grad]')){
  const key='grad'+field.dataset.grad,prop=field.type==='checkbox'?'checked':'value'
  field[prop]=journal[key]??(prop==='checked'?false:'')
  field.oninput=()=>{journal.gradFinal=false;writeNote(key,field[prop]);refresh()}
 }
 $('submitGrad').onclick=()=>{if(complete()){writeNote('gradFinal',true);refresh()}}
 refresh()
}
function projectBrief(i){
 const [name,type,refs,goal,checks,variation,tip]=games[i]
 const stage=projectPhase(i)
 const heading=stage<=6?'Está pronto quando…':stage<=9?'Restrições técnicas':'Resultado esperado'
 const list=stage>=10?'<p>'+checks.map(x=>x+'.').join(' ')+'</p>':'<ul>'+checks.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
 const release=type==='Jogo completo'?'<p>Entregue uma partida jogável do início ao fim, com objetivo, condição de encerramento e revanche sem reiniciar o servidor.</p>':''
 return release+(games[i][8]?'<p>'+games[i][8]+'</p>':'')+'<section class="targets"><h2>'+heading+'</h2>'+list+'</section>'+(stage<=3&&tip?'<details class="tip"><summary>Ver uma dica</summary><p>'+tip+'</p></details>':'')
}
const requirements=games.map(g=>g[2].split(',').map(Number))
const missing=i=>requirements[i].filter(n=>!done.has(n-1))
const fresh=i=>!missing(i).length&&!Object.keys(labState(i+1)).length
const projectOrder=games.map((_,i)=>i).sort((a,b)=>Math.max(...requirements[a])-Math.max(...requirements[b]))

function glow(){
 const link=$('nav').querySelector('a[href="#/projetos"]')
 const count=projectOrder.filter(fresh).length+Number(gradNew())
 link.classList.toggle('lit',count>0)
 link.innerHTML='Projetos'+(count?'<b aria-hidden="true">'+count+'</b>':'')
 link.setAttribute('aria-label',count?'Projetos, '+count+(count===1?' novo projeto':' novos projetos'):'Projetos')
}
function unlocked(n){
 const list=projectOrder.filter(i=>requirements[i].includes(n+1)&&!missing(i).length)
 const final=finalRefs.includes(n+1)&&!gradPending().length?'<a href="#/graduacao">Projeto de graduação '+ic('arrow')+'</a>':''
 return final||list.length?'<div class="unlocked" id="ready">Você já pode construir '+list.map(i=>'<a href="#/projeto/'+(i+1)+'">'+games[i][0]+' '+ic('arrow')+'</a>').join('')+final+'</div>':''
}
const lockLabel=i=>missing(i).length?'Falta'+(missing(i).length===1?' a aula ':'m concluir '+missing(i).length+' aulas · até a ')+pad(Math.max(...missing(i))):fresh(i)?'Novo projeto':level(i+1)
function projectView(i,part){
 const [name,type,refs,goal,checks,variation,tip]=games[i],id=i+1
 const pending=missing(i)
 const top='<article class="labs gamepage"><div class="labhead"><a class="link" href="#/projetos">← Projetos</a><a class="link" href="#/portfolio">Meu portfólio</a></div><img class="gamecover" src="'+pictures[i]+'" alt=""><p class="kicker">'+type+' · Fase '+pad(projectPhase(i))+'</p><h1 tabindex="-1">'+name+'</h1><p>'+goal+'</p>'
 if(pending.length){
  app.innerHTML=top+'<h2>Projeto bloqueado</h2><p>Conclua '+(pending.length===1?'esta aula':'estas aulas')+' para liberar o projeto.</p>'+pending.map(n=>'<p><a class="link" href="#/aula/'+n+'">Aula '+pad(n)+' · '+escapeLuau(nameOf(n-1))+' '+ic('arrow')+'</a></p>').join('')+'</article>'
  return
 }
 if(!projectDone(i))writeNote('recentProject',i)
 if(fresh(i))writeNote('lab'+id,{opened:true})
 glow()
 app.innerHTML=top+projectBrief(i)+'<details class="log" '+(part===5?'open':'')+'><summary>Registrar no portfólio · opcional</summary>'+bookFields(id,checks)+'</details>'+(projectPhase(i)<10?'<details><summary>Desafio extra</summary><p>'+variation+'</p></details>':'')+'</article>'
}
let projectQuery=''
const labState=(id)=>journal['lab'+id]||{}
function saveLab(id,field,value){
 const next={...labState(id),[field]:value}
 if(field!=='review' && next.review)next.stale=true
 if(field==='review')next.stale=false
 writeNote('lab'+id,next)
}
function level(id){
 const v=labState(id)
 if(![0,1,2].every(i=>v['pass'+i])||!v.evidence?.trim())return Object.keys(v).some(k=>k!=='opened'&&v[k])?'Em prática':'Começar'
 if(!v.solo)return 'Construído'
 if(Number(id)&&![v.plan,v.bug,v.decision].every(x=>x?.trim()))return 'Independente'
 if(!v.change?.trim())return 'Independente'
 return !v.stale&&v.review?.trim()?'Revisão registrada':'Adaptado'
}
function projectDone(i){
 const v=labState(i+1)
 return [0,1,2].every(n=>v['pass'+n])&&!!v.evidence?.trim()
}
function selectedProject(){
 const list=projectOrder.filter(i=>!projectDone(i))
 const unlocked=list.filter(i=>!missing(i).length)
 const last=journal.recentProject
 return unlocked.includes(last)?last:unlocked.find(i=>level(i+1)==='Em prática')??unlocked[0]??list[0]
}
function cardFor(i,chosen){
 const [name,type,refs,goal]=games[i],locked=missing(i),done=projectDone(i)
 const pick=i===chosen
 const label=pick?locked.length?'Ir para a aula '+pad(locked[0]):fresh(i)?'Começar projeto':'Continuar projeto':done?'✓ Concluído':lockLabel(i)
 const link=pick&&locked.length?'#/aula/'+locked[0]:'#/projeto/'+(i+1)
 const caption=pick?(locked.length?'Próximo desbloqueio':'Seu projeto atual'):type
 return '<a class="gamecard '+(pick?'spotlight':done?'finished':'later')+(locked.length?' locked':'')+'" href="'+link+'" '+(pick?'aria-current="step"':'')+'><img loading="lazy" alt="" src="'+pictures[i]+'"><div><span>'+caption+' · Fase '+pad(projectPhase(i))+'</span><h2>'+name+'</h2><p>'+goal+'</p><strong>'+label+' '+ic('arrow')+'</strong></div></a>'
}

function catalogGames(){
 app.innerHTML='<section class="labs"><div class="labhead"><h1 tabindex="-1">Projetos</h1><a class="link" href="#/portfolio">Meu portfólio '+ic('arrow')+'</a></div><p class="subLab">'+projectOrder.filter(i=>!missing(i).length).length+' de '+games.length+' projetos liberados.</p>'+gradLink()+'<div class="labfilters"><input type="search" aria-label="Buscar projeto" placeholder="Buscar jogo ou mecânica"><select aria-label="Tipo de projeto"><option value="">Todos os tipos</option>'+tracks.map(x=>'<option>'+x+'</option>').join('')+'</select><select aria-label="Fase do projeto"><option value="">Todas as fases</option>'+Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'">Fase '+pad(i+1)+'</option>').join('')+'</select><label><input type="checkbox"> Só liberados</label></div><div class="labgrid"></div></section>'
 const input=app.querySelector('input'),[select,phaseSelect]=app.querySelectorAll('select'),available=app.querySelector('input[type=checkbox]')
 input.value=projectQuery;select.value=trackFilter;phaseSelect.value=phaseFilter;available.checked=onlyAvailable
 function update(){
  const chosen=selectedProject()
  const matches=[...projectOrder].sort((a,b)=>(b===chosen)-(a===chosen)||Number(!!missing(a).length)-Number(!!missing(b).length)).map(i=>{
   const [name,type,refs,goal]=games[i]
   if(trackFilter&&trackFilter!==type||phaseFilter&&projectPhase(i)!==Number(phaseFilter)||onlyAvailable&&missing(i).length)return ''
   if(!norm([name,type,goal,games[i][7],i===0?'skillshot moba':i===3?'teleport dados lobby':i===4?'tower defense':''].join(' ')).includes(norm(projectQuery.trim())))return ''
   return cardFor(i,chosen)
  }).join('')
  app.querySelector('.labgrid').innerHTML=matches||'<p role="status">Nenhum projeto encontrado. Ajuste os filtros ou a busca.</p>'
 }
 input.oninput=()=>{projectQuery=input.value;update()}
 select.onchange=()=>{trackFilter=select.value;update()}
 phaseSelect.onchange=()=>{phaseFilter=phaseSelect.value;update()}
 available.onchange=()=>{onlyAvailable=available.checked;update()}
 update()
}
function bookFields(id,checks){
 const project=typeof id==='number'
 const v=labState(id)
 const box=(field,text)=>'<label><input type="checkbox" data-field="'+field+'" '+(v[field]?'checked':'')+'> '+text+'</label>'
 const note=(field,text)=>'<label>'+text+'<textarea maxlength="1400" rows="2" data-field="'+field+'">'+escapeLuau(v[field]||'')+'</textarea></label>'
 return '<div class="evidence" data-evidence="'+id+'"><h3>Minha demonstração</h3><p>Registre o que você conseguiu reproduzir no Studio. Os dados ficam neste navegador, separados dos XP.</p>'+(project?note('plan','Antes de construir · qual é seu plano e o que precisa funcionar primeiro?'):'')+checks.map((x,i)=>box('pass'+i,x)).join('')+note('evidence','Como reproduzir e qual foi o resultado?')+(project?note('bug','Investigação · que falha você tentou provocar? O que observou e como conferiu a causa?')+note('decision','Decisão · qual alternativa você descartou e por quê?'):'')+box('solo','Consegui construir sem consultar uma solução pronta')+note('change','Qual regra mudei e o que precisei adaptar?')+note('review','Revisão por outra pessoa · o que ela reproduziu e sugeriu?')+'<strong role="status">'+level(id)+'</strong><p>Para registrar a revisão, preencha todos os campos e marque os critérios que demonstrou. Alterar uma evidência anterior pede nova revisão.</p></div>'
}
document.addEventListener('input',e=>{
 const field=e.target.dataset.field,el=e.target.closest('[data-evidence]')
 if(!field||!el)return
 const id=el.dataset.evidence
 saveLab(id,field,e.target.type==='checkbox'?e.target.checked:e.target.value)

 el.querySelector('[role=status]').textContent=level(id)
})
function labPortfolio(){
 const row=(id,title,href)=>'<a href="'+href+'"><b>'+title+'</b><span>'+(typeof id==='number'?lockLabel(id-1):level(id))+'</span></a>'
 app.innerHTML='<section class="labs portfolioLab"><a class="link" href="#/projetos">← Projetos</a><h1 tabindex="-1">Meu portfólio</h1><p>Os XP contam aulas concluídas. Aqui você acompanha o que já construiu, adaptou e apresentou. Os registros são pessoais, sem certificação automática.</p>'+gradLink()+'<h2>Desafios das fases</h2>'+missions.map(([title],i)=>row("f"+i,title,'#/desafio/'+(i+1))).join('')+'<h2>Projetos</h2>'+projectOrder.map(i=>row(i+1,games[i][0],'#/projeto/'+(i+1)+'/5')).join('')+'</section>'
}
function phaseLab(i){
 const [name,base,goal,criteria]=missions[i]
 const id='f'+i
 app.innerHTML='<article class="labs gamepage"><a href="#/portfolio" class="link">← Meu portfólio</a><p class="kicker">Fase '+pad(i+1)+' · Sem roteiro</p><h1 tabindex="-1">'+name+'</h1><p>'+goal+'</p><h2>O que demonstrar</h2><p>'+criteria+'</p>'+(i<3?'<details><summary>Preciso de uma referência</summary><p>Registre primeiro onde travou. Volte ao projeto da '+linkLesson(24*(i+1))+' e procure a parte sobre '+base.toLowerCase()+'. Depois feche o roteiro e repita com uma condição diferente.</p></details>':'')+bookFields(id,['Reproduzi o resultado descrito acima','Demonstrei também uma tentativa que deve falhar','Refiz a demonstração após reiniciar'])+'</article>'
}
function linkLesson(n){return '<a class="link" href="#/aula/'+n+'">Aula '+n+'</a>'}

function route(){
if(arrowEntry?.hash!==location.hash)arrowEntry=null
if(award.open)award.close()
quiet5=false;document.body.classList.remove('quiet5')
let h=location.hash.replace(/^#\/?/,'').split('/'),k=h[0],n=+h[1]-1
if(/^f\d+$/.test(k)){n=+k.slice(1)-1;k='f'}
page=(k==='aula'&&Number.isInteger(n)&&n>=0&&n<336)?'aula':k==='aulas'||k==='f'?'aulas':'home'
if(['projetos','portfolio','desafio','projeto','graduacao'].includes(k))page='labs'
 document.body.classList.toggle('hub',page!=='aula');document.body.classList.toggle('five',page==='aula');$('nav').innerHTML='<a href="#/" class="'+(page==='home'?'on':'')+'">'+ic('home')+'Início</a><a href="#/aulas" class="'+(page==='aula'||page==='aulas'?'on':'')+'">'+ic('book')+'Aulas</a><a href="#/projetos" class="'+(page==='labs'?'on':'')+'">Projetos</a>'
glow();display5()
if(page==='labs'){
 $('nav').querySelector('.on')?.setAttribute('aria-current','page')
 window.onresize=null
 if(k==='projeto'&&games[n])projectView(n,Number(h[2]))
 else if(k==='graduacao')graduation()
 else if(k==='portfolio')labPortfolio()
 else if(k==='desafio'&&missions[n])phaseLab(n)
 else catalogGames()
 document.title='Luau Campus • '+app.querySelector('h1').textContent
 app.querySelector('h1').focus({preventScroll:true})
 window.scrollTo(0,0)
 return
}
if(page==='home')home();else if(page==='aulas'){phase=k==='f'&&Number.isInteger(n)&&n>=0&&n<13?n:-1;filter='Todas';query='';defaultModules();library()}else{reader(n);arrowEntry=null}
document.title='Luau Campus • '+(page==='home'?'Início':page==='aulas'?'Aulas':nameOf(n));window.scrollTo(0,0)
if(page==='aulas')locateLesson()
if(page==='aula'){const h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}}
if('scrollRestoration' in history)history.scrollRestoration='manual'
$('nav').addEventListener('click',e=>{
 if(e.target.closest('a')?.hash==='#/aulas'&&location.hash==='#/aulas'&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
 e.preventDefault();resetAll()
 }
})
window.onhashchange=()=>{route();if(document.body.classList.contains('five'))focus5()};route()


// Delegação para os controles das páginas renderizadas dinamicamente.
function campusAction(event) {
 const control=event.target.closest('[data-'+event.type+']')
 if(!control)return
 switch(control.dataset[event.type]){
  case 'note': return writeNote(control.dataset.note,control.value)
  case 'step': return renderFive(Number(control.dataset.step),true)
  case 'lesson': return toggleLesson(Number(control.dataset.lesson))
  case 'focus0': focus5(); break
  case 'mode1': mode5(false); break
  case 'font2': font=Math.max(15,font-2);prefs(); break
  case 'font3': font=Math.min(25,font+2);prefs(); break
  case 'dark4': dark=!dark;prefs(); break
  case 'phase': flipPhase(control,control.getAttribute('aria-expanded')!=='true');syncExpand();break
  case 'bulk5': bulk(); break
  case 'resetAll6': resetAll(); break
  case 'award7': document.getElementById("award").close(); break
  case 'pickTrail': pickTrail(+control.value); break
  case 'choose8': choose(+control.value); break
  case 'location9': location.hash=control.value==='0'?'/aulas':'/f/'+control.value; break
  case 'adjust10': adjust5(-2); break
  case 'adjust11': adjust5(2); break
  case 'adjust12': adjust5(0); break
  case 'adjust13': adjust5(1); break
  case 'revealRequest14': revealRequest(); break
  case 'this15': control.setAttribute('aria-expanded',control.parentElement.classList.toggle('expanded')); break
  case 'mode16': mode5(true); break
  case 'renderFive17': renderFive(step5-1,true); break
  case 'renderFive18': renderFive(step5+1,true); break
  case 'complete19': complete5(); break
  case 'complete20': complete5(); break
 }
}
for(const type of ['click','change','input'])document.addEventListener(type,campusAction)

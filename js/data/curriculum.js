// Dados da grade curricular. Para atualizar, rode tools/build_curriculum.py.
// Não edite manualmente. Para atualizar, rode o script de novo.

export const PHASES = [
  {
    "number": 1,
    "title": "Base sólida",
    "modules": [
      {
        "number": 1,
        "title": "Ferramentas, Studio e debugging desde o início",
        "lessons": [
          {
            "title": "Conhecer onde cada objeto mora",
            "kind": "aula",
            "number": 1,
            "xp": 100
          },
          {
            "title": "Achar o erro lendo o Output",
            "kind": "aula",
            "number": 2,
            "xp": 100
          },
          {
            "title": "Pausar o jogo e inspecionar variáveis",
            "kind": "aula",
            "number": 3,
            "xp": 100
          },
          {
            "title": "Achar qualquer API na documentação oficial",
            "kind": "aula",
            "number": 4,
            "xp": 100
          },
          {
            "title": "Rodar seu primeiro script no jogo",
            "kind": "aula",
            "number": 5,
            "xp": 100
          },
          {
            "title": "Decidir onde cada script mora",
            "kind": "aula",
            "number": 6,
            "xp": 100
          },
          {
            "title": "Testar sozinho, em grupo e no celular",
            "kind": "aula",
            "number": 7,
            "xp": 100
          },
          {
            "title": "Nunca perder código usando Git",
            "kind": "aula",
            "number": 8,
            "xp": 100
          },
          {
            "title": "Editar scripts no VS Code com Rojo",
            "kind": "aula",
            "number": 9,
            "xp": 100
          },
          {
            "title": "Publicar um place privado de teste",
            "kind": "aula",
            "number": 10,
            "xp": 100
          },
          {
            "title": "Montar uma sala de treino depurável",
            "kind": "aula",
            "number": 11,
            "xp": 100
          }
        ],
        "project": {
          "title": "obby",
          "description": "obby curto e jogável, com moeda coletável, armadilha, plataforma temporária e placa de instruções, versionado no Git, testado em celular e com dois jogadores, com nota de entrega curta"
        }
      },
      {
        "number": 2,
        "title": "Luau I, dados, decisões e repetição",
        "lessons": [
          {
            "title": "Guardar dados do jogo em variáveis",
            "kind": "aula",
            "number": 12,
            "xp": 100
          },
          {
            "title": "Calcular dano e preço com operadores",
            "kind": "aula",
            "number": 13,
            "xp": 100
          },
          {
            "title": "Decidir recompensas e dano com if",
            "kind": "aula",
            "number": 14,
            "xp": 100
          },
          {
            "title": "Repetir ações até a condição parar",
            "kind": "aula",
            "number": 15,
            "xp": 100
          },
          {
            "title": "Gerar fileiras de moedas com for",
            "kind": "aula",
            "number": 16,
            "xp": 100
          },
          {
            "title": "Montar mensagens do jogo com strings",
            "kind": "aula",
            "number": 17,
            "xp": 100
          },
          {
            "title": "Tratar comandos digitados pelo jogador",
            "kind": "aula",
            "number": 18,
            "xp": 100
          },
          {
            "title": "Calcular dano com limites usando math",
            "kind": "aula",
            "number": 19,
            "xp": 100
          },
          {
            "title": "Sortear loot controlado com Random",
            "kind": "aula",
            "number": 20,
            "xp": 100
          },
          {
            "title": "Medir cooldown e recompensa diária",
            "kind": "aula",
            "number": 21,
            "xp": 100
          },
          {
            "title": "Montar um cofre de moedas jogável",
            "kind": "aula",
            "number": 22,
            "xp": 100
          }
        ],
        "project": {
          "title": "clicker/simulator",
          "description": "mini clicker jogável com HUD pronta fornecida (feia de propósito, para o aluno melhorar depois), clique com feedback, números subindo na tela, com cofre de moedas, baú de loot com chances, loja de preços calculados e recompensa diária simulada"
        }
      },
      {
        "number": 3,
        "title": "Luau II, tabelas e estruturas de dados de jogo",
        "lessons": [
          {
            "title": "Guardar itens numa lista sem buracos",
            "kind": "aula",
            "number": 23,
            "xp": 100
          },
          {
            "title": "Modelar um item como dicionário",
            "kind": "aula",
            "number": 24,
            "xp": 100
          },
          {
            "title": "Percorrer o inventário do jeito certo",
            "kind": "aula",
            "number": 25,
            "xp": 100
          },
          {
            "title": "Operar listas com a biblioteca table",
            "kind": "aula",
            "number": 26,
            "xp": 100
          },
          {
            "title": "Copiar itens sem alterar o original",
            "kind": "aula",
            "number": 27,
            "xp": 100
          },
          {
            "title": "Montar inventário com quantidade e limite",
            "kind": "aula",
            "number": 28,
            "xp": 100
          },
          {
            "title": "Escolher entre conjunto, fila e pilha",
            "kind": "aula",
            "number": 29,
            "xp": 100
          },
          {
            "title": "Buscar e ordenar sem travar o jogo",
            "kind": "aula",
            "number": 30,
            "xp": 100
          },
          {
            "title": "Congelar o balanceamento com table.freeze",
            "kind": "aula",
            "number": 31,
            "xp": 100
          },
          {
            "title": "Preparar dados para salvar e enviar",
            "kind": "aula",
            "number": 32,
            "xp": 100
          },
          {
            "title": "Provar que seu inventário funciona",
            "kind": "aula",
            "number": 33,
            "xp": 100
          }
        ],
        "project": {
          "title": "RPG de captura, a mochila",
          "description": "a mochila de um RPG de captura estilo Pokémon numa grade visual pronta desde a primeira aula, com slots que enchem, empilham e lotam na tela, com limite de itens, empilháveis, únicos, tabela de chances de captura, configuração congelada e testes automatizados simples"
        }
      },
      {
        "number": 4,
        "title": "Luau III, funções, tempo, tarefas e erros",
        "lessons": [
          {
            "title": "Escrever funções que avisam quando falham",
            "kind": "aula",
            "number": 34,
            "xp": 100
          },
          {
            "title": "Criar cooldown isolado por jogador",
            "kind": "aula",
            "number": 35,
            "xp": 100
          },
          {
            "title": "Ligar botões a comportamentos trocáveis",
            "kind": "aula",
            "number": 36,
            "xp": 100
          },
          {
            "title": "Percorrer pastas e receitas com recursão",
            "kind": "aula",
            "number": 37,
            "xp": 100
          },
          {
            "title": "Usar pcall sem derrubar o sistema",
            "kind": "aula",
            "number": 38,
            "xp": 100
          },
          {
            "title": "Controlar o tempo com a biblioteca task",
            "kind": "aula",
            "number": 39,
            "xp": 100
          },
          {
            "title": "Trocar wait e spawn pela biblioteca task",
            "kind": "aula",
            "number": 40,
            "xp": 100
          },
          {
            "title": "Impedir dano repetido com cooldown",
            "kind": "aula",
            "number": 41,
            "xp": 100
          },
          {
            "title": "Modelar porta e NPC com estados",
            "kind": "aula",
            "number": 42,
            "xp": 100
          },
          {
            "title": "Processar recompensas uma por vez",
            "kind": "aula",
            "number": 43,
            "xp": 100
          },
          {
            "title": "Medir o custo antes de otimizar",
            "kind": "aula",
            "number": 44,
            "xp": 100
          },
          {
            "title": "Revalidar jogador e objeto após yield",
            "kind": "reforco",
            "number": 45,
            "xp": 100
          }
        ],
        "project": {
          "title": "luta, o golpe especial",
          "description": "o golpe especial de um jogo de luta estilo Street Fighter aplicado num boneco lutador com barra de vida, impacto e cooldown visível, com cooldown, duração, cancelamento ao morrer, barra de stamina, mensagens de erro e proteção contra uso repetido, com teste de repetição rápida"
        }
      },
      {
        "number": 5,
        "title": "Instances, serviços, atributos, tags e eventos",
        "lessons": [
          {
            "title": "Pedir serviços do jeito certo com GetService",
            "kind": "aula",
            "number": 46,
            "xp": 100
          },
          {
            "title": "Criar e destruir Instances por código",
            "kind": "aula",
            "number": 47,
            "xp": 100
          },
          {
            "title": "Achar objetos sem erro com WaitForChild",
            "kind": "aula",
            "number": 48,
            "xp": 100
          },
          {
            "title": "Decidir o que replica para o cliente",
            "kind": "aula",
            "number": 49,
            "xp": 100
          },
          {
            "title": "Escolher script local, tag ou ModuleScript",
            "kind": "aula",
            "number": 50,
            "xp": 100
          },
          {
            "title": "Guardar vida e dano em Attributes",
            "kind": "aula",
            "number": 51,
            "xp": 100
          },
          {
            "title": "Escolher onde guardar o estado do objeto",
            "kind": "aula",
            "number": 52,
            "xp": 100
          },
          {
            "title": "Ligar comportamento com tags do CollectionService",
            "kind": "aula",
            "number": 53,
            "xp": 100
          },
          {
            "title": "Escolher a forma leve de tratar objetos",
            "kind": "aula",
            "number": 54,
            "xp": 100
          },
          {
            "title": "Reagir a eventos sem vazar conexões",
            "kind": "aula",
            "number": 55,
            "xp": 100
          },
          {
            "title": "Coletar e abrir com ProximityPrompt",
            "kind": "aula",
            "number": 56,
            "xp": 100
          },
          {
            "title": "Tratar entrada, respawn e saída do jogador",
            "kind": "aula",
            "number": 57,
            "xp": 100
          }
        ],
        "project": {
          "title": "arena de sobrevivência",
          "description": "arena de sobrevivência configurável com moedas, armadilhas e spawners de inimigos por tags e atributos, onde mudar dano, recompensa e tempo de respawn é mudar configuração, não código"
        }
      },
      {
        "number": 6,
        "title": "ModuleScripts, tipagem e OOP",
        "lessons": [
          {
            "title": "Reutilizar regras com seu primeiro ModuleScript",
            "kind": "aula",
            "number": 58,
            "xp": 100
          },
          {
            "title": "Evitar estado compartilhado entre jogadores",
            "kind": "aula",
            "number": 59,
            "xp": 100
          },
          {
            "title": "Ligar sistemas só com Init e Start",
            "kind": "aula",
            "number": 60,
            "xp": 100
          },
          {
            "title": "Decidir quando código vira ModuleScript",
            "kind": "aula",
            "number": 61,
            "xp": 100
          },
          {
            "title": "Achar erros antes com modo strict",
            "kind": "aula",
            "number": 62,
            "xp": 100
          },
          {
            "title": "Tipar regras do jogo com uniões",
            "kind": "aula",
            "number": 63,
            "xp": 100
          },
          {
            "title": "Compartilhar tipos entre módulos com segurança",
            "kind": "aula",
            "number": 64,
            "xp": 100
          },
          {
            "title": "Criar inimigos independentes com construtor",
            "kind": "aula",
            "number": 65,
            "xp": 100
          },
          {
            "title": "Compartilhar métodos com metatable e __index",
            "kind": "aula",
            "number": 66,
            "xp": 100
          },
          {
            "title": "Montar entidades por peças, sem herança",
            "kind": "aula",
            "number": 67,
            "xp": 100
          },
          {
            "title": "Destruir sem vazar e reusar com pool",
            "kind": "aula",
            "number": 68,
            "xp": 100
          },
          {
            "title": "Organizar limpeza com Maid e Trove",
            "kind": "reforco",
            "number": 69,
            "xp": 100
          },
          {
            "title": "Validar dados de fora antes de confiar",
            "kind": "reforco",
            "number": 70,
            "xp": 100
          }
        ],
        "project": {
          "title": "tower defense, as ondas",
          "description": "um tower defense jogável com uma torre simples pronta atirando, e horda de inimigos orientada a objetos em três tipos, spawn controlado, morte, recompensa, limpeza completa, módulos tipados em strict e testes dos módulos principais"
        }
      }
    ]
  },
  {
    "number": 2,
    "title": "Mundo jogável",
    "modules": [
      {
        "number": 7,
        "title": "Matemática 3D, Parts e construção do mundo",
        "lessons": [
          {
            "title": "Medir distância e direção com Vector3",
            "kind": "aula",
            "number": 71,
            "xp": 100
          },
          {
            "title": "Detectar alvo na frente com Dot",
            "kind": "aula",
            "number": 72,
            "xp": 100
          },
          {
            "title": "Posicionar e rotacionar objetos com CFrame",
            "kind": "aula",
            "number": 73,
            "xp": 100
          },
          {
            "title": "Mover objetos com curvas e Lerp",
            "kind": "aula",
            "number": 74,
            "xp": 100
          },
          {
            "title": "Montar cenário leve com Parts",
            "kind": "aula",
            "number": 75,
            "xp": 100
          },
          {
            "title": "Mover construções inteiras como Model",
            "kind": "aula",
            "number": 76,
            "xp": 100
          },
          {
            "title": "Importar sua arte com MeshPart",
            "kind": "aula",
            "number": 77,
            "xp": 100
          },
          {
            "title": "Criar terreno com água e morros",
            "kind": "aula",
            "number": 78,
            "xp": 100
          },
          {
            "title": "Dar clima ao mundo com Lighting",
            "kind": "aula",
            "number": 79,
            "xp": 100
          },
          {
            "title": "Usar Color3, Enum e outros datatypes",
            "kind": "aula",
            "number": 80,
            "xp": 100
          },
          {
            "title": "Contar Instances e medir o cenário",
            "kind": "aula",
            "number": 81,
            "xp": 100
          }
        ],
        "project": {
          "title": "mundo aberto/sobrevivência, a ilha",
          "description": "ilha jogável de um jogo de sobrevivência construída com Parts, MeshParts e Terrain, com ciclo de dia e noite, prop importado, colocação em grade e relatório curto de custo da cena"
        }
      },
      {
        "number": 8,
        "title": "Personagem, Humanoid, Tools e avatar",
        "lessons": [
          {
            "title": "Entender R6, R15 e HumanoidRootPart",
            "kind": "aula",
            "number": 82,
            "xp": 100
          },
          {
            "title": "Controlar vida, velocidade e pulo",
            "kind": "aula",
            "number": 83,
            "xp": 100
          },
          {
            "title": "Nascer no lugar e time certos",
            "kind": "aula",
            "number": 84,
            "xp": 100
          },
          {
            "title": "Criar uma ferramenta equipável na mão",
            "kind": "aula",
            "number": 85,
            "xp": 100
          },
          {
            "title": "Validar o dano da Tool no servidor",
            "kind": "aula",
            "number": 86,
            "xp": 100
          },
          {
            "title": "Tocar animações sem cortes bruscos",
            "kind": "aula",
            "number": 87,
            "xp": 100
          },
          {
            "title": "Acertar dano e som no frame certo",
            "kind": "aula",
            "number": 88,
            "xp": 100
          },
          {
            "title": "Criar e publicar sua própria animação",
            "kind": "aula",
            "number": 89,
            "xp": 100
          },
          {
            "title": "Fazer mão e cabeça seguirem alvos",
            "kind": "aula",
            "number": 90,
            "xp": 100
          },
          {
            "title": "Montar visual com HumanoidDescription",
            "kind": "aula",
            "number": 91,
            "xp": 100
          },
          {
            "title": "Cair com ragdoll sem travar",
            "kind": "aula",
            "number": 92,
            "xp": 100
          },
          {
            "title": "Criar animações com timing e antecipação",
            "kind": "reforco",
            "number": 93,
            "xp": 100
          }
        ],
        "project": {
          "title": "roleplay/social, o personagem",
          "description": "personagem completo de um jogo de roleplay, com ferramenta validada, animações próprias com marcadores, spawn por time, visual customizável e ragdoll de explosão"
        }
      },
      {
        "number": 9,
        "title": "Input, câmera e movimento",
        "lessons": [
          {
            "title": "Ler teclado, mouse, toque e gamepad",
            "kind": "aula",
            "number": 94,
            "xp": 100
          },
          {
            "title": "Mostrar ações só no contexto certo",
            "kind": "aula",
            "number": 95,
            "xp": 100
          },
          {
            "title": "Escolher a camada certa de input",
            "kind": "aula",
            "number": 96,
            "xp": 100
          },
          {
            "title": "Trocar entre primeira e terceira pessoa",
            "kind": "aula",
            "number": 97,
            "xp": 100
          },
          {
            "title": "Dar impacto à câmera sem enjoar",
            "kind": "aula",
            "number": 98,
            "xp": 100
          },
          {
            "title": "Fazer cutscenes e devolver o controle",
            "kind": "aula",
            "number": 99,
            "xp": 100
          },
          {
            "title": "Criar corrida, agachar e deslizar",
            "kind": "aula",
            "number": 100,
            "xp": 100
          },
          {
            "title": "Pular duplo, escalar e usar gancho",
            "kind": "aula",
            "number": 101,
            "xp": 100
          },
          {
            "title": "Mirar exatamente onde o jogador aponta",
            "kind": "aula",
            "number": 102,
            "xp": 100
          },
          {
            "title": "Jogar e navegar menus sem mouse",
            "kind": "aula",
            "number": 103,
            "xp": 100
          },
          {
            "title": "Guardar comandos para combos responsivos",
            "kind": "aula",
            "number": 104,
            "xp": 100
          },
          {
            "title": "Testar game feel com números medidos",
            "kind": "reforco",
            "number": 105,
            "xp": 100
          }
        ],
        "project": {
          "title": "platformer",
          "description": "platformer curto com kit de movimento completo: dash, corrida com stamina, pulo duplo, câmera trocável, mira e suporte a teclado, celular e controle"
        }
      },
      {
        "number": 10,
        "title": "UI responsiva e experiência do jogador",
        "lessons": [
          {
            "title": "Fazer HUD que sobrevive ao respawn",
            "kind": "aula",
            "number": 106,
            "xp": 100
          },
          {
            "title": "Montar telas com Frame, botão e texto",
            "kind": "aula",
            "number": 107,
            "xp": 100
          },
          {
            "title": "Adaptar a interface a qualquer tela",
            "kind": "aula",
            "number": 108,
            "xp": 100
          },
          {
            "title": "Organizar listas e grades automaticamente",
            "kind": "aula",
            "number": 109,
            "xp": 100
          },
          {
            "title": "Deixar a interface limpa e legível",
            "kind": "aula",
            "number": 110,
            "xp": 100
          },
          {
            "title": "Mostrar nome e vida sobre NPCs",
            "kind": "aula",
            "number": 111,
            "xp": 100
          },
          {
            "title": "Mostrar itens 3D dentro da interface",
            "kind": "aula",
            "number": 112,
            "xp": 100
          },
          {
            "title": "Mostrar botão ativo, carregando ou com erro",
            "kind": "aula",
            "number": 113,
            "xp": 100
          },
          {
            "title": "Capturar texto digitado sem travar",
            "kind": "aula",
            "number": 114,
            "xp": 100
          },
          {
            "title": "Ensinar jogando desde a primeira ação",
            "kind": "aula",
            "number": 115,
            "xp": 100
          },
          {
            "title": "Mudar o visual inteiro num lugar",
            "kind": "aula",
            "number": 116,
            "xp": 100
          },
          {
            "title": "Projetar HUD de combate profissional",
            "kind": "reforco",
            "number": 117,
            "xp": 100
          }
        ],
        "project": {
          "title": "tycoon, a interface",
          "description": "tycoon jogável de 1 minuto com interface completa, HUD de dinheiro, inventário em grade, loja de melhorias, missões, tutorial e configurações, testada em celular pequeno, tablet e PC"
        }
      },
      {
        "number": 11,
        "title": "Física, constraints e consultas espaciais",
        "lessons": [
          {
            "title": "Atirar com raycast sem acertar você",
            "kind": "aula",
            "number": 118,
            "xp": 100
          },
          {
            "title": "Detectar explosões e golpes em área",
            "kind": "aula",
            "number": 119,
            "xp": 100
          },
          {
            "title": "Escolher entre Touched, raycast e área",
            "kind": "aula",
            "number": 120,
            "xp": 100
          },
          {
            "title": "Empurrar, lançar e frear objetos físicos",
            "kind": "aula",
            "number": 121,
            "xp": 100
          },
          {
            "title": "Ligar peças e fazer portas giratórias",
            "kind": "aula",
            "number": 122,
            "xp": 100
          },
          {
            "title": "Mover elevadores e plataformas com força",
            "kind": "aula",
            "number": 123,
            "xp": 100
          },
          {
            "title": "Fazer cordas, molas e balanços físicos",
            "kind": "aula",
            "number": 124,
            "xp": 100
          },
          {
            "title": "Decidir quem simula cada objeto físico",
            "kind": "aula",
            "number": 125,
            "xp": 100
          },
          {
            "title": "Controlar quem colide com quem",
            "kind": "aula",
            "number": 126,
            "xp": 100
          },
          {
            "title": "Escolher projétil físico ou simulado",
            "kind": "aula",
            "number": 127,
            "xp": 100
          },
          {
            "title": "Fazer carro e barco jogáveis",
            "kind": "aula",
            "number": 128,
            "xp": 100
          },
          {
            "title": "Ajustar a física para melhorar o feel",
            "kind": "reforco",
            "number": 129,
            "xp": 100
          }
        ],
        "project": {
          "title": "FPS",
          "description": "arena FPS pequena com arma de raycast, projétil, explosão em área, plataforma móvel, dash e validação de acerto sem dano através de parede"
        }
      },
      {
        "number": 12,
        "title": "Animação, áudio, luz e efeitos",
        "lessons": [
          {
            "title": "Animar patrulha, perseguição e ataque",
            "kind": "aula",
            "number": 130,
            "xp": 100
          },
          {
            "title": "Misturar animações sem cortes visíveis",
            "kind": "aula",
            "number": 131,
            "xp": 100
          },
          {
            "title": "Animar propriedades com TweenService",
            "kind": "aula",
            "number": 132,
            "xp": 100
          },
          {
            "title": "Escolher entre tween, lerp e animação",
            "kind": "aula",
            "number": 133,
            "xp": 100
          },
          {
            "title": "Posicionar sons 3D e equilibrar música",
            "kind": "aula",
            "number": 134,
            "xp": 100
          },
          {
            "title": "Usar AudioPlayer, AudioEmitter e AudioListener",
            "kind": "aula",
            "number": 135,
            "xp": 100
          },
          {
            "title": "Fazer explosões bonitas sem travar",
            "kind": "aula",
            "number": 136,
            "xp": 100
          },
          {
            "title": "Criar rastros de espada e projétil",
            "kind": "aula",
            "number": 137,
            "xp": 100
          },
          {
            "title": "Mostrar o acerto sem usar texto",
            "kind": "aula",
            "number": 138,
            "xp": 100
          },
          {
            "title": "Decidir onde cada efeito deve nascer",
            "kind": "aula",
            "number": 139,
            "xp": 100
          },
          {
            "title": "Dar clima visual sem pesar",
            "kind": "aula",
            "number": 140,
            "xp": 100
          },
          {
            "title": "Organizar input, câmera, HUD e efeitos",
            "kind": "aula",
            "number": 141,
            "xp": 100
          },
          {
            "title": "Ligar animações num grafo visual",
            "kind": "aula",
            "number": 142,
            "xp": 100
          },
          {
            "title": "Mixar áudio e efeitos como profissional",
            "kind": "reforco",
            "number": 143,
            "xp": 100
          }
        ],
        "project": {
          "title": "luta corpo a corpo",
          "description": "duelo de luta corpo a corpo estilo Street Fighter com game feel completo: animação, som posicional, partículas limitadas, feedback de acerto, morte e recompensa, legível sem texto"
        }
      }
    ]
  },
  {
    "number": 3,
    "title": "Multiplayer e sistemas de jogo",
    "modules": [
      {
        "number": 13,
        "title": "Cliente e servidor, replicação e segurança",
        "lessons": [
          {
            "title": "Entender quem manda, cliente ou servidor",
            "kind": "aula",
            "number": 144,
            "xp": 100
          },
          {
            "title": "Pedir ao servidor com RemoteEvent",
            "kind": "aula",
            "number": 145,
            "xp": 100
          },
          {
            "title": "Escolher entre RemoteEvent, RemoteFunction e Bindable",
            "kind": "aula",
            "number": 146,
            "xp": 100
          },
          {
            "title": "Enviar efeito descartável com UnreliableRemoteEvent",
            "kind": "aula",
            "number": 147,
            "xp": 100
          },
          {
            "title": "Validar todo pedido que chega ao servidor",
            "kind": "aula",
            "number": 148,
            "xp": 100
          },
          {
            "title": "Limitar spam de pedidos e registrar abuso",
            "kind": "aula",
            "number": 149,
            "xp": 100
          },
          {
            "title": "Esconder segredos longe do cliente",
            "kind": "aula",
            "number": 150,
            "xp": 100
          },
          {
            "title": "Atualizar o HUD sem inundar a rede",
            "kind": "aula",
            "number": 151,
            "xp": 100
          },
          {
            "title": "Deixar o jogo rápido apesar da latência",
            "kind": "aula",
            "number": 152,
            "xp": 100
          },
          {
            "title": "Detectar teleporte e voo sem punir lag",
            "kind": "aula",
            "number": 153,
            "xp": 100
          },
          {
            "title": "Carregar o mundo grande com StreamingEnabled",
            "kind": "aula",
            "number": 154,
            "xp": 100
          },
          {
            "title": "Atacar seu próprio jogo procurando exploits",
            "kind": "aula",
            "number": 155,
            "xp": 100
          },
          {
            "title": "Validar clique, toque e ProximityPrompt no servidor",
            "kind": "reforco",
            "number": 156,
            "xp": 100
          },
          {
            "title": "Proteger movimento contra fly e teleporte",
            "kind": "reforco",
            "number": 157,
            "xp": 100
          },
          {
            "title": "Evitar duplicação quando compra tem yield",
            "kind": "reforco",
            "number": 158,
            "xp": 100
          },
          {
            "title": "Sincronizar tempo e compensar lag no tiro",
            "kind": "reforco",
            "number": 159,
            "xp": 100
          }
        ],
        "project": {
          "title": "battle royale, loja e combate seguros",
          "description": "battle royale para dois jogadores com loja e combate autoritativos e modo hacker: cada ataque bloqueado aparece na tela com placar de trapaças impedidas, mais validação, rate limit e log"
        }
      },
      {
        "number": 14,
        "title": "Arquitetura e organização de código em escala",
        "lessons": [
          {
            "title": "Organizar as pastas do jogo inteiro",
            "kind": "aula",
            "number": 160,
            "xp": 100
          },
          {
            "title": "Decidir onde cada sistema novo mora",
            "kind": "aula",
            "number": 161,
            "xp": 100
          },
          {
            "title": "Montar Service e Controller sem misturar papéis",
            "kind": "aula",
            "number": 162,
            "xp": 100
          },
          {
            "title": "Fazer sistemas conversarem com sinais próprios",
            "kind": "aula",
            "number": 163,
            "xp": 100
          },
          {
            "title": "Escolher entre BindableEvent, Signal e require",
            "kind": "aula",
            "number": 164,
            "xp": 100
          },
          {
            "title": "Balancear tudo num módulo de configuração",
            "kind": "aula",
            "number": 165,
            "xp": 100
          },
          {
            "title": "Testar sistemas injetando as dependências",
            "kind": "aula",
            "number": 166,
            "xp": 100
          },
          {
            "title": "Escolher entre classes, composição e ECS",
            "kind": "aula",
            "number": 167,
            "xp": 100
          },
          {
            "title": "Refatorar código antigo sem quebrar nada",
            "kind": "aula",
            "number": 168,
            "xp": 100
          },
          {
            "title": "Arrumar projeto bagunçado em passos seguros",
            "kind": "aula",
            "number": 169,
            "xp": 100
          },
          {
            "title": "Desenhar e registrar decisões de arquitetura",
            "kind": "aula",
            "number": 170,
            "xp": 100
          },
          {
            "title": "Escolher Heartbeat, Stepped ou RenderStepped",
            "kind": "aula",
            "number": 171,
            "xp": 100
          },
          {
            "title": "Cuidar da API pública e do estado",
            "kind": "reforco",
            "number": 172,
            "xp": 100
          }
        ],
        "project": {
          "title": "RPG de ação, a arquitetura",
          "description": "fatia jogável de 5 minutos de um RPG de ação novo (missão, inimigo e chefe) construída sobre arquitetura completa, com serviços de jogador, economia, missão e inimigos, controladores de HUD e entrada, configuração central, eventos internos, diagrama e testes"
        }
      },
      {
        "number": 15,
        "title": "Combate, armas e habilidades",
        "lessons": [
          {
            "title": "Construir uma arma de fogo completa",
            "kind": "aula",
            "number": 173,
            "xp": 100
          },
          {
            "title": "Validar o acerto do tiro no servidor",
            "kind": "aula",
            "number": 174,
            "xp": 100
          },
          {
            "title": "Fazer espada acertar só na frente",
            "kind": "aula",
            "number": 175,
            "xp": 100
          },
          {
            "title": "Usar habilidade sem burlar o cooldown",
            "kind": "aula",
            "number": 176,
            "xp": 100
          },
          {
            "title": "Aplicar veneno, buff e escudo sem duplicar",
            "kind": "aula",
            "number": 177,
            "xp": 100
          },
          {
            "title": "Calcular dano, defesa e crítico",
            "kind": "aula",
            "number": 178,
            "xp": 100
          },
          {
            "title": "Lançar projéteis e criar áreas de dano",
            "kind": "aula",
            "number": 179,
            "xp": 100
          },
          {
            "title": "Registrar morte, respawn e placar",
            "kind": "aula",
            "number": 180,
            "xp": 100
          },
          {
            "title": "Balancear armas por números, não achismo",
            "kind": "aula",
            "number": 181,
            "xp": 100
          },
          {
            "title": "Detectar trapaça no combate sem acusar inocente",
            "kind": "aula",
            "number": 182,
            "xp": 100
          },
          {
            "title": "Segurar muitos projéteis sem derrubar o servidor",
            "kind": "aula",
            "number": 183,
            "xp": 100
          },
          {
            "title": "Medir startup, acerto e recuperação do golpe",
            "kind": "reforco",
            "number": 184,
            "xp": 100
          }
        ],
        "project": {
          "title": "arena PvP/FPS multiplayer",
          "description": "arena PvP para vários jogadores com arma de fogo validada, espada com combo, habilidade com cooldown, status, placar e relatório de equilíbrio"
        }
      },
      {
        "number": 16,
        "title": "Pathfinding e IA de jogo",
        "lessons": [
          {
            "title": "Escolher entre PathfindingService e movimento direto",
            "kind": "aula",
            "number": 185,
            "xp": 100
          },
          {
            "title": "Fazer o NPC desviar de paredes",
            "kind": "aula",
            "number": 186,
            "xp": 100
          },
          {
            "title": "Seguir waypoints pulando e chegando certo",
            "kind": "aula",
            "number": 187,
            "xp": 100
          },
          {
            "title": "Perseguir alvo móvel sem recalcular sempre",
            "kind": "aula",
            "number": 188,
            "xp": 100
          },
          {
            "title": "Recuperar NPC quando o caminho bloqueia",
            "kind": "aula",
            "number": 189,
            "xp": 100
          },
          {
            "title": "Ajustar tamanho e pulo do agente",
            "kind": "aula",
            "number": 190,
            "xp": 100
          },
          {
            "title": "Fazer NPC evitar lava e preferir estrada",
            "kind": "aula",
            "number": 191,
            "xp": 100
          },
          {
            "title": "Fazer NPC enxergar e ouvir o jogador",
            "kind": "aula",
            "number": 192,
            "xp": 100
          },
          {
            "title": "Montar IA com patrulha, perseguição e fuga",
            "kind": "aula",
            "number": 193,
            "xp": 100
          },
          {
            "title": "Decidir ações com behavior tree e utility",
            "kind": "aula",
            "number": 194,
            "xp": 100
          },
          {
            "title": "Cercar o jogador sem empilhar NPCs",
            "kind": "aula",
            "number": 195,
            "xp": 100
          },
          {
            "title": "Rodar dezenas de NPCs sem travar",
            "kind": "aula",
            "number": 196,
            "xp": 100
          },
          {
            "title": "Conhecer limites e falhas do pathfinding",
            "kind": "reforco",
            "number": 197,
            "xp": 100
          },
          {
            "title": "Fazer NPC voar, nadar e acompanhar",
            "kind": "reforco",
            "number": 198,
            "xp": 100
          }
        ],
        "project": {
          "title": "horror/furtivo",
          "description": "jogo de horror furtivo com guarda inteligente que patrulha, percebe, persegue desviando, ataca com cooldown, perde o alvo, investiga e retorna, funcionando com vários guardas sem derrubar o frame rate"
        }
      },
      {
        "number": 17,
        "title": "Inventário, loja, economia, missões e progressão",
        "lessons": [
          {
            "title": "Montar inventário em grade com arrastar",
            "kind": "aula",
            "number": 199,
            "xp": 100
          },
          {
            "title": "Equipar itens e somar os bônus",
            "kind": "aula",
            "number": 200,
            "xp": 100
          },
          {
            "title": "Comprar e vender na loja sem duplicar",
            "kind": "aula",
            "number": 201,
            "xp": 100
          },
          {
            "title": "Controlar entrada e saída de moeda",
            "kind": "aula",
            "number": 202,
            "xp": 100
          },
          {
            "title": "Criar missão com diálogo e recompensa",
            "kind": "aula",
            "number": 203,
            "xp": 100
          },
          {
            "title": "Subir de nível e escolher habilidades",
            "kind": "aula",
            "number": 204,
            "xp": 100
          },
          {
            "title": "Craftar itens e construir no mundo",
            "kind": "aula",
            "number": 205,
            "xp": 100
          },
          {
            "title": "Trocar itens sem golpe nem duplicação",
            "kind": "aula",
            "number": 206,
            "xp": 100
          },
          {
            "title": "Sortear loot mostrando as chances",
            "kind": "aula",
            "number": 207,
            "xp": 100
          },
          {
            "title": "Capturar criaturas e batalhar por turnos",
            "kind": "aula",
            "number": 208,
            "xp": 100
          },
          {
            "title": "Montar tycoon com coleta e multiplicadores",
            "kind": "aula",
            "number": 209,
            "xp": 100
          }
        ],
        "project": {
          "title": "RPG/sobrevivência com crafting",
          "description": "vila de RPG jogável com inventário em grade, loja, missões em cadeia, crafting, progressão e troca segura entre jogadores"
        }
      },
      {
        "number": 18,
        "title": "Dados, persistência e ranking",
        "lessons": [
          {
            "title": "Salvar progresso com DataStore",
            "kind": "aula",
            "number": 210,
            "xp": 100
          },
          {
            "title": "Fazer perfil crescer sem quebrar saves",
            "kind": "aula",
            "number": 211,
            "xp": 100
          },
          {
            "title": "Atualizar save com UpdateAsync sem sobrescrever",
            "kind": "aula",
            "number": 212,
            "xp": 100
          },
          {
            "title": "Repetir salvamento falho sem estourar orçamento",
            "kind": "aula",
            "number": 213,
            "xp": 100
          },
          {
            "title": "Salvar na hora certa com BindToClose",
            "kind": "aula",
            "number": 214,
            "xp": 100
          },
          {
            "title": "Travar sessão para dois servidores não brigarem",
            "kind": "aula",
            "number": 215,
            "xp": 100
          },
          {
            "title": "Migrar save antigo sem perder progresso",
            "kind": "aula",
            "number": 216,
            "xp": 100
          },
          {
            "title": "Debitar e entregar compra sem inconsistência",
            "kind": "aula",
            "number": 217,
            "xp": 100
          },
          {
            "title": "Montar ranking global com OrderedDataStore",
            "kind": "aula",
            "number": 218,
            "xp": 100
          },
          {
            "title": "Recuperar save corrompido e apagar dados",
            "kind": "aula",
            "number": 219,
            "xp": 100
          },
          {
            "title": "Compartilhar dado temporário com MemoryStore",
            "kind": "aula",
            "number": 220,
            "xp": 100
          },
          {
            "title": "Escolher entre DataStore, MemoryStore e MessagingService",
            "kind": "aula",
            "number": 221,
            "xp": 100
          },
          {
            "title": "Usar ranking oficial sem estourar orçamento",
            "kind": "aula",
            "number": 222,
            "xp": 100
          },
          {
            "title": "Nunca salvar por cima de load falho",
            "kind": "reforco",
            "number": 223,
            "xp": 100
          }
        ],
        "project": {
          "title": "simulator com save e ranking",
          "description": "simulator com perfil persistente profissional, session locking, autosave, migração, retry, economia consistente, ranking global e recuperação de erro provada em teste de queda"
        }
      },
      {
        "number": 19,
        "title": "Modos de jogo, mundo e gêneros",
        "lessons": [
          {
            "title": "Montar rodada que começa e recomeça limpa",
            "kind": "aula",
            "number": 224,
            "xp": 100
          },
          {
            "title": "Balancear times e spawn justo",
            "kind": "aula",
            "number": 225,
            "xp": 100
          },
          {
            "title": "Construir obby com checkpoint salvo",
            "kind": "aula",
            "number": 226,
            "xp": 100
          },
          {
            "title": "Construir tower defense com ondas",
            "kind": "aula",
            "number": 227,
            "xp": 100
          },
          {
            "title": "Fazer corrida de carro justa",
            "kind": "aula",
            "number": 228,
            "xp": 100
          },
          {
            "title": "Criar zona que encolhe no battle royale",
            "kind": "aula",
            "number": 229,
            "xp": 100
          },
          {
            "title": "Criar horror com fome, lanterna e perseguição",
            "kind": "aula",
            "number": 230,
            "xp": 100
          },
          {
            "title": "Fazer esporte com bola e gol",
            "kind": "aula",
            "number": 231,
            "xp": 100
          },
          {
            "title": "Criar puzzle e ganho offline idle",
            "kind": "aula",
            "number": 232,
            "xp": 100
          },
          {
            "title": "Gerar mapa novo a cada seed",
            "kind": "aula",
            "number": 233,
            "xp": 100
          },
          {
            "title": "Ajustar suspensão, drift e checkpoint da corrida",
            "kind": "reforco",
            "number": 234,
            "xp": 100
          },
          {
            "title": "Completar tower defense com mira inteligente",
            "kind": "reforco",
            "number": 235,
            "xp": 100
          }
        ],
        "project": {
          "title": "corrida de carro",
          "description": "jogo de corrida completo, com carro físico, checkpoints de volta, drift com impulso, item de caixa, posição por progresso na pista, placar e reinício limpo. Quem preferir pode trocar por outro gênero deste módulo (tower defense, battle royale, esporte com bola, puzzle, roguelike), desde que seja um mini jogo inteiro e novo"
        }
      }
    ]
  },
  {
    "number": 4,
    "title": "Plataforma completa",
    "modules": [
      {
        "number": 20,
        "title": "Multi-place e multi-servidor",
        "lessons": [
          {
            "title": "Distinguir experiência, place e servidor",
            "kind": "aula",
            "number": 236,
            "xp": 100
          },
          {
            "title": "Mover jogadores entre places com TeleportService",
            "kind": "aula",
            "number": 237,
            "xp": 100
          },
          {
            "title": "Não confiar nos dados do TeleportData",
            "kind": "aula",
            "number": 238,
            "xp": 100
          },
          {
            "title": "Criar partida fechada em servidor reservado",
            "kind": "aula",
            "number": 239,
            "xp": 100
          },
          {
            "title": "Formar partidas por nível com fila",
            "kind": "aula",
            "number": 240,
            "xp": 100
          },
          {
            "title": "Teleportar o grupo inteiro sem separar",
            "kind": "aula",
            "number": 241,
            "xp": 100
          },
          {
            "title": "Avisar todos os servidores com MessagingService",
            "kind": "aula",
            "number": 242,
            "xp": 100
          },
          {
            "title": "Escolher MessagingService, MemoryStore ou DataStore",
            "kind": "aula",
            "number": 243,
            "xp": 100
          },
          {
            "title": "Atualizar o jogo migrando os jogadores",
            "kind": "aula",
            "number": 244,
            "xp": 100
          },
          {
            "title": "Sincronizar ranking, loja e leilão globais",
            "kind": "aula",
            "number": 245,
            "xp": 100
          },
          {
            "title": "Testar vários servidores antes de lançar",
            "kind": "aula",
            "number": 246,
            "xp": 100
          },
          {
            "title": "Compartilhar código e dados entre places",
            "kind": "aula",
            "number": 247,
            "xp": 100
          },
          {
            "title": "Blindar teleport e fila de matchmaking",
            "kind": "reforco",
            "number": 248,
            "xp": 100
          }
        ],
        "project": {
          "title": "minigames/party com matchmaking",
          "description": "jogo de minigames com lobby, matchmaking por fila, servidor reservado de partida, evento global por mensagem e soft shutdown testado"
        }
      },
      {
        "number": 21,
        "title": "Chat, social e conformidade",
        "lessons": [
          {
            "title": "Criar canais e comandos no TextChatService",
            "kind": "aula",
            "number": 249,
            "xp": 100
          },
          {
            "title": "Filtrar texto do jogador com TextService",
            "kind": "aula",
            "number": 250,
            "xp": 100
          },
          {
            "title": "Consultar permissões do jogador com PolicyService",
            "kind": "aula",
            "number": 251,
            "xp": 100
          },
          {
            "title": "Conceder badges de conquista uma vez",
            "kind": "aula",
            "number": 252,
            "xp": 100
          },
          {
            "title": "Dar benefícios por cargo no grupo",
            "kind": "aula",
            "number": 253,
            "xp": 100
          },
          {
            "title": "Convidar amigos para jogar junto",
            "kind": "aula",
            "number": 254,
            "xp": 100
          },
          {
            "title": "Montar sistema social de roleplay",
            "kind": "aula",
            "number": 255,
            "xp": 100
          },
          {
            "title": "Banir com evidência usando BanAsync",
            "kind": "aula",
            "number": 256,
            "xp": 100
          },
          {
            "title": "Ligar voz com controle e denúncia",
            "kind": "aula",
            "number": 257,
            "xp": 100
          },
          {
            "title": "Classificar maturidade e proteger dados pessoais",
            "kind": "aula",
            "number": 258,
            "xp": 100
          },
          {
            "title": "Traduzir textos com LocalizationService",
            "kind": "aula",
            "number": 259,
            "xp": 100
          }
        ],
        "project": {
          "title": "roleplay/social com comunidade",
          "description": "praça de roleplay jogável com chat por proximidade, comandos, filtro em todo texto livre, badges, benefício de grupo, moderação com registro e política aplicada na loja"
        }
      },
      {
        "number": 22,
        "title": "Monetização correta e economia real",
        "lessons": [
          {
            "title": "Vender benefícios únicos com game passes",
            "kind": "aula",
            "number": 260,
            "xp": 100
          },
          {
            "title": "Processar recibos de developer products",
            "kind": "aula",
            "number": 261,
            "xp": 100
          },
          {
            "title": "Não perder compra se entrega falhar",
            "kind": "aula",
            "number": 262,
            "xp": 100
          },
          {
            "title": "Gerenciar assinaturas, Plus e Creator Rewards",
            "kind": "aula",
            "number": 263,
            "xp": 100
          },
          {
            "title": "Entender preço regional e sua receita",
            "kind": "aula",
            "number": 264,
            "xp": 100
          },
          {
            "title": "Montar loja clara sem enganar jogadores",
            "kind": "aula",
            "number": 265,
            "xp": 100
          },
          {
            "title": "Criar battle pass e recompensa diária",
            "kind": "aula",
            "number": 266,
            "xp": 100
          },
          {
            "title": "Monetizar com anúncios sem quebrar partidas",
            "kind": "aula",
            "number": 267,
            "xp": 100
          },
          {
            "title": "Avaliar riscos de transferir Robux",
            "kind": "aula",
            "number": 268,
            "xp": 100
          },
          {
            "title": "Testar a loja antes de cobrar",
            "kind": "aula",
            "number": 269,
            "xp": 100
          }
        ],
        "project": {
          "title": "tycoon monetizado",
          "description": "tycoon com loja monetizada confiável, passe, produto consumível com recibo idempotente, histórico, recuperação de falha e comunicação clara"
        }
      },
      {
        "number": 23,
        "title": "HttpService, Open Cloud e integrações",
        "lessons": [
          {
            "title": "Chamar APIs externas com HttpService",
            "kind": "aula",
            "number": 270,
            "xp": 100
          },
          {
            "title": "Validar JSON recebido de fora",
            "kind": "aula",
            "number": 271,
            "xp": 100
          },
          {
            "title": "Guardar segredos só no servidor",
            "kind": "aula",
            "number": 272,
            "xp": 100
          },
          {
            "title": "Autenticar na Open Cloud com segurança",
            "kind": "aula",
            "number": 273,
            "xp": 100
          },
          {
            "title": "Editar DataStore e MemoryStore via Open Cloud",
            "kind": "aula",
            "number": 274,
            "xp": 100
          },
          {
            "title": "Publicar places automaticamente via Open Cloud",
            "kind": "aula",
            "number": 275,
            "xp": 100
          },
          {
            "title": "Receber alertas de erro por webhook",
            "kind": "aula",
            "number": 276,
            "xp": 100
          },
          {
            "title": "Integrar Discord e backend sem expor jogo",
            "kind": "aula",
            "number": 277,
            "xp": 100
          },
          {
            "title": "Escolher entre HttpService, Open Cloud e MessagingService",
            "kind": "aula",
            "number": 278,
            "xp": 100
          },
          {
            "title": "Separar ambientes de teste e produção",
            "kind": "aula",
            "number": 279,
            "xp": 100
          },
          {
            "title": "Enxergar erros em produção com LogService",
            "kind": "aula",
            "number": 280,
            "xp": 100
          }
        ],
        "project": {
          "title": "jogo ao vivo com integração externa",
          "description": "evento ao vivo dentro do jogo: aviso externo invoca um chefe, painel salva o jogador e a publicação muda o mapa diante dele, com leitura de perfil, alerta de erro e ambientes separados"
        }
      },
      {
        "number": 24,
        "title": "Luau avançado",
        "lessons": [
          {
            "title": "Criar objetos completos com metatables",
            "kind": "aula",
            "number": 281,
            "xp": 100
          },
          {
            "title": "Usar tabelas fracas e somente leitura",
            "kind": "aula",
            "number": 282,
            "xp": 100
          },
          {
            "title": "Pausar e retomar código com coroutines",
            "kind": "aula",
            "number": 283,
            "xp": 100
          },
          {
            "title": "Guardar permissões em flags com bit32",
            "kind": "aula",
            "number": 284,
            "xp": 100
          },
          {
            "title": "Serializar dados compactos com buffer",
            "kind": "aula",
            "number": 285,
            "xp": 100
          },
          {
            "title": "Tratar acentos e emojis com utf8",
            "kind": "aula",
            "number": 286,
            "xp": 100
          },
          {
            "title": "Tipar sistemas grandes com generics",
            "kind": "aula",
            "number": 287,
            "xp": 100
          },
          {
            "title": "Tipar classes e metatables corretamente",
            "kind": "aula",
            "number": 288,
            "xp": 100
          },
          {
            "title": "Paralelizar cálculos pesados com Actors",
            "kind": "aula",
            "number": 289,
            "xp": 100
          },
          {
            "title": "Acelerar código quente com codegen nativo",
            "kind": "aula",
            "number": 290,
            "xp": 100
          },
          {
            "title": "Evitar armadilhas legadas do Lua",
            "kind": "aula",
            "number": 291,
            "xp": 100
          },
          {
            "title": "Aprofundar tipos, Parallel Luau e novidades",
            "kind": "reforco",
            "number": 292,
            "xp": 100
          }
        ],
        "project": {
          "title": "enxame/roguelike de alto desempenho",
          "description": "roguelike de enxame com muitos inimigos, buffer na rede, flags de estado, cálculo em Parallel Luau e tipos strict, com benchmark antes e depois"
        }
      },
      {
        "number": 25,
        "title": "Performance, streaming e otimização avançada",
        "lessons": [
          {
            "title": "Medir frame por mediana e p95",
            "kind": "aula",
            "number": 293,
            "xp": 100
          },
          {
            "title": "Achar scripts pesados no Developer Console",
            "kind": "aula",
            "number": 294,
            "xp": 100
          },
          {
            "title": "Medir blocos lentos com MicroProfiler",
            "kind": "aula",
            "number": 295,
            "xp": 100
          },
          {
            "title": "Caçar vazamentos de memória",
            "kind": "aula",
            "number": 296,
            "xp": 100
          },
          {
            "title": "Fazer benchmark que sustenta decisões",
            "kind": "aula",
            "number": 297,
            "xp": 100
          },
          {
            "title": "Evitar custo quadrático com grade espacial",
            "kind": "aula",
            "number": 298,
            "xp": 100
          },
          {
            "title": "Enviar só mudanças importantes pela rede",
            "kind": "aula",
            "number": 299,
            "xp": 100
          },
          {
            "title": "Controlar custo de física e renderização",
            "kind": "aula",
            "number": 300,
            "xp": 100
          },
          {
            "title": "Carregar mundo aberto com streaming",
            "kind": "aula",
            "number": 301,
            "xp": 100
          },
          {
            "title": "Testar carga em aparelho fraco",
            "kind": "aula",
            "number": 302,
            "xp": 100
          },
          {
            "title": "Provar ganho no relatório de otimização",
            "kind": "aula",
            "number": 303,
            "xp": 100
          },
          {
            "title": "Achar função pesada com Script Profiler",
            "kind": "aula",
            "number": 304,
            "xp": 100
          },
          {
            "title": "Ler Performance Stats e Scene Analysis",
            "kind": "aula",
            "number": 305,
            "xp": 100
          },
          {
            "title": "Diagnosticar lag com MicroProfiler do servidor",
            "kind": "aula",
            "number": 306,
            "xp": 100
          },
          {
            "title": "Monitorar performance em produção por versão",
            "kind": "reforco",
            "number": 307,
            "xp": 100
          }
        ],
        "project": {
          "title": "mundo aberto otimizado",
          "description": "missão resgate do FPS num mundo aberto propositalmente pesado: contador gigante saindo do vermelho para 60 FPS e dobrando os inimigos como troféu, com baseline, MicroProfiler rotulado, cinco otimizações, benchmark repetível e teste de carga"
        }
      }
    ]
  },
  {
    "number": 5,
    "title": "Engenheiro profissional",
    "modules": [
      {
        "number": 26,
        "title": "Testes, qualidade e debugging avançado",
        "lessons": [
          {
            "title": "Reproduzir o bug antes de corrigir",
            "kind": "aula",
            "number": 308,
            "xp": 100
          },
          {
            "title": "Testar regras com Jest e TestService",
            "kind": "aula",
            "number": 309,
            "xp": 100
          },
          {
            "title": "Simular falhas com mocks de serviço",
            "kind": "aula",
            "number": 310,
            "xp": 100
          },
          {
            "title": "Testar o sistema inteiro com dois jogadores",
            "kind": "aula",
            "number": 311,
            "xp": 100
          },
          {
            "title": "Observar testadores jogando sem ajudar",
            "kind": "aula",
            "number": 312,
            "xp": 100
          },
          {
            "title": "Impedir o bug de voltar",
            "kind": "aula",
            "number": 313,
            "xp": 100
          },
          {
            "title": "Revisar código como um profissional",
            "kind": "aula",
            "number": 314,
            "xp": 100
          },
          {
            "title": "Usar heap, grafos e spatial hash",
            "kind": "aula",
            "number": 315,
            "xp": 100
          },
          {
            "title": "Escolher entre A estrela e PathfindingService",
            "kind": "aula",
            "number": 316,
            "xp": 100
          },
          {
            "title": "Conferir tudo antes de lançar",
            "kind": "aula",
            "number": 317,
            "xp": 100
          },
          {
            "title": "Montar CI e CD que publicam sozinhos",
            "kind": "reforco",
            "number": 318,
            "xp": 100
          }
        ],
        "project": {
          "title": "puzzle com qualidade de estúdio",
          "description": "jogo de puzzle novo com 3 fases e um twist visual, cronômetro de speedrun, suíte de testes, playtest com vídeo de alguém resolvendo e caçada de bugs"
        }
      },
      {
        "number": 27,
        "title": "Ferramentas profissionais e trabalho em equipe",
        "lessons": [
          {
            "title": "Trabalhar em equipe com Git",
            "kind": "aula",
            "number": 319,
            "xp": 100
          },
          {
            "title": "Organizar jogo grande com Rojo",
            "kind": "aula",
            "number": 320,
            "xp": 100
          },
          {
            "title": "Migrar projeto bagunçado para o Rojo",
            "kind": "aula",
            "number": 321,
            "xp": 100
          },
          {
            "title": "Configurar VS Code com lint automático",
            "kind": "aula",
            "number": 322,
            "xp": 100
          },
          {
            "title": "Usar pacotes Wally sem importar problemas",
            "kind": "aula",
            "number": 323,
            "xp": 100
          },
          {
            "title": "Automatizar qualidade com GitHub Actions",
            "kind": "aula",
            "number": 324,
            "xp": 100
          },
          {
            "title": "Construir junto no Team Create",
            "kind": "aula",
            "number": 325,
            "xp": 100
          },
          {
            "title": "Reutilizar pacotes e assets com segurança",
            "kind": "aula",
            "number": 326,
            "xp": 100
          },
          {
            "title": "Criar seu plugin do Studio",
            "kind": "aula",
            "number": 327,
            "xp": 100
          },
          {
            "title": "Montar UI declarativa com React-Lua",
            "kind": "aula",
            "number": 328,
            "xp": 100
          },
          {
            "title": "Entender código legado sem quebrar nada",
            "kind": "aula",
            "number": 329,
            "xp": 100
          }
        ],
        "project": {
          "title": "esporte com bola em equipe",
          "description": "partida de esporte com bola de 2 minutos, com gol em câmera lenta, entregue como trabalho de estúdio em branch com commits pequenos, Rojo sincronizando, lint, tipos e testes na automação, descrição de mudança e plano de reversão"
        }
      },
      {
        "number": 28,
        "title": "Publicação, descoberta e página do jogo",
        "lessons": [
          {
            "title": "Publicar o jogo para o público certo",
            "kind": "aula",
            "number": 330,
            "xp": 100
          },
          {
            "title": "Configurar idade, chat e dispositivos",
            "kind": "aula",
            "number": 331,
            "xp": 100
          },
          {
            "title": "Fazer ícone e descrição que convertem",
            "kind": "aula",
            "number": 332,
            "xp": 100
          },
          {
            "title": "Ensinar o jogo no primeiro minuto",
            "kind": "aula",
            "number": 333,
            "xp": 100
          },
          {
            "title": "Entender como jogadores descobrem seu jogo",
            "kind": "aula",
            "number": 334,
            "xp": 100
          },
          {
            "title": "Operar seu jogo pelo Creator Dashboard",
            "kind": "aula",
            "number": 335,
            "xp": 100
          },
          {
            "title": "Fazer rollback sem quebrar o save",
            "kind": "aula",
            "number": 336,
            "xp": 100
          },
          {
            "title": "Publicar sem violar direito autoral",
            "kind": "aula",
            "number": 337,
            "xp": 100
          },
          {
            "title": "Adaptar o jogo para todas as plataformas",
            "kind": "aula",
            "number": 338,
            "xp": 100
          },
          {
            "title": "Lançar para poucos e corrigir rápido",
            "kind": "aula",
            "number": 339,
            "xp": 100
          },
          {
            "title": "Usar ConfigService e analytics oficiais",
            "kind": "reforco",
            "number": 340,
            "xp": 100
          }
        ],
        "project": {
          "title": "idle publicado",
          "description": "jogo idle com momento de prestige e números explodindo na tela, publicado em lançamento fechado com convidados e código de recompensa, página honesta e onboarding medido"
        }
      },
      {
        "number": 29,
        "title": "Analytics, live ops e operação ao vivo",
        "lessons": [
          {
            "title": "Definir a pergunta antes da métrica",
            "kind": "aula",
            "number": 341,
            "xp": 100
          },
          {
            "title": "Registrar eventos com AnalyticsService",
            "kind": "aula",
            "number": 342,
            "xp": 100
          },
          {
            "title": "Medir retenção D1, D7 e D30",
            "kind": "aula",
            "number": 343,
            "xp": 100
          },
          {
            "title": "Balancear a economia com dados reais",
            "kind": "aula",
            "number": 344,
            "xp": 100
          },
          {
            "title": "Comparar novatos, veteranos, celular e PC",
            "kind": "aula",
            "number": 345,
            "xp": 100
          },
          {
            "title": "Comparar versões com teste A/B",
            "kind": "aula",
            "number": 346,
            "xp": 100
          },
          {
            "title": "Decidir só com evidência suficiente",
            "kind": "aula",
            "number": 347,
            "xp": 100
          },
          {
            "title": "Criar eventos sazonais que trazem jogadores",
            "kind": "aula",
            "number": 348,
            "xp": 100
          },
          {
            "title": "Trazer jogadores de volta sem spam",
            "kind": "aula",
            "number": 349,
            "xp": 100
          },
          {
            "title": "Responder a incidentes com hotfix seguro",
            "kind": "aula",
            "number": 350,
            "xp": 100
          }
        ],
        "project": {
          "title": "jogo de evento ao vivo",
          "description": "temporada curta de evento com battle pass rodando com convidados ou bots, recompensa exclusiva conquistável, painel de decisão com funil e retenção, um teste A/B pequeno e uma atualização ao vivo entregue"
        }
      },
      {
        "number": 30,
        "title": "Especializações e leitura da documentação inteira",
        "lessons": [
          {
            "title": "Decidir quando adotar Server Authority",
            "kind": "aula",
            "number": 351,
            "xp": 100
          },
          {
            "title": "Escalar entidades com ECS",
            "kind": "aula",
            "number": 352,
            "xp": 100
          },
          {
            "title": "Gerar mundos grandes com seed reproduzível",
            "kind": "aula",
            "number": 353,
            "xp": 100
          },
          {
            "title": "Criar chefes e multidões com IA",
            "kind": "aula",
            "number": 354,
            "xp": 100
          },
          {
            "title": "Suavizar movimento remoto e compensar lag",
            "kind": "aula",
            "number": 355,
            "xp": 100
          },
          {
            "title": "Defender jogo popular sem punir inocentes",
            "kind": "aula",
            "number": 356,
            "xp": 100
          },
          {
            "title": "Levar arte do Blender ao MeshPart",
            "kind": "aula",
            "number": 357,
            "xp": 100
          },
          {
            "title": "Escolher framework pelo tamanho do jogo",
            "kind": "aula",
            "number": 358,
            "xp": 100
          },
          {
            "title": "Usar IA sem terceirizar o entendimento",
            "kind": "aula",
            "number": 359,
            "xp": 100
          },
          {
            "title": "Ler documentação nova por conta própria",
            "kind": "aula",
            "number": 360,
            "xp": 100
          }
        ],
        "project": {
          "title": "especialização, gênero à escolha",
          "description": "demo day: protótipo avançado jogável de 60 segundos num gênero à escolha, como chefe de RPG com fases, mundo procedural de roguelike, enxame em ECS ou rede customizada de FPS, apresentado antes do relatório de decisão e do benchmark"
        }
      }
    ]
  }
];

# 05 · Arquitetura técnica

> Revisado em 16/12/2026. A proposta original previa Next.js + SQLite. Como a plataforma roda **localmente** e deve ser entregue como **um único arquivo HTML**, a arquitetura foi simplificada: aplicação 100% no navegador, sem servidor e sem banco externo.

## 1. Decisões

| Tema | Decisão | Motivo |
|---|---|---|
| Entrega | **Um único `technical-path.html`** autocontido (JS, CSS e fontes embutidos) | Abre com dois cliques, sem instalar nada, sem internet |
| Framework | **React 19 + TypeScript 7 (strict)**, empacotado com **Vite 8** + `vite-plugin-singlefile` | Componentes tipados; build gera o arquivo único |
| Estilo | **Tailwind CSS 4** com os tokens do design system (`@theme` em `src/index.css`) | Consistência com o visual aprovado |
| Fontes | Inter (variável) e JetBrains Mono, subconjunto latino, embutidas em base64 | Funciona offline e sem requisições externas |
| Rotas | Por hash (`#/aula/t01-l02`) | Funciona abrindo o arquivo direto do disco (`file://`) |
| Persistência | **localStorage** (chave `technical-path:v1`) + exportar/importar JSON em *Perfil* | Sem servidor; o backup permite trocar de navegador ou computador |
| Conteúdo | Módulos TypeScript tipados em `src/content/` | Validados por testes automáticos a cada build |
| Repetição espaçada | **ts-fsrs** (FSRS, retenção desejada 90%) | Algoritmo de agendamento atual e documentado |
| Busca | Índice local em memória (`src/lib/search.ts`) sobre aulas, seções, glossário, biblioteca, chamados e trilhas | Instantânea e offline |
| Testes | **Vitest** (conteúdo e motores) + roteiro **Playwright** de ponta a ponta | Regras de aprovação e motores precisam ser confiáveis |

## 2. Estrutura

```
technical-path/
├─ release/technical-path.html   # arquivo final para abrir no navegador
├─ docs/                         # pesquisa, competências, pedagogia, design, esta arquitetura
├─ index.html · vite.config.ts · tsconfig.json · package.json
└─ src/
   ├─ main.tsx · App.tsx         # inicialização do FSRS e roteamento
   ├─ index.css                  # tokens, fontes, tipografia da aula, impressão do certificado
   ├─ content/                   # DADOS pedagógicos (nada de conteúdo dentro de telas)
   │  ├─ types.ts · helpers.ts   # esquema de aula (12 seções), questão, trilha; fontes oficiais
   │  ├─ competencias.ts         # matriz C01–C42
   │  ├─ trilhas/                # T01 (6 aulas), T02 (8 aulas) e T06 (3 aulas) + 7 trilhas planejadas
   │  ├─ simulacoes.ts           # 6 chamados simulados (dados fictícios contoso.lab)
   │  ├─ biblioteca.ts           # comandos, protocolos, procedimentos e soluções
   │  └─ content.test.ts         # validação automática do conteúdo
   ├─ engines/                   # regras puras, sem interface, todas testadas
   │  ├─ assessment.ts           # sorteio, correção, regras de aprovação, competências fracas
   │  ├─ mastery.ts              # domínio por competência com recência e decaimento
   │  ├─ progression.ts          # XP idempotente e 8 níveis por critério
   │  ├─ ipv4.ts                 # sub-redes e validação de configuração de host
   │  ├─ pcBuilder.ts            # catálogo, compatibilidade, dimensionamento de fonte, missões
   │  ├─ ticketSim.ts            # motor dos chamados e rubrica
   │  ├─ hardware.ts             # nomes de CPU, canais de memória, PPI, eficiência de fonte
   │  ├─ os.ts                   # permissões Linux, filtro de eventos, equivalência de comandos
   │  └─ engines.test.ts
   ├─ store/                     # estado persistido, ações e seletores (desbloqueios, recomendações)
   ├─ lib/                       # roteador por hash, markdown mínimo, busca
   ├─ components/                # design system, layout + Ctrl K, blocos de aula, 20 widgets (widgets.tsx, widgets-hw.tsx, widgets-os.tsx),
   │                             # figures/ (36 ilustrações SVG: kit.tsx + um arquivo por trilha), quiz
   └─ pages/                     # dashboard, trilhas, aula, avaliação, prova, certificado,
                                 # labs, simulações, avaliações, conquistas, biblioteca, revisão, perfil
```

### Ilustrações

Figuras são componentes SVG desenhados à mão no código (nenhuma imagem externa), inseridas nas aulas pelo bloco `figure(nome, legenda?)`. A moldura `Fig` (components/figures/kit.tsx) oferece vistas em abas, pontos numerados acessíveis por teclado com descrição e, nas animadas, botão de pausa; com `prefers-reduced-motion` elas começam pausadas. Telas do Windows são reproduções esquemáticas, com textos aproximados da interface em português.

## 3. Modelo de dados (localStorage)

`AppState` versão 1: perfil, progresso por aula (seções vistas, exercícios, aprovação, plano de recuperação), tentativas de avaliação, evidências de competência, eventos de XP (chave idempotente), cartões FSRS, notas, favoritos, histórico, labs, simulações, provas e conquistas. A função `migrate()` completa campos ausentes e recusa formatos desconhecidos na importação.

## 4. Regras que o código garante

- Aula N+1 só libera com aprovação na aula N. Trilha só libera com a prova das trilhas pré-requisito.
- Avaliação só libera depois dos exercícios de fixação. Aprovação: 70% (aula) e 75% (prova), **com zero questões críticas erradas**.
- Duas reprovações seguidas criam um **plano de recuperação** com as seções ligadas às questões erradas; a nova tentativa só libera depois da revisão. O gabarito não aparece na reprovação.
- Prova da trilha: exige todas as aulas e, quando definido, o laboratório prático; intervalo de 24 h após reprovação.
- XP nunca conta duas vezes o mesmo feito. Nível depende de critérios, não de XP.
- Laboratórios e simulações só mostram correção e explicação após o envio/encerramento.

## 5. Desenvolvimento

```bash
cd technical-path
npm install          # ou pnpm install
npm run dev          # servidor de desenvolvimento
npm test             # 54 testes de conteúdo e motores
npm run build        # gera dist/index.html (arquivo único)
```

Para publicar uma nova versão: `npm run build` e copiar `dist/index.html` para `release/technical-path.html`.

## 6. Limitações conhecidas

- O progresso fica no navegador onde a plataforma foi aberta. Limpar dados do navegador apaga o progresso: exporte backups em *Perfil*.
- Alguns navegadores tratam o localStorage de arquivos `file://` de forma diferente. Chrome, Edge e Firefox em desktop funcionam normalmente.
- Saídas de comando nas simulações são representativas do Windows em português; o texto exato varia por versão.

# 05 · Arquitetura técnica

## 1. Ambiente inspecionado (15/12/2026)

- Node.js 22.23, npm 10.9, pnpm 10.28 disponíveis.
- O repositório já tem um site estático de literatura (Clarice Lispector / Veríssimo) na raiz. **Ele será preservado.** A plataforma fica isolada em `technical-path/`.

## 2. Stack proposta

Versões estáveis consultadas no npm na data acima. Serão fixadas no `package.json` na Fase 2.

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | **Next.js 16** (App Router) + **React 19** + **TypeScript** (strict) | Pedido no briefing; rotas por trilha/aula; Server Components para conteúdo |
| Estilo | **Tailwind CSS 4** com tokens do design system em CSS variables | Consistência e velocidade |
| Conteúdo | **MDX** em `content/` + frontmatter validado com **Zod** | Aulas versionadas em Git, revisáveis, com componentes interativos embutidos |
| Dados de conteúdo | YAML para questões, cenários, labs e competências | Edição sem mexer em código |
| Banco | **SQLite** via **Drizzle ORM** (local: `better-sqlite3`; hospedado: **libSQL/Turso**) | Persistência real, sem servidor para manter; migra para hospedado mudando só o driver |
| Repetição espaçada | **ts-fsrs** | Implementação do algoritmo FSRS |
| Busca | **MiniSearch** com índice gerado no build | Busca local, rápida, sem serviço externo |
| Animação | **Motion** | Transições discretas, suporte a reduced-motion |
| Gráficos | SVG próprio (poucos gráficos, controle total do visual) | Evita peso e visual genérico |
| Testes | **Vitest** (motores e regras) + **Playwright** (fluxos) | Os motores de compatibilidade, sub-rede, domínio e simulação precisam de testes |
| Autenticação | Ver decisão pendente §5 | — |

## 3. Estrutura de pastas

```
technical-path/
├─ docs/                      # esta proposta + decisões
├─ content/
│  ├─ competencias.yaml        # matriz C01–C42
│  ├─ market/vagas/AAAA-MM.yaml
│  ├─ trilhas/
│  │  └─ 01-fundamentos/
│  │     ├─ trilha.yaml        # metadados, módulos, prova
│  │     └─ 01-historia/
│  │        ├─ aula.mdx         # 12 seções
│  │        └─ questoes.yaml    # banco da aula
│  ├─ labs/                    # definições de laboratórios
│  ├─ simulacoes/              # cenários de chamado
│  └─ biblioteca/              # conceitos, comandos, protocolos, procedimentos
├─ src/
│  ├─ app/                     # rotas (dashboard, trilhas, aulas, labs, simulacoes, avaliacoes, conquistas, biblioteca)
│  ├─ components/ui/           # design system
│  ├─ components/lesson/       # seções, callouts, terminal, diagramas
│  ├─ features/                # progresso, avaliacao, flashcards, busca, notas
│  ├─ engines/                 # TS puro e testável
│  │  ├─ assessment/           # sorteio, correção, regras de aprovação
│  │  ├─ mastery/              # evidências → domínio, decaimento
│  │  ├─ progression/          # XP, níveis, desbloqueios
│  │  ├─ pc-builder/           # regras de compatibilidade
│  │  ├─ network/              # cálculo IPv4, simulação de pilha de rede
│  │  ├─ terminal/             # interpretador de comandos simulado
│  │  └─ ticket-sim/           # máquina de estados dos cenários + rubrica
│  ├─ db/                      # schema Drizzle, migrações
│  └─ lib/content/             # carregamento e validação de conteúdo
└─ scripts/validate-content.ts # questões órfãs, fontes ausentes, revisão vencida
```

## 4. Modelo de dados (resumo)

`user` · `lesson_progress` (status, seção atual, aprovada_em) · `assessment_attempt` + `attempt_answer` · `evidence` (competência, fonte, valor, peso, data) · `competency_mastery` (cache derivado) · `flashcard_state` (campos FSRS) · `lab_run` · `sim_run` (ações, conclusão, rubrica, registro) · `xp_event` (origem idempotente) · `achievement_unlock` · `level_unlock` · `note` · `favorite` · `history`.

O XP é registrado como **evento com chave idempotente** (`origem:id`), o que impede contar duas vezes o mesmo feito. Nível e domínio são **derivados** dos eventos e evidências, e podem ser recalculados se as regras mudarem.

## 5. Decisões pendentes (preciso da sua escolha)

1. **Onde a plataforma vai rodar?**
   - *Local no seu computador* (`pnpm dev`/`pnpm start`): SQLite em arquivo, sem login, zero custo.
   - *Hospedada na internet* (ex.: Vercel + Turso): acesso de qualquer lugar; exige login (proposta: Better Auth com e-mail/senha ou passkey, usuário único).
   - Recomendação: **construir para os dois**. Começa local sem login; a camada de auth entra na Fase 8 por variável de ambiente.
2. **Repositório**: manter em `contosbrasil1/technical-path/` (proposto) ou criar um repositório próprio?

## 6. Qualidade e verificação em cada fase

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (Vitest) e `pnpm e2e` (Playwright) devem passar antes de cada entrega.
- `pnpm validate:content` acusa aulas sem fontes, questões sem referência à seção da aula, cenários com conclusão inalcançável e conteúdos com revisão vencida.
- Lighthouse/axe nas telas principais (acessibilidade AA).

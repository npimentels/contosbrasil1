# 04 · Direção visual e design system

Protótipo navegável (dashboard, tokens e simulação de chamado): canvas **"Technical Path — direção visual"** no Claude (link no resumo da proposta).

## 1. Conceito

**Foco, precisão, evolução.** Uma ferramenta de trabalho para estudar, não um site de cursos. Referências: a densidade calma do Linear, a sobriedade do Vercel, a leitura confortável do Notion e a navegação por teclado do Raycast.

- Dark mode como experiência principal. Modo claro opcional na Fase 8.
- **Um único acento** (verde-esmeralda) para ação principal, progresso e "dominado".
- Âmbar só para "revisar" e alertas de segurança. Azul só para notas de fonte e versão.
- Bordas finas de 1 px em vez de sombras. Cards compactos. Hierarquia feita pela tipografia, não por cores.
- Proibido: gradiente decorativo, neon, emoji como ícone, cards gigantes, animação durante a leitura.

## 2. Tokens

### Cores

| Token | Hex | Uso |
|---|---|---|
| `bg` | `#0B0F14` | Fundo da página |
| `surface` | `#11161D` | Cards, painéis |
| `surface-2` | `#151C24` | Hover, item ativo |
| `border` | `#1C232D` | Divisores, contornos |
| `border-strong` | `#2A3440` | Botão secundário, inputs |
| `text` | `#E6EDF3` | Texto principal |
| `text-2` | `#A3AFBC` | Texto secundário |
| `text-3` | `#8B98A5` | Legendas, metadados (contraste mínimo 4.5:1 sobre `bg` e `surface`) |
| `accent` | `#10B981` | Botão primário, barras de progresso |
| `accent-text` | `#34D399` | Links, código, rótulos de destaque |
| `accent-muted` | `#0F2A20` | Fundo de badge "dominado" |
| `warn` | `#F5B971` | Revisar, alerta de segurança |
| `info` | `#7DB7F0` | Fonte, versão, nota |

Cor nunca é o único sinal: todo estado tem também rótulo em texto ("dominado", "revisar", "bloqueada").

### Tipografia

- **Inter**: interface e leitura. Display 32/600, H1 24/600, H2 20/600, H3 15/600, corpo da aula 16/1.7, UI 14, legenda 12.
- **JetBrains Mono**: comandos, saídas de terminal, IDs de chamado, números de XP e percentuais.
- Corpo da aula limitado a ~72 caracteres por linha.

### Espaçamento, forma e movimento

- Escala de 4 px: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48.
- Raios: 6 (controles) · 10 (cards) · 12 (painéis).
- Movimento: 150–250 ms, ease-out. Barras de progresso animam ao entrar na tela. Transições de página com fade e deslocamento de 4 px. Com `prefers-reduced-motion`, tudo instantâneo.
- Alvos de toque ≥ 44 px.

## 3. Layout

- **Desktop**: navegação lateral fixa de 232 px (Dashboard, Trilhas, Aulas, Laboratórios, Simulações, Avaliações, Conquistas, Biblioteca Técnica) + conteúdo com largura máxima de 1200 px.
- **Tablet**: navegação recolhida em ícones.
- **Celular**: barra inferior com 5 destinos principais + menu "Mais".
- **Aula**: coluna de leitura central, índice das 12 seções à direita (desktop), barra de progresso da aula no topo e anotações em painel lateral.
- **Paleta de comandos** (Ctrl K): busca global e navegação.

## 4. Componentes principais

Botões (primário, secundário, terciário) · Badge de estado · Barra de progresso · Card de trilha · Card "continuar" · Indicador de domínio · Callouts (atenção, na prática, não faça, fonte/versão, legado) · Bloco de terminal · Diagrama interativo · Questão (cada tipo) · Árvore de diagnóstico · Painel de simulação (histórico + ações) · Gráfico de evolução · Flashcard · Toast de XP/conquista (discreto, sem confete).

## 5. Acessibilidade

- WCAG 2.2 AA: contraste de 4.5:1 no texto, foco visível (anel esmeralda de 2 px), navegação completa por teclado e HTML semântico.
- Diagramas com descrição textual equivalente.
- Terminal simulado acessível a leitor de tela (saída em região `aria-live`).

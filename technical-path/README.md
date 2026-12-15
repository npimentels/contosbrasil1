# Technical Path — IT Support Academy

Academia pessoal e interativa para formação em Suporte Técnico, Help Desk e Service Desk N1, com evolução para N2, voltada ao mercado brasileiro.

> **Status:** proposta (pesquisa, arquitetura pedagógica e direção visual) aguardando aprovação. Nenhum código da plataforma foi escrito ainda.

## Documentos da proposta

| # | Documento | Conteúdo |
|---|---|---|
| 01 | [Pesquisa de mercado](docs/01-pesquisa-de-mercado.md) | Requisitos por nível, certificações vigentes, versões de tecnologias, fontes e datas |
| 02 | [Matriz de competências](docs/02-matriz-de-competencias.md) | 42 competências classificadas por relevância para a primeira vaga |
| 03 | [Arquitetura pedagógica](docs/03-arquitetura-pedagogica.md) | Trilhas e módulos, anatomia da aula, avaliação, domínio, níveis, labs e simulações |
| 04 | [Design system](docs/04-design-system.md) | Conceito visual, tokens, layout, componentes, acessibilidade |
| 05 | [Arquitetura técnica](docs/05-arquitetura-tecnica.md) | Stack, estrutura de pastas, modelo de dados, decisões pendentes |

## Roteiro de implementação

| Fase | Entrega | Critério de pronto |
|---|---|---|
| **1 · Pesquisa e arquitetura** | Esta proposta + `competencias.yaml`, schemas de conteúdo (aula, questão, cenário) e ementa detalhada, com fontes por aula, das Trilhas 01 e 06 | Proposta aprovada; schemas validados por script |
| **2 · Design system e interface** | Projeto Next.js, tokens, componentes base, layout com navegação lateral/mobile, paleta Ctrl K | Telas navegáveis responsivas; axe sem erros AA |
| **3 · Dashboard e progressão** | Banco SQLite + Drizzle, eventos de XP, níveis por critério, domínio por competência, dashboard com dados reais | Testes dos motores de progressão e domínio passando |
| **4 · Primeiras trilhas e aulas** | Leitor de aula (12 seções), avaliação com regras de aprovação. **Trilha 01 completa + Trilha 06 módulos 1–3** | Não é possível avançar sem aprovação; cada aula com fontes e data |
| **5 · Laboratórios** | Montagem virtual de PC, configuração IP/sub-redes, terminal Windows simulado, placa-mãe clicável | Motores com testes; saídas baseadas em fontes reais |
| **6 · Simulações de chamado** | Motor de cenários, rubrica, registro do chamado, fila com SLA; 8–10 cenários iniciais; AD simulado | Cenários em 3 níveis; nenhuma resposta exibida antes do encerramento |
| **7 · Avaliações e gamificação** | Provas de trilha, certificados internos, conquistas, flashcards FSRS, plano de recuperação, simulados | Regras anti-farm testadas |
| **8 · Persistência e refinamento** | Exportar/importar progresso, autenticação opcional, modo claro, desempenho, e2e completos | Lighthouse ≥ 90 nas telas principais |
| **9 · Expansão** | Trilhas 02–05 e 07–10, labs externos (GLPI, VMs, Packet Tracer, Wireshark) | Matriz de competências 100% coberta |

**Por que a Trilha 06 entra cedo:** a pesquisa mostrou que ITSM, processo de atendimento e escalonamento são cobrados em praticamente todas as vagas N1. É o conteúdo de maior retorno para a primeira vaga.

## Princípios inegociáveis

- Não avançar por clique: aprovação mínima e competências essenciais dominadas.
- Fonte oficial e data de revisão em cada aula. Tecnologia legada sempre sinalizada.
- Procedimentos de risco apenas em VM/simulação, com alerta.
- Dados de laboratório sempre fictícios.
- Títulos de nível são marcos pedagógicos, não certificações nem garantia de emprego.

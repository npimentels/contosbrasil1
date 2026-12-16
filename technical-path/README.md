# Technical Path — IT Support Academy

Academia pessoal e interativa para formação em Suporte Técnico, Help Desk e Service Desk N1, com evolução para N2, voltada ao mercado brasileiro.

## Como usar

Abra **[`release/technical-path.html`](release/technical-path.html)** no Chrome, Edge ou Firefox. É um arquivo único, funciona offline e não precisa de instalação. O progresso fica salvo no próprio navegador; faça backup em **Perfil → Exportar progresso**.

## O que já está disponível (versão 1.2)

| Área | Conteúdo |
|---|---|
| **Trilha 01 · Fundamentos** | 6 aulas completas (história, numeração, unidades, arquitetura, BIOS/UEFI, interfaces), cada uma com as 12 seções, widget interativo, exercícios, avaliação sorteada, fontes oficiais e data de revisão. Prova de 20 questões e certificado interno |
| **Trilha 02 · Hardware** | 8 aulas completas (processadores, memória, armazenamento e SMART, placa-mãe, fontes, vídeo e monitores, impressoras, montagem e manutenção), 8 widgets interativos (decodificador de CPU, canais de memória, leitor SMART, mapa da placa-mãe, calculadora de fonte, PPI, processo laser, LEDs de diagnóstico). Prova de 20 questões com o laboratório de montagem como requisito |
| **Trilha 03 · Sistemas Operacionais** | 9 aulas completas (conceitos de SO, versões e ciclo de vida do Windows, instalação e drivers, ferramentas administrativas, Registro/serviços/inicialização, contas/UAC/permissões, recuperação, CMD e PowerShell, Linux essencial), 3 laboratórios embutidos (filtro do Visualizador de Eventos, tradutor CMD × PowerShell × Linux, calculadora chmod). Prova de 20 questões |
| **Ilustrações** | 36 figuras vetoriais desenhadas para a plataforma (não são fotos): processador por cima e por baixo, memórias, HD por dentro, formatos de SSD e placa-mãe, conectores, caminho do papel na laser, partições GPT, Registro, UAC, WinRE, pipeline do PowerShell, árvore Linux e outras. Cada uma tem vistas alternáveis, pontos numerados clicáveis e, quando faz sentido, animação com botão de pausa |
| **Trilha 06 · Service Desk e ITSM** | Módulos 1–3: níveis de suporte, tipos de chamado (ITIL 4), impacto × urgência e SLA |
| **Laboratórios** | Bases numéricas · Configuração IP e sub-redes · Montagem virtual de PC (2 missões, liberado pela aula de fontes da Trilha 02) |
| **Simulações** | 8 chamados (sem internet, impressora, conta bloqueada, DNS da intranet, PC sem vídeo após upgrade de memória, disco falhando, loop de reinício após atualização com BitLocker, logon lento) com rubrica de 6 critérios e registro do chamado |
| **Progressão** | XP idempotente, 8 níveis por critério, domínio por competência com decaimento, 15 conquistas, plano de recuperação, recomendações |
| **Estudo** | Busca global (Ctrl K), biblioteca técnica, glossário, favoritos, anotações, flashcards com repetição espaçada (FSRS), questões aleatórias |
| **Planejado** | Trilhas 04, 05 e 07–10 e módulos 4–8 da Trilha 06, já com programa definido e exibidos como “em produção” |

## Documentos

| # | Documento | Conteúdo |
|---|---|---|
| 01 | [Pesquisa de mercado](docs/01-pesquisa-de-mercado.md) | Requisitos por nível, certificações vigentes, versões de tecnologias, fontes e datas |
| 02 | [Matriz de competências](docs/02-matriz-de-competencias.md) | 42 competências classificadas por relevância para a primeira vaga |
| 03 | [Arquitetura pedagógica](docs/03-arquitetura-pedagogica.md) | Trilhas e módulos, anatomia da aula, avaliação, domínio, níveis, labs e simulações |
| 04 | [Design system](docs/04-design-system.md) | Conceito visual, tokens, layout, componentes, acessibilidade |
| 05 | [Arquitetura técnica](docs/05-arquitetura-tecnica.md) | Arquivo único, estrutura do código, modelo de dados, regras garantidas, como compilar |

## Roteiro

| Fase | Entrega | Situação |
|---|---|---|
| 1 · Pesquisa e arquitetura | Pesquisa, matriz, pedagogia, design | Concluída |
| 2–8 · Plataforma | Interface, progressão, T01 + T06 (1–3), labs, simulações, avaliações, gamificação, persistência com backup | **Concluída (v1)** |
| 9 · Expansão | Trilhas 02 e 03 concluídas, aulas ilustradas; Trilhas 04, 05 e 07–10, mais simulações (meta: 10 básicas para o nível 5), terminal Windows simulado, AD simulado | Próxima |

## Princípios inegociáveis

- Não avançar por clique: aprovação mínima, questões críticas e competências essenciais dominadas.
- Fonte oficial e data de revisão em cada aula. Tecnologia legada sempre sinalizada.
- Procedimentos de risco apenas em VM ou simulação, com alerta.
- Dados de laboratório sempre fictícios.
- Títulos de nível são marcos pedagógicos, não certificações nem garantia de emprego.

## Desenvolvimento

```bash
npm install && npm test && npm run build   # gera dist/index.html
```

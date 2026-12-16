import type { Lesson } from '../../types'
import { figure, SRC, cases, dont, info, input, multi, p, single, table, tip, tree, ul, widget } from '../../helpers'

export const t06l03: Lesson = {
  id: 't06-l03',
  trackId: 't06',
  module: 3,
  order: 3,
  title: 'Impacto, urgência, prioridade e SLA',
  summary: 'Como decidir o que atender primeiro, o que é um SLA e como não estourar prazos.',
  durationMin: 40,
  competencies: ['C30'],
  reviewedAt: '2026-12-15',
  sources: [SRC.itil4Glossary, SRC.glpiDocs],
  sections: {
    oQueE: [
      ul(
        '**Impacto**: o tamanho do efeito no negócio. Quantos usuários, que serviço, que prejuízo.',
        '**Urgência**: quão rápido o efeito se agrava, ou quanto tempo o negócio aguenta esperar.',
        '**Prioridade**: resultado da combinação de impacto e urgência. Define a ordem de atendimento e o prazo aplicável.',
        '**SLA** (Service Level Agreement, acordo de nível de serviço): acordo entre o provedor e o cliente que define as metas do serviço, por exemplo tempo de primeira resposta e de solução por prioridade.',
      ),
    ],
    paraQueServe: [
      p('A fila nunca está vazia. Prioridade evita dois erros clássicos: atender pela **ordem de chegada** (o diretor sem e-mail espera atrás de 20 trocas de mouse) e atender **quem grita mais alto**. A matriz torna a decisão objetiva, explicável e auditável.'),
    ],
    comoFunciona: [
      figure('relogio-sla'),
      p('Uma matriz comum de 3 × 3 (cada empresa define a sua; esta é um exemplo didático). Clique nas combinações:'),
      widget('priority-matrix'),
      table(
        ['Prioridade', 'Primeira resposta (exemplo)', 'Solução (exemplo)'],
        [
          ['P1 — Crítica', '15 min', '4 h'],
          ['P2 — Alta', '30 min', '8 h'],
          ['P3 — Média', '2 h', '24 h úteis'],
          ['P4 — Baixa', '4 h', '3 dias úteis'],
          ['P5 — Planejada', '1 dia útil', 'conforme agenda'],
        ],
        'Valores fictícios de exemplo. Os prazos reais estão no contrato ou na política de cada empresa.',
      ),
      p('**Relógio do SLA.** As ferramentas calculam o prazo a partir da abertura, considerando o **calendário** (horário comercial, feriados). Em muitas configurações, o tempo em que o chamado fica **pendente aguardando o usuário** não conta. No GLPI, isso depende de como os níveis de serviço e o calendário são configurados.'),
      info('SLA, OLA e contrato de apoio', '**SLA**: com o cliente. **OLA** (Operational Level Agreement): acordo entre equipes internas (ex.: N2 Redes responde ao Service Desk em 1 h). **Contrato de apoio** (underpinning contract): com fornecedores externos (ex.: link de internet, garantia do fabricante). Os três precisam ser compatíveis: não adianta prometer 4 h ao cliente se a garantia do servidor é de 24 h.'),
    ],
    ondeUsado: [
      ul(
        'Ferramentas ITSM calculam a prioridade automaticamente a partir de impacto e urgência (o GLPI tem essa matriz configurável).',
        'Painéis de fila mostram chamados ordenados por vencimento de SLA. O analista trabalha primeiro no que vence antes.',
        'Relatórios mensais de cumprimento de SLA são base de contrato em prestadoras de serviço: estourar SLA pode gerar multa.',
      ),
    ],
    exemplos: [
      cases(
        ['P1', 'O sistema de vendas da loja está fora do ar para todos os caixas em horário de pico. Impacto alto (toda a operação), urgência alta (vendas paradas agora).'],
        ['P2 — urgência alta, impacto individual', 'A diretora não consegue acessar a apresentação da reunião com o cliente que começa em 30 minutos. Impacto: uma pessoa, mas a política da empresa pode prever tratamento VIP. Siga a política, não o cargo por conta própria.'],
        ['P4', 'O teclado de um usuário está com uma tecla falhando, e ele tem um teclado reserva funcionando. Impacto baixo, urgência baixa.'],
      ),
    ],
    demonstracao: [
      p('**Calculando o vencimento.** O chamado P3 (solução em 24 h úteis) foi aberto na sexta às 16h. O horário comercial é das 8h às 18h, de segunda a sexta (10 h por dia).'),
      { t: 'code', text: 'Sexta 16h → 18h ............  2 h  (acumulado  2 h)\nSegunda 8h → 18h ..........  10 h (acumulado 12 h)\nTerça 8h → 18h ............  10 h (acumulado 22 h)\nQuarta 8h → 10h ...........  2 h  (acumulado 24 h)\nVencimento: quarta-feira, 10h', caption: 'Fim de semana fora do calendário. Se o chamado ficar pendente aguardando o usuário (e a configuração pausar o SLA), o vencimento é adiado pelo mesmo tempo.' },
    ],
    problemas: [
      ul(
        'Prioridade inflada (“tudo é urgente”): a matriz perde o sentido e os P1 reais esperam.',
        'Chamado deixado “pendente” sem motivo real, só para parar o relógio. É má prática e costuma ser auditado.',
        'Prioridade não revista quando o impacto muda (começou com 1 usuário e agora são 50).',
        'SLA prometido sem OLA ou contrato de apoio compatível.',
      ),
    ],
    diagnostico: [
      tree('Definindo a prioridade', [
        ['Quantos usuários ou que serviço são afetados?', 'Isso define o impacto. Serviço crítico ou muitos usuários: alto.'],
        ['O negócio consegue esperar? Há solução de contorno?', 'Isso define a urgência. Uma solução de contorno disponível reduz a urgência.'],
        ['O cenário mudou?', 'Reavalie e ajuste a prioridade, registrando o motivo.'],
        ['Há política VIP ou serviço crítico definido?', 'Aplique a política documentada, nunca critério pessoal.'],
      ]),
    ],
    erros: [
      dont('Usar o status “Pendente” para esconder atraso', 'Pendente é para quando o chamado realmente depende de terceiros ou do usuário, com registro do motivo.'),
      dont('Priorizar por insistência', 'Quem liga mais vezes não ganha prioridade. Impacto e urgência, sim.'),
    ],
    dicas: [
      tip('Comunique o prazo pela prioridade', '“Seu chamado foi classificado como prioridade média; o prazo de solução é até quarta, 10h.” Isso alinha expectativa e reduz ligações de cobrança.'),
      tip('Olhe a fila pelo vencimento', 'Comece o turno ordenando a fila pelo vencimento do SLA, não pela data de abertura.'),
    ],
  },
  practice: [
    single({ id: 't06l03-p1', prompt: 'Prioridade é a combinação de:', competency: 'C30', explanation: 'Impacto × urgência.', ref: 'oQueE' }, ['Cargo do usuário e humor', 'Impacto e urgência', 'Ordem de chegada e canal', 'Categoria e técnico'], 1),
    single({ id: 't06l03-p2', prompt: 'Acordo de nível de serviço entre equipes internas é o:', competency: 'C30', explanation: 'OLA, Operational Level Agreement.', ref: 'comoFunciona' }, ['SLA', 'OLA', 'Contrato de apoio', 'KPI'], 1),
  ],
  bank: [
    single({ id: 't06l03-q1', prompt: 'O sistema de vendas parou para todas as lojas em horário de pico. Impacto e urgência:', competency: 'C30', explanation: 'Toda a operação afetada (impacto alto) e prejuízo imediato (urgência alta).', ref: 'exemplos' }, ['Impacto baixo, urgência baixa', 'Impacto alto, urgência alta', 'Impacto baixo, urgência alta', 'Impacto alto, urgência baixa'], 1),
    single({ id: 't06l03-q2', prompt: 'Uma solução de contorno eficaz foi aplicada, mas a causa continua. Isso tende a:', competency: 'C30', explanation: 'Com o contorno, o negócio pode esperar mais. A urgência cai, mas o problema continua precisando de tratamento.', ref: 'diagnostico' }, ['Aumentar a urgência', 'Reduzir a urgência', 'Encerrar o problema', 'Não ter efeito na priorização'], 1),
    single({ id: 't06l03-q3', prompt: 'Qual acordo é feito com fornecedores externos (ex.: operadora do link)?', competency: 'C30', explanation: 'Contrato de apoio (underpinning contract).', ref: 'comoFunciona' }, ['SLA', 'OLA', 'Contrato de apoio (underpinning contract)', 'Catálogo de serviços'], 2),
    input({ id: 't06l03-q4', prompt: 'Horário comercial de 8h às 18h, de segunda a sexta. Um chamado com solução em 10 h úteis abre na segunda às 14h. Em que dia vence? (responda com o dia da semana)', competency: 'C30', explanation: 'Segunda 14–18h = 4 h; terça 8–14h = 6 h → total 10 h. Vence terça às 14h.', ref: 'demonstracao' }, ['terça', 'terca', 'terça-feira', 'terca-feira'], 'ex.: quinta'),
    single({ id: 't06l03-q5', prompt: 'Um analista coloca chamados como “Pendente” sem motivo real para não estourar o SLA. Isso é:', competency: 'C30', explanation: 'Má prática que falseia indicadores. Pendente exige dependência real, registrada.', ref: 'erros', critical: true }, ['Boa prática de gestão de fila', 'Má prática que falseia os indicadores', 'Obrigatório pelo ITIL', 'Indiferente'], 1),
    single({ id: 't06l03-q6', prompt: 'Um incidente começou afetando 1 usuário e agora afeta o setor inteiro. O que fazer com a prioridade?', competency: 'C30', explanation: 'Reavaliar e elevar a prioridade, registrando o motivo. O impacto aumentou.', ref: 'problemas' }, ['Manter, para não confundir', 'Reavaliar e elevar, registrando o motivo', 'Abrir um chamado novo e fechar o antigo sem vínculo', 'Reduzir'], 1),
    multi({ id: 't06l03-q7', prompt: 'Quais fatores aumentam o impacto? (marque todos)', competency: 'C30', explanation: 'Número de usuários, criticidade do serviço e prejuízo financeiro ou regulatório definem o impacto. Insistência do usuário não.', ref: 'oQueE' }, ['Número de usuários afetados', 'Criticidade do serviço para o negócio', 'Prejuízo financeiro ou regulatório', 'Quantidade de vezes que o usuário ligou'], [0, 1, 2]),
    single({ id: 't06l03-q8', prompt: 'Ao iniciar o turno com 40 chamados na fila, qual a melhor ordenação para começar?', competency: 'C30', explanation: 'Pelo vencimento do SLA (e prioridade), não pela ordem de chegada.', ref: 'dicas' }, ['Por ordem alfabética do usuário', 'Pelo vencimento do SLA', 'Pelos mais fáceis primeiro, sempre', 'Pela data de abertura, do mais novo'], 1),
    single({ id: 't06l03-q9', prompt: 'O SLA prometido ao cliente é de 4 h para servidores, mas a garantia do fabricante é de atendimento em 24 h. Qual o risco?', competency: 'C30', explanation: 'O contrato de apoio é incompatível com o SLA: em caso de defeito de hardware, o SLA será estourado.', ref: 'comoFunciona' }, ['Nenhum', 'Contrato de apoio incompatível com o SLA prometido', 'O OLA fica mais rápido', 'O SLA passa a ser de 24 h automaticamente'], 1),
    single({ id: 't06l03-q10', prompt: 'O que o calendário de SLA na ferramenta ITSM define?', competency: 'C30', explanation: 'Os períodos em que o relógio do SLA corre (horário comercial, feriados).', ref: 'comoFunciona' }, ['As férias da equipe', 'Os períodos em que o relógio do SLA corre (horário comercial, feriados)', 'A data de nascimento dos usuários', 'O plantão do N3'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Impacto', def: 'Extensão do efeito de um incidente no negócio.' },
    { term: 'Urgência', def: 'Rapidez com que o efeito se agrava ou tempo que o negócio pode esperar.' },
    { term: 'Prioridade', def: 'Combinação de impacto e urgência que define a ordem e o prazo de atendimento.' },
    { term: 'SLA', def: 'Acordo de nível de serviço entre provedor e cliente.' },
    { term: 'OLA', def: 'Acordo de nível operacional entre equipes internas.' },
    { term: 'Contrato de apoio', def: 'Underpinning contract: acordo com fornecedor externo que sustenta o SLA.' },
  ],
}

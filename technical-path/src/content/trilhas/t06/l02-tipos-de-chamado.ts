import type { Lesson } from '../../types'
import { figure, SRC, cases, dont, info, multi, p, single, table, tip, tree, ul, widget } from '../../helpers'

export const t06l02: Lesson = {
  id: 't06-l02',
  trackId: 't06',
  module: 2,
  order: 2,
  title: 'Incidente, requisição, problema e mudança',
  summary: 'As quatro categorias que organizam todo o trabalho de uma central de TI, e o erro de classificação que distorce indicadores e SLAs.',
  durationMin: 40,
  competencies: ['C29'],
  reviewedAt: '2026-12-15',
  sources: [SRC.itil4Glossary, SRC.glpiDocs],
  sections: {
    oQueE: [
      table(
        ['Conceito', 'Definição (ITIL 4, tradução livre)', 'Pergunta-chave'],
        [
          ['**Incidente**', 'Interrupção não planejada de um serviço ou redução da sua qualidade.', 'Algo que deveria funcionar parou ou piorou?'],
          ['**Requisição de serviço**', 'Pedido de um usuário (ou representante autorizado) que inicia uma ação de serviço já acordada como parte normal da entrega.', 'É um pedido previsto no catálogo?'],
          ['**Problema**', 'Causa, ou causa potencial, de um ou mais incidentes.', 'Por que isso continua acontecendo?'],
          ['**Mudança**', 'Adição, modificação ou remoção de qualquer coisa que possa afetar serviços, direta ou indiretamente.', 'Vamos alterar algo no ambiente?'],
        ],
      ),
      p('Termos relacionados: **erro conhecido** é um problema já analisado, mas ainda não resolvido. **Solução de contorno** (workaround) reduz ou elimina o impacto de um incidente ou problema enquanto a solução definitiva não existe.'),
    ],
    paraQueServe: [
      p('Cada tipo segue um fluxo, um responsável e uma medida de sucesso diferentes:'),
      ul(
        '**Incidente**: restaurar o serviço o mais rápido possível. Mede-se pelo tempo de resolução e pelo SLA.',
        '**Requisição**: entregar o que foi pedido conforme o catálogo, muitas vezes com aprovação (ex.: o gestor aprova o acesso).',
        '**Problema**: eliminar a causa raiz e impedir que o incidente volte. Mede-se pela redução de reincidência.',
        '**Mudança**: alterar o ambiente com risco controlado (avaliação, aprovação, plano de retorno).',
      ),
      info('Por que a classificação importa', 'Se um pedido de instalação de software for registrado como incidente, os indicadores de falha sobem artificialmente e o SLA aplicado fica errado. Classificar bem é parte do trabalho, não burocracia.'),
    ],
    comoFunciona: [
      figure('ciclo-chamado'),
      p('A relação entre eles forma um ciclo: vários **incidentes** parecidos levam a abrir um **problema**. A análise do problema encontra a causa e propõe uma **mudança**. A mudança implementada elimina a causa e os incidentes param. Enquanto isso, o **erro conhecido** e a **solução de contorno** ficam documentados para o N1 aplicar.'),
      p('**Tipos de mudança no ITIL 4:**'),
      ul(
        '**Padrão**: baixo risco, pré-autorizada, procedimento conhecido (ex.: instalar software homologado do catálogo).',
        '**Normal**: precisa ser avaliada e autorizada conforme o risco (ex.: atualizar o servidor de arquivos).',
        '**Emergencial**: precisa ser implementada o quanto antes (ex.: correção de uma falha de segurança explorada). Tem fluxo de autorização acelerado, mas ainda existe controle.',
      ),
      p('Pratique a classificação:'),
      widget('ticket-classifier'),
    ],
    ondeUsado: [
      ul(
        'No **GLPI**, um chamado tem o campo **Tipo** com dois valores: Incidente ou Requisição. Problemas e Mudanças são objetos próprios, que podem ser vinculados aos chamados.',
        'No **ServiceNow** e no **Jira Service Management**, existem tipos ou registros separados para incidentes, requisições, problemas e mudanças, cada um com seu fluxo.',
        'O N1 classifica principalmente incidentes × requisições. Problemas e mudanças geralmente são conduzidos pelo N2/N3 e pela gestão, mas o N1 os alimenta com dados.',
      ),
    ],
    exemplos: [
      cases(
        ['Incidente', '“O Outlook fecha sozinho ao abrir.” Um serviço que deveria funcionar parou.'],
        ['Requisição', '“Preciso de acesso à pasta do Comercial” ou “Novo colaborador começa segunda: criar conta e e-mail.” São pedidos previstos no catálogo, com aprovação do gestor.'],
        ['Problema', 'Na última semana, 14 chamados de “VPN cai a cada 30 minutos”. Abre-se um problema para investigar a causa comum.'],
        ['Mudança', 'Para corrigir a VPN, a equipe de redes vai atualizar o firmware do firewall no sábado às 22h, com plano de retorno.'],
      ),
    ],
    demonstracao: [
      p('**Classificando na prática (lógica comum às ferramentas):**'),
      table(
        ['Relato do usuário', 'Tipo', 'Por quê'],
        [
          ['“Não consigo imprimir”', 'Incidente', 'Serviço de impressão interrompido'],
          ['“Quero instalar o Power BI Desktop”', 'Requisição', 'Pedido de software do catálogo'],
          ['“Esqueci minha senha”', 'Depende da política', 'Muitas empresas tratam como requisição (serviço previsto); outras, como incidente (usuário sem acesso). Siga o padrão da empresa e seja consistente.'],
          ['“O sistema está muito lento hoje para todos”', 'Incidente (alto impacto)', 'Degradação de serviço que afeta muitos usuários'],
          ['“Podem trocar meu monitor por um maior?”', 'Requisição', 'Pedido de equipamento, sujeito a aprovação'],
        ],
      ),
      tip('Na dúvida', 'Pergunte-se: “algo quebrou ou piorou?” → incidente. “Estão pedindo algo previsto?” → requisição.'),
    ],
    problemas: [
      ul(
        'Requisições registradas como incidentes, distorcendo o indicador de falhas.',
        'Incidentes repetidos tratados um a um, sem abrir problema.',
        'Mudanças feitas “direto em produção”, sem registro, causando incidentes que ninguém consegue explicar.',
        'Solução de contorno aplicada e nunca documentada.',
      ),
    ],
    diagnostico: [
      tree('Como classificar o chamado', [
        ['Um serviço parou ou degradou?', 'Incidente. Avalie impacto e urgência.'],
        ['É um pedido previsto (acesso, software, equipamento, informação)?', 'Requisição. Verifique se precisa de aprovação.'],
        ['Você está vendo o mesmo incidente se repetir?', 'Sinalize à supervisão ou ao N2 para abrir um problema, vinculando os chamados.'],
        ['A solução exige alterar o ambiente (servidor, rede, GPO, sistema)?', 'Isso é uma mudança: segue o processo de mudanças, não é feito pelo N1 por conta própria.'],
      ]),
    ],
    erros: [
      dont('Corrigir o ambiente “só um pouquinho” sem mudança registrada', 'Mesmo pequenas alterações em servidor ou rede devem seguir o processo. Mudança não registrada é causa clássica de incidente sem explicação.'),
      dont('Confundir problema com incidente grave', 'Um incidente grave é sobre restaurar o serviço agora. O problema é sobre a causa raiz, e pode continuar aberto depois que o serviço voltou.'),
    ],
    dicas: [
      tip('Vincule chamados', 'Ao identificar incidentes iguais, vincule-os entre si ou ao problema. As ferramentas (GLPI, ServiceNow, Jira SM) oferecem isso. É o que permite medir o impacto real.'),
      tip('Erro conhecido é ouro para o N1', 'Quando existe solução de contorno documentada, o N1 resolve em minutos o que antes ia para o N2.'),
    ],
  },
  practice: [
    single({ id: 't06l02-p1', prompt: '“A impressora do RH parou de imprimir.” Tipo:', competency: 'C29', explanation: 'Interrupção de serviço → incidente.', ref: 'oQueE' }, ['Incidente', 'Requisição', 'Problema', 'Mudança'], 0),
    single({ id: 't06l02-p2', prompt: '“Preciso de acesso de leitura à pasta Contratos.” Tipo:', competency: 'C29', explanation: 'Pedido previsto, normalmente com aprovação → requisição.', ref: 'oQueE' }, ['Incidente', 'Requisição', 'Problema', 'Mudança'], 1),
  ],
  bank: [
    single({ id: 't06l02-q1', prompt: 'Segundo o ITIL 4, o que é um problema?', competency: 'C29', explanation: 'A causa, ou causa potencial, de um ou mais incidentes.', ref: 'oQueE' }, ['Um incidente de prioridade alta', 'A causa, ou causa potencial, de um ou mais incidentes', 'Um pedido do usuário', 'Uma alteração no ambiente'], 1),
    single({ id: 't06l02-q2', prompt: '“O sistema ERP está lento para toda a empresa desde as 9h.” Tipo:', competency: 'C29', explanation: 'Degradação de serviço → incidente, de alto impacto.', ref: 'demonstracao' }, ['Requisição', 'Incidente', 'Mudança padrão', 'Erro conhecido'], 1),
    single({ id: 't06l02-q3', prompt: 'O que é um erro conhecido?', competency: 'C29', explanation: 'Um problema já analisado, mas ainda não resolvido (normalmente com solução de contorno documentada).', ref: 'oQueE' }, ['Um erro de digitação do usuário', 'Um problema analisado, mas ainda não resolvido', 'Um incidente encerrado', 'Uma mudança que falhou'], 1),
    single({ id: 't06l02-q4', prompt: 'Instalar um software homologado do catálogo, por procedimento pré-aprovado de baixo risco, é uma mudança:', competency: 'C29', explanation: 'Mudança padrão: baixo risco e pré-autorizada.', ref: 'comoFunciona' }, ['Normal', 'Padrão', 'Emergencial', 'Não é mudança'], 1),
    single({ id: 't06l02-q5', prompt: 'Uma falha de segurança está sendo explorada e é preciso aplicar uma correção no firewall agora. Tipo de mudança:', competency: 'C29', explanation: 'Mudança emergencial: implementada o quanto antes, com autorização acelerada.', ref: 'comoFunciona' }, ['Padrão', 'Normal', 'Emergencial', 'Requisição'], 2),
    single({ id: 't06l02-q6', prompt: 'Você nota 10 chamados iguais na semana (“VPN cai a cada 30 min”). O que fazer?', competency: 'C29', explanation: 'Sinalizar para abrir um problema e vincular os incidentes, para investigar a causa raiz.', ref: 'diagnostico' }, ['Continuar resolvendo um a um', 'Sinalizar para abertura de problema e vincular os incidentes', 'Fechar todos como duplicados', 'Desinstalar a VPN dos usuários'], 1),
    multi({ id: 't06l02-q7', prompt: 'Quais são requisições de serviço? (marque todas)', competency: 'C29', explanation: 'Acesso, software do catálogo e equipamento são pedidos previstos. “Teams não abre” é incidente.', ref: 'exemplos' }, ['Acesso a uma pasta compartilhada', 'Instalação de software do catálogo', 'Novo monitor para um colaborador', '“O Teams não abre”'], [0, 1, 2]),
    single({ id: 't06l02-q8', prompt: 'O N1 descobre que alterar uma configuração no servidor de impressão resolveria vários chamados. Ele deve:', competency: 'C29', explanation: 'Alterações no ambiente seguem o processo de mudança, com avaliação e autorização. O N1 documenta e encaminha.', ref: 'erros', critical: true }, ['Alterar no servidor imediatamente, sem registrar', 'Documentar e encaminhar para o processo de mudança/N2', 'Ignorar', 'Pedir a senha de administrador a um colega'], 1),
    single({ id: 't06l02-q9', prompt: 'O que é uma solução de contorno (workaround)?', competency: 'C29', explanation: 'Uma forma de reduzir ou eliminar o impacto enquanto não há solução definitiva.', ref: 'oQueE' }, ['A solução definitiva da causa raiz', 'Uma forma de reduzir o impacto enquanto não há solução definitiva', 'O cancelamento do chamado', 'Uma mudança emergencial'], 1),
    single({ id: 't06l02-q10', prompt: 'No GLPI, o campo “Tipo” de um chamado aceita quais valores?', competency: 'C28', explanation: 'Incidente ou Requisição. Problemas e Mudanças são objetos próprios, vinculáveis ao chamado.', ref: 'ondeUsado' }, ['Incidente ou Requisição', 'Incidente, Problema e Mudança', 'Apenas Incidente', 'Alta, Média ou Baixa'], 0),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Incidente', def: 'Interrupção não planejada de um serviço ou redução da sua qualidade.' },
    { term: 'Requisição de serviço', def: 'Pedido previsto como parte normal da entrega do serviço (acesso, software, informação).' },
    { term: 'Problema', def: 'Causa, ou causa potencial, de um ou mais incidentes.' },
    { term: 'Erro conhecido', def: 'Problema já analisado, mas ainda não resolvido.' },
    { term: 'Solução de contorno', def: 'Workaround: reduz o impacto enquanto não há solução definitiva.' },
    { term: 'Mudança', def: 'Adição, modificação ou remoção de algo que possa afetar serviços.' },
  ],
}

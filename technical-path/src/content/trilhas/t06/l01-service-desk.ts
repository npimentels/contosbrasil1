import type { Lesson } from '../../types'
import { figure, SRC, cases, dont, info, multi, order, p, single, steps, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t06l01: Lesson = {
  id: 't06-l01',
  trackId: 't06',
  module: 1,
  order: 1,
  title: 'Help Desk, Service Desk e os níveis N1, N2 e N3',
  summary: 'Como funciona uma central de atendimento de TI, o que se espera de cada nível e quando escalar.',
  durationMin: 35,
  competencies: ['C28', 'C30', 'C32'],
  reviewedAt: '2026-12-15',
  sources: [SRC.itil4Glossary, SRC.ccstIt, SRC.glpiDocs],
  sections: {
    oQueE: [
      p('O **Service Desk** é, segundo o ITIL 4, o ponto de entrada e o **ponto único de contato** entre o provedor de serviços de TI e todos os seus usuários. Ele recebe a demanda por resolução de incidentes e por requisições de serviço.'),
      p('**Help Desk** é um termo mais antigo, muitas vezes usado para uma central focada em **resolver problemas técnicos** (reativa). Na prática do mercado brasileiro, os dois nomes se misturam: vagas de “Help Desk” e “Service Desk N1” costumam ter atribuições parecidas. O que importa é entender o modelo de atendimento da empresa.'),
      table(
        ['', 'Help Desk (uso comum)', 'Service Desk (ITIL)'],
        [
          ['Foco', 'Corrigir falhas técnicas', 'Gerenciar a relação com o usuário: incidentes, requisições, informação'],
          ['Escopo', 'Suporte técnico', 'Todo o catálogo de serviços de TI'],
          ['Processo', 'Frequentemente informal', 'Integrado a gestão de incidentes, requisições, problemas, mudanças, conhecimento'],
        ],
        'A distinção varia entre empresas e autores; use-a como referência, não como regra.',
      ),
    ],
    paraQueServe: [
      ul(
        'Garantir que nenhuma demanda se perca: tudo vira registro (chamado, ticket).',
        'Resolver o máximo possível no primeiro contato e encaminhar o resto para quem tem conhecimento ou permissão.',
        'Medir o serviço (SLA, volume, reincidência) e alimentar melhorias.',
      ),
    ],
    comoFunciona: [
      figure('niveis-suporte'),
      p('As centrais se organizam em **níveis** de suporte. Os nomes N0–N3 são convenção de mercado, e as fronteiras variam por empresa. Clique em cada nível:'),
      widget('support-tiers'),
      steps(
        [
          ['Registro', 'Todo contato vira chamado: quem, o quê, quando, impacto, canal.'],
          ['Classificação e priorização', 'Tipo (incidente ou requisição), categoria, impacto × urgência → prioridade.'],
          ['Diagnóstico inicial (N1)', 'Script de atendimento, base de conhecimento, testes básicos.'],
          ['Resolução ou escalonamento', 'Resolve dentro do escopo do N1 ou escala com evidências.'],
          ['Validação e encerramento', 'Confirma com o usuário e registra causa e solução.'],
        ],
        'Fluxo típico de um chamado',
      ),
      p('**Escalonamento funcional** é transferir para uma equipe com mais conhecimento ou acesso (N1 → N2 → N3, ou para Redes, Sistemas, Field). **Escalonamento hierárquico** é envolver a gestão, por exemplo quando o SLA está em risco ou o impacto ao negócio é alto.'),
      info('Shift-left', 'É a tendência de mover a resolução para níveis mais próximos do usuário: autoatendimento (N0) e N1 bem documentado. Por isso, documentar soluções na base de conhecimento é uma competência valorizada.'),
    ],
    ondeUsado: [
      ul(
        'Centrais internas (empresa atende seus colaboradores).',
        'Prestadoras (MSPs e outsourcing) que atendem vários clientes, com SLAs contratuais. Grande parte das vagas N1 no Brasil está nessas empresas.',
        'Canais: telefone (ramal 0800), portal de autoatendimento, e-mail, chat (Teams, WhatsApp corporativo) e atendimento presencial (“field”).',
        'Ferramentas: GLPI, ServiceNow, Jira Service Management, Freshservice, Zendesk, Znuny/OTRS.',
      ),
    ],
    exemplos: [
      cases(
        ['Resolvido no N1', 'O usuário esqueceu a senha e a conta está bloqueada. O N1 verifica a identidade conforme o procedimento, desbloqueia e redefine a senha no AD, e o usuário confirma o acesso. Chamado encerrado no primeiro contato (FCR).'],
        ['Escalonado para o N2', 'A pasta compartilhada do setor ficou inacessível para todos. O N1 confirma que afeta várias pessoas, coleta o caminho, o erro e o horário de início e escala para o N2 (servidor de arquivos), elevando a prioridade pelo impacto.'],
        ['Escalonado para Field', 'O notebook não liga, mesmo com outro carregador. Remotamente não há o que fazer. O N1 encaminha para o atendimento presencial com os testes já feitos.'],
      ),
    ],
    demonstracao: [
      p('**Anatomia de um bom registro de escalonamento:**'),
      { t: 'code', text: 'Resumo: Pasta \\\\srv-arq01\\Financeiro inacessível — afeta todo o setor (12 usuários)\nInício: hoje 08:40 (relato de 3 usuários)\nErro: "O caminho de rede não foi encontrado" (0x80070035)\nTestes N1:\n  - ping srv-arq01 → responde (rede ok)\n  - outros compartilhamentos do mesmo servidor → também falham\n  - usuários de outros setores → mesmo erro\nHipótese: serviço de compartilhamento ou servidor de arquivos\nPrioridade sugerida: Alta (impacto: setor inteiro, urgência: fechamento do mês)\nEscalado para: N2 Infraestrutura', caption: 'Exemplo fictício: o N2 começa de onde o N1 parou' },
      tip('Regra de ouro', 'Quem recebe o chamado escalonado não deveria precisar ligar de novo para o usuário para perguntar o básico.'),
    ],
    problemas: [
      ul(
        'Escalonar cedo demais (sem testes básicos), sobrecarregando o N2.',
        'Escalonar tarde demais, estourando o SLA por insistir fora do escopo.',
        'Chamados sem registro (“resolvi no corredor”): o trabalho fica invisível e não gera conhecimento.',
        'Encerrar sem confirmar com o usuário: o chamado é reaberto.',
      ),
    ],
    diagnostico: [
      tree('Devo escalar este chamado?', [
        ['Existe procedimento na base de conhecimento para o N1?', 'Siga-o. Se resolver, documente; se não resolver, escale anexando o que foi feito.'],
        ['A solução exige permissão que o N1 não tem (servidor, firewall, GPO)?', 'Escale para a equipe dona do serviço.'],
        ['Afeta várias pessoas ou um serviço crítico?', 'Escale imediatamente, com prioridade compatível, e avise a supervisão (possível incidente grave).'],
        ['O tempo de atendimento no N1 está chegando ao limite definido?', 'Escale com evidências em vez de estourar o SLA.'],
      ]),
    ],
    erros: [
      dont('Prometer prazo que não depende de você', 'Diga o que vai acontecer (“encaminhei para a equipe de servidores, prioridade alta”), não “em 10 minutos resolve”.'),
      dont('Pedir a senha do usuário', 'Nenhum procedimento legítimo exige que o usuário informe a senha ao suporte. Use redefinição, assistência remota com consentimento ou contas administrativas.'),
      dont('Fechar chamado sem registro de solução', 'Sem causa e solução, o próximo analista começa do zero.'),
    ],
    dicas: [
      warn('Verificação de identidade', 'Antes de redefinir senha ou liberar acesso, siga o procedimento de verificação de identidade da empresa. É a defesa contra engenharia social (Trilha 09).'),
      tip('Linguagem', 'Fale de forma clara e sem jargão com o usuário. Use linguagem técnica e objetiva no registro.'),
    ],
  },
  practice: [
    single({ id: 't06l01-p1', prompt: 'Segundo o ITIL 4, o Service Desk é:', competency: 'C28', explanation: 'O ponto de entrada e ponto único de contato entre o provedor de serviços e os usuários.', ref: 'oQueE' }, ['Uma equipe de desenvolvimento', 'O ponto único de contato entre provedor de TI e usuários', 'Um software de inventário', 'O nível 3 de suporte'], 1),
    order({ id: 't06l01-p2', prompt: 'Ordene o fluxo típico de um chamado:', competency: 'C28', explanation: 'Registro → classificação/priorização → diagnóstico → resolução ou escalonamento → validação e encerramento.', ref: 'comoFunciona' }, ['Registro', 'Classificação e priorização', 'Diagnóstico inicial', 'Resolução ou escalonamento', 'Validação e encerramento']),
  ],
  bank: [
    single({ id: 't06l01-q1', prompt: 'O que é escalonamento funcional?', competency: 'C30', explanation: 'Transferir o chamado para uma equipe com mais conhecimento técnico ou acesso.', ref: 'comoFunciona' }, ['Avisar o gerente sobre risco de SLA', 'Transferir para equipe com mais conhecimento ou acesso', 'Encerrar o chamado', 'Mudar a prioridade'], 1),
    single({ id: 't06l01-q2', prompt: 'O que é escalonamento hierárquico?', competency: 'C30', explanation: 'Envolver níveis de gestão, por exemplo quando o SLA está em risco ou o impacto é alto.', ref: 'comoFunciona' }, ['Envolver a gestão (supervisão, coordenação)', 'Passar do N1 para o N2', 'Reabrir o chamado', 'Ligar para o fornecedor'], 0),
    single({ id: 't06l01-q3', prompt: 'Um usuário liga pedindo que você “use a senha dele” para configurar o Outlook. Qual a conduta correta?', competency: 'C32', explanation: 'Nunca solicite ou aceite a senha do usuário. Use assistência remota com consentimento, com o usuário digitando a própria senha, ou o procedimento administrativo adequado.', ref: 'erros', critical: true }, ['Anotar a senha no chamado para não esquecer', 'Pedir a senha por e-mail', 'Não aceitar a senha; usar assistência remota com o usuário digitando a própria senha', 'Redefinir a senha sem verificar identidade'], 2),
    multi({ id: 't06l01-q4', prompt: 'O que deve constar em um bom registro de escalonamento? (marque todas)', competency: 'C31', explanation: 'Resumo, impacto, início, erro exato, testes realizados e hipótese permitem ao N2 continuar sem refazer o trabalho.', ref: 'demonstracao' }, ['Mensagem de erro exata', 'Testes já realizados e resultados', 'Impacto (quantos usuários/serviço)', 'Opinião pessoal sobre o usuário'], [0, 1, 2]),
    single({ id: 't06l01-q5', prompt: 'A pasta de rede do setor inteiro ficou inacessível. Como o N1 deve agir?', competency: 'C30', explanation: 'Afeta vários usuários: coletar evidências rapidamente e escalar para o N2 com prioridade compatível com o impacto.', ref: 'diagnostico' }, ['Atender cada usuário separadamente e reiniciar seus PCs', 'Coletar evidências e escalar para o N2 com prioridade elevada', 'Aguardar o fim do dia', 'Pedir que cada usuário abra seu próprio chamado e não fazer nada'], 1),
    single({ id: 't06l01-q6', prompt: 'O que significa FCR (First Contact Resolution)?', competency: 'C28', explanation: 'Resolução no primeiro contato, sem escalonamento nem retorno.', ref: 'exemplos' }, ['Primeiro chamado registrado do dia', 'Resolução no primeiro contato', 'Falha crítica de rede', 'Fila de chamados reabertos'], 1),
    single({ id: 't06l01-q7', prompt: 'O que é “shift-left” no Service Desk?', competency: 'C31', explanation: 'Mover a resolução para níveis mais próximos do usuário (autoatendimento, N1), principalmente com documentação.', ref: 'comoFunciona' }, ['Mover resoluções para níveis mais próximos do usuário', 'Trocar o turno da equipe', 'Escalar tudo para o N3', 'Mudar o chamado de fila'], 0),
    single({ id: 't06l01-q8', prompt: 'Antes de encerrar um chamado, o N1 deve:', competency: 'C32', explanation: 'Validar com o usuário que o problema foi resolvido e registrar causa e solução.', ref: 'problemas' }, ['Encerrar assim que aplicar a solução', 'Validar com o usuário e registrar causa e solução', 'Escalar para o N2 revisar', 'Apagar o histórico'], 1),
    single({ id: 't06l01-q9', prompt: 'Qual destas atividades é típica do N1?', competency: 'C28', explanation: 'Desbloqueio e redefinição de senha seguindo o procedimento é atividade clássica de N1. Alterar GPO e administrar firewall são de N2/N3.', ref: 'ondeUsado' }, ['Alterar uma GPO do domínio', 'Desbloquear conta e redefinir senha seguindo o procedimento', 'Alterar regras do firewall de borda', 'Corrigir código-fonte do sistema'], 1),
    single({ id: 't06l01-q10', prompt: 'O usuário pede um prazo. O que é mais profissional dizer quando o chamado foi escalonado?', competency: 'C32', explanation: 'Informar o encaminhamento e o próximo passo, sem prometer prazo que não controla.', ref: 'erros' }, ['“Em 10 minutos resolve”', '“Encaminhei à equipe de infraestrutura com prioridade alta; você será atualizado pelo chamado”', '“Não sei, não é comigo”', '“Liga amanhã”'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Service Desk', def: 'Ponto único de contato entre o provedor de serviços de TI e os usuários (ITIL).' },
    { term: 'Chamado (ticket)', def: 'Registro de uma demanda do usuário em uma ferramenta de ITSM.' },
    { term: 'Escalonamento funcional', def: 'Transferência para equipe com mais conhecimento ou acesso.' },
    { term: 'Escalonamento hierárquico', def: 'Envolvimento da gestão quando prazos ou impacto exigem.' },
    { term: 'FCR', def: 'First Contact Resolution: resolução no primeiro contato.' },
    { term: 'MSP', def: 'Managed Service Provider: empresa que presta serviços de TI gerenciados para clientes.' },
  ],
}

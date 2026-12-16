import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t03l04: Lesson = {
  id: 't03-l04',
  trackId: 't03',
  module: 4,
  order: 4,
  title: 'Ferramentas administrativas do Windows',
  summary: 'Gerenciador de Tarefas, Monitor de Recursos, Gerenciamento do Computador, Visualizador de Eventos, msinfo32, msconfig e os atalhos .msc que o suporte usa todos os dias.',
  durationMin: 55,
  competencies: ['C09'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Painel de Controle (parte dos itens migrou para Configurações)', status: 'legado', note: 'Ainda existe e é usado, mas a Microsoft move recursos para o app Configurações.' },
    { name: 'Gerenciador de Tarefas, Visualizador de Eventos, consoles .msc, Configurações', status: 'atual' },
  ],
  sources: [SRC.msEventLog, SRC.msGetWinEvent, SRC.msWinCommands, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('São os programas que o Windows oferece para **observar** e **configurar** o sistema: ver processos e desempenho, ler logs, administrar discos, serviços, usuários locais e dispositivos. A maioria é um **console MMC** aberto por um atalho `.msc`.'),
      p('No Windows 11, os atalhos ficam na pasta **Ferramentas do Windows** (antes chamada Ferramentas Administrativas). O caminho mais rápido é **Win + R** e o nome da ferramenta.'),
      figure('gerenciamento-computador', 'O Gerenciamento do Computador reúne vários consoles em uma janela.'),
    ],
    paraQueServe: [
      ul(
        'Encontrar **evidências**: o que travou, quando, com que erro.',
        'Medir **desempenho**: o que ocupa CPU, memória, disco e rede.',
        'Ajustar **configurações** sem precisar de comandos: serviços, discos, dispositivos, inicialização.',
        'Coletar dados para o chamado e para o escalonamento.',
      ),
    ],
    comoFunciona: [
      table(
        ['Atalho (Win + R)', 'Ferramenta', 'Uso típico no suporte'],
        [
          ['taskmgr (Ctrl+Shift+Esc)', 'Gerenciador de Tarefas', 'Processos, desempenho, aplicativos de inicialização, usuários'],
          ['resmon', 'Monitor de Recursos', 'Detalhe de disco e rede por processo; quem está usando um arquivo'],
          ['compmgmt.msc', 'Gerenciamento do Computador', 'Reúne eventos, pastas compartilhadas, usuários locais, dispositivos, discos e serviços'],
          ['eventvwr.msc', 'Visualizador de Eventos', 'Logs de Sistema, Aplicativo e Segurança'],
          ['devmgmt.msc', 'Gerenciador de Dispositivos', 'Drivers e códigos de erro (aula 3)'],
          ['diskmgmt.msc', 'Gerenciamento de Disco', 'Partições, letras de unidade, discos novos'],
          ['services.msc', 'Serviços', 'Estado e tipo de inicialização (aula 5)'],
          ['taskschd.msc', 'Agendador de Tarefas', 'Tarefas automáticas'],
          ['msinfo32', 'Informações do Sistema', 'Inventário: modelo, BIOS, modo de boot, Secure Boot, RAM'],
          ['msconfig', 'Configuração do Sistema', 'Inicialização seletiva e opções de boot (com cuidado)'],
          ['perfmon /rel', 'Monitor de Confiabilidade', 'Linha do tempo de falhas de aplicativos, do Windows e de instalações'],
        ],
      ),
      p('**Visualizador de Eventos.** O Windows registra eventos em **logs**. Os principais em **Logs do Windows** são **Aplicativo** (programas), **Segurança** (auditoria de logon e acesso), **Instalação** e **Sistema** (drivers, serviços, desligamentos). Cada evento tem **nível** (Crítico, Erro, Aviso, Informações), **origem**, **ID do evento**, data e descrição.'),
      table(
        ['Origem · ID', 'Log', 'Significado'],
        [
          ['Kernel-Power · 41', 'Sistema', 'Reiniciou sem desligamento correto (queda de energia, travamento, botão pressionado)'],
          ['EventLog · 6008', 'Sistema', 'O desligamento anterior foi inesperado'],
          ['User32 · 1074', 'Sistema', 'Desligamento ou reinício iniciado por um processo ou usuário (planejado)'],
          ['Service Control Manager · 7000', 'Sistema', 'Um serviço falhou ao iniciar'],
          ['disk · 7', 'Sistema', 'Bloco inválido no disco (Trilha 02)'],
          ['Application Error · 1000', 'Aplicativo', 'Um aplicativo travou (falha)'],
          ['Security · 4625', 'Segurança', 'Falha de logon'],
        ],
        'IDs reais e frequentes. A descrição completa de cada evento está no próprio log.',
      ),
      p('Para não se perder em milhares de eventos, use **Filtrar Log Atual**: por nível, origem, ID e período. Experimente:'),
      widget('event-filter'),
    ],
    ondeUsado: [
      ul(
        '“O computador desligou sozinho”: Kernel-Power 41 e EventLog 6008 confirmam e dão o horário.',
        '“O programa fecha do nada”: Application Error 1000 mostra o executável e o módulo com falha.',
        'Lentidão: Gerenciador de Tarefas e Monitor de Recursos mostram o processo responsável.',
        'Inventário e escalonamento: msinfo32 exporta um relatório completo (Arquivo > Exportar).',
      ),
    ],
    exemplos: [
      cases(
        ['Desligamentos aleatórios', 'Kernel-Power 41 várias vezes por dia, sempre com o computador em uso pesado. Somado à temperatura alta, levou à limpeza do dissipador (Trilha 02, aula 8).'],
        ['Programa de relatórios fecha sozinho', 'Application Error 1000 apontava um complemento (.dll) de terceiros. Removido o complemento, o programa estabilizou; o caso foi registrado para o fornecedor.'],
        ['Disco a 100% sem motivo aparente', 'Monitor de Recursos > Disco mostrou o cliente de sincronização gravando milhares de arquivos. Era a primeira sincronização de uma pasta grande: o usuário foi informado do tempo estimado.'],
        ['“Não consigo apagar o arquivo, está em uso”', 'Monitor de Recursos > CPU > Identificadores Associados, buscando pelo nome do arquivo, mostrou qual programa o mantinha aberto.'],
      ),
    ],
    demonstracao: [
      p('**Os mesmos eventos pelo PowerShell** (útil para copiar para o chamado):'),
      code("Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 41, 6008 } -MaxEvents 10", 'Últimos 10 desligamentos inesperados registrados no log Sistema.'),
      code("Get-WinEvent -FilterHashtable @{ LogName = 'Application'; Level = 2 } -MaxEvents 20 |\n  Select-Object TimeCreated, ProviderName, Id, Message", 'Últimos 20 erros (Level 2 = Erro) do log Aplicativo.'),
      info('Níveis em números', 'No filtro por hashtable: 1 = Crítico, 2 = Erro, 3 = Aviso, 4 = Informações.'),
      p('**Gerenciador de Tarefas, aba Desempenho:** mostra o tempo de atividade (desde o último boot), útil para saber se o computador foi realmente reiniciado.'),
    ],
    problemas: [
      ul(
        'Excesso de eventos de Aviso e Erro “normais” que confundem a análise.',
        'Ferramenta ausente na edição Home (ex.: Usuários e Grupos Locais, gpedit).',
        'msconfig deixado em Inicialização Seletiva ou com Modo de Segurança marcado, prendendo o computador nesse modo.',
        'Falta de permissão: várias ferramentas exigem executar como administrador.',
      ),
    ],
    diagnostico: [
      tree('Usando eventos para investigar', [
        ['Você sabe o horário do problema?', 'Filtre o período e veja o que aconteceu um pouco antes, não só no instante.'],
        ['Há eventos Críticos ou de Erro no período?', 'Anote origem, ID e descrição; pesquise o ID na documentação oficial.'],
        ['O mesmo evento se repete?', 'Padrão ajuda: horário, usuário, programa em uso.'],
        ['Só Avisos e Informações?', 'Não force uma explicação: muitos avisos são normais. Busque outras evidências.'],
      ]),
    ],
    erros: [
      dont('Limpar o log de eventos “para ver se some”', 'Limpar o log apaga as evidências. Use filtros; nunca limpe logs de computadores sob investigação.'),
      dont('Concluir pela existência de um erro qualquer', 'Todo Windows tem erros e avisos no log. Relacione o evento ao horário e ao sintoma antes de concluir.'),
      warn('msconfig com cuidado', 'Desmarcar todos os serviços ou deixar “Inicialização segura” marcada na aba Inicialização do Sistema pode impedir o funcionamento normal. Anote o que mudou e desfaça ao terminar.'),
    ],
    dicas: [
      tip('Monitor de Confiabilidade', 'perfmon /rel mostra, dia a dia, falhas de aplicativos, do Windows e instalações de atualizações. É a forma mais rápida de responder “o que mudou desde que começou?”.'),
      tip('Exportar evidências', 'Eventos podem ser salvos (Salvar Eventos Filtrados) e o msinfo32 pode ser exportado em texto. Anexe ao chamado quando escalonar.'),
      tip('Executar como administrador', 'Clique com o botão direito > Executar como administrador. Use a credencial autorizada e feche a ferramenta ao terminar.'),
    ],
  },
  practice: [
    single({ id: 't03l04-p1', prompt: 'Qual evento indica que o Windows reiniciou sem um desligamento correto?', competency: 'C09', explanation: 'Kernel-Power 41, no log Sistema.', ref: 'comoFunciona' }, ['User32 1074', 'Kernel-Power 41', 'Security 4624', 'Service Control Manager 7036'], 1),
    single({ id: 't03l04-p2', prompt: 'Qual atalho abre o Gerenciamento de Disco?', competency: 'C09', explanation: 'diskmgmt.msc.', ref: 'comoFunciona' }, ['devmgmt.msc', 'diskmgmt.msc', 'services.msc', 'compmgmt'], 1),
  ],
  bank: [
    single({ id: 't03l04-q1', prompt: 'Um aplicativo fecha sozinho. Em qual log procurar o Application Error 1000?', competency: 'C09', explanation: 'No log Aplicativo.', ref: 'comoFunciona' }, ['Sistema', 'Aplicativo', 'Segurança', 'Instalação'], 1),
    single({ id: 't03l04-q2', prompt: 'O que o evento User32 1074 indica?', competency: 'C09', explanation: 'Desligamento ou reinício iniciado por um processo ou usuário: um reinício planejado, não uma falha.', ref: 'comoFunciona' }, ['Queda de energia', 'Reinício ou desligamento iniciado por processo ou usuário', 'Falha de logon', 'Disco com bloco inválido'], 1),
    single({ id: 't03l04-q3', prompt: 'Qual ferramenta mostra qual programa está usando um arquivo que não pode ser apagado?', competency: 'C09', explanation: 'Monitor de Recursos (resmon), em Identificadores Associados.', ref: 'exemplos' }, ['msinfo32', 'Monitor de Recursos', 'winver', 'Gerenciamento de Disco'], 1),
    single({ id: 't03l04-q4', prompt: 'Para investigar um problema, um colega sugere limpar o log de eventos. Isso é:', competency: 'C09', explanation: 'Inadequado: apaga as evidências. Use filtros.', ref: 'erros', critical: true }, ['Recomendado para começar do zero', 'Inadequado: apaga as evidências; use filtros', 'Obrigatório antes de escalar', 'Indiferente'], 1),
    single({ id: 't03l04-q5', prompt: 'Qual ferramenta mostra uma linha do tempo diária de falhas e instalações?', competency: 'C09', explanation: 'O Monitor de Confiabilidade (perfmon /rel).', ref: 'dicas' }, ['Monitor de Confiabilidade', 'Gerenciamento de Disco', 'Agendador de Tarefas', 'regedit'], 0),
    single({ id: 't03l04-q6', prompt: 'No Get-WinEvent com FilterHashtable, o que significa Level = 2?', competency: 'C09', explanation: '1 Crítico, 2 Erro, 3 Aviso, 4 Informações.', ref: 'demonstracao' }, ['Crítico', 'Erro', 'Aviso', 'Informações'], 1),
    multi({ id: 't03l04-q7', prompt: 'Quais informações o msinfo32 mostra? (marque todas)', competency: 'C09', explanation: 'Modelo, versão do BIOS/UEFI, modo de boot, estado do Secure Boot e memória instalada.', ref: 'comoFunciona' }, ['Modo de BIOS (UEFI ou Herdado)', 'Estado da Inicialização Segura', 'Memória física instalada', 'Senha do usuário'], [0, 1, 2]),
    single({ id: 't03l04-q8', prompt: 'Após uma investigação, o computador só inicia em Modo de Segurança. O que verificar?', competency: 'C09', explanation: 'Se “Inicialização segura” ficou marcada na aba Inicialização do msconfig.', ref: 'problemas' }, ['Se o disco está cheio', 'Se “Inicialização segura” ficou marcada no msconfig', 'Se o monitor está ligado', 'O cabo de rede'], 1),
    single({ id: 't03l04-q9', prompt: 'Qual console reúne Visualizador de Eventos, Gerenciador de Dispositivos, Gerenciamento de Disco e Serviços?', competency: 'C09', explanation: 'Gerenciamento do Computador (compmgmt.msc).', ref: 'oQueE' }, ['Painel de Controle', 'Gerenciamento do Computador', 'Configuração do Sistema', 'Gerenciador de Tarefas'], 1),
    single({ id: 't03l04-q10', prompt: 'O log tem dezenas de Avisos sem relação com o horário do problema. A conclusão correta é:', competency: 'C09', explanation: 'Muitos avisos são normais. Relacione eventos ao horário e ao sintoma antes de concluir.', ref: 'diagnostico' }, ['Todos os avisos são a causa', 'Avisos sem relação com o horário não explicam o problema; buscar outras evidências', 'Reinstalar o Windows', 'Limpar os avisos'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'MMC', def: 'Console de Gerenciamento Microsoft: estrutura dos consoles .msc.' },
    { term: 'Visualizador de Eventos', def: 'Ferramenta (eventvwr.msc) que exibe os logs do Windows.' },
    { term: 'ID do evento', def: 'Número que identifica o tipo de evento dentro de uma origem.' },
    { term: 'Kernel-Power 41', def: 'Evento crítico: o sistema reiniciou sem desligamento correto.' },
    { term: 'Monitor de Recursos', def: 'Ferramenta (resmon) com detalhe de CPU, memória, disco e rede por processo.' },
    { term: 'Monitor de Confiabilidade', def: 'Linha do tempo de falhas e instalações (perfmon /rel).' },
    { term: 'msinfo32', def: 'Informações do Sistema: inventário de hardware, firmware e software.' },
  ],
}

import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, order, p, single, table, tip, tree, ul, widget } from '../../helpers'

export const t01l04: Lesson = {
  id: 't01-l04',
  trackId: 't01',
  module: 4,
  order: 4,
  title: 'Arquitetura de von Neumann: CPU, memória e barramentos',
  summary: 'O caminho de uma instrução, do disco até a CPU. Hierarquia de memória e por que pouca RAM deixa tudo lento.',
  durationMin: 40,
  competencies: ['C02'],
  reviewedAt: '2026-12-15',
  sources: [SRC.edvac, SRC.getCim, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A **arquitetura de von Neumann** é o modelo de organização usado, com adaptações, por praticamente todos os computadores de uso geral. Ela define quatro blocos:'),
      table(
        ['Bloco', 'Função', 'No PC atual'],
        [
          ['Unidade Central de Processamento (CPU)', 'Executa instruções: Unidade de Controle (UC) + Unidade Lógica e Aritmética (ULA) + registradores', 'Processador (Intel Core, AMD Ryzen…)'],
          ['Memória principal', 'Guarda **dados e instruções** do programa em execução', 'Memória RAM'],
          ['Entrada e saída (E/S)', 'Comunicação com o mundo externo', 'Teclado, monitor, rede, armazenamento'],
          ['Barramentos', 'Caminhos que interligam os blocos: dados, endereços e controle', 'Canais de memória, PCIe, DMI/Infinity Fabric, USB'],
        ],
      ),
    ],
    paraQueServe: [
      p('Esse modelo explica o comportamento que você vai diagnosticar todos os dias: por que um programa precisa ser **carregado** do disco para a RAM antes de rodar, por que pouca memória deixa a máquina lenta e o que o Gerenciador de Tarefas está medindo quando mostra CPU, Memória e Disco.'),
      figure('hierarquia-memoria'),
    ],
    comoFunciona: [
      figure('fluxo-dados'),
      p('A CPU repete indefinidamente o **ciclo de instrução**. Avance passo a passo no diagrama:'),
      widget('von-neumann-cycle'),
      p('**Hierarquia de memória.** Quanto mais perto da CPU, mais rápida, menor e mais cara por byte é a memória:'),
      table(
        ['Nível', 'Capacidade típica', 'Volátil?', 'Ordem de latência'],
        [
          ['Registradores', 'bytes', 'Sim', 'menos de 1 ns'],
          ['Cache L1 / L2 / L3', 'KB a dezenas de MB', 'Sim', '~1 a dezenas de ns'],
          ['RAM (DDR4/DDR5)', '8–64 GB em desktops', 'Sim', '~dezenas a ~100 ns'],
          ['SSD NVMe', 'centenas de GB a TB', 'Não', 'dezenas de µs'],
          ['HDD', 'TB', 'Não', 'milissegundos'],
        ],
        'Valores de ordem de grandeza, apenas para comparação; variam por geração e modelo.',
      ),
      p('Quando a RAM enche, o sistema operacional move páginas de memória pouco usadas para o **arquivo de paginação** no disco. Como o disco é milhares de vezes mais lento que a RAM, o sistema fica lento e o uso de disco sobe. É um dos diagnósticos mais comuns de “computador lento”.'),
      info('Gargalo de von Neumann', 'Dados e instruções disputam o mesmo caminho até a memória, e a CPU é muito mais rápida que a RAM. Caches, vários canais de memória e pré-busca (prefetch) existem para reduzir esse gargalo.'),
    ],
    ondeUsado: [
      ul(
        '**Gerenciador de Tarefas → Desempenho**: CPU, Memória (em uso, confirmada, em cache), Disco, Rede e GPU, cada um ligado a um bloco do modelo.',
        '**Especificação de compra**: quantidade de RAM, núcleos e cache do processador, tipo de armazenamento.',
        '**Upgrade**: identificar o gargalo antes de trocar peças. RAM e SSD costumam dar o maior ganho em máquinas de escritório.',
      ),
    ],
    exemplos: [
      cases(
        ['“O computador trava com muitas abas abertas”', 'Gerenciador de Tarefas: memória em 95%, disco em 100%. A RAM esgotou e o sistema está paginando. Solução de curto prazo: fechar processos. De longo prazo: ampliar a RAM (8 → 16 GB) ou trocar o HD por SSD.'],
        ['“A planilha demora para recalcular”', 'Um núcleo da CPU fica em 100% enquanto os outros ficam ociosos: o cálculo daquela pasta de trabalho está limitado a uma thread. Mais RAM não resolve; ajuda uma CPU com melhor desempenho por núcleo ou otimizar a planilha.'],
        ['Computador antigo com HD', 'Inicialização de 4 minutos, com disco em 100% e CPU baixa. O gargalo é a E/S do HD. Trocar por SSD é o upgrade de maior impacto.'],
      ),
    ],
    demonstracao: [
      p('Abra o **Gerenciador de Tarefas** (Ctrl + Shift + Esc) → **Desempenho**. Observe a velocidade e a quantidade de RAM, os slots usados, o cache L1/L2/L3 da CPU e o tipo de disco. Para obter os mesmos dados por linha de comando (útil em atendimento remoto e scripts):'),
      code('Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors, L2CacheSize, L3CacheSize\nGet-CimInstance Win32_PhysicalMemory | Select-Object Capacity, Speed, DeviceLocator\nGet-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, Size', 'PowerShell — consultas somente leitura'),
      tip('Leitura do resultado', 'Em Win32_PhysicalMemory, cada linha é um pente instalado. Duas linhas iguais em slots corretos indicam dual channel. Capacity vem em bytes.'),
    ],
    problemas: [
      ul(
        'Memória esgotada → paginação intensa → lentidão geral.',
        'CPU constantemente em 100% por um processo (atualização, antivírus, malware, aplicativo travado).',
        'Disco em 100% por longos períodos (HD lento, falha de disco, indexação, atualização).',
        'Superaquecimento fazendo a CPU reduzir a frequência (thermal throttling).',
      ),
    ],
    diagnostico: [
      tree('Lentidão: qual bloco é o gargalo?', [
        ['Memória acima de ~90% e disco alto?', 'Falta RAM. Identifique o processo que mais consome; avalie upgrade.'],
        ['CPU em 100%?', 'Ordene os processos por CPU. Se for um processo legítimo, aguarde ou reinicie o aplicativo; se for desconhecido, trate como possível malware (Trilha 09).'],
        ['Disco em 100% com CPU e RAM folgadas?', 'Provável HD lento ou com falha. Verifique o SMART (Trilha 02) e o tempo de resposta do disco no Monitor de Recursos.'],
        ['Tudo baixo, mas lento?', 'Investigue rede, perfil do usuário ou aplicação específica. A lentidão pode estar fora da máquina.'],
      ]),
    ],
    erros: [
      dont('Recomendar mais RAM sem medir', 'Se a memória nunca passa de 50% de uso, mais RAM não muda nada.'),
      dont('Confundir armazenamento com memória', '“Meu computador tem 512 GB de memória” geralmente é o SSD. A RAM é outra coisa. Use os termos corretos no chamado.'),
      dont('Matar processos de sistema', 'Finalizar processos como csrss.exe ou wininit.exe derruba o Windows. Pesquise o processo antes de encerrá-lo.'),
    ],
    dicas: [
      tip('Monitor de Recursos', 'resmon.exe mostra quais processos estão lendo e gravando no disco e o tempo de resposta. É mais detalhado que o Gerenciador de Tarefas para investigar disco em 100%.'),
      tip('Registre números, não impressões', 'No chamado, escreva “RAM 7,6/8 GB, disco 100%, tempo de resposta 800 ms”, e não “máquina lenta”. Isso permite ao N2 agir sem refazer o diagnóstico.'),
    ],
  },
  practice: [
    order({ id: 'l04-p1', prompt: 'Ordene as etapas do ciclo de instrução:', competency: 'C02', explanation: 'Busca → decodificação → execução → escrita do resultado; depois o ciclo recomeça.', ref: 'comoFunciona' }, ['Buscar a instrução na memória', 'Decodificar a instrução', 'Executar (ULA)', 'Gravar o resultado']),
    single({ id: 'l04-p2', prompt: 'Onde ficam os dados e as instruções do programa em execução?', competency: 'C02', explanation: 'Na memória principal (RAM), conforme o modelo de programa armazenado.', ref: 'oQueE' }, ['No SSD', 'Na memória principal (RAM)', 'Na placa de vídeo', 'No BIOS'], 1),
  ],
  bank: [
    single({ id: 'l04-q1', prompt: 'Qual componente da CPU realiza operações aritméticas e lógicas?', competency: 'C02', explanation: 'A ULA (Unidade Lógica e Aritmética).', ref: 'oQueE' }, ['Unidade de Controle', 'ULA', 'Cache L3', 'Barramento de endereços'], 1),
    order({ id: 'l04-q2', prompt: 'Ordene da memória mais rápida para a mais lenta:', competency: 'C02', explanation: 'Registradores → cache → RAM → SSD → HDD.', ref: 'comoFunciona' }, ['Registradores', 'Cache', 'RAM', 'SSD NVMe', 'HDD']),
    single({ id: 'l04-q3', prompt: 'Gerenciador de Tarefas: memória 96%, disco 100%, CPU 20%. Hipótese mais provável:', competency: 'C02', explanation: 'RAM esgotada leva à paginação intensa em disco.', ref: 'diagnostico' }, ['Processador fraco', 'Falta de memória RAM causando paginação', 'Placa de vídeo com defeito', 'Problema de rede'], 1),
    single({ id: 'l04-q4', prompt: 'Qual memória perde o conteúdo ao desligar o computador?', competency: 'C02', explanation: 'A RAM é volátil.', ref: 'comoFunciona' }, ['SSD', 'HDD', 'RAM', 'Pendrive'], 2),
    single({ id: 'l04-q5', prompt: 'O que é o “gargalo de von Neumann”?', competency: 'C02', explanation: 'A limitação de banda e latência entre a CPU e a memória, compartilhada por dados e instruções.', ref: 'comoFunciona' }, ['Excesso de calor na CPU', 'Limitação do caminho entre CPU e memória, compartilhado por dados e instruções', 'Falta de portas USB', 'Limite de 4 GB de RAM em sistemas de 32 bits'], 1),
    multi({ id: 'l04-q6', prompt: 'Quais são barramentos ou ligações entre blocos do computador? (marque todas)', competency: 'C02', explanation: 'PCIe, canais de memória e USB são caminhos de comunicação. Cache L1 é memória, não barramento.', ref: 'oQueE' }, ['PCI Express', 'Canais de memória', 'USB', 'Cache L1'], [0, 1, 2]),
    single({ id: 'l04-q7', prompt: 'Um usuário diz que o PC tem “512 GB de memória”. Ao registrar o chamado, você deve:', competency: 'C02', explanation: 'Provavelmente se refere ao armazenamento. Confirme e registre corretamente RAM e armazenamento separadamente.', ref: 'erros' }, ['Registrar 512 GB de RAM', 'Confirmar: provavelmente é o armazenamento (SSD); registrar RAM e disco separadamente', 'Ignorar a informação', 'Pedir para o usuário abrir o gabinete'], 1),
    single({ id: 'l04-q8', prompt: 'Um processo desconhecido usa 100% da CPU continuamente. O que NÃO fazer?', competency: 'C02', explanation: 'Finalizar processos de sistema às cegas pode derrubar o Windows. Pesquise o processo, verifique o caminho do executável e a assinatura digital.', ref: 'erros', critical: true }, ['Pesquisar o nome e o caminho do executável', 'Verificar a assinatura digital do arquivo', 'Finalizar qualquer processo com nome estranho sem verificar, inclusive processos de sistema', 'Executar verificação de antivírus'], 2),
    single({ id: 'l04-q9', prompt: 'Qual ferramenta mostra quais processos estão lendo e gravando no disco e o tempo de resposta?', competency: 'C02', explanation: 'O Monitor de Recursos (resmon.exe).', ref: 'dicas' }, ['Bloco de Notas', 'Monitor de Recursos (resmon)', 'Painel de Controle → Fontes', 'Windows Update'], 1),
    single({ id: 'l04-q10', prompt: 'Para uma máquina de escritório com HD e 8 GB de RAM que demora muito para iniciar (disco a 100% na inicialização), o upgrade de maior impacto costuma ser:', competency: 'C02', explanation: 'O gargalo é a E/S do HD. O SSD reduz drasticamente o tempo de acesso.', ref: 'exemplos' }, ['Placa de vídeo dedicada', 'Trocar o HD por um SSD', 'Fonte de maior potência', 'Cooler maior'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'CPU', def: 'Unidade Central de Processamento: executa as instruções dos programas.' },
    { term: 'ULA', def: 'Unidade Lógica e Aritmética: parte da CPU que faz cálculos e comparações.' },
    { term: 'Registrador', def: 'Memória mínima e ultrarrápida dentro da CPU.' },
    { term: 'Cache', def: 'Memória rápida entre a CPU e a RAM que guarda dados usados com frequência.' },
    { term: 'Paginação', def: 'Transferência de páginas de memória entre a RAM e o disco quando a RAM é insuficiente.' },
    { term: 'Barramento', def: 'Conjunto de linhas que transporta dados, endereços ou sinais de controle entre componentes.' },
  ],
}

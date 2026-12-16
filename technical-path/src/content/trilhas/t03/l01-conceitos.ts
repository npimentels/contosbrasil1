import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, order, p, single, steps, table, tip, tree, ul, warn } from '../../helpers'

export const t03l01: Lesson = {
  id: 't03-l01',
  trackId: 't03',
  module: 1,
  order: 1,
  title: 'Conceitos de sistema operacional',
  summary: 'O que o sistema operacional faz, kernel e modo usuário, processos, memória virtual, drivers, sistemas de arquivos e 32 × 64 bits.',
  durationMin: 45,
  competencies: ['C08', 'C09'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Sistemas de 32 bits (x86) em estações', status: 'legado', note: 'O Windows 11 existe apenas em 64 bits.' },
    { name: 'NTFS, exFAT, ext4, APFS; Windows x64 e ARM64', status: 'atual' },
  ],
  sources: [SRC.msKernelMode, SRC.msVirtualAddr, SRC.kernelDocs, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('O **sistema operacional (SO)** é o software que administra o hardware e oferece serviços aos programas. Ele decide qual programa usa o processador, quanto de memória cada um recebe, como os arquivos são gravados no disco e quem tem permissão para quê.'),
      p('Exemplos: **Windows** (estações e servidores), **Linux** (servidores, equipamentos de rede, nuvem e algumas estações), **macOS**, e nos celulares **Android** e **iOS**.'),
      figure('camadas-so', 'Toque nos números para ver o papel de cada camada.'),
    ],
    paraQueServe: [
      ul(
        '**Processos:** executar vários programas ao mesmo tempo, alternando o uso da CPU.',
        '**Memória:** dar a cada programa sua área isolada e usar o disco quando a RAM acaba.',
        '**Arquivos:** organizar dados em pastas, com permissões e recuperação após falhas.',
        '**Dispositivos:** conversar com o hardware por meio de drivers.',
        '**Segurança:** contas de usuário, permissões e isolamento entre programas.',
        '**Interface:** gráfica (janelas) ou de linha de comando (CMD, PowerShell, bash).',
      ),
    ],
    comoFunciona: [
      p('**Kernel e modo usuário.** O processador tem níveis de privilégio. O **kernel** (núcleo) e a maioria dos drivers rodam em **modo kernel**, com acesso total. Os aplicativos rodam em **modo usuário**: cada um tem um espaço de endereços próprio e privado, e não pode acessar o hardware nem a memória dos outros diretamente.'),
      info('Consequência prática', 'Se um aplicativo trava, normalmente só ele é encerrado. Se um driver em modo kernel falha, o Windows para tudo para proteger os dados: é a tela azul (Trilha 01, aula 4).'),
      p('**Processos e threads.** Um **processo** é um programa em execução, com sua memória e seus recursos. Cada processo tem uma ou mais **threads** (linhas de execução). O agendador do kernel distribui as threads entre os núcleos da CPU, trocando milhares de vezes por segundo.'),
      p('**Memória virtual.** Cada processo enxerga endereços virtuais; o sistema mapeia esses endereços para a RAM física. Quando a RAM enche, páginas pouco usadas vão para o disco: no Windows, o **arquivo de paginação** (pagefile.sys); no Linux, a **swap**. O disco é muito mais lento que a RAM, por isso falta de memória vira lentidão.'),
      p('**Sistemas de arquivos** definem como os dados ficam gravados no disco:'),
      table(
        ['Sistema', 'Onde aparece', 'Características para o suporte'],
        [
          ['NTFS', 'Discos do Windows', 'Permissões, criptografia (BitLocker/EFS), registro de transações (journaling), arquivos grandes'],
          ['FAT32', 'Pendrives antigos, partição EFI', 'Compatível com quase tudo; arquivo máximo de 4 GB; sem permissões'],
          ['exFAT', 'Pendrives e cartões SD grandes', 'Arquivos acima de 4 GB, compatível com Windows e macOS; sem permissões'],
          ['ext4', 'Linux', 'Padrão em muitas distribuições; permissões no estilo Unix'],
          ['APFS', 'macOS', 'Padrão dos Macs atuais'],
        ],
      ),
      p('**32 × 64 bits.** Um sistema de 32 bits endereça no máximo 4 GB; num Windows de 32 bits, parte disso fica reservada para dispositivos e o usuário vê menos RAM utilizável que a instalada. Sistemas de 64 bits não têm esse limite prático e são o padrão atual. Programas de 32 bits ainda rodam no Windows de 64 bits.'),
    ],
    ondeUsado: [
      ul(
        'Estações corporativas: majoritariamente Windows, gerenciadas por domínio ou nuvem (Trilha 05).',
        'Servidores: Windows Server e distribuições Linux (Ubuntu Server, Red Hat Enterprise Linux, Debian, entre outras).',
        'Celulares corporativos: Android e iOS, gerenciados por MDM.',
        'Equipamentos embarcados: impressoras, roteadores, catracas e totens costumam usar Linux ou sistemas próprios.',
      ),
    ],
    exemplos: [
      cases(
        ['Arquivo de 6 GB não copia para o pendrive', 'O pendrive estava em FAT32 (limite de 4 GB por arquivo). Depois de salvar o conteúdo, o pendrive foi formatado em exFAT e a cópia funcionou.'],
        ['“Instalei 8 GB e o Windows mostra menos de 4 GB”', 'O computador estava com Windows de 32 bits. A solução foi reinstalar em 64 bits, com backup e o procedimento padrão da empresa.'],
        ['Planilha travada, resto funcionando', 'Só o processo do aplicativo parou de responder. Encerrado pelo Gerenciador de Tarefas, depois de confirmar com o usuário que o trabalho não salvo seria perdido.'],
        ['Tela azul após instalar um driver de impressora', 'Driver em modo kernel com falha. O driver foi removido no Modo de Segurança e substituído pela versão do site do fabricante (aulas 3 e 7).'],
      ),
    ],
    demonstracao: [
      p('**Identificar o sistema e a arquitetura** no PowerShell (não exige administrador):'),
      code('Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, OSArchitecture', 'Mostra o nome do Windows, a versão e se é 64 bits.'),
      p('**Ver o sistema de arquivos de cada volume:**'),
      code('Get-Volume', 'A coluna FileSystemType mostra NTFS, FAT32, exFAT…'),
      p('**No Linux**, os equivalentes são:'),
      code('uname -r      # versão do kernel\ndf -T         # sistema de arquivos de cada partição montada'),
      steps(
        [
          ['Gerenciador de Tarefas', 'Ctrl + Shift + Esc. A aba Processos mostra aplicativos e processos em segundo plano.'],
          ['Desempenho > Memória', 'Veja quanto está em uso, quanto está “confirmado” (inclui o arquivo de paginação) e a velocidade da RAM.'],
          ['Detalhes', 'Cada processo com seu PID (identificador), usado também por comandos como taskkill.'],
        ],
        'Observando processos e memória',
      ),
    ],
    problemas: [
      ul(
        'Aplicativo “Não está respondendo”: processo travado em modo usuário.',
        'Lentidão com memória perto de 100%: paginação em disco.',
        'Arquivo grande não copia para pendrive: limite de 4 GB do FAT32.',
        'Tela azul após instalar driver ou atualização: falha em modo kernel.',
        'Pendrive formatado no Linux (ext4) não abre no Windows: o Windows não lê ext4 nativamente.',
      ),
    ],
    diagnostico: [
      tree('Lentidão ou travamento: em que camada está o problema?', [
        ['Só um programa trava?', 'Problema no aplicativo: atualize, repare ou reinstale; encerre o processo se necessário.'],
        ['Tudo fica lento e a memória está alta?', 'Falta de RAM e paginação: veja quais processos consomem mais na aba Processos.'],
        ['O sistema inteiro para com tela azul?', 'Kernel ou driver: anote o código de parada e verifique drivers e atualizações recentes.'],
        ['Erro só com um dispositivo?', 'Driver ou hardware: Gerenciador de Dispositivos (aula 3).'],
      ]),
    ],
    erros: [
      dont('Encerrar processos do sistema “para liberar memória”', 'Processos como csrss.exe, wininit.exe e lsass.exe são críticos. O Gerenciador de Tarefas avisa: encerrá-los derruba a sessão ou o sistema.'),
      dont('Formatar mídia do usuário sem backup', 'Formatar apaga o conteúdo. Para trocar o sistema de arquivos de um pendrive, salve antes os dados em outro local.'),
      warn('Desativar o arquivo de paginação', 'Removê-lo para “acelerar” pode causar falhas por falta de memória e impede a gravação de alguns dumps de tela azul. Mantenha o gerenciamento automático, salvo orientação do N2.'),
    ],
    dicas: [
      tip('Pense em camadas', 'Pergunte primeiro “onde está a falha?”: aplicativo, sistema, driver ou hardware. Isso guia os testes e o escalonamento.'),
      tip('Confira a arquitetura antes de instalar', 'Drivers e alguns programas têm versões x64 e ARM64 diferentes. Notebooks com processador ARM (Snapdragon) usam Windows ARM64.'),
      legacyNote(),
    ],
  },
  practice: [
    single({ id: 't03l01-p1', prompt: 'Um aplicativo trava e o restante do Windows continua funcionando. Isso acontece porque:', competency: 'C08', explanation: 'Aplicativos rodam em modo usuário, com espaço de memória isolado. A falha de um não derruba os outros.', ref: 'comoFunciona' }, ['O aplicativo roda em modo kernel', 'Aplicativos rodam em modo usuário, isolados', 'O Windows tem dois processadores', 'O arquivo de paginação reiniciou o programa'], 1),
    order({ id: 't03l01-p2', prompt: 'Ordene as camadas do usuário até o hardware:', competency: 'C08', explanation: 'Aplicativo → serviços e bibliotecas → kernel → drivers → hardware.', ref: 'oQueE' }, ['Aplicativo', 'Serviços e bibliotecas do sistema', 'Kernel', 'Drivers', 'Hardware']),
  ],
  bank: [
    single({ id: 't03l01-q1', prompt: 'Qual a principal função de um sistema operacional?', competency: 'C08', explanation: 'Administrar o hardware e oferecer serviços (processos, memória, arquivos, dispositivos, segurança) aos programas.', ref: 'oQueE' }, ['Editar documentos', 'Administrar o hardware e oferecer serviços aos programas', 'Proteger apenas contra vírus', 'Conectar à internet'], 1),
    single({ id: 't03l01-q2', prompt: 'Um arquivo de vídeo de 6 GB não copia para um pendrive com 32 GB livres. Causa mais provável:', competency: 'C08', explanation: 'FAT32 limita cada arquivo a 4 GB. exFAT ou NTFS não têm esse limite.', ref: 'comoFunciona' }, ['Pendrive com defeito', 'Pendrive em FAT32, limite de 4 GB por arquivo', 'Falta de RAM', 'Driver USB desatualizado'], 1),
    single({ id: 't03l01-q3', prompt: 'O Windows guarda no disco páginas de memória pouco usadas quando a RAM enche. Esse arquivo é o:', competency: 'C08', explanation: 'pagefile.sys, o arquivo de paginação. No Linux, o equivalente é a swap.', ref: 'comoFunciona' }, ['hiberfil.sys', 'pagefile.sys', 'ntuser.dat', 'bootmgr'], 1),
    single({ id: 't03l01-q4', prompt: 'Por que um driver com defeito pode causar tela azul e um aplicativo com defeito, em geral, não?', competency: 'C08', explanation: 'Drivers rodam em grande parte em modo kernel, com acesso total; uma falha ali compromete o sistema inteiro.', ref: 'comoFunciona' }, ['Drivers são maiores que aplicativos', 'Drivers rodam em modo kernel, com acesso total ao sistema', 'Aplicativos não usam memória', 'Tela azul só acontece em notebooks'], 1),
    single({ id: 't03l01-q5', prompt: 'Um computador com 8 GB de RAM mostra menos de 4 GB utilizáveis. Qual a causa mais provável?', competency: 'C08', explanation: 'Windows de 32 bits, que endereça no máximo 4 GB (e reserva parte para dispositivos).', ref: 'comoFunciona' }, ['Módulo de memória queimado', 'Windows de 32 bits instalado', 'Arquivo de paginação desativado', 'Disco cheio'], 1),
    multi({ id: 't03l01-q6', prompt: 'Quais sistemas de arquivos aceitam arquivos maiores que 4 GB? (marque todas)', competency: 'C08', explanation: 'NTFS, exFAT e ext4 aceitam. FAT32 limita a 4 GB por arquivo.', ref: 'comoFunciona' }, ['NTFS', 'FAT32', 'exFAT', 'ext4'], [0, 2, 3]),
    single({ id: 't03l01-q7', prompt: 'Qual sistema de arquivos oferece permissões por usuário no Windows?', competency: 'C08', explanation: 'NTFS tem permissões (ACLs). FAT32 e exFAT não têm.', ref: 'comoFunciona' }, ['FAT32', 'exFAT', 'NTFS', 'Nenhum'], 2),
    single({ id: 't03l01-q8', prompt: 'Para liberar memória, um colega sugere encerrar o processo lsass.exe. O que acontece?', competency: 'C09', explanation: 'lsass.exe é crítico (autenticação). Encerrá-lo derruba a sessão ou reinicia o sistema. Não se encerram processos do sistema.', ref: 'erros', critical: true }, ['Libera memória sem efeito colateral', 'Derruba a sessão ou reinicia o sistema: é um processo crítico', 'Apenas desconecta a internet', 'Fecha só o navegador'], 1),
    single({ id: 't03l01-q9', prompt: 'Qual comando do PowerShell mostra o nome do Windows e se ele é de 64 bits?', competency: 'C09', explanation: 'Get-CimInstance Win32_OperatingSystem traz Caption, Version e OSArchitecture.', ref: 'demonstracao' }, ['Get-Volume', 'Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, OSArchitecture', 'ipconfig /all', 'Get-Service'], 1),
    single({ id: 't03l01-q10', prompt: 'O que é um processo?', competency: 'C08', explanation: 'Um programa em execução, com sua própria memória e recursos; pode ter várias threads.', ref: 'comoFunciona' }, ['Um arquivo de configuração', 'Um programa em execução, com memória e recursos próprios', 'Um tipo de driver', 'Uma partição do disco'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Sistema operacional', def: 'Software que administra o hardware e oferece serviços aos programas.' },
    { term: 'Kernel', def: 'Núcleo do sistema operacional, executado com privilégio máximo.' },
    { term: 'Modo usuário', def: 'Nível de privilégio dos aplicativos, isolados uns dos outros e do hardware.' },
    { term: 'Processo', def: 'Programa em execução, com memória e recursos próprios.' },
    { term: 'Thread', def: 'Linha de execução dentro de um processo, agendada pelo kernel na CPU.' },
    { term: 'Memória virtual', def: 'Mapeamento de endereços que dá a cada processo seu espaço e permite usar o disco como extensão da RAM.' },
    { term: 'Arquivo de paginação', def: 'pagefile.sys: área em disco usada pelo Windows quando a RAM não basta.' },
    { term: 'exFAT', def: 'Sistema de arquivos para mídias removíveis, sem o limite de 4 GB por arquivo do FAT32.' },
  ],
}

function legacyNote() {
  return info('Sistemas legados', 'Máquinas industriais e equipamentos antigos ainda usam Windows de 32 bits ou versões sem suporte. Não as trate como estações comuns: siga a orientação de isolamento de rede da empresa (aula 2).')
}

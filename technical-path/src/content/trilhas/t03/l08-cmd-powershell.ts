import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, input, multi, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t03l08: Lesson = {
  id: 't03-l08',
  trackId: 't03',
  module: 8,
  order: 8,
  title: 'CMD e PowerShell',
  summary: 'Terminal, Prompt de Comando e PowerShell; caminhos, redirecionamento e pipe; cmdlets Verb-Noun, Get-Help e Get-Member; filtrar e exportar; política de execução e comandos com segurança.',
  durationMin: 60,
  competencies: ['C12'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'WMIC (substituído por cmdlets CIM no PowerShell)', status: 'legado', note: 'A Microsoft descontinuou o WMIC; use Get-CimInstance.' },
    { name: 'Windows PowerShell 5.1, PowerShell 7 (pwsh), Terminal do Windows, CMD', status: 'atual' },
  ],
  sources: [SRC.msPwsh, SRC.msPipelines, SRC.msExecPolicy, SRC.msInstallPwsh, SRC.msWinCommands],
  sections: {
    oQueE: [
      p('A **linha de comando** é a forma de controlar o sistema digitando comandos. O **Prompt de Comando (CMD)** é o interpretador clássico do Windows. O **PowerShell** é o shell moderno da Microsoft, voltado à automação, que trabalha com **objetos**.'),
      p('O **Terminal do Windows** é o aplicativo que hospeda esses shells em abas (CMD, PowerShell e, se instalado, Linux pelo WSL).'),
      info('Duas versões de PowerShell', 'O **Windows PowerShell 5.1** vem instalado no Windows (powershell.exe). O **PowerShell 7** é instalado à parte, roda também em Linux e macOS e se abre com `pwsh`. Os comandos desta aula funcionam nos dois.'),
    ],
    paraQueServe: [
      ul(
        'Diagnóstico rápido: rede, serviços, processos, eventos e discos.',
        'Coletar evidências em texto, fáceis de colar no chamado.',
        'Repetir a mesma tarefa em muitos itens (usuários, arquivos, computadores).',
        'Executar procedimentos documentados da base de conhecimento.',
      ),
    ],
    comoFunciona: [
      p('**Fundamentos que valem para o CMD e o PowerShell:**'),
      table(
        ['Conceito', 'Exemplo', 'Explicação'],
        [
          ['Caminho absoluto', 'C:\\Users\\ana\\Documents', 'Do disco até o item'],
          ['Caminho relativo', '..\\Downloads', 'A partir da pasta atual (.. = pasta acima)'],
          ['Aspas', 'cd "C:\\Program Files"', 'Necessárias quando o caminho tem espaços'],
          ['Curinga', 'dir *.log', '* = qualquer sequência de caracteres'],
          ['Redirecionar', 'ipconfig /all > rede.txt', '> grava a saída num arquivo (>> acrescenta)'],
          ['Pipe', 'tasklist | findstr chrome', '| envia a saída de um comando para o próximo'],
          ['Ajuda', 'ipconfig /? · Get-Help', 'Mostra as opções do comando'],
        ],
      ),
      p('**Cmdlets.** Os comandos do PowerShell seguem o padrão **Verbo-Substantivo**: `Get-Service`, `Stop-Process`, `Test-Connection`. Três comandos ensinam todo o resto:'),
      table(
        ['Comando', 'Para quê'],
        [
          ['Get-Command *service*', 'Descobrir comandos pelo nome'],
          ['Get-Help Get-Service -Examples', 'Ver exemplos de uso (Update-Help baixa a ajuda completa)'],
          ['Get-Service | Get-Member', 'Ver as propriedades e métodos do que o comando devolve'],
        ],
      ),
      p('**Pipeline de objetos.** No CMD, o pipe passa **texto**. No PowerShell, passa **objetos** com propriedades, que podem ser filtrados (`Where-Object`), escolhidos (`Select-Object`), ordenados (`Sort-Object`) e exportados (`Export-Csv`).'),
      figure('pipeline-powershell'),
      p('**Política de execução.** Controla se **scripts** (.ps1) podem rodar. Em clientes Windows, o padrão é **Restricted** (comandos digitados funcionam, scripts não); em servidores, **RemoteSigned**. Ela é um recurso de segurança contra execução acidental, não um limite de segurança completo. Em empresas, costuma ser definida por política.'),
      p('Compare os três shells nas tarefas mais comuns:'),
      widget('shell-translator'),
    ],
    ondeUsado: [
      ul(
        'Diagnóstico de rede: ipconfig, ping, nslookup, Test-NetConnection (Trilha 04).',
        'Serviços e processos: Get-Service, Restart-Service, Get-Process.',
        'Eventos: Get-WinEvent para copiar evidências ao chamado (aula 4).',
        'Inventário: Get-CimInstance para modelo, série e memória.',
        'Scripts aprovados da equipe, executados conforme a base de conhecimento.',
      ),
    ],
    exemplos: [
      cases(
        ['Coletar dados de rede para o chamado', '`ipconfig /all > C:\\Temp\\rede.txt` gerou um arquivo anexado ao chamado, sem erro de digitação ao copiar da tela.'],
        ['Quais serviços automáticos estão parados?', '`Get-Service | Where-Object { $_.StartType -eq \'Automatic\' -and $_.Status -ne \'Running\' }` mostrou o serviço do agente de inventário parado.'],
        ['Script baixado não executa', 'Mensagem sobre execução de scripts desabilitada: política Restricted. O script não fazia parte do repositório aprovado e não foi executado.'],
        ['Descobrir os 5 processos que mais usam memória', '`Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5 Name, Id, WorkingSet64`.'],
      ),
    ],
    demonstracao: [
      code('Get-Service | Where-Object Status -eq \'Stopped\' | Select-Object Name, DisplayName', 'Serviços parados (não exige administrador).'),
      code('Get-CimInstance Win32_BIOS | Select-Object Manufacturer, SerialNumber\nGet-CimInstance Win32_ComputerSystem | Select-Object Manufacturer, Model, TotalPhysicalMemory', 'Inventário: fabricante, número de série, modelo e memória (substitui o antigo wmic).'),
      code('Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU |\n  Export-Csv C:\\Temp\\processos.csv -NoTypeInformation -Encoding UTF8', 'Exporta para CSV, que abre no Excel.'),
      code('Get-ChildItem C:\\Temp\\*.tmp | Remove-Item -WhatIf', '-WhatIf mostra o que SERIA apagado, sem apagar. Sempre teste assim antes.'),
      p('**Abrir como administrador:** clique com o botão direito no Terminal ou no PowerShell > Executar como administrador. O título da janela mostra “Administrador”.'),
    ],
    problemas: [
      ul(
        '“não é reconhecido como um comando interno ou externo”: nome errado, programa não instalado ou fora do PATH.',
        '“Acesso negado”: o comando exige shell elevado.',
        'Caminho com espaços sem aspas.',
        'Script bloqueado pela política de execução.',
        'Comando de PowerShell digitado no CMD (ou vice-versa).',
      ),
    ],
    diagnostico: [
      tree('O comando não funcionou', [
        ['Mensagem “não é reconhecido”?', 'Confira a grafia e em qual shell você está (PS> ou C:\\>).'],
        ['“Acesso negado”?', 'Abra o shell como administrador, se o procedimento permitir.'],
        ['Erro de caminho?', 'Use aspas em caminhos com espaços; confira com dir ou Get-ChildItem.'],
        ['Não sabe as opções?', 'comando /? no CMD; Get-Help comando -Examples no PowerShell.'],
      ]),
    ],
    erros: [
      dont('Colar comandos da internet sem entender', 'Um comando copiado pode apagar dados, desativar proteções ou baixar malware. Execute só o que você entende ou o que está na base de conhecimento da empresa.'),
      dont('Set-ExecutionPolicy Unrestricted para “resolver”', 'Afrouxar a política expõe o computador a scripts maliciosos e pode violar a política corporativa.'),
      warn('Comandos destrutivos', 'Remove-Item -Recurse -Force, del /s, format e diskpart apagam sem Lixeira. Use -WhatIf, confira o caminho duas vezes e trabalhe sem privilégio de administrador sempre que possível.'),
    ],
    dicas: [
      tip('Tab completa', 'A tecla Tab completa nomes de comandos, parâmetros e caminhos nos dois shells e evita erros de digitação.'),
      tip('Histórico', 'Seta para cima repete comandos; no PowerShell, Get-History lista o histórico da sessão.'),
      tip('Saída para o chamado', 'Use > arquivo.txt ou | Out-File para guardar a evidência. No PowerShell, | Set-Clipboard copia a saída para a área de transferência.'),
    ],
  },
  practice: [
    single({ id: 't03l08-p1', prompt: 'No PowerShell, qual comando mostra as propriedades do objeto que Get-Service devolve?', competency: 'C12', explanation: 'Get-Service | Get-Member.', ref: 'comoFunciona' }, ['Get-Help', 'Get-Service | Get-Member', 'Get-Command', 'Select-Object'], 1),
    input({ id: 't03l08-p2', prompt: 'Qual parâmetro do PowerShell mostra o que um comando faria, sem executá-lo?', competency: 'C12', explanation: '-WhatIf simula a ação.', ref: 'demonstracao' }, ['-whatif', 'whatif'], '-…'),
  ],
  bank: [
    single({ id: 't03l08-q1', prompt: 'Qual a principal diferença do pipe no PowerShell em relação ao CMD?', competency: 'C12', explanation: 'No PowerShell, o pipe passa objetos com propriedades; no CMD, texto.', ref: 'comoFunciona' }, ['Não há diferença', 'O PowerShell passa objetos; o CMD passa texto', 'O CMD não tem pipe', 'O PowerShell só passa números'], 1),
    single({ id: 't03l08-q2', prompt: 'Qual o padrão de nomes dos cmdlets?', competency: 'C12', explanation: 'Verbo-Substantivo, como Get-Service.', ref: 'comoFunciona' }, ['Substantivo_Verbo', 'Verbo-Substantivo', 'Somente siglas', 'Começam com /'], 1),
    single({ id: 't03l08-q3', prompt: 'Qual a política de execução padrão em clientes Windows?', competency: 'C12', explanation: 'Restricted: comandos digitados funcionam, scripts não.', ref: 'comoFunciona' }, ['Unrestricted', 'Restricted', 'Bypass', 'RemoteSigned'], 1),
    single({ id: 't03l08-q4', prompt: 'Um script baixado de um fórum não roda por causa da política de execução. Atitude correta:', competency: 'C12', explanation: 'Não afrouxar a política. Só executar scripts aprovados e entendidos.', ref: 'erros', critical: true }, ['Set-ExecutionPolicy Unrestricted e executar', 'Não executar: usar só scripts aprovados e entendidos', 'Renomear para .bat', 'Desativar o antivírus'], 1),
    single({ id: 't03l08-q5', prompt: 'O comando `cd C:\\Program Files` falha. Por quê?', competency: 'C12', explanation: 'O caminho tem espaço e precisa de aspas.', ref: 'comoFunciona' }, ['A pasta não existe', 'O caminho tem espaço e precisa de aspas', 'cd não existe no Windows', 'Precisa de administrador'], 1),
    single({ id: 't03l08-q6', prompt: 'O que faz `ipconfig /all > rede.txt`?', competency: 'C12', explanation: 'Grava a saída do comando no arquivo rede.txt (substituindo o conteúdo).', ref: 'comoFunciona' }, ['Apaga a configuração de rede', 'Grava a saída no arquivo rede.txt', 'Compara dois arquivos', 'Envia por e-mail'], 1),
    single({ id: 't03l08-q7', prompt: 'Qual comando substitui o antigo wmic para inventário de hardware?', competency: 'C12', explanation: 'Get-CimInstance, com classes como Win32_BIOS e Win32_ComputerSystem.', ref: 'demonstracao' }, ['Get-CimInstance', 'Get-Volume', 'Test-Connection', 'Get-Help'], 0),
    multi({ id: 't03l08-q8', prompt: 'Quais comandos ajudam a descobrir como usar um cmdlet? (marque todas)', competency: 'C12', explanation: 'Get-Command, Get-Help e Get-Member.', ref: 'comoFunciona' }, ['Get-Command', 'Get-Help', 'Get-Member', 'Remove-Item'], [0, 1, 2]),
    single({ id: 't03l08-q9', prompt: 'Qual o equivalente PowerShell de `tasklist`?', competency: 'C12', explanation: 'Get-Process.', ref: 'comoFunciona' }, ['Get-Service', 'Get-Process', 'Get-ChildItem', 'Get-Location'], 1),
    single({ id: 't03l08-q10', prompt: 'Antes de apagar vários arquivos com Remove-Item, o que fazer?', competency: 'C12', explanation: 'Executar com -WhatIf para ver o que seria apagado.', ref: 'demonstracao', critical: true }, ['Executar com -Force direto', 'Executar com -WhatIf e conferir a lista', 'Desligar o UAC', 'Nada; vai para a Lixeira'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Shell', def: 'Interpretador de comandos: CMD, PowerShell, bash.' },
    { term: 'Terminal do Windows', def: 'Aplicativo que hospeda vários shells em abas.' },
    { term: 'Cmdlet', def: 'Comando do PowerShell no formato Verbo-Substantivo.' },
    { term: 'Pipeline', def: 'Encadeamento de comandos com |, passando a saída de um para o próximo.' },
    { term: 'Política de execução', def: 'Configuração do PowerShell que define se scripts podem ser executados.' },
    { term: '-WhatIf', def: 'Parâmetro que mostra o efeito de um comando sem executá-lo.' },
    { term: 'Redirecionamento', def: 'Uso de > ou >> para gravar a saída de um comando em arquivo.' },
  ],
}

import type { Block, Source } from './types'
import { SRC, code, p, table, ul, warn } from './helpers'

export interface LibraryEntry {
  id: string
  kind: 'comando' | 'protocolo' | 'procedimento' | 'solucao' | 'conceito'
  title: string
  summary: string
  body: Block[]
  related?: { lessons?: string[]; scenarios?: string[] }
  sources: Source[]
}

const MS = (path: string, title: string): Source => ({ title, org: 'Microsoft Learn', url: `https://learn.microsoft.com/${path}` })
const RFC = (n: number, title: string): Source => ({ title: `RFC ${n} — ${title}`, org: 'IETF', url: `https://www.rfc-editor.org/rfc/rfc${n}` })

export const LIBRARY: LibraryEntry[] = [
  {
    id: 'cmd-ipconfig', kind: 'comando', title: 'ipconfig', summary: 'Exibe e renova a configuração IP dos adaptadores (Windows).',
    body: [
      table(['Uso', 'Para quê'], [
        ['ipconfig', 'IP, máscara e gateway de cada adaptador'],
        ['ipconfig /all', 'Inclui MAC, DHCP habilitado, servidor DHCP, servidores DNS, concessão'],
        ['ipconfig /release · /renew', 'Libera e solicita nova concessão DHCP (IPv4)'],
        ['ipconfig /flushdns', 'Limpa o cache do resolvedor DNS local'],
        ['ipconfig /displaydns', 'Mostra o cache DNS local'],
      ]),
      p('**Leitura rápida:** um IPv4 169.254.x.x indica APIPA (sem resposta do DHCP). Gateway vazio indica que não há rota para fora da rede local.'),
    ],
    related: { scenarios: ['sem-internet', 'dns-intranet'] },
    sources: [MS('windows-server/administration/windows-commands/ipconfig', 'ipconfig')],
  },
  {
    id: 'cmd-ping', kind: 'comando', title: 'ping', summary: 'Testa a alcançabilidade de um host via ICMP Echo.',
    body: [
      code('ping 10.20.0.1          # 4 pacotes (padrão no Windows)\nping -n 10 10.20.0.1    # 10 pacotes\nping -t 10.20.0.1       # contínuo até Ctrl+C\nping -4 servidor        # força IPv4', 'Windows'),
      p('Ordem clássica de teste: loopback (127.0.0.1) → o próprio IP → gateway → IP externo → nome externo. Assim você isola em que ponto a comunicação para.'),
      warn('Limitação', 'Muitos firewalls bloqueiam ICMP. Sem resposta ao ping não prova que o host está fora do ar. Confirme por outro meio, como a porta do serviço.'),
    ],
    related: { scenarios: ['sem-internet', 'impressora', 'dns-intranet'] },
    sources: [MS('windows-server/administration/windows-commands/ping', 'ping')],
  },
  {
    id: 'cmd-tracert', kind: 'comando', title: 'tracert', summary: 'Mostra os roteadores (saltos) até um destino.',
    body: [code('tracert -d 8.8.8.8   # -d: não resolve nomes (mais rápido)'), p('Asteriscos (*) em um salto podem ser apenas um roteador que não responde a ICMP. O que importa é onde a rota deixa de avançar.')],
    sources: [MS('windows-server/administration/windows-commands/tracert', 'tracert')],
  },
  {
    id: 'cmd-nslookup', kind: 'comando', title: 'nslookup', summary: 'Consulta servidores DNS para testar a resolução de nomes.',
    body: [
      code('nslookup intranet.contoso.lab            # usa o DNS configurado\nnslookup intranet.contoso.lab 10.20.0.10 # pergunta a um servidor específico', 'Exemplo com domínio fictício'),
      p('A primeira linha da resposta mostra **qual servidor DNS respondeu**. Isso costuma revelar um DNS configurado errado.'),
    ],
    related: { scenarios: ['dns-intranet'] },
    sources: [MS('windows-server/administration/windows-commands/nslookup', 'nslookup')],
  },
  {
    id: 'cmd-netstat', kind: 'comando', title: 'netstat', summary: 'Lista conexões e portas em escuta.',
    body: [code('netstat -ano   # todas as conexões, numérico, com PID do processo'), p('Cruze o PID com o Gerenciador de Tarefas (aba Detalhes) para saber qual programa abriu a conexão.')],
    sources: [MS('windows-server/administration/windows-commands/netstat', 'netstat')],
  },
  {
    id: 'cmd-arp', kind: 'comando', title: 'arp', summary: 'Exibe a tabela de associação IP ↔ MAC.',
    body: [code('arp -a'), p('Útil para confirmar que o gateway responde na camada 2 e para identificar o fabricante de um equipamento pelo OUI do MAC.')],
    sources: [MS('windows-server/administration/windows-commands/arp', 'arp')],
  },
  {
    id: 'cmd-msinfo32', kind: 'comando', title: 'msinfo32', summary: 'Informações do Sistema: hardware, modo de boot, Secure Boot.',
    body: [p('Mostra “Modo da BIOS” (UEFI ou Herdado), “Estado da Inicialização Segura”, modelo, BIOS e memória. É somente leitura.')],
    related: { lessons: ['t01-l05'] },
    sources: [MS('windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode', 'Boot to UEFI Mode or legacy BIOS mode')],
  },
  {
    id: 'cmd-cim', kind: 'comando', title: 'Get-CimInstance (inventário)', summary: 'Consulta dados de hardware e sistema via CIM/WMI no PowerShell.',
    body: [code('Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors\nGet-CimInstance Win32_PhysicalMemory | Select-Object Capacity, Speed, DeviceLocator\nGet-CimInstance Win32_BIOS | Select-Object Manufacturer, SMBIOSBIOSVersion, SerialNumber')],
    related: { lessons: ['t01-l01', 't01-l04'] },
    sources: [MS('powershell/module/cimcmdlets/get-ciminstance', 'Get-CimInstance')],
  },
  {
    id: 'cmd-spooler', kind: 'comando', title: 'Restart-Service Spooler', summary: 'Reinicia o Spooler de Impressão (PowerShell como administrador).',
    body: [
      code('Restart-Service -Name Spooler\n\n# Se a fila não esvaziar:\nStop-Service -Name Spooler\nRemove-Item C:\\Windows\\System32\\spool\\PRINTERS\\* -Force\nStart-Service -Name Spooler', 'PowerShell (administrador)'),
      warn('Atenção', 'Remover os arquivos da pasta PRINTERS apaga todos os trabalhos pendentes daquele computador. Avise o usuário antes.'),
    ],
    related: { scenarios: ['impressora'] },
    sources: [MS('powershell/module/microsoft.powershell.management/restart-service', 'Restart-Service')],
  },
  {
    id: 'cmd-aduser', kind: 'comando', title: 'Get-ADUser / Unlock-ADAccount', summary: 'Consulta e desbloqueia contas do Active Directory (módulo ActiveDirectory, RSAT).',
    body: [
      code('Get-ADUser -Identity usuario -Properties LockedOut, BadLogonCount, PasswordLastSet, PasswordExpired\nUnlock-ADAccount -Identity usuario', 'Requer o módulo ActiveDirectory e permissão delegada'),
      warn('Antes de qualquer ação na conta', 'Verifique a identidade do solicitante conforme o procedimento da empresa.'),
    ],
    related: { scenarios: ['conta-bloqueada'] },
    sources: [MS('powershell/module/activedirectory/get-aduser', 'Get-ADUser'), MS('powershell/module/activedirectory/unlock-adaccount', 'Unlock-ADAccount')],
  },
  {
    id: 'pr-dhcp', kind: 'protocolo', title: 'DHCP', summary: 'Configuração automática de IP, máscara, gateway e DNS. UDP 67 (servidor) e 68 (cliente).',
    body: [
      ul('**D**iscover: o cliente procura servidores (broadcast).', '**O**ffer: o servidor oferece um endereço.', '**R**equest: o cliente solicita o endereço oferecido.', '**A**cknowledge: o servidor confirma a concessão (lease).'),
      p('Sem resposta, o Windows se atribui um endereço APIPA (169.254.0.0/16).'),
    ],
    related: { scenarios: ['sem-internet'] },
    sources: [RFC(2131, 'Dynamic Host Configuration Protocol'), RFC(3927, 'Dynamic Configuration of IPv4 Link-Local Addresses')],
  },
  {
    id: 'pr-dns', kind: 'protocolo', title: 'DNS', summary: 'Traduz nomes em endereços IP. Porta 53 (UDP e TCP).',
    body: [p('Zonas internas (ex.: contoso.lab) só existem nos servidores DNS da empresa. Um DNS público configurado manualmente resolve sites da internet, mas não nomes internos.')],
    related: { scenarios: ['dns-intranet'] },
    sources: [RFC(1034, 'Domain Names — Concepts and Facilities'), RFC(1035, 'Domain Names — Implementation and Specification')],
  },
  {
    id: 'pr-portas', kind: 'protocolo', title: 'Portas comuns no suporte', summary: 'Portas TCP/UDP que aparecem no dia a dia.',
    body: [table(['Serviço', 'Porta', 'Transporte'], [
      ['DNS', '53', 'UDP/TCP'], ['DHCP', '67 / 68', 'UDP'], ['HTTP', '80', 'TCP'], ['HTTPS', '443', 'TCP'],
      ['SMB (compartilhamento Windows)', '445', 'TCP'], ['RDP (Área de Trabalho Remota)', '3389', 'TCP'],
      ['SMTP (envio entre servidores)', '25', 'TCP'], ['IMAP sobre TLS', '993', 'TCP'], ['LDAP / LDAPS', '389 / 636', 'TCP'], ['Kerberos', '88', 'TCP/UDP'],
    ])],
    sources: [{ title: 'Service Name and Transport Protocol Port Number Registry', org: 'IANA', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' }],
  },
  {
    id: 'proc-identidade', kind: 'procedimento', title: 'Verificação de identidade antes de senha ou acesso', summary: 'Defesa contra engenharia social em resets e desbloqueios.',
    body: [
      ul(
        'Use apenas os métodos definidos pela empresa: retorno de ligação para o ramal ou celular **cadastrado**, confirmação com o gestor, autoatendimento com MFA.',
        'Nunca aceite como prova dados fáceis de descobrir (nome completo, setor, e-mail).',
        'Nunca peça nem aceite a senha do usuário.',
        'Registre no chamado como a identidade foi verificada.',
      ),
    ],
    related: { scenarios: ['conta-bloqueada'], lessons: ['t06-l01'] },
    sources: [{ title: 'Cybersecurity Awareness — Social Engineering', org: 'CISA', url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks' }],
  },
  {
    id: 'sol-apipa', kind: 'solucao', title: 'IP 169.254.x.x (APIPA)', summary: 'Sintoma → causa → correção.',
    body: [ul('**Sintoma:** “Sem Internet”, ipconfig mostra 169.254.x.x, gateway vazio.', '**Causas:** cabo desconectado ou danificado, ponto ou porta do switch desativado, VLAN errada, DHCP indisponível ou sem endereços livres.', '**Isolar:** outros PCs do mesmo ponto ou setor funcionam? Se sim, a causa é local (físico). Se não, escalar para Redes com evidências.', '**Validar:** ipconfig /renew com IP válido e acesso confirmado pelo usuário.')],
    related: { scenarios: ['sem-internet'] },
    sources: [RFC(3927, 'Dynamic Configuration of IPv4 Link-Local Addresses')],
  },
  {
    id: 'sol-dns', kind: 'solucao', title: 'Internet funciona, sistemas internos não', summary: 'Sintoma → causa → correção.',
    body: [ul('**Sintoma:** sites externos abrem; intranet e sistemas internos, não.', '**Teste:** ping por IP funciona e nslookup do nome falha → resolução de nomes.', '**Causa comum:** DNS público configurado manualmente, VPN desconectada (zonas internas só pela VPN) ou arquivo hosts alterado.', '**Correção:** DNS automático (DHCP) ou o DNS corporativo; ipconfig /flushdns; validar.')],
    related: { scenarios: ['dns-intranet'] },
    sources: [RFC(1034, 'Domain Names — Concepts and Facilities')],
  },
  {
    id: 'cmd-physicaldisk', kind: 'comando', title: 'Get-PhysicalDisk / Get-StorageReliabilityCounter', summary: 'Saúde e contadores de confiabilidade dos discos (PowerShell).',
    body: [
      code('Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, HealthStatus, OperationalStatus\nGet-PhysicalDisk | Get-StorageReliabilityCounter | Select-Object DeviceId, Temperature, Wear, ReadErrorsTotal, PowerOnHours', 'O segundo comando exige PowerShell como administrador'),
      p('**HealthStatus** diferente de *Healthy* (por exemplo, *Warning*) pede investigação imediata e backup. Os contadores disponíveis variam por disco e driver: campos vazios não significam disco saudável.'),
    ],
    related: { lessons: ['t02-l03'], scenarios: ['disco-falhando'] },
    sources: [SRC.msPhysicalDisk, SRC.msStorageRel],
  },
  {
    id: 'cmd-chkdsk', kind: 'comando', title: 'chkdsk', summary: 'Verifica e repara o sistema de arquivos (Windows).',
    body: [
      table(['Uso', 'Para quê'], [
        ['chkdsk C: /scan', 'Verificação online (NTFS), sem desmontar o volume'],
        ['chkdsk C: /f', 'Corrige erros do sistema de arquivos; no volume do sistema, agenda para o próximo reinício'],
        ['chkdsk C: /r', 'Inclui /f e procura setores defeituosos, recuperando o que for legível. Pode levar horas'],
      ]),
      warn('Disco com sinais de falha física', 'Com setores realocados e pendentes crescendo, faça o backup antes de qualquer varredura longa como /r: ela força a leitura do disco inteiro e pode agravar a perda de dados.'),
    ],
    related: { lessons: ['t02-l03'], scenarios: ['disco-falhando'] },
    sources: [SRC.msChkdsk],
  },
  {
    id: 'cmd-batteryreport', kind: 'comando', title: 'powercfg /batteryreport', summary: 'Relatório HTML da bateria do notebook: capacidade, ciclos e histórico.',
    body: [
      code('powercfg /batteryreport /output "C:\\Temp\\bateria.html"'),
      p('Compare **DESIGN CAPACITY** (capacidade de fábrica) com **FULL CHARGE CAPACITY** (capacidade atual). A razão entre elas estima a saúde da bateria.'),
      warn('Bateria estufada', 'Se a bateria estiver estufada, interrompa o uso e a recarga e encaminhe para substituição. Não perfure nem pressione.'),
    ],
    related: { lessons: ['t02-l08'] },
    sources: [SRC.msPowercfg],
  },
  {
    id: 'cmd-printjob', kind: 'comando', title: 'Get-PrintJob / Remove-PrintJob', summary: 'Lista e remove trabalhos de uma fila de impressão (módulo PrintManagement).',
    body: [
      code('Get-Printer | Select-Object Name, DriverName, PortName, PrinterStatus\nGet-PrintJob -PrinterName "RH-Laser-01"\nGet-PrintJob -PrinterName "RH-Laser-01" | Where-Object Id -eq 7 | Remove-PrintJob', 'Nome de impressora fictício'),
      p('Se o trabalho não sair da fila, reinicie o spooler (veja *Restart-Service Spooler*).'),
    ],
    related: { lessons: ['t02-l07'], scenarios: ['impressora'] },
    sources: [SRC.msPrintMgmt],
  },
  {
    id: 'sol-sem-video', kind: 'solucao', title: 'Liga, ventoinhas giram, mas sem imagem', summary: 'Sintoma → causa → correção.',
    body: [ul(
      '**Sintoma:** ventoinhas e LEDs funcionam; monitor mostra “sem sinal”.',
      '**Primeiro:** monitor ligado, entrada correta, cabo na saída certa (placa de vídeo dedicada, se houver). Teste o monitor em outro equipamento.',
      '**LEDs de diagnóstico:** CPU, DRAM, VGA ou BOOT aceso indica onde o POST parou. Consulte o manual da placa.',
      '**Causas comuns:** memória mal encaixada após upgrade, processador sem vídeo integrado (sufixo F) sem placa de vídeo, placa de vídeo sem alimentação.',
      '**Segurança:** qualquer manuseio interno com o PC fora da tomada e com proteção ESD.',
    )],
    related: { lessons: ['t02-l02', 't02-l08'], scenarios: ['pc-sem-video-memoria'] },
    sources: [SRC.comptiaAplus],
  },
  {
    id: 'sol-disco', kind: 'solucao', title: 'Disco com sinais de falha', summary: 'Sintoma → causa → correção.',
    body: [ul(
      '**Sintomas:** travamentos ao ler arquivos, erros de leitura, ruídos (HD), evento 7 (origem disk) no log do Sistema.',
      '**Confirmar:** Get-PhysicalDisk (HealthStatus) e SMART: atributos 5, 197 e 198 crescendo indicam mídia degradando; só o 199 crescendo aponta para cabo ou porta.',
      '**Ordem certa:** backup dos dados sem cópia → substituição do disco → reinstalação ou imagem → validação com o usuário.',
      '**Descarte:** sanitize o disco antigo conforme o procedimento da empresa antes de descartar.',
    )],
    related: { lessons: ['t02-l03'], scenarios: ['disco-falhando'] },
    sources: [SRC.msPhysicalDisk, SRC.msChkdsk],
  },
  {
    id: 'cmd-sfc-dism', kind: 'comando', title: 'DISM + sfc /scannow', summary: 'Repara a imagem do Windows e os arquivos de sistema protegidos (prompt como administrador).',
    body: [
      code('DISM.exe /Online /Cleanup-Image /RestoreHealth\nsfc /scannow', 'Ordem orientada pela Microsoft: DISM primeiro, depois SFC'),
      p('O SFC substitui arquivos de sistema danificados usando uma cópia de referência; o DISM repara essa cópia. O resultado detalhado fica em %windir%\\Logs\\CBS\\CBS.log.'),
      p('Use quando o Windows inicia, mas apresenta falhas em componentes do sistema (Menu Iniciar, Configurações, erros de DLL do Windows).'),
    ],
    related: { lessons: ['t03-l07'] },
    sources: [SRC.msSfc],
  },
  {
    id: 'cmd-winevent', kind: 'comando', title: 'Get-WinEvent', summary: 'Consulta os logs do Visualizador de Eventos pelo PowerShell.',
    body: [
      code("Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 41, 6008 } -MaxEvents 10\nGet-WinEvent -FilterHashtable @{ LogName = 'Application'; Level = 2; StartTime = (Get-Date).AddDays(-1) }"),
      table(['Level', 'Nível'], [['1', 'Crítico'], ['2', 'Erro'], ['3', 'Aviso'], ['4', 'Informações']]),
      p('IDs frequentes: Kernel-Power 41 (reinício sem desligamento correto), EventLog 6008 (desligamento inesperado), User32 1074 (reinício iniciado por usuário/processo), Service Control Manager 7000 (serviço não iniciou), Application Error 1000 (aplicativo travou).'),
    ],
    related: { lessons: ['t03-l04'], scenarios: ['disco-falhando'] },
    sources: [SRC.msGetWinEvent, SRC.msEventLog],
  },
  {
    id: 'cmd-service', kind: 'comando', title: 'Get-Service / sc', summary: 'Estado, tipo de inicialização e controle de serviços do Windows.',
    body: [
      code("Get-Service -Name Spooler | Select-Object Name, Status, StartType\nGet-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' }\nsc query spooler\nsc qc spooler", 'Consultas: não alteram nada'),
      p('Para iniciar, parar ou reiniciar (Start-Service, Stop-Service, Restart-Service) é preciso PowerShell como administrador. Confirme antes se o serviço foi desativado por política da empresa.'),
    ],
    related: { lessons: ['t03-l05'], scenarios: ['impressora'] },
    sources: [SRC.msGetService, SRC.msWinCommands],
  },
  {
    id: 'cmd-icacls', kind: 'comando', title: 'whoami /groups e icacls', summary: 'Quem é o usuário, de que grupos faz parte e quais permissões NTFS uma pasta tem.',
    body: [
      code('whoami /groups\nicacls "D:\\Dados\\Financeiro"', 'Caminho fictício'),
      table(['Sigla', 'Significado'], [['F', 'Controle Total'], ['M', 'Modificar'], ['RX', 'Leitura e Execução'], ['R', 'Leitura'], ['W', 'Gravação'], ['(OI)(CI)', 'Herdado por arquivos e subpastas'], ['(I)', 'Permissão herdada']]),
      warn('Somente leitura no N1', 'Use icacls para consultar. Alterar permissões (icacls /grant) é tarefa de quem administra o servidor, com aprovação do dono dos dados.'),
    ],
    related: { lessons: ['t03-l06'] },
    sources: [SRC.msIcacls],
  },
  {
    id: 'cmd-linux-basico', kind: 'comando', title: 'Linux: coleta básica', summary: 'Comandos de leitura para coletar informações de um servidor Linux.',
    body: [
      code('hostnamectl\nip addr\ndf -h\nfree -h\nsystemctl status nome-do-servico\njournalctl -u nome-do-servico --since "1 hour ago"'),
      p('Todos apenas leem. Para permissões, `ls -l` mostra rwx; `chmod 640 arquivo` altera (r = 4, w = 2, x = 1). Evite chmod 777.'),
    ],
    related: { lessons: ['t03-l09'] },
    sources: [SRC.man7, SRC.fhs],
  },
  {
    id: 'sol-loop-boot', kind: 'solucao', title: 'Windows não inicia depois de uma atualização', summary: 'Sintoma → causa → correção.',
    body: [ul(
      '**Sintoma:** reinício em loop, “Reparo automático” ou tela “Escolher uma opção” (WinRE) logo após atualizar.',
      '**Primeiro degrau:** WinRE > Solução de Problemas > Opções avançadas > Desinstalar Atualizações (qualidade mais recente).',
      '**BitLocker:** se a chave de recuperação for pedida, obtenha-a pelo procedimento, com verificação de identidade.',
      '**Se não resolver:** Modo de Segurança, Restauração do Sistema, Reparo de Inicialização. Restaurar o PC só com backup.',
      '**Registro:** informe a atualização problemática à equipe que gerencia as atualizações.',
    )],
    related: { lessons: ['t03-l07'], scenarios: ['loop-pos-atualizacao'] },
    sources: [SRC.msWinRE, SRC.msBitlockerRec],
  },
  {
    id: 'sol-acesso-negado', kind: 'solucao', title: '“Acesso negado” a pasta da rede', summary: 'Sintoma → causa → correção.',
    body: [ul(
      '**Confira os grupos:** whoami /groups. Inclusão recente em grupo exige logoff e logon.',
      '**Duas camadas:** pela rede vale a mais restritiva entre compartilhamento e NTFS.',
      '**Negação explícita** prevalece sobre permissões permitidas; veja a aba Acesso Efetivo.',
      '**Herança desativada** explica diferenças entre subpastas.',
      '**Liberação** só com aprovação do dono dos dados, por grupo, nunca por pessoa.',
    )],
    related: { lessons: ['t03-l06'] },
    sources: [SRC.msIcacls, SRC.comptiaAplus],
  },
  {
    id: 'sol-logon-lento', kind: 'solucao', title: 'Lentidão logo após o logon', summary: 'Sintoma → causa → correção.',
    body: [ul(
      '**Sintoma:** disco a 100% e programas demorando a abrir nos primeiros minutos.',
      '**Verificar:** Gerenciador de Tarefas > Aplicativos de inicialização (impacto) e o evento 100 em Diagnostics-Performance/Operacional.',
      '**Corrigir:** desative, com o usuário de acordo, itens desnecessários ou duplicados. Não desative antivírus nem agentes da TI.',
      '**Validar:** use Reiniciar (Desligar com Inicialização Rápida não é boot completo) e meça de novo.',
      '**Se for HD:** registre a recomendação de troca por SSD.',
    )],
    related: { lessons: ['t03-l05'], scenarios: ['inicializacao-lenta'] },
    sources: [SRC.comptiaAplus, SRC.msRegistry],
  },
]

export const LIBRARY_KIND_LABEL: Record<LibraryEntry['kind'], string> = {
  comando: 'Comando', protocolo: 'Protocolo', procedimento: 'Procedimento', solucao: 'Solução', conceito: 'Conceito',
}

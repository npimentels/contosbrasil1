import type { Block, Source } from './types'
import { code, p, table, ul, warn } from './helpers'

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
]

export const LIBRARY_KIND_LABEL: Record<LibraryEntry['kind'], string> = {
  comando: 'Comando', protocolo: 'Protocolo', procedimento: 'Procedimento', solucao: 'Solução', conceito: 'Conceito',
}

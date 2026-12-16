// Lógica dos widgets da Trilha 03 (Sistemas Operacionais): permissões Linux, filtro de eventos
// e equivalência de comandos. Dados de eventos são fictícios (computador e pessoas inventados),
// mas os IDs, origens e níveis correspondem a eventos reais do Windows.

// ------------------------------------------------------------ chmod
/** 9 bits na ordem u(r,w,x) g(r,w,x) o(r,w,x). */
export type PermBits = boolean[]

export function permsToOctal(b: PermBits): string {
  let out = ''
  for (let g = 0; g < 3; g++) out += String((b[g * 3] ? 4 : 0) + (b[g * 3 + 1] ? 2 : 0) + (b[g * 3 + 2] ? 1 : 0))
  return out
}

export function octalToPerms(s: string): PermBits | null {
  const t = s.trim()
  if (!/^[0-7]{3}$/.test(t)) return null
  return [...t].flatMap((d) => {
    const n = Number(d)
    return [(n & 4) > 0, (n & 2) > 0, (n & 1) > 0]
  })
}

export function permString(b: PermBits, type: '-' | 'd' = '-'): string {
  return type + b.map((on, i) => (on ? 'rwx'[i % 3] : '-')).join('')
}

/** Aceita "rwxr-x---" ou "-rwxr-x---". */
export function parseSymbolic(s: string): PermBits | null {
  const t = s.trim()
  const body = t.length === 10 ? t.slice(1) : t
  if (!/^([r-][w-][x-]){3}$/.test(body)) return null
  return [...body].map((c) => c !== '-')
}

export function permWarnings(b: PermBits): string[] {
  const w: string[] = []
  if (b[7]) w.push('Outros com gravação (w): qualquer usuário do sistema pode alterar ou apagar o conteúdo.')
  if (b.every(Boolean)) w.push('777 dá controle total a todos. Quase nunca é a solução correta para “permissão negada”.')
  if (!b[0]) w.push('O próprio dono não consegue ler.')
  return w
}

// ------------------------------------------------------------ eventos
export type EventLevel = 'Crítico' | 'Erro' | 'Aviso' | 'Informações'
export type EventLog = 'Sistema' | 'Aplicativo' | 'Segurança'

export interface WinEvent {
  n: number
  log: EventLog
  level: EventLevel
  when: string
  source: string
  id: number
  text: string
}

export const EVENTS: WinEvent[] = [
  { n: 1, log: 'Sistema', level: 'Informações', when: '03/03/2026 08:01:12', source: 'Kernel-General', id: 12, text: 'O sistema operacional foi iniciado.' },
  { n: 2, log: 'Sistema', level: 'Informações', when: '03/03/2026 08:01:40', source: 'Service Control Manager', id: 7036, text: 'O serviço Spooler de Impressão entrou no estado: em execução.' },
  { n: 3, log: 'Sistema', level: 'Erro', when: '03/03/2026 08:01:55', source: 'Service Control Manager', id: 7000, text: 'Falha ao iniciar o serviço Agente de Backup Contoso devido ao seguinte erro: O sistema não pode encontrar o arquivo especificado.' },
  { n: 4, log: 'Sistema', level: 'Aviso', when: '03/03/2026 09:14:03', source: 'DNS Client Events', id: 1014, text: 'A resolução de nome para intranet.contoso.lab atingiu o tempo limite depois que nenhum dos servidores DNS configurados respondeu.' },
  { n: 5, log: 'Aplicativo', level: 'Erro', when: '03/03/2026 10:22:47', source: 'Application Error', id: 1000, text: 'Nome do aplicativo com falha: PlanilhasContoso.exe. Nome do módulo com falha: plugin_relatorios.dll.' },
  { n: 6, log: 'Aplicativo', level: 'Erro', when: '03/03/2026 11:05:10', source: 'Application Hang', id: 1002, text: 'O programa ERPContoso.exe parou de interagir com o Windows e foi fechado.' },
  { n: 7, log: 'Sistema', level: 'Erro', when: '03/03/2026 13:40:31', source: 'disk', id: 7, text: 'O dispositivo \\Device\\Harddisk0\\DR0 tem um bloco inválido.' },
  { n: 8, log: 'Sistema', level: 'Crítico', when: '03/03/2026 14:03:20', source: 'Kernel-Power', id: 41, text: 'O sistema foi reinicializado sem antes ter sido desligado corretamente. Isso pode ocorrer se o sistema parou de responder, falhou ou perdeu energia inesperadamente.' },
  { n: 9, log: 'Sistema', level: 'Erro', when: '03/03/2026 14:03:21', source: 'EventLog', id: 6008, text: 'O desligamento anterior do sistema às 14:02:11 em 03/03/2026 foi inesperado.' },
  { n: 10, log: 'Sistema', level: 'Informações', when: '03/03/2026 17:30:02', source: 'WindowsUpdateClient', id: 19, text: 'Instalação bem-sucedida: o Windows instalou a seguinte atualização: Atualização cumulativa (exemplo).' },
  { n: 11, log: 'Sistema', level: 'Erro', when: '03/03/2026 17:31:44', source: 'WindowsUpdateClient', id: 20, text: 'Falha na instalação: o Windows não conseguiu instalar a seguinte atualização com o erro 0x80070002: Atualização de driver (exemplo).' },
  { n: 12, log: 'Sistema', level: 'Informações', when: '03/03/2026 18:10:09', source: 'User32', id: 1074, text: 'O processo winlogon.exe iniciou a reinicialização do computador PC-FIN-07 em nome do usuário CONTOSO\\ana.lima.' },
  { n: 13, log: 'Segurança', level: 'Informações', when: '03/03/2026 18:12:30', source: 'Microsoft Windows security auditing.', id: 4625, text: 'Falha no logon de uma conta (Auditoria de Falha). Conta: ana.lima. Motivo: nome de usuário ou senha incorretos.' },
  { n: 14, log: 'Segurança', level: 'Informações', when: '03/03/2026 18:13:02', source: 'Microsoft Windows security auditing.', id: 4624, text: 'Uma conta fez logon com êxito (Auditoria de Êxito). Conta: ana.lima.' },
]

export interface EventFilter {
  log: EventLog | 'todos'
  levels: EventLevel[]
  source: string
  id: string
}

export function filterEvents(list: WinEvent[], f: EventFilter): WinEvent[] {
  const ids = f.id.split(',').map((x) => x.trim()).filter(Boolean).map(Number)
  return list.filter((e) =>
    (f.log === 'todos' || e.log === f.log) &&
    (f.levels.length === 0 || f.levels.includes(e.level)) &&
    (!f.source || e.source === f.source) &&
    (ids.length === 0 || ids.includes(e.id)))
}

// ------------------------------------------------------------ equivalência de comandos
export interface ShellRow { task: string; cmd: string; ps: string; sh: string; note?: string }

export const SHELL_ROWS: ShellRow[] = [
  { task: 'Listar arquivos da pasta', cmd: 'dir', ps: 'Get-ChildItem', sh: 'ls -l', note: 'No PowerShell, dir e ls são apelidos (aliases) de Get-ChildItem.' },
  { task: 'Mostrar a pasta atual', cmd: 'cd', ps: 'Get-Location', sh: 'pwd', note: 'No CMD, cd sem argumentos mostra a pasta atual.' },
  { task: 'Entrar em uma pasta', cmd: 'cd C:\\Temp', ps: 'Set-Location C:\\Temp', sh: 'cd /tmp' },
  { task: 'Ver o conteúdo de um arquivo de texto', cmd: 'type log.txt', ps: 'Get-Content log.txt', sh: 'cat log.txt', note: 'Para arquivos longos no Linux, use less log.txt.' },
  { task: 'Copiar arquivo', cmd: 'copy a.txt b.txt', ps: 'Copy-Item a.txt b.txt', sh: 'cp a.txt b.txt' },
  { task: 'Mover ou renomear', cmd: 'move a.txt D:\\', ps: 'Move-Item a.txt D:\\', sh: 'mv a.txt /home/ana/', note: 'No CMD, renomear é ren antigo.txt novo.txt.' },
  { task: 'Apagar arquivo', cmd: 'del a.txt', ps: 'Remove-Item a.txt', sh: 'rm a.txt', note: 'Não vai para a Lixeira. No PowerShell, teste antes com -WhatIf.' },
  { task: 'Criar pasta', cmd: 'mkdir Relatorios', ps: 'New-Item -ItemType Directory Relatorios', sh: 'mkdir relatorios' },
  { task: 'Procurar texto em arquivo', cmd: 'findstr "erro" log.txt', ps: 'Select-String "erro" log.txt', sh: 'grep "erro" log.txt' },
  { task: 'Listar processos', cmd: 'tasklist', ps: 'Get-Process', sh: 'ps aux' },
  { task: 'Encerrar processo pelo PID', cmd: 'taskkill /PID 4120', ps: 'Stop-Process -Id 4120', sh: 'kill 4120', note: 'Encerrar processo faz perder o que não foi salvo. Confirme com o usuário.' },
  { task: 'Ver configuração IP', cmd: 'ipconfig /all', ps: 'Get-NetIPConfiguration', sh: 'ip addr' },
  { task: 'Testar conectividade', cmd: 'ping 10.20.0.1', ps: 'Test-Connection 10.20.0.1', sh: 'ping -c 4 10.20.0.1', note: 'No Linux, o ping continua até Ctrl+C se não usar -c.' },
  { task: 'Estado de um serviço', cmd: 'sc query spooler', ps: 'Get-Service Spooler', sh: 'systemctl status cups', note: 'CUPS é o sistema de impressão mais comum no Linux.' },
  { task: 'Nome do computador', cmd: 'hostname', ps: '$env:COMPUTERNAME', sh: 'hostname' },
  { task: 'Usuário atual', cmd: 'whoami', ps: 'whoami', sh: 'whoami', note: 'whoami /groups (Windows) e id (Linux) mostram também os grupos.' },
  { task: 'Espaço livre em disco', cmd: 'dir C:\\', ps: 'Get-Volume', sh: 'df -h', note: 'No CMD, a última linha do dir mostra os bytes disponíveis.' },
  { task: 'Ajuda de um comando', cmd: 'dir /?', ps: 'Get-Help Get-ChildItem', sh: 'man ls' },
  { task: 'Limpar a tela', cmd: 'cls', ps: 'Clear-Host', sh: 'clear' },
]

export function searchShell(q: string): ShellRow[] {
  const n = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const k = n(q.trim())
  if (!k) return SHELL_ROWS
  return SHELL_ROWS.filter((r) => [r.task, r.cmd, r.ps, r.sh].some((x) => n(x).includes(k)))
}

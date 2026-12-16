// Figuras da Trilha 03 — Sistemas Operacionais. Janelas e telas são reproduções esquemáticas
// (textos em português aproximados da interface; podem variar por versão e idioma instalado).
import type { ReactNode } from 'react'
import type { T03FigureName } from '../../content/types'
import { Arrow, C, Fig, Packet, T } from './kit'

type P = { caption?: string }

/** Janela genérica com barra de título. */
function Win({ x, y, w, h, title, children, dim }: { x: number; y: number; w: number; h: number; title: string; children?: ReactNode; dim?: boolean }) {
  return (
    <g opacity={dim ? 0.55 : 1}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#131a22" stroke={C.line} strokeWidth={1.5} />
      <path d={`M${x} ${y + 8} a8 8 0 0 1 8 -8 h${w - 16} a8 8 0 0 1 8 8 v18 h${-w} Z`} fill="#1b2430" />
      <T x={x + 12} y={y + 17} s={11} c={C.ink}>{title}</T>
      {[0, 1, 2].map((i) => <rect key={i} x={x + w - 58 + i * 18} y={y + 9} width={10} height={(i === 0 ? 2 : 8)} transform={i === 0 ? `translate(0 4)` : undefined} fill="none" stroke={C.ink3} />)}
      {children}
    </g>
  )
}

// ------------------------------------------------------------ 1. camadas do SO
export function CamadasSo({ caption }: P) {
  const L: [string, string, string, number][] = [
    ['Aplicativos', 'navegador, Office, ERP, cliente de e-mail', C.accent, 30],
    ['Serviços e bibliotecas do sistema', 'APIs, serviços em segundo plano, interface gráfica', C.blue, 92],
    ['Kernel (núcleo)', 'processos, memória, sistema de arquivos, segurança, E/S', C.warn, 178],
    ['Drivers de dispositivo', 'traduzem pedidos genéricos para cada hardware', '#c9a0f0', 240],
    ['Hardware', 'CPU · RAM · disco · rede · vídeo · USB', C.metal, 302],
  ]
  return (
    <Fig title="Camadas de um sistema operacional" vb="0 0 640 370" animated caption={caption} views={[{
      id: 'c', label: 'Do aplicativo ao hardware',
      note: 'Modelo simplificado, válido para Windows, Linux e macOS. Os detalhes internos de cada sistema variam.',
      body: (
        <g>
          {L.map(([n, d, col, y]) => (
            <g key={n}>
              <rect x={40} y={y} width={470} height={50} rx={8} fill={col} opacity={0.13} stroke={col} strokeWidth={1.4} />
              <T x={58} y={y + 22} s={14} c={C.ink} w={700}>{n}</T>
              <T x={58} y={y + 40} s={11}>{d}</T>
            </g>
          ))}
          <line x1={30} y1={160} x2={520} y2={160} stroke={C.red} strokeWidth={2} strokeDasharray="7 5" />
          <T x={530} y={150} s={11} c={C.accent} w={600}>modo usuário</T>
          <T x={530} y={176} s={11} c={C.warn} w={600}>modo kernel</T>
          <T x={530} y={164} s={9.5} c={C.ink3}>(limite protegido)</T>
                    <line x1={480} y1={55} x2={480} y2={327} stroke={C.ink3} strokeDasharray="3 5" />
          <Packet path="M480 55 V327 V55" dur={5} c={C.accent} r={6} />
          <T x={560} y={330} a="middle" s={10.5} c={C.ink3}>pedido desce,</T>
          <T x={560} y={344} a="middle" s={10.5} c={C.ink3}>resposta sobe</T>
        </g>
      ),
      spots: [
        { x: 440, y: 45, t: 'Aplicativos', d: 'Programas do usuário. Não acessam o hardware direto: pedem ao sistema por meio de chamadas de sistema (APIs). Se um aplicativo trava, normalmente só ele é encerrado.' },
        { x: 440, y: 107, t: 'Serviços e bibliotecas', d: 'Programas do próprio sistema que rodam em segundo plano (no Windows, “serviços”; no Linux, “daemons”), como o spooler de impressão e o cliente DHCP.' },
        { x: 30, y: 160, t: 'Limite usuário × kernel', d: 'O processador separa níveis de privilégio. Código em modo usuário não acessa a memória de outros processos nem o hardware; isso isola falhas e protege o sistema.' },
        { x: 440, y: 193, t: 'Kernel', d: 'Núcleo do sistema: agenda os processos na CPU, gerencia a memória (inclusive a virtual), o sistema de arquivos e as permissões. Erro grave aqui derruba o sistema inteiro (no Windows, a “tela azul”).' },
        { x: 440, y: 255, t: 'Drivers', d: 'Rodam em grande parte com privilégio de kernel. Por isso um driver defeituoso pode causar tela azul, e drivers devem vir do fabricante ou do Windows Update.' },
        { x: 440, y: 317, t: 'Hardware', d: 'Recursos físicos que o sistema compartilha entre todos os programas (Trilha 02).' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ 2. linha do tempo do Windows
const WINS: [string, number, number | null, string][] = [
  ['XP', 2001.81, 2014.27, 'Lançado em out/2001; suporte estendido encerrado em 08/04/2014.'],
  ['Vista', 2007.08, 2017.28, 'Lançado em jan/2007; suporte encerrado em 11/04/2017.'],
  ['7', 2009.81, 2020.04, 'Lançado em out/2009; suporte estendido encerrado em 14/01/2020.'],
  ['8', 2012.82, 2016.03, 'Lançado em out/2012; o suporte terminou em 12/01/2016, exigindo atualização para o 8.1.'],
  ['8.1', 2013.79, 2023.03, 'Lançado em out/2013; suporte estendido encerrado em 10/01/2023.'],
  ['10', 2015.57, 2025.79, 'Lançado em jul/2015; fim do suporte em 14/10/2025. Depois disso, só recebe correções quem contratou o programa de Atualizações de Segurança Estendidas (ESU).'],
  ['11', 2021.76, null, 'Lançado em 05/10/2021. Segue o ciclo de vida moderno: cada versão anual (ex.: 24H2) tem seu próprio prazo de suporte, 24 meses para Home/Pro e 36 meses para Enterprise/Education.'],
]
export function LinhaWindows({ caption }: P) {
  const X = (yr: number) => 60 + (yr - 2000) * 19
  const NOW = 2026.96
  return (
    <Fig title="Windows: lançamento e fim do suporte" vb="0 0 640 330" caption={caption} views={[{
      id: 'l', label: 'Linha do tempo (2000–2028)',
      note: 'Datas conforme o ciclo de vida oficial da Microsoft (Microsoft Lifecycle). Barras vermelhas: sistemas sem suporte, ou seja, sem correções de segurança.',
      body: (
        <g>
          {[2000, 2005, 2010, 2015, 2020, 2025].map((y) => (
            <g key={y}>
              <line x1={X(y)} y1={30} x2={X(y)} y2={280} stroke={C.line} />
              <T x={X(y)} y={300} a="middle" s={11} c={C.ink3}>{y}</T>
            </g>
          ))}
          {WINS.map(([n, a, b], i) => {
            const y = 42 + i * 34
            const end = b ?? 2028.5
            const ok = b === null
            return (
              <g key={n}>
                <rect x={X(a)} y={y} width={X(end) - X(a)} height={20} rx={5} fill={ok ? C.accent : C.red} opacity={ok ? 0.75 : 0.45} />
                {ok && <path d={`M${X(2027.6)} ${y} h${X(2028.5) - X(2027.6)} v20 h${-(X(2028.5) - X(2027.6))} Z`} fill={C.bg} opacity={0.5} />}
                <T x={X(a) - 6} y={y + 14.5} a="end" s={12} c={C.ink} w={700}>{n}</T>
              </g>
            )
          })}
          <line x1={X(NOW)} y1={24} x2={X(NOW)} y2={284} stroke={C.blue} strokeWidth={2} strokeDasharray="4 3" />
          <T x={X(NOW) - 4} y={20} a="end" s={10.5} c={C.blue}>hoje (dez/2026)</T>
          <rect x={60} y={312} width={12} height={10} fill={C.red} opacity={0.45} /><T x={78} y={321} s={10.5}>sem suporte (legado)</T>
          <rect x={210} y={312} width={12} height={10} fill={C.accent} opacity={0.75} /><T x={228} y={321} s={10.5}>com suporte (por versão)</T>
        </g>
      ),
      spots: WINS.map(([n, , b, d], i) => ({ x: Math.min(X(b ?? 2028.5) + 16, 624), y: 52 + i * 34, t: `Windows ${n}`, d })),
    }]} />
  )
}

// ------------------------------------------------------------ 3. partições GPT
export function ParticoesGpt({ caption }: P) {
  const seg: [string, string, number, number, string][] = [
    ['ESP', 'FAT32', 40, 70, C.blue],
    ['MSR', '16 MB', 110, 40, C.ink3],
    ['Windows (C:)', 'NTFS', 150, 360, C.accent],
    ['Recuperação', 'WinRE', 510, 90, C.warn],
  ]
  return (
    <Fig title="Partições de um disco GPT com Windows (UEFI)" vb="0 0 640 300" caption={caption} views={[
      {
        id: 'd', label: 'Layout no disco',
        note: 'Layout recomendado pela Microsoft para UEFI/GPT. Os tamanhos não estão em escala; o tamanho mínimo da ESP varia conforme o tipo de disco e a versão da documentação.',
        body: (
          <g>
            <T x={40} y={40} s={13} c={C.ink} w={600}>Disco 0 · tabela de partição GPT</T>
            {seg.map(([n, s, x, w, col]) => (
              <g key={n}>
                <rect x={x} y={60} width={w} height={90} fill={col} opacity={0.2} stroke={col} strokeWidth={1.5} />
                <T x={x + w / 2} y={100} a="middle" s={n.length > 8 ? 13 : 12} c={C.ink} w={700}>{n}</T>
                <T x={x + w / 2} y={120} a="middle" s={11}>{s}</T>
              </g>
            ))}
            <rect x={40} y={60} width={560} height={90} fill="none" stroke={C.metal} strokeWidth={1.5} rx={3} />
            <Arrow x1={75} y1={200} x2={75} y2={156} c={C.blue} />
            <T x={40} y={218} s={11} c={C.blue}>bootmgfw.efi e o BCD ficam aqui</T>
            <Arrow x1={555} y1={200} x2={555} y2={156} c={C.warn} />
            <T x={600} y={218} a="end" s={11} c={C.warn}>ambiente de recuperação</T>
            <T x={40} y={262} s={11.5}>Uma partição de dados com letra (ex.: D:) também pode existir.</T>
            <T x={40} y={280} s={11.5}>Em computadores com BIOS legado, o disco usa MBR e a partição de sistema é NTFS.</T>
          </g>
        ),
        spots: [
          { x: 75, y: 75, t: 'Partição do Sistema EFI (ESP)', d: 'Formatada em FAT32, sem letra de unidade. Guarda o Gerenciador de Inicialização do Windows e os arquivos de configuração de boot (BCD). Sem ela, o firmware UEFI não encontra o Windows.' },
          { x: 130, y: 75, t: 'MSR', d: 'Partição reservada da Microsoft, de 16 MB. Não tem sistema de arquivos e não aparece no Gerenciamento de Disco. Não se apaga.' },
          { x: 330, y: 75, t: 'Windows', d: 'Partição NTFS onde o sistema está instalado (normalmente C:). Também guarda o arquivo de paginação e os perfis de usuário.' },
          { x: 555, y: 75, t: 'Recuperação', d: 'Contém a imagem do Ambiente de Recuperação do Windows (WinRE), usado para reparar a inicialização (aula 7). Apagar essa partição remove essas ferramentas.' },
        ],
      },
      {
        id: 'm', label: 'No Gerenciamento de Disco',
        note: 'Reprodução esquemática do diskmgmt.msc com valores de exemplo. A MSR não é exibida.',
        body: (
          <g>
            <Win x={20} y={20} w={600} h={250} title="Gerenciamento de Disco">
              <rect x={30} y={60} width={110} height={90} fill="#1b2430" stroke={C.line} />
              <T x={40} y={82} s={12} c={C.ink} w={700}>Disco 0</T>
              <T x={40} y={100} s={11}>Básico</T>
              <T x={40} y={116} s={11}>476,92 GB</T>
              <T x={40} y={132} s={11}>Online</T>
              {[
                [140, 90, '100 MB', 'Íntegro', '(Sistema EFI)', C.blue],
                [230, 300, '(C:) 475,47 GB NTFS', 'Íntegro (Inicialização, Arquivo de', 'Paginação, Despejo, Dados Básicos)', C.accent],
                [530, 80, '750 MB', 'Íntegro', '(Recuperação)', C.warn],
              ].map(([x, w, a, b, c, col]) => (
                <g key={String(x)}>
                  <rect x={Number(x)} y={60} width={Number(w)} height={90} fill="#0f151c" stroke={C.line} />
                  <rect x={Number(x)} y={60} width={Number(w)} height={7} fill={String(col)} />
                  <T x={Number(x) + 6} y={86} s={10.5} c={C.ink} w={600}>{a}</T>
                  <T x={Number(x) + 6} y={104} s={9.5}>{b}</T>
                  <T x={Number(x) + 6} y={118} s={9.5}>{c}</T>
                </g>
              ))}
              <T x={30} y={192} s={11.5} c={C.ink2}>Clique com o botão direito em uma partição para ver as ações.</T>
              <T x={30} y={210} s={11.5} c={C.ink2}>“Excluir Volume” apaga os dados: confira duas vezes o disco e a partição.</T>
              <rect x={30} y={232} width={12} height={10} fill={C.blue} /><T x={48} y={241} s={10.5}>Primária</T>
              <rect x={120} y={232} width={12} height={10} fill={C.ink3} /><T x={138} y={241} s={10.5}>Não alocado (quando houver)</T>
            </Win>
          </g>
        ),
        spots: [
          { x: 120, y: 138, t: 'Informação do disco', d: 'Tipo (Básico), capacidade em unidades binárias (Trilha 01) e status. “Não inicializado” aparece em discos novos.' },
          { x: 210, y: 138, t: 'Partição do Sistema EFI', d: 'Mostrada sem letra. Não formate nem exclua: o computador deixa de iniciar.' },
          { x: 510, y: 138, t: 'Partição do Windows', d: 'Os rótulos indicam a função: Inicialização (onde está o Windows), Arquivo de Paginação, Despejo de Memória (dumps de tela azul).' },
          { x: 590, y: 138, t: 'Partição de Recuperação', d: 'Sem letra. Mantenha-a: é usada pelo WinRE e pelas atualizações que o atualizam.' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ 4. Gerenciamento do Computador
export function GerenciamentoComputador({ caption }: P) {
  const items: [string, number, string?][] = [
    ['Gerenciamento do Computador (Local)', 0],
    ['Ferramentas do Sistema', 1],
    ['Agendador de Tarefas', 2],
    ['Visualizador de Eventos', 2],
    ['Pastas Compartilhadas', 2],
    ['Usuários e Grupos Locais', 2],
    ['Desempenho', 2],
    ['Gerenciador de Dispositivos', 2],
    ['Armazenamento', 1],
    ['Gerenciamento de Disco', 2],
    ['Serviços e Aplicativos', 1],
    ['Serviços', 2],
    ['Controle WMI', 2],
  ]
  return (
    <Fig title="Gerenciamento do Computador (compmgmt.msc)" vb="0 0 640 360" caption={caption} views={[{
      id: 'g', label: 'Árvore do console',
      note: 'Reprodução esquemática. “Usuários e Grupos Locais” não está disponível nas edições Home. Em computadores de domínio, as contas ficam no Active Directory (Trilha 05).',
      body: (
        <Win x={10} y={10} w={620} h={340} title="Gerenciamento do Computador">
          <rect x={18} y={44} width={270} height={296} fill="#0f151c" stroke={C.line} />
          {items.map(([n, lvl], i) => (
            <g key={n}>
              <T x={30 + lvl * 18} y={64 + i * 21.5} s={11.5} c={lvl < 2 ? C.ink : C.ink2} w={lvl < 2 ? 600 : 400}>{lvl < 2 ? '▾ ' : ''}{n}</T>
            </g>
          ))}
          <rect x={296} y={44} width={326} height={296} fill="#0f151c" stroke={C.line} />
          <T x={308} y={64} s={11.5} c={C.ink} w={600}>Gerenciador de Dispositivos</T>
          {['› Adaptadores de rede', '› Adaptadores de vídeo', '› Controladores de armazenamento', '› Teclados', '▾ Outros dispositivos'].map((x, i) => (
            <T key={x} x={316} y={92 + i * 22} s={11}>{x}</T>
          ))}
          <polygon points="342,190 352,207 332,207" fill={C.warn} />
          <T x={342} y={205} a="middle" s={11} c="#1a1e24" w={800}>!</T>
          <T x={358} y={204} s={11} c={C.ink}>Controlador Ethernet</T>
          <rect x={308} y={226} width={302} height={62} rx={6} fill={C.bg} stroke={C.line} />
          <T x={318} y={246} s={10.5} c={C.ink2}>Status do dispositivo:</T>
          <T x={318} y={263} s={10.5} c={C.warn}>Os drivers deste dispositivo não estão</T>
          <T x={318} y={278} s={10.5} c={C.warn}>instalados. (Código 28)</T>
        </Win>
      ),
      spots: [
        { x: 240, y: 101, t: 'Agendador de Tarefas', d: 'taskschd.msc. Tarefas automáticas (backup, atualizadores, scripts). Atualizadores mal configurados aparecem aqui como causa de lentidão.' },
        { x: 252, y: 123, t: 'Visualizador de Eventos', d: 'eventvwr.msc. Logs de Sistema, Aplicativo e Segurança: a primeira fonte de evidências em travamentos, desligamentos e falhas de serviço.' },
        { x: 238, y: 144, t: 'Pastas Compartilhadas', d: 'fsmgmt.msc. Compartilhamentos, sessões e arquivos abertos neste computador.' },
        { x: 270, y: 166, t: 'Usuários e Grupos Locais', d: 'lusrmgr.msc. Contas e grupos locais, como o grupo Administradores (aula 6).' },
        { x: 190, y: 187, t: 'Desempenho', d: 'perfmon.msc. Contadores e relatórios de desempenho ao longo do tempo.' },
        { x: 270, y: 209, t: 'Gerenciador de Dispositivos', d: 'devmgmt.msc. Hardware e drivers. Ícone amarelo indica problema; o código de erro aparece nas propriedades do dispositivo.' },
        { x: 252, y: 252, t: 'Gerenciamento de Disco', d: 'diskmgmt.msc. Partições, letras de unidade e inicialização de discos novos.' },
        { x: 160, y: 295, t: 'Serviços', d: 'services.msc. Estado e tipo de inicialização de cada serviço (aula 5).' },
        { x: 590, y: 204, t: 'Ícone de alerta', d: 'Código 28: driver não instalado. Instale o driver do fabricante ou pelo Windows Update (aula 3).' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ 5. Editor do Registro
export function ArvoreRegistro({ caption }: P) {
  const hives: [string, string][] = [['HKEY_CLASSES_ROOT', 'HKCR'], ['HKEY_CURRENT_USER', 'HKCU'], ['HKEY_LOCAL_MACHINE', 'HKLM'], ['HKEY_USERS', 'HKU'], ['HKEY_CURRENT_CONFIG', 'HKCC']]
  return (
    <Fig title="Editor do Registro (regedit)" vb="0 0 640 340" caption={caption} views={[{
      id: 'r', label: 'Chaves e valores',
      note: 'Reprodução esquemática. O valor “AtualizadorContoso” é fictício. Exporte a chave antes de qualquer alteração.',
      body: (
        <Win x={10} y={10} w={620} h={320} title="Editor do Registro">
          <rect x={18} y={42} width={604} height={22} fill="#0f151c" stroke={C.line} />
          <T x={26} y={57} s={10.5} c={C.ink2} mono>Computador\HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run</T>
          <rect x={18} y={70} width={232} height={252} fill="#0f151c" stroke={C.line} />
          <T x={28} y={90} s={11.5} c={C.ink} w={600}>▾ Computador</T>
          {hives.map(([h], i) => (
            <T key={h} x={36} y={i < 2 ? 112 + i * 22 : 252 + (i - 2) * 22} s={11} c={i === 1 ? C.ink : C.ink2} w={i === 1 ? 600 : 400}>{i === 1 ? '▾ ' : '› '}{h}</T>
          ))}
          {['▾ Software', '▾ Microsoft', '▾ Windows', '▾ CurrentVersion'].map((x, i) => <T key={x} x={52 + i * 10} y={156 + i * 18} s={10.5}>{x}</T>)}
          <rect x={88} y={216} width={40} height={18} rx={3} fill={C.blue} opacity={0.35} />
          <T x={94} y={229} s={10.5} c={C.ink} w={600}>Run</T>
          <rect x={256} y={70} width={366} height={252} fill="#0f151c" stroke={C.line} />
          {[['Nome', 266], ['Tipo', 420], ['Dados', 500]].map(([n, x]) => <T key={String(n)} x={Number(x)} y={90} s={10.5} c={C.ink3}>{n}</T>)}
          <line x1={256} y1={96} x2={622} y2={96} stroke={C.line} />
          <T x={266} y={116} s={10.5}>(Padrão)</T><T x={420} y={116} s={10.5} mono>REG_SZ</T><T x={500} y={116} s={10.5}>(valor não definido)</T>
          <T x={266} y={138} s={10.5} c={C.ink}>AtualizadorContoso</T><T x={420} y={138} s={10.5} mono>REG_SZ</T><T x={500} y={138} s={10} mono>"C:\Program Fi…</T>
          <rect x={266} y={180} width={346} height={128} rx={6} fill={C.bg} stroke={C.line} />
          <T x={278} y={200} s={11} c={C.ink} w={600}>Tipos de valor mais comuns</T>
          {[['REG_SZ', 'texto'], ['REG_EXPAND_SZ', 'texto com variáveis (%SystemRoot%)'], ['REG_MULTI_SZ', 'lista de textos'], ['REG_DWORD', 'número de 32 bits (0/1 liga/desliga)'], ['REG_BINARY', 'dados binários']].map(([a, b], i) => (
            <g key={a}><T x={278} y={222 + i * 17} s={10} c={C.accent} mono>{a}</T><T x={392} y={222 + i * 17} s={10}>{b}</T></g>
          ))}
        </Win>
      ),
      spots: [
        { x: 236, y: 107, t: 'HKEY_CLASSES_ROOT (HKCR)', d: 'Associações de arquivos e registros de componentes. É uma visão combinada de HKLM\\Software\\Classes com HKCU\\Software\\Classes.' },
        { x: 236, y: 129, t: 'HKEY_CURRENT_USER (HKCU)', d: 'Configurações do usuário conectado (papel de parede, mapeamentos, preferências de programas). Fica no perfil do usuário (arquivo NTUSER.DAT).' },
        { x: 236, y: 248, t: 'HKEY_LOCAL_MACHINE (HKLM)', d: 'Configurações do computador, válidas para todos os usuários: drivers, serviços, software instalado. Alterar exige administrador.' },
        { x: 236, y: 270, t: 'HKEY_USERS (HKU)', d: 'Contém as configurações de todos os perfis carregados; HKCU aponta para a subchave do usuário atual.' },
        { x: 236, y: 292, t: 'HKEY_CURRENT_CONFIG (HKCC)', d: 'Perfil de hardware em uso, derivado de HKLM.' },
        { x: 148, y: 225, t: 'Chave Run', d: 'Programas que iniciam no logon deste usuário. Existe também em HKLM (para todos). O Gerenciador de Tarefas mostra esses itens na aba Aplicativos de inicialização, que é o jeito seguro de desativá-los.' },
        { x: 600, y: 131, t: 'Valor', d: 'Cada valor tem nome, tipo e dados. Aqui, o caminho do programa que inicia com o usuário.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ 6. inicialização do Windows
export function InicializacaoWindows({ caption }: P) {
  const st: [string, string, string][] = [
    ['Firmware UEFI', 'POST e Secure Boot', C.metal],
    ['Gerenciador de Inicialização', 'bootmgfw.efi (na ESP)', C.blue],
    ['Carregador do SO', 'winload.efi', C.blue],
    ['Kernel', 'ntoskrnl.exe + drivers de boot', C.warn],
    ['Gerenciador de Sessão', 'smss.exe', C.warn],
    ['Serviços e logon', 'wininit/services · winlogon', '#c9a0f0'],
    ['Área de trabalho', 'explorer.exe + apps de inicialização', C.accent],
  ]
  return (
    <Fig title="Sequência de inicialização do Windows (UEFI)" vb="0 0 640 380" animated caption={caption} views={[{
      id: 'b', label: 'Etapas e onde falham',
      note: 'Simplificação das etapas documentadas pela Microsoft. Toque em cada etapa para ver o sintoma típico de falha nela.',
      body: (
        <g>
          {st.map(([n, f, col], i) => {
            const y = 14 + i * 51
            return (
              <g key={n}>
                <rect x={150} y={y} width={340} height={40} rx={8} fill={col} opacity={0.14} stroke={col} strokeWidth={1.4} />
                <T x={166} y={y + 18} s={13} c={C.ink} w={700}>{n}</T>
                <T x={166} y={y + 33} s={10.5} mono>{f}</T>
                {i < st.length - 1 && <Arrow x1={320} y1={y + 40} x2={320} y2={y + 51} c={C.ink3} w={1.5} />}
              </g>
            )
          })}
          <Packet path="M470 34 V340" dur={6} c={C.accent} r={6} />
          <T x={20} y={60} s={10.5} c={C.ink3}>hardware</T>
          <T x={20} y={140} s={10.5} c={C.ink3}>boot</T>
          <T x={20} y={240} s={10.5} c={C.ink3}>sistema</T>
          <T x={20} y={340} s={10.5} c={C.ink3}>usuário</T>
          <T x={20} y={172} s={10} c={C.warn}>falhas seguidas</T>
          <T x={20} y={186} s={10} c={C.warn}>no boot levam</T>
          <T x={20} y={200} s={10} c={C.warn} w={700}>ao WinRE</T>
        </g>
      ),
      spots: [
        { x: 520, y: 34, t: 'Firmware', d: 'Falha aqui é de hardware ou firmware: não liga, sem vídeo, LEDs de diagnóstico (Trilha 02). O Secure Boot confere a assinatura do carregador.' },
        { x: 520, y: 85, t: 'Gerenciador de Inicialização', d: 'Lê o BCD na Partição do Sistema EFI. Disco não encontrado, ordem de boot errada ou ESP danificada impedem esta etapa: use o Reparo de Inicialização do WinRE.' },
        { x: 560, y: 118, t: 'Carregador do SO', d: 'Carrega o kernel e os drivers de inicialização. Arquivos de sistema corrompidos podem parar aqui.' },
        { x: 520, y: 187, t: 'Kernel e drivers', d: 'Driver recém-instalado ou atualização com problema costuma causar tela azul nesta fase. Modo de Segurança carrega um conjunto mínimo de drivers para isolar a causa.' },
        { x: 520, y: 238, t: 'Gerenciador de Sessão', d: 'Primeiro processo em modo usuário; prepara o ambiente e inicia os processos de sistema.' },
        { x: 560, y: 289, t: 'Serviços e logon', d: 'services.exe inicia os serviços automáticos; winlogon apresenta a tela de logon. Serviço travado ou perfil com problema aparecem aqui como lentidão ou erro de perfil.' },
        { x: 520, y: 340, t: 'Área de trabalho', d: 'Explorer e aplicativos de inicialização. Muitos itens de inicialização deixam o computador lento depois do logon (aula 5).' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ 7. UAC
function UacBox({ y0, header, app, pub, body }: { y0: number; header: string; app: string; pub: string; body?: ReactNode }) {
  return (
    <g>
      <rect x={150} y={y0} width={340} height={body ? 270 : 220} rx={6} fill="#1f2731" stroke={C.line} />
      <rect x={150} y={y0} width={340} height={30} rx={6} fill={header} />
      <rect x={150} y={y0 + 22} width={340} height={8} fill={header} />
      <T x={164} y={y0 + 20} s={11.5} c="#0b0f14" w={700}>Controle de Conta de Usuário</T>
      <T x={164} y={y0 + 56} s={13} c={C.ink} w={700}>Deseja permitir que este aplicativo faça</T>
      <T x={164} y={y0 + 74} s={13} c={C.ink} w={700}>alterações no seu dispositivo?</T>
      <rect x={164} y={y0 + 90} width={26} height={26} rx={4} fill={C.plastic2} />
      <T x={200} y={y0 + 108} s={12.5} c={C.ink}>{app}</T>
      <T x={164} y={y0 + 140} s={11} c={C.ink2}>{pub}</T>
      {body}
      <rect x={172} y={y0 + (body ? 226 : 176)} width={140} height={30} rx={4} fill={C.blue} opacity={0.8} />
      <T x={242} y={y0 + (body ? 246 : 196)} a="middle" s={12} c="#0b0f14" w={700}>Sim</T>
      <rect x={328} y={y0 + (body ? 226 : 176)} width={140} height={30} rx={4} fill={C.plastic2} />
      <T x={398} y={y0 + (body ? 246 : 196)} a="middle" s={12} c={C.ink}>Não</T>
    </g>
  )
}
export function UacPrompts({ caption }: P) {
  const bg = (
    <g>
      <rect x={0} y={0} width={640} height={320} fill="#05080b" />
      <rect x={20} y={20} width={260} height={150} rx={6} fill={C.plastic} opacity={0.35} />
      <rect x={360} y={180} width={250} height={120} rx={6} fill={C.plastic} opacity={0.35} />
    </g>
  )
  return (
    <Fig title="Avisos do Controle de Conta de Usuário (UAC)" vb="0 0 640 320" caption={caption} views={[
      {
        id: 'c', label: 'Administrador: consentimento',
        note: 'Reprodução esquemática; o texto e as cores variam conforme a versão do Windows.',
        body: <g>{bg}<UacBox y0={40} header={C.blue} app="Editor do Registro" pub="Editor verificado: Microsoft Windows" /></g>,
        spots: [
          { x: 120, y: 60, t: 'Área de trabalho segura', d: 'O fundo escurece: o aviso roda numa área isolada, que outros programas não conseguem “clicar” por você.' },
          { x: 505, y: 55, t: 'Faixa de cor', d: 'Azul indica aplicativo com assinatura digital verificada. Leia o editor antes de aceitar.' },
          { x: 505, y: 175, t: 'Editor verificado', d: 'Quem assinou o programa. Se você não iniciou essa ação, clique em Não.' },
          { x: 120, y: 230, t: 'Consentimento', d: 'Usuário que já é administrador só confirma (Sim/Não). Mesmo assim, ele trabalha com privilégio padrão até aceitar.' },
        ],
      },
      {
        id: 'p', label: 'Usuário padrão: credenciais',
        note: 'Um técnico que digita a própria senha de administrador na sessão do usuário deve encerrar a ação e não deixar a sessão elevada aberta.',
        body: (
          <g>{bg}
            <UacBox y0={20} header={C.blue} app="Instalador do Driver" pub="Editor verificado: Fabricante Fictício Ltda." body={
              <g>
                <T x={164} y={176} s={11} c={C.ink2}>Para continuar, insira usuário e senha de administrador.</T>
                <rect x={164} y={186} width={312} height={24} rx={3} fill={C.bg} stroke={C.line} /><T x={172} y={202} s={11} c={C.ink3}>Nome de usuário</T>
                <rect x={164} y={214} width={312} height={24} rx={3} fill={C.bg} stroke={C.line} /><T x={172} y={230} s={11} c={C.ink3}>Senha</T>
              </g>
            } />
          </g>
        ),
        spots: [
          { x: 505, y: 200, t: 'Pedido de credenciais', d: 'Usuários padrão não podem aprovar: precisam de nome e senha de um administrador. É o comportamento esperado em empresas que seguem o privilégio mínimo.' },
          { x: 120, y: 230, t: 'Quem digita a senha', d: 'Somente o técnico autorizado, com o usuário ciente. Nunca peça ao usuário a senha dele e nunca compartilhe a senha de administrador.' },
        ],
      },
      {
        id: 'u', label: 'Editor desconhecido',
        body: <g>{bg}<UacBox y0={40} header={C.warn} app="instalar_gratis.exe" pub="Editor: Desconhecido" /></g>,
        note: 'Faixa amarela: o programa não tem assinatura válida. Em equipamento corporativo, não autorize software fora do catálogo aprovado.',
        spots: [
          { x: 505, y: 55, t: 'Faixa amarela', d: 'Aplicativo sem assinatura verificada. Não há garantia de quem o criou nem de que não foi alterado.' },
          { x: 505, y: 175, t: 'Editor desconhecido', d: 'Sinal de alerta para malware. Confirme a origem e siga a política de software da empresa.' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ 8. permissões efetivas
export function PermissoesEfetivas({ caption }: P) {
  const gate = (x: number, t: string, v: string, col: string) => (
    <g>
      <rect x={x} y={90} width={130} height={110} rx={10} fill={col} opacity={0.13} stroke={col} strokeWidth={1.5} />
      <T x={x + 65} y={118} a="middle" s={12} c={C.ink} w={700}>{t}</T>
      <T x={x + 65} y={160} a="middle" s={13} c={col} w={700}>{v}</T>
    </g>
  )
  const user = (
    <g>
      <circle cx={60} cy={130} r={16} fill={C.ink3} /><path d="M32 182 q28 -40 56 0 Z" fill={C.ink3} />
      <T x={60} y={208} a="middle" s={11}>ana.lima</T>
    </g>
  )
  const result = (t: string, col: string) => (
    <g>
      <rect x={520} y={110} width={100} height={70} rx={10} fill={col} opacity={0.2} stroke={col} strokeWidth={2} />
      <T x={570} y={136} a="middle" s={11}>efetiva</T>
      <T x={570} y={158} a="middle" s={14} c={C.ink} w={800}>{t}</T>
    </g>
  )
  return (
    <Fig title="Permissões efetivas no Windows" vb="0 0 640 280" animated caption={caption} views={[
      {
        id: 'n', label: 'Acesso pela rede',
        note: 'Pela rede valem as duas camadas: compartilhamento e NTFS. Vence a mais restritiva.',
        body: (
          <g>
            {user}
            {gate(150, 'Compartilhamento', 'Leitura', C.blue)}
            {gate(330, 'NTFS da pasta', 'Modificar', C.accent)}
            {result('Leitura', C.warn)}
            <Arrow x1={96} y1={145} x2={148} y2={145} c={C.ink3} /><Arrow x1={282} y1={145} x2={328} y2={145} c={C.ink3} /><Arrow x1={462} y1={145} x2={518} y2={145} c={C.ink3} />
            <Packet path="M96 145 H520" dur={4} c={C.accent} />
            <T x={320} y={240} a="middle" s={11.5}>\\fs01.contoso.lab\financeiro → a usuária consegue abrir, mas não salvar.</T>
          </g>
        ),
        spots: [
          { x: 215, y: 72, t: 'Permissão de compartilhamento', d: 'Vale só para acesso pela rede. Opções: Leitura, Alteração e Controle Total.' },
          { x: 395, y: 72, t: 'Permissão NTFS', d: 'Vale sempre, pela rede ou localmente. Opções básicas: Controle Total, Modificar, Leitura e Execução, Listar Conteúdo da Pasta, Leitura e Gravação.' },
          { x: 570, y: 92, t: 'Resultado', d: 'A mais restritiva das duas camadas. Por isso “tenho Modificar na pasta e não consigo salvar” muitas vezes é o compartilhamento.' },
        ],
      },
      {
        id: 'l', label: 'Acesso local',
        note: 'Logada no próprio servidor ou computador, a usuária passa só pelo NTFS.',
        body: (
          <g>
            {user}
            <rect x={150} y={90} width={130} height={110} rx={10} fill="none" stroke={C.line} strokeDasharray="5 4" />
            <T x={215} y={140} a="middle" s={11} c={C.ink3}>compartilhamento</T>
            <T x={215} y={156} a="middle" s={11} c={C.ink3}>não se aplica</T>
            {gate(330, 'NTFS da pasta', 'Modificar', C.accent)}
            {result('Modificar', C.accent)}
            <Arrow x1={96} y1={145} x2={328} y2={145} c={C.ink3} /><Arrow x1={462} y1={145} x2={518} y2={145} c={C.ink3} />
            <Packet path="M96 145 H520" dur={4} c={C.accent} />
          </g>
        ),
        spots: [{ x: 395, y: 72, t: 'Só NTFS', d: 'No acesso local, vale apenas a permissão NTFS (somando as dos grupos da usuária).' }],
      },
      {
        id: 'd', label: 'Negação explícita',
        note: 'Permissões de grupos se somam, mas uma negação explícita prevalece sobre as permissões permitidas.',
        body: (
          <g>
            {user}
            <rect x={150} y={60} width={300} height={50} rx={8} fill={C.accent} opacity={0.13} stroke={C.accent} />
            <T x={166} y={90} s={12} c={C.ink}>Grupo Financeiro: Permitir Modificar</T>
            <rect x={150} y={124} width={300} height={50} rx={8} fill={C.blue} opacity={0.13} stroke={C.blue} />
            <T x={166} y={154} s={12} c={C.ink}>Grupo Todos-Funcionários: Permitir Leitura</T>
            <rect x={150} y={188} width={300} height={50} rx={8} fill={C.red} opacity={0.18} stroke={C.red} />
            <T x={166} y={218} s={12} c={C.ink}>Grupo Estagiários: Negar Gravação</T>
            {result('Ler', C.red)}
            <T x={570} y={200} a="middle" s={10.5} c={C.ink3}>sem gravar</T>
          </g>
        ),
        spots: [
          { x: 470, y: 85, t: 'Soma', d: 'Permissões permitidas de vários grupos se acumulam.' },
          { x: 470, y: 213, t: 'Negar', d: 'Negação explícita prevalece. Use com moderação: ela é fonte frequente de “acesso negado” difícil de entender.' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ 9. WinRE
function Tile({ x, y, t, s }: { x: number; y: number; t: string; s?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={240} height={52} rx={3} fill="#ffffff" opacity={0.08} />
      <rect x={x + 10} y={y + 14} width={22} height={22} rx={3} fill="none" stroke="#fff" opacity={0.8} />
      <T x={x + 42} y={y + 24} s={11.5} c="#fff" w={600}>{t}</T>
      {s && <T x={x + 42} y={y + 40} s={9.5} c="#cfe1f5">{s}</T>}
    </g>
  )
}
export function WinreMenu({ caption }: P) {
  const blue = <rect x={0} y={0} width={640} height={340} fill="#0b3f7a" />
  return (
    <Fig title="Ambiente de Recuperação do Windows (WinRE)" vb="0 0 640 340" caption={caption} views={[
      {
        id: 'o', label: 'Escolher uma opção',
        note: 'O WinRE abre sozinho após duas tentativas de inicialização com falha seguidas. Também pode ser aberto por Configurações > Sistema > Recuperação > Inicialização avançada.',
        body: (
          <g>{blue}
            <T x={60} y={60} s={22} c="#fff" w={300}>Escolher uma opção</T>
            <Tile x={60} y={90} t="Continuar" s="Sair e continuar para o Windows" />
            <Tile x={60} y={152} t="Solução de Problemas" s="Restaurar o PC ou opções avançadas" />
            <Tile x={60} y={214} t="Desligar o computador" />
          </g>
        ),
        spots: [
          { x: 316, y: 116, t: 'Continuar', d: 'Tenta iniciar o Windows normalmente.' },
          { x: 316, y: 178, t: 'Solução de Problemas', d: 'Leva a “Restaurar o PC” e às Opções avançadas. Comece pelas opções que não apagam dados.' },
        ],
      },
      {
        id: 'a', label: 'Opções avançadas',
        note: 'Itens podem variar conforme a versão e a configuração do computador. Com BitLocker, algumas opções pedem a chave de recuperação.',
        body: (
          <g>{blue}
            <T x={40} y={46} s={20} c="#fff" w={300}>Opções avançadas</T>
            <Tile x={40} y={66} t="Reparo de Inicialização" s="Corrigir problemas de inicialização" />
            <Tile x={40} y={126} t="Configurações de Inicialização" s="Modo de Segurança e outras opções" />
            <Tile x={40} y={186} t="Prompt de Comando" s="Solução avançada por comandos" />
            <Tile x={40} y={246} t="Desinstalar Atualizações" s="Remover atualização recente" />
            <Tile x={330} y={66} t="Configurações de Firmware" s="Abrir as configurações UEFI" />
            <Tile x={330} y={126} t="Restauração do Sistema" s="Voltar a um ponto de restauração" />
            <Tile x={330} y={186} t="Recuperação de Imagem" s="Imagem do sistema (recurso legado)" />
          </g>
        ),
        spots: [
          { x: 296, y: 92, t: 'Reparo de Inicialização', d: 'Diagnostica e corrige automaticamente problemas que impedem o boot (por exemplo, arquivos de inicialização danificados). Não mexe nos seus arquivos.' },
          { x: 296, y: 152, t: 'Configurações de Inicialização', d: 'Reinicia e oferece Modo de Segurança, Modo de Segurança com Rede, log de inicialização e outras opções (próxima vista).' },
          { x: 296, y: 212, t: 'Prompt de Comando', d: 'Para N2 ou procedimento documentado (ex.: verificar disco). Pode exigir a chave do BitLocker para acessar a unidade.' },
          { x: 296, y: 272, t: 'Desinstalar Atualizações', d: 'Remove a última atualização de qualidade (mensal) ou de recurso. Primeira escolha quando o problema começou logo após uma atualização.' },
          { x: 586, y: 152, t: 'Restauração do Sistema', d: 'Volta arquivos de sistema, drivers e registro a um ponto anterior, sem apagar documentos. Só funciona se a proteção do sistema estava ativa.' },
          { x: 586, y: 212, t: 'Recuperação de Imagem do Sistema', d: 'Restaura uma imagem completa criada pelo recurso “Backup e Restauração (Windows 7)”, considerado legado. Substitui todo o conteúdo do disco.' },
        ],
      },
      {
        id: 's', label: 'Configurações de Inicialização',
        note: 'Pressione o número ou a tecla F correspondente após reiniciar. Texto aproximado da interface em português.',
        body: (
          <g>{blue}
            <T x={40} y={46} s={20} c="#fff" w={300}>Configurações de Inicialização</T>
            {['Habilitar depuração', 'Habilitar log de inicialização', 'Habilitar vídeo de baixa resolução', 'Habilitar Modo de Segurança', 'Habilitar Modo de Segurança com Rede', 'Habilitar Modo de Segurança com Prompt de Comando', 'Desabilitar imposição de assinatura de driver', 'Desabilitar proteção antimalware de inicialização antecipada', 'Desabilitar reinício automático após falha'].map((x, i) => (
              <T key={x} x={60} y={82 + i * 27} s={13} c={[3, 4].includes(i) ? '#fff' : '#cfe1f5'} w={[3, 4].includes(i) ? 700 : 400}>{i + 1}) {x}</T>
            ))}
          </g>
        ),
        spots: [
          { x: 40, y: 159, t: 'Modo de Segurança (4)', d: 'Inicia com drivers e serviços mínimos. Se o problema some, a causa está em um driver, serviço ou programa de inicialização.' },
          { x: 40, y: 186, t: 'Com Rede (5)', d: 'Igual ao anterior, mas com rede: útil para baixar um driver ou acessar a base de conhecimento.' },
          { x: 40, y: 267, t: 'Opções 7 e 8', d: 'Reduzem proteções de segurança. Só com orientação do N2 e por tempo mínimo.' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ 10. pipeline do PowerShell
export function PipelinePowershell({ caption }: P) {
  const obj = (x: number, y: number, n: string, s: string, col: string) => (
    <g>
      <rect x={x} y={y} width={108} height={46} rx={6} fill="#131a22" stroke={col} />
      <T x={x + 8} y={y + 17} s={10.5} c={C.ink} mono>{n}</T>
      <T x={x + 8} y={y + 35} s={10} c={col} mono>{s}</T>
    </g>
  )
  const stage = (x: number, t: string) => (
    <g>
      <rect x={x} y={52} width={150} height={190} rx={10} fill="none" stroke={C.line} />
      <T x={x + 75} y={262} a="middle" s={11} c={C.accent} mono>{t}</T>
    </g>
  )
  return (
    <Fig title="Pipeline do PowerShell: objetos, não texto" vb="0 0 640 330" animated caption={caption} views={[
      {
        id: 'p', label: 'Objetos no pipeline',
        note: 'Status dos serviços ilustrativo. O comando é real e pode ser executado sem privilégio de administrador.',
        body: (
          <g>
            <rect x={14} y={10} width={612} height={30} rx={6} fill={C.bg} stroke={C.line} />
            <T x={24} y={30} s={11.5} c={C.ink} mono>Get-Service | Where-Object Status -eq 'Stopped' | Select-Object Name</T>
            {stage(14, 'Get-Service')}{stage(244, 'Where-Object')}{stage(476, 'Select-Object')}
            <Arrow x1={168} y1={147} x2={240} y2={147} c={C.ink3} /><Arrow x1={398} y1={147} x2={472} y2={147} c={C.ink3} />
            {obj(35, 64, 'Spooler', 'Running', C.accent)}
            {obj(35, 120, 'wuauserv', 'Stopped', C.warn)}
            {obj(35, 176, 'BITS', 'Stopped', C.warn)}
            {obj(265, 90, 'wuauserv', 'Stopped', C.warn)}
            {obj(265, 150, 'BITS', 'Stopped', C.warn)}
            <g><rect x={497} y={90} width={108} height={30} rx={6} fill="#131a22" stroke={C.blue} /><T x={505} y={110} s={10.5} c={C.ink} mono>wuauserv</T></g>
            <g><rect x={497} y={150} width={108} height={30} rx={6} fill="#131a22" stroke={C.blue} /><T x={505} y={170} s={10.5} c={C.ink} mono>BITS</T></g>
            <rect x={-30} y={0} width={20} height={14} rx={3} fill={C.warn}>
              <animateMotion dur="4s" repeatCount="indefinite" path="M120 140 H330 H560" />
            </rect>
            <T x={320} y={300} a="middle" s={11.5}>Cada etapa recebe objetos com propriedades (Name, Status, StartType) e repassa objetos.</T>
          </g>
        ),
        spots: [
          { x: 164, y: 52, t: 'Get-Service', d: 'Produz um objeto para cada serviço, com propriedades como Name, Status e StartType.' },
          { x: 320, y: 70, t: 'Where-Object', d: 'Filtra: só passam os objetos cuja propriedade Status é igual a Stopped. O operador -eq compara igualdade.' },
          { x: 552, y: 70, t: 'Select-Object', d: 'Escolhe quais propriedades seguem adiante. O resultado final é exibido como tabela.' },
          { x: 204, y: 130, t: 'Pipe ( | )', d: 'Liga a saída de um comando à entrada do próximo. No PowerShell passa objetos; no CMD e no Bash, texto.' },
        ],
      },
      {
        id: 't', label: 'Texto × objeto',
        body: (
          <g>
            <rect x={20} y={20} width={290} height={250} rx={8} fill={C.bg} stroke={C.line} />
            <T x={34} y={44} s={12} c={C.ink} w={700}>CMD: texto</T>
            <T x={34} y={72} s={10.5} c={C.ink2} mono>C:\&gt; sc query spooler</T>
            {['SERVICE_NAME: spooler', '  TYPE  : 110 WIN32_OWN...', '  STATE : 4  RUNNING', '  ...'].map((x, i) => <T key={x} x={34} y={96 + i * 18} s={10} c={C.ink3} mono>{x}</T>)}
            <T x={34} y={200} s={11}>Para usar o estado, é preciso</T>
            <T x={34} y={216} s={11}>“recortar” o texto da linha certa.</T>
            <rect x={330} y={20} width={290} height={250} rx={8} fill={C.bg} stroke={C.accent} />
            <T x={344} y={44} s={12} c={C.ink} w={700}>PowerShell: objeto</T>
            <T x={344} y={72} s={10.5} c={C.ink2} mono>PS&gt; (Get-Service Spooler).Status</T>
            <T x={344} y={96} s={10.5} c={C.accent} mono>Running</T>
            <T x={344} y={130} s={10.5} c={C.ink2} mono>PS&gt; Get-Service Spooler |</T>
            <T x={344} y={148} s={10.5} c={C.ink2} mono>     Get-Member</T>
            <T x={344} y={172} s={10} c={C.ink3} mono>Name, Status, StartType,</T>
            <T x={344} y={188} s={10} c={C.ink3} mono>Start(), Stop() …</T>
            <T x={344} y={216} s={11}>A propriedade já vem separada.</T>
          </g>
        ),
        spots: [
          { x: 290, y: 44, t: 'Saída em texto', d: 'Ferramentas clássicas imprimem texto formatado para leitura humana. Automatizar exige procurar palavras na saída.' },
          { x: 600, y: 44, t: 'Saída em objetos', d: 'Get-Member lista as propriedades e métodos do objeto. É a melhor forma de descobrir o que um cmdlet devolve.' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ 11. árvore de diretórios Linux
const FHS: [string, string, string][] = [
  ['/bin', 'Comandos essenciais', 'Programas básicos (ls, cp, cat). Em muitas distribuições atuais, /bin é um link para /usr/bin.'],
  ['/boot', 'Kernel e boot', 'Kernel (vmlinuz), initramfs e arquivos do carregador (GRUB). Não apague nada aqui.'],
  ['/dev', 'Dispositivos', 'Hardware representado como arquivos: discos (/dev/sda, /dev/nvme0n1), terminais.'],
  ['/etc', 'Configuração', 'Arquivos de configuração do sistema em texto: rede, usuários (/etc/passwd), serviços.'],
  ['/home', 'Usuários', 'Pasta pessoal de cada usuário: /home/ana. Equivale a C:\\Users no Windows.'],
  ['/root', 'Pasta do root', 'Pasta pessoal do superusuário, separada de /home.'],
  ['/tmp', 'Temporários', 'Arquivos temporários, que podem ser apagados na reinicialização.'],
  ['/usr', 'Programas', 'Programas e bibliotecas instalados pelos pacotes (/usr/bin, /usr/lib).'],
  ['/var', 'Dados variáveis', 'Dados que crescem: logs (/var/log), filas, caches. Disco cheio costuma estar aqui.'],
  ['/opt', 'Pacotes adicionais', 'Softwares de terceiros instalados fora do gerenciador de pacotes.'],
  ['/mnt /media', 'Montagens', 'Pontos de montagem: /media para mídias removíveis, /mnt para montagens temporárias.'],
  ['/proc', 'Informações do kernel', 'Sistema de arquivos virtual com dados de processos e do kernel (ex.: /proc/cpuinfo).'],
]
export function ArvoreLinux({ caption }: P) {
  return (
    <Fig title="Hierarquia de diretórios do Linux (FHS)" vb="0 0 640 380" caption={caption} views={[{
      id: 'f', label: 'A partir da raiz /',
      note: 'Baseado no Filesystem Hierarchy Standard 3.0. Não existe C: ou D:: discos e partições são montados em pastas da árvore única.',
      body: (
        <g>
          <rect x={20} y={164} width={60} height={40} rx={8} fill={C.accent} opacity={0.2} stroke={C.accent} />
          <T x={50} y={190} a="middle" s={18} c={C.ink} w={800} mono>/</T>
          {FHS.map(([d, t], i) => {
            const col = i < 6 ? 0 : 1
            const y = 24 + (i % 6) * 58
            const x = col ? 380 : 140
            return (
              <g key={d}>
                <path d={`M80 184 C110 184 110 ${y + 18} ${x} ${y + 18}`} fill="none" stroke={C.line} strokeWidth={1.4} />
                <rect x={x} y={y} width={210} height={38} rx={7} fill="#131a22" stroke={C.line} />
                <path d={`M${x + 10} ${y + 12} h10 l4 4 h12 v14 h-26 Z`} fill={C.warn} opacity={0.75} />
                <T x={x + 46} y={y + 17} s={12} c={C.ink} w={700} mono>{d}</T>
                <T x={x + 46} y={y + 31} s={10}>{t}</T>
              </g>
            )
          })}
        </g>
      ),
      spots: FHS.map(([d, , desc], i) => ({ x: (i < 6 ? 140 : 380) + 196, y: 24 + (i % 6) * 58 + 19, t: d, d: desc })),
    }]} />
  )
}

// ------------------------------------------------------------ 12. permissões Linux
export function PermissoesLinux({ caption }: P) {
  const chars = ['-', 'r', 'w', 'x', 'r', '-', 'x', '-', '-', '-']
  const col = (i: number) => (i === 0 ? C.ink3 : i <= 3 ? C.accent : i <= 6 ? C.blue : C.warn)
  return (
    <Fig title="Permissões no Linux: lendo ls -l" vb="0 0 640 320" caption={caption} views={[
      {
        id: 'l', label: 'Lendo a linha',
        note: 'Usuário, grupo e arquivo fictícios.',
        body: (
          <g>
            <rect x={20} y={20} width={600} height={40} rx={6} fill={C.bg} stroke={C.line} />
            <T x={32} y={45} s={13} c={C.ink2} mono>-rwxr-x--- 1 ana financeiro 4096 mar 3 10:12 relatorio.sh</T>
            {chars.map((ch, i) => (
              <g key={i}>
                <rect x={60 + i * 44} y={100} width={38} height={48} rx={6} fill={col(i)} opacity={0.15} stroke={col(i)} />
                <T x={79 + i * 44} y={132} a="middle" s={20} c={C.ink} w={700} mono>{ch}</T>
              </g>
            ))}
            <T x={79} y={172} a="middle" s={10.5} c={C.ink3}>tipo</T>
            <T x={167} y={172} a="middle" s={11.5} c={C.accent} w={700}>dono (u)</T>
            <T x={299} y={172} a="middle" s={11.5} c={C.blue} w={700}>grupo (g)</T>
            <T x={431} y={172} a="middle" s={11.5} c={C.warn} w={700}>outros (o)</T>
            <T x={167} y={192} a="middle" s={11}>ana</T>
            <T x={299} y={192} a="middle" s={11}>financeiro</T>
            <T x={431} y={192} a="middle" s={11}>demais usuários</T>
            <rect x={60} y={220} width={520} height={80} rx={8} fill="#131a22" stroke={C.line} />
            <T x={76} y={244} s={11.5} c={C.ink}><tspan fontWeight={700}>r</tspan> leitura · <tspan fontWeight={700}>w</tspan> gravação · <tspan fontWeight={700}>x</tspan> execução · <tspan fontWeight={700}>-</tspan> sem a permissão</T>
            <T x={76} y={266} s={11}>Em pastas: r lista o conteúdo, w cria e apaga arquivos, x permite entrar (cd).</T>
            <T x={76} y={286} s={11}>Primeiro caractere: - arquivo comum, d diretório, l link simbólico.</T>
          </g>
        ),
        spots: [
          { x: 79, y: 88, t: 'Tipo', d: '“-” arquivo comum; “d” diretório; “l” link simbólico.' },
          { x: 167, y: 88, t: 'Dono', d: 'ana pode ler, gravar e executar (rwx).' },
          { x: 299, y: 88, t: 'Grupo', d: 'Membros do grupo financeiro podem ler e executar (r-x), mas não alterar.' },
          { x: 431, y: 88, t: 'Outros', d: 'Os demais usuários não têm acesso (---).' },
        ],
      },
      {
        id: 'o', label: 'Notação octal (4-2-1)',
        body: (
          <g>
            {[['dono', 'rwx', '4+2+1', '7', C.accent], ['grupo', 'r-x', '4+0+1', '5', C.blue], ['outros', '---', '0+0+0', '0', C.warn]].map(([n, p, s, v, c], i) => (
              <g key={n}>
                <rect x={50 + i * 190} y={40} width={160} height={150} rx={10} fill={c} opacity={0.12} stroke={c} />
                <T x={130 + i * 190} y={70} a="middle" s={12} c={C.ink2}>{n}</T>
                <T x={130 + i * 190} y={104} a="middle" s={22} c={C.ink} w={700} mono>{p}</T>
                <T x={130 + i * 190} y={134} a="middle" s={13} c={C.ink2} mono>{s}</T>
                <T x={130 + i * 190} y={174} a="middle" s={30} c={c} w={800} mono>{v}</T>
              </g>
            ))}
            <rect x={140} y={220} width={360} height={44} rx={8} fill={C.bg} stroke={C.accent} />
            <T x={320} y={248} a="middle" s={14} c={C.ink} mono>chmod 750 relatorio.sh</T>
            <T x={320} y={294} a="middle" s={11}>r = 4 · w = 2 · x = 1. Some os valores de cada grupo.</T>
          </g>
        ),
        spots: [
          { x: 130, y: 210, t: '7 = rwx', d: '4 (r) + 2 (w) + 1 (x).' },
          { x: 320, y: 210, t: '5 = r-x', d: '4 (r) + 1 (x): ler e executar.' },
          { x: 510, y: 210, t: '0 = ---', d: 'Nenhuma permissão. Cuidado com 777: qualquer usuário poderia alterar o arquivo.' },
        ],
      },
    ]} />
  )
}

export const T03_FIGURES: Record<T03FigureName, (p: P) => ReactNode> = {
  'camadas-so': CamadasSo,
  'linha-windows': LinhaWindows,
  'particoes-gpt': ParticoesGpt,
  'gerenciamento-computador': GerenciamentoComputador,
  'arvore-registro': ArvoreRegistro,
  'inicializacao-windows': InicializacaoWindows,
  'uac-prompts': UacPrompts,
  'permissoes-efetivas': PermissoesEfetivas,
  'winre-menu': WinreMenu,
  'pipeline-powershell': PipelinePowershell,
  'arvore-linux': ArvoreLinux,
  'permissoes-linux': PermissoesLinux,
}

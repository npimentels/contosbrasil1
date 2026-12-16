// Figuras da Trilha 01 — Fundamentos.
import type { ReactNode } from 'react'
import { Arrow, C, Fig, grid, Packet, T } from './kit'

// ------------------------------------------------------------ gerações
export function GeracoesComputador({ caption }: { caption?: string }) {
  const panel = (x: number, title: string, when: string) => (
    <g>
      <rect x={x} y={20} width={145} height={300} rx={10} fill={C.bg} stroke={C.line} />
      <T x={x + 72} y={268} a="middle" c={C.ink} w={600} s={13}>{title}</T>
      <T x={x + 72} y={288} a="middle" s={11.5}>{when}</T>
    </g>
  )
  return (
    <Fig title="Da válvula ao microprocessador" vb="0 0 640 340" animated caption={caption} views={[{
      id: 'g', label: 'Gerações',
      body: (
        <g>
          {panel(10, 'Válvula', 'anos 1940')}
          {panel(170, 'Transistor', '1947')}
          {panel(330, 'Circuito integrado', '1958–1959')}
          {panel(490, 'Microprocessador', '1971')}
          {/* válvula */}
          <path d="M55 210 V110 a27 27 0 0 1 54 0 V210 Z" fill="#1d2a33" stroke={C.metal} strokeWidth={1.5} opacity={0.9} />
          <rect x={64} y={150} width={36} height={48} fill={C.chip2} stroke={C.metal} />
          <path d="M70 175 q6 -14 12 0 q6 14 12 0" stroke="#ff9b4a" strokeWidth={3} fill="none" className="fig-blink" />
          <rect x={50} y={210} width={64} height={18} rx={3} fill={C.plastic2} />
          {grid(4, 1, (c) => <rect x={60 + c * 13} y={228} width={4} height={18} fill={C.metal} />)}
          {/* transistor TO-92 */}
          <path d="M220 130 h44 v52 h-44 Z" fill={C.chip} stroke={C.metal} />
          <path d="M220 130 a22 14 0 0 1 44 0" fill={C.chip} stroke={C.metal} />
          <T x={242} y={162} a="middle" s={9} c={C.ink3} mono>BC548</T>
          {grid(3, 1, (c) => <rect x={227 + c * 14} y={182} width={3} height={62} fill={C.metal} />)}
          {/* CI DIP */}
          <rect x={360} y={110} width={84} height={110} rx={4} fill={C.chip} stroke={C.metal} />
          <circle cx={402} cy={120} r={5} fill={C.chip2} />
          {grid(1, 7, (_, r) => <><rect x={348} y={120 + r * 14} width={12} height={5} fill={C.metal} /><rect x={444} y={120 + r * 14} width={12} height={5} fill={C.metal} /></>)}
          {/* microprocessador */}
          <rect x={517} y={105} width={92} height={92} rx={4} fill={C.pcb} stroke={C.trace} />
          <rect x={538} y={126} width={50} height={50} fill={C.chip2} stroke={C.metal} />
          {grid(6, 6, (c, r) => <rect x={543 + c * 7.6} y={131 + r * 7.6} width={5} height={5} fill={r % 2 ? '#3b4654' : '#30404c'} />)}
          {grid(10, 1, (c) => <><rect x={522 + c * 9} y={199} width={3} height={8} fill={C.gold} /><rect x={522 + c * 9} y={95} width={3} height={8} fill={C.gold} /></>)}
        </g>
      ),
      spots: [
        { x: 82, y: 80, t: 'Válvula termiônica', d: 'Funcionava como chave eletrônica aquecendo um filamento. Computadores como o ENIAC usavam milhares delas: ocupavam salas, consumiam muita energia e queimavam com frequência.' },
        { x: 242, y: 100, t: 'Transistor', d: 'Inventado em 1947 nos Laboratórios Bell. Faz a mesma função da válvula, em estado sólido: menor, mais confiável e com consumo muito menor.' },
        { x: 402, y: 85, t: 'Circuito integrado', d: 'Vários transistores e componentes no mesmo pedaço de silício (Jack Kilby, 1958; Robert Noyce, 1959). Abriu caminho para a miniaturização.' },
        { x: 563, y: 75, t: 'Microprocessador', d: 'Uma CPU inteira em um único chip. O Intel 4004 (1971) tinha cerca de 2.300 transistores; processadores atuais têm bilhões.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ texto em bits
export function TextoEmBits({ caption }: { caption?: string }) {
  const rows: [string, number, string, string][] = [['O', 79, '0x4F', '01001111'], ['i', 105, '0x69', '01101001']]
  return (
    <Fig title="Como o texto vira bits" vb="0 0 640 300" animated caption={caption} views={[{
      id: 't', label: 'Texto “Oi”',
      note: 'Códigos Unicode/ASCII. Em UTF-8, letras sem acento ocupam 1 byte; letras acentuadas como “ç” ocupam 2 bytes.',
      body: (
        <g>
          <T x={40} y={40} s={11}>CARACTERE</T><T x={125} y={40} s={11}>DECIMAL</T><T x={195} y={40} s={11}>HEXA</T><T x={270} y={40} s={11}>BITS (1 BYTE)</T>
          {rows.map(([ch, dec, hex, bits], ri) => {
            const y = 70 + ri * 110
            return (
              <g key={ch}>
                <rect x={30} y={y} width={60} height={60} rx={8} fill={C.chip2} stroke={C.line} />
                <T x={60} y={y + 42} a="middle" s={34} c={C.ink} w={600}>{ch}</T>
                <T x={140} y={y + 38} a="middle" s={18} c={C.ink} mono>{dec}</T>
                <T x={215} y={y + 38} a="middle" s={16} c={C.ink2} mono>{hex}</T>
                {bits.split('').map((b, i) => (
                  <g key={i}>
                    <rect x={270 + i * 42} y={y + 8} width={36} height={44} rx={6} fill={b === '1' ? '#0f2a20' : C.bg} stroke={b === '1' ? C.accent2 : C.line} />
                    <T x={288 + i * 42} y={y + 37} a="middle" s={18} c={b === '1' ? C.accent : C.ink3} mono>{b}</T>
                    <T x={288 + i * 42} y={y + 66} a="middle" s={9.5} c={C.ink3}>{2 ** (7 - i)}</T>
                  </g>
                ))}
                <rect x={268} y={y + 6} width={40} height={48} rx={7} fill="none" stroke={C.blue} strokeWidth={2}>
                  <animate attributeName="x" values={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 268 + i * 42).join(';')} dur="4s" begin={`${ri * 0.5}s`} repeatCount="indefinite" calcMode="discrete" />
                </rect>
              </g>
            )
          })}
        </g>
      ),
      spots: [
        { x: 60, y: 60, t: 'Caractere', d: 'Cada caractere tem um número no padrão Unicode (as primeiras 128 posições coincidem com o ASCII). “O” é 79 e “i” é 105.' },
        { x: 140, y: 140, t: 'Decimal e hexadecimal', d: 'O mesmo número escrito em bases diferentes: 79 = 0x4F. Hexadecimal é comum em códigos de erro e endereços.' },
        { x: 600, y: 60, t: 'Um byte', d: 'Oito bits. Cada posição vale uma potência de 2 (128, 64, …, 1). Somando as posições com 1: 64 + 8 + 4 + 2 + 1 = 79.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ rótulo × Windows
export function RotuloVsWindows({ caption }: { caption?: string }) {
  return (
    <Fig title="Por que 1 TB aparece como 931 GB" vb="0 0 640 300" caption={caption} views={[{
      id: 'r', label: 'Rótulo × Windows',
      body: (
        <g>
          <rect x={30} y={70} width={150} height={190} rx={10} fill={C.plastic} stroke={C.metal} />
          <rect x={45} y={90} width={120} height={90} rx={6} fill={C.metal2} />
          <T x={105} y={125} a="middle" s={13} c="#1a1e24" w={700}>SSD SATA</T>
          <T x={105} y={155} a="middle" s={24} c="#1a1e24" w={800}>1 TB</T>
          <T x={105} y={200} a="middle" s={10.5} c={C.ink2}>1 TB = 10¹² bytes</T>
          <T x={105} y={216} a="middle" s={10.5} c={C.ink2}>(unidade decimal, SI)</T>
          <Arrow x1={195} y1={160} x2={295} y2={160} flow />
          <T x={245} y={140} a="middle" s={10.5}>÷ 1.073.741.824</T>
          <T x={245} y={185} a="middle" s={10.5}>(bytes em 1 GiB)</T>
          <rect x={310} y={60} width={300} height={200} rx={8} fill={C.screen} stroke={C.line} />
          <rect x={310} y={60} width={300} height={26} rx={8} fill={C.chip2} />
          <T x={322} y={78} s={11.5} c={C.ink}>Este Computador</T>
          <rect x={330} y={110} width={38} height={30} rx={4} fill={C.plastic2} stroke={C.metal} />
          <T x={380} y={122} s={12.5} c={C.ink}>Disco Local (C:)</T>
          <rect x={380} y={130} width={210} height={12} rx={3} fill={C.chip2} />
          <rect x={380} y={130} width={88} height={12} rx={3} fill={C.blue} />
          <T x={380} y={160} s={11.5}>812 GB livres de 931 GB</T>
          <T x={330} y={200} s={11} c={C.ink3}>10¹² ÷ 2³⁰ ≈ 931,3</T>
          <T x={330} y={218} s={11} c={C.ink3}>O Windows calcula em GiB, mas escreve “GB”.</T>
        </g>
      ),
      spots: [
        { x: 105, y: 80, t: 'Rótulo do fabricante', d: 'Fabricantes de discos usam unidades decimais: 1 TB = 1.000.000.000.000 bytes.' },
        { x: 245, y: 115, t: 'Conversão', d: 'Dividir pelos bytes de 1 GiB (2³⁰ = 1.073.741.824) dá cerca de 931,3. Nenhum espaço sumiu.' },
        { x: 595, y: 110, t: 'Explorador de Arquivos', d: 'Mostra o valor em base binária com o rótulo “GB”. Ao atender “meu disco veio menor”, explique a diferença de unidade.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ fluxo de dados
export function FluxoDados({ caption }: { caption?: string }) {
  const box = (x: number, y: number, w: number, h: number, t: string, sub: string, col: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={C.bg} stroke={col} strokeWidth={1.5} />
      <T x={x + w / 2} y={y + h / 2 - 2} a="middle" s={14} c={C.ink} w={600}>{t}</T>
      <T x={x + w / 2} y={y + h / 2 + 16} a="middle" s={10.5}>{sub}</T>
    </g>
  )
  return (
    <Fig title="O caminho dos dados" vb="0 0 640 340" animated caption={caption} views={[{
      id: 'f', label: 'Abrindo um programa',
      body: (
        <g>
          <path id="p1" d="M120 270 H250" stroke={C.line} strokeWidth={3} />
          <path d="M320 230 V150" stroke={C.line} strokeWidth={3} />
          <path d="M405 100 H500" stroke={C.line} strokeWidth={3} />
          <path d="M120 60 H250" stroke={C.line} strokeWidth={3} />
          {box(20, 230, 100, 80, 'SSD', 'armazenamento', C.metal)}
          {box(250, 230, 140, 80, 'RAM', 'memória principal', C.accent2)}
          {box(235, 50, 170, 100, 'CPU', 'busca · decodifica · executa', C.blue)}
          {box(500, 60, 120, 80, 'Monitor', 'via GPU', C.warn)}
          {box(20, 20, 100, 80, 'Teclado', 'entrada', C.metal)}
          <Packet path="M120 270 H250" dur={2.2} c={C.metal2} />
          <Packet path="M300 230 V150" dur={1.6} begin={0.4} c={C.accent} />
          <Packet path="M340 150 V230" dur={1.6} begin={1.2} c={C.blue} />
          <Packet path="M405 100 H500" dur={1.8} begin={0.8} c={C.warn} />
          <Packet path="M120 60 H250" dur={2} begin={0.2} c={C.metal2} />
          <T x={130} y={292} s={10.5}>1. programa carregado</T>
          <T x={404} y={195} s={10.5}>2. instruções e dados</T>
          <T x={404} y={210} s={10.5}>   vão e voltam</T>
          <T x={398} y={125} s={10.5}>3. resultado exibido</T>
        </g>
      ),
      spots: [
        { x: 70, y: 220, t: 'Armazenamento', d: 'Guarda programas e arquivos mesmo desligado. Ao abrir um programa, ele é copiado do SSD para a RAM.' },
        { x: 390, y: 240, t: 'Memória RAM', d: 'Volátil e muito mais rápida que o SSD. Pouca RAM obriga o sistema a usar o disco como extensão (paginação), o que deixa tudo lento.' },
        { x: 405, y: 60, t: 'Processador', d: 'Busca instruções na RAM, decodifica e executa (ciclo de Von Neumann), usando a cache interna para evitar esperar a RAM.' },
        { x: 70, y: 20, t: 'Entrada e saída', d: 'Teclado e mouse entram; GPU e monitor exibem o resultado. Todo atendimento de “está lento” passa por entender esse caminho.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ hierarquia de memória
export function HierarquiaMemoria({ caption }: { caption?: string }) {
  const lv: [string, string, string][] = [
    ['Registradores', 'dentro do núcleo', C.accent],
    ['Cache L1 · L2 · L3', 'SRAM no chip', '#5fd4a8'],
    ['RAM (DRAM)', 'dezenas de nanossegundos', C.blue],
    ['SSD NVMe / SATA', 'dezenas de microssegundos', '#a99cf0'],
    ['HD mecânico', 'milissegundos', C.warn],
  ]
  return (
    <Fig title="Hierarquia de memória" vb="0 0 640 340" caption={caption} views={[{
      id: 'h', label: 'Pirâmide',
      note: 'Ordens de grandeza aproximadas de tempo de acesso; variam por geração e modelo.',
      body: (
        <g>
          {lv.map(([n, sub, col], i) => {
            const top = 30 + i * 58
            const half1 = 40 + i * 50, half2 = 40 + (i + 1) * 50
            return (
              <g key={n}>
                <path d={`M${320 - half1} ${top} H${320 + half1} L${320 + half2} ${top + 52} H${320 - half2} Z`} fill={col} opacity={0.22} stroke={col} />
                <T x={320} y={top + 25} a="middle" s={13} c={C.ink} w={600}>{n}</T>
                <T x={320} y={top + 42} a="middle" s={10.5}>{sub}</T>
              </g>
            )
          })}
          <Arrow x1={40} y1={310} x2={40} y2={40} c={C.accent} />
          <T x={52} y={60} s={10.5} c={C.accent}>mais rápida</T>
          <T x={52} y={75} s={10.5} c={C.accent}>menor e mais cara/GB</T>
          <Arrow x1={600} y1={40} x2={600} y2={310} c={C.warn} />
          <T x={590} y={290} a="end" s={10.5} c={C.warn}>maior e mais barata/GB</T>
        </g>
      ),
      spots: [
        { x: 410, y: 50, t: 'Registradores e cache', d: 'Ficam dentro do processador. A cache guarda o que a CPU acabou de usar ou deve usar em seguida, evitando esperar a RAM.' },
        { x: 470, y: 165, t: 'RAM', d: 'Memória de trabalho. Volátil: perde tudo ao desligar. É o que o Gerenciador de Tarefas mostra em “Memória”.' },
        { x: 320, y: 328, t: 'Armazenamento', d: 'Permanente. Trocar HD por SSD é o upgrade de maior impacto em máquinas antigas porque reduz o tempo de acesso em várias ordens de grandeza.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ tela de firmware
export function TelaFirmware({ caption }: { caption?: string }) {
  const rows: [string, string, string?][] = [
    ['Boot Mode', 'UEFI'], ['CSM (Compatibility Support Module)', 'Disabled'], ['Secure Boot', 'Enabled', C.accent],
    ['Boot Option #1', 'Windows Boot Manager (NVMe SSD)', C.ink], ['Boot Option #2', 'UEFI: USB Flash Drive'], ['Boot Option #3', 'UEFI: Network (PXE IPv4)'],
  ]
  return (
    <Fig title="Tela de configuração do firmware (UEFI)" vb="0 0 640 360" caption={caption} views={[{
      id: 'u', label: 'Aba Boot',
      note: 'Tela genérica para estudo. Nomes de abas, opções e teclas variam por fabricante (consulte o manual da placa ou do notebook).',
      body: (
        <g>
          <rect x={10} y={10} width={620} height={340} rx={8} fill="#0a1830" stroke="#25406b" />
          <rect x={10} y={10} width={620} height={34} rx={8} fill="#12284d" />
          {['Main', 'Advanced', 'Boot', 'Security', 'Exit'].map((t, i) => (
            <g key={t}>
              {t === 'Boot' && <rect x={24 + i * 90} y={16} width={80} height={24} rx={4} fill="#2b5aa8" />}
              <T x={64 + i * 90} y={33} a="middle" s={12.5} c={t === 'Boot' ? '#fff' : '#9db5dc'} w={600}>{t}</T>
            </g>
          ))}
          {rows.map(([k, v, col], i) => (
            <g key={k}>
              <T x={34} y={82 + i * 34} s={12.5} c="#c4d3ea">{k}</T>
              <T x={330} y={82 + i * 34} s={12.5} c={col ?? '#e8eefa'} w={col ? 700 : 400}>[{v}]</T>
            </g>
          ))}
          <rect x={20} y={300} width={600} height={1} fill="#25406b" />
          <T x={34} y={328} s={11.5} c="#9db5dc" mono>↑↓ Selecionar   +/- Mudar ordem   F10 Salvar e sair   Esc Sair</T>
        </g>
      ),
      spots: [
        { x: 296, y: 28, t: 'Aba Boot', d: 'Onde ficam modo de boot e ordem de inicialização. Entre no firmware pela tecla indicada na tela de abertura (Del, F2, F10, F12…) ou por Configurações > Recuperação > Inicialização avançada.' },
        { x: 300, y: 112, t: 'CSM', d: 'Modo de compatibilidade com BIOS legada. Com Windows 11 em GPT, fica desativado. Ligá-lo pode impedir o boot e desativa o Secure Boot.' },
        { x: 300, y: 146, t: 'Secure Boot', d: 'Só deixa carregar carregadores de boot assinados. Alterar essa opção pode disparar a recuperação do BitLocker: tenha a chave antes.' },
        { x: 600, y: 180, t: 'Ordem de boot', d: 'O primeiro item válido é usado. Para instalar pelo pendrive, use o menu de boot de uso único em vez de mudar a ordem permanente.' },
        { x: 600, y: 324, t: 'Salvar e sair', d: 'Nada é aplicado até salvar. Anote o que alterou no chamado.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ conectores externos
const PORTS: { n: string; d: string; draw: (x: number, y: number) => ReactNode }[] = [
  { n: 'USB-A', d: 'Retangular, encaixa em um só sentido. A cor azul é comum em portas USB 5 Gbps, mas não é obrigatória: confira a especificação.', draw: (x, y) => <g><rect x={x - 32} y={y - 12} width={64} height={24} rx={2} fill={C.chip} stroke={C.metal} strokeWidth={2} /><rect x={x - 26} y={y - 6} width={52} height={7} fill="#2f6fd6" /></g> },
  { n: 'USB-C', d: 'Reversível. O formato não diz a capacidade: pode levar USB 2.0, 10/20 Gbps, USB4/Thunderbolt, vídeo (DisplayPort Alt Mode) e energia (Power Delivery).', draw: (x, y) => <g><rect x={x - 22} y={y - 8} width={44} height={16} rx={8} fill={C.chip} stroke={C.metal} strokeWidth={2} /><rect x={x - 13} y={y - 2.5} width={26} height={5} rx={2.5} fill={C.metal2} /></g> },
  { n: 'HDMI', d: 'Vídeo e áudio digitais. Cantos inferiores chanfrados. Monitores, TVs e projetores.', draw: (x, y) => <g><path d={`M${x - 34} ${y - 11} H${x + 34} V${y + 3} L${x + 27} ${y + 11} H${x - 27} L${x - 34} ${y + 3} Z`} fill={C.chip} stroke={C.metal} strokeWidth={2} /><rect x={x - 24} y={y - 4} width={48} height={5} fill={C.gold} /></g> },
  { n: 'DisplayPort', d: 'Vídeo e áudio digitais. Só um canto chanfrado. Comum em monitores corporativos e placas de vídeo; permite encadear monitores (MST).', draw: (x, y) => <g><path d={`M${x - 30} ${y - 11} H${x + 30} V${y + 11} H${x - 22} L${x - 30} ${y + 3} Z`} fill={C.chip} stroke={C.metal} strokeWidth={2} /><rect x={x - 20} y={y - 3} width={42} height={5} fill={C.gold} /></g> },
  { n: 'VGA (legado)', d: 'Vídeo analógico, conector D-sub de 15 pinos em 3 fileiras, com parafusos. Sem áudio. De HDMI/DP para VGA é preciso adaptador ativo.', draw: (x, y) => <g><circle cx={x - 46} cy={y} r={5} fill={C.metal} /><circle cx={x + 46} cy={y} r={5} fill={C.metal} /><path d={`M${x - 34} ${y - 14} H${x + 34} L${x + 28} ${y + 14} H${x - 28} Z`} fill="#2a4fa0" stroke={C.metal} strokeWidth={2} />{[5, 5, 5].map((n, r) => grid(n, 1, (c) => <circle cx={x - 20 + c * 10 + (r === 1 ? -5 : 0)} cy={y - 7 + r * 7} r={2} fill="#0a0f1a" />))}</g> },
  { n: 'DVI-D (legado)', d: 'Vídeo digital, sem áudio. Grade de pinos e uma lâmina lateral. Ainda aparece em monitores e placas antigas.', draw: (x, y) => <g><rect x={x - 40} y={y - 14} width={80} height={28} rx={3} fill="#e8e8e8" stroke={C.metal} strokeWidth={2} />{grid(8, 3, (c, r) => <rect x={x - 32 + c * 6.5} y={y - 9 + r * 7} width={3.5} height={4} fill="#333" />)}<rect x={x + 22} y={y - 1.5} width={12} height={3} fill="#333" /></g> },
  { n: 'RJ-45 (rede)', d: 'Ethernet. Oito contatos e trava na parte de baixo. LEDs indicam link e atividade: LED apagado sugere cabo, ponto ou porta do switch.', draw: (x, y) => <g><path d={`M${x - 22} ${y - 18} H${x + 22} V${y + 10} H${x + 9} V${y + 18} H${x - 9} V${y + 10} H${x - 22} Z`} fill={C.chip} stroke={C.metal} strokeWidth={2} />{grid(8, 1, (c) => <rect x={x - 16 + c * 4.2} y={y - 16} width={2} height={8} fill={C.gold} />)}<rect x={x - 22} y={y - 26} width={8} height={5} fill={C.accent} className="fig-blink" /><rect x={x + 14} y={y - 26} width={8} height={5} fill={C.warn} /></g> },
  { n: 'Áudio P2 3,5 mm', d: 'Analógico. Em desktops, verde = saída de fone/caixa, rosa = microfone, azul = entrada de linha. Notebooks costumam ter uma porta combinada.', draw: (x, y) => <g><circle cx={x - 22} cy={y} r={12} fill="#6bbf59" stroke={C.metal} /><circle cx={x - 22} cy={y} r={4} fill="#111" /><circle cx={x + 22} cy={y} r={12} fill="#e78ab1" stroke={C.metal} /><circle cx={x + 22} cy={y} r={4} fill="#111" /></g> },
]

export function ConectoresExternos({ caption }: { caption?: string }) {
  return (
    <Fig title="Portas externas mais comuns" vb="0 0 640 300" caption={caption} views={[{
      id: 'c', label: 'Portas',
      note: 'Desenhos esquemáticos, fora de escala entre si.',
      body: (
        <g>
          <rect x={5} y={5} width={630} height={290} rx={10} fill="#141a21" stroke={C.line} />
          {PORTS.map((p, i) => {
            const cx = 85 + (i % 4) * 157, cy = 85 + Math.floor(i / 4) * 140
            return <g key={p.n}>{p.draw(cx, cy)}<T x={cx} y={cy + 48} a="middle" s={12} c={C.ink}>{p.n}</T></g>
          })}
        </g>
      ),
      spots: PORTS.map((p, i) => ({ x: 85 + (i % 4) * 157 + 55, y: 85 + Math.floor(i / 4) * 140 - 32, t: p.n, d: p.d })),
    }]} />
  )
}

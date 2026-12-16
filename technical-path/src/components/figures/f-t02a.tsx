// Figuras da Trilha 02 — processador, memória, armazenamento e placa-mãe.
import type { ReactNode } from 'react'
import { C, Fig, grid, T } from './kit'

// ------------------------------------------------------------ processador
export function CpuAnatomia({ caption }: { caption?: string }) {
  const sub = (body: ReactNode) => (
    <g>
      <rect x={200} y={50} width={240} height={240} rx={8} fill={C.pcb} stroke={C.trace} strokeWidth={2} />
      <rect x={196} y={110} width={8} height={26} fill={C.bg} /><rect x={436} y={110} width={8} height={26} fill={C.bg} />
      {body}
    </g>
  )
  return (
    <Fig title="Anatomia de um processador" vb="0 0 640 340" caption={caption} views={[
      {
        id: 'top', label: 'Vista superior',
        note: 'Marcações fictícias. Desenho esquemático baseado no formato de processadores de desktop atuais.',
        body: sub(
          <g>
            <rect x={225} y={75} width={190} height={190} rx={10} fill={C.metal} stroke={C.metal2} strokeWidth={2} />
            <rect x={232} y={82} width={176} height={176} rx={8} fill="url(#ihs)" />
            <defs><linearGradient id="ihs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9d1d9" /><stop offset="1" stopColor="#8f98a3" /></linearGradient></defs>
            <T x={320} y={150} a="middle" s={14} c="#1a1e24" w={800}>FABRICANTE</T>
            <T x={320} y={172} a="middle" s={13} c="#1a1e24" w={700} mono>MODELO-1234</T>
            <T x={320} y={192} a="middle" s={10.5} c="#2b313a" mono>LOTE X000A000</T>
            <path d="M206 284 l16 0 l-16 -16 Z" fill={C.gold} />
          </g>,
        ),
        spots: [
          { x: 320, y: 105, t: 'Dissipador integrado (IHS)', d: 'Tampa metálica que protege o chip e espalha o calor até o cooler. É nela que se aplica a pasta térmica.' },
          { x: 380, y: 170, t: 'Marcação', d: 'Modelo e lote gravados no IHS. Ajudam a confirmar o processador sem ligar o computador (compare com o inventário).' },
          { x: 214, y: 300, t: 'Indicador de orientação', d: 'Triângulo dourado num canto. Deve coincidir com a marca no soquete: o processador só entra em uma posição e nunca deve ser forçado.' },
          { x: 450, y: 123, t: 'Entalhes de alinhamento', d: 'Recortes nas laterais que encaixam em guias do soquete (presentes em processadores LGA).' },
        ],
      },
      {
        id: 'lga', label: 'Por baixo: LGA',
        body: sub(
          <g>
            {grid(20, 20, (c, r) => (c > 6 && c < 13 && r > 6 && r < 13) ? null : <circle cx={219 + c * 10.6} cy={69 + r * 10.6} r={3.2} fill={C.gold} />)}
            {grid(4, 3, (c, r) => <rect x={296 + c * 13} y={146 + r * 16} width={8} height={5} fill="#9a6a3a" stroke="#5a3a1a" strokeWidth={0.5} />)}
            <path d="M206 284 l16 0 l-16 -16 Z" fill={C.gold} />
          </g>,
        ),
        spots: [
          { x: 225, y: 75, t: 'Contatos planos', d: 'Em LGA (Land Grid Array) o processador tem apenas contatos dourados. Os pinos ficam no soquete da placa-mãe: é lá que um dano costuma acontecer.' },
          { x: 320, y: 170, t: 'Capacitores', d: 'Pequenos componentes que estabilizam a alimentação. Não devem ser tocados nem raspados.' },
        ],
        note: 'Intel LGA1700/LGA1851 e AMD AM5 usam LGA.',
      },
      {
        id: 'pga', label: 'Por baixo: PGA',
        body: sub(
          <g>
            {grid(20, 20, (c, r) => (c > 6 && c < 13 && r > 6 && r < 13) ? null : <g><circle cx={219 + c * 10.6} cy={69 + r * 10.6} r={2.6} fill={C.metal2} /><circle cx={218.2 + c * 10.6} cy={68.2 + r * 10.6} r={1} fill="#fff" /></g>)}
            <path d="M206 284 l16 0 l-16 -16 Z" fill={C.gold} />
          </g>,
        ),
        spots: [{ x: 320, y: 170, t: 'Pinos no processador', d: 'Em PGA (Pin Grid Array) os pinos ficam no processador e o soquete tem furos (AMD AM4). Pino entortado impede o encaixe ou causa falhas: guarde o processador em embalagem própria.' }],
      },
      {
        id: 'corte', label: 'Em corte',
        note: 'Camadas fora de escala, para mostrar a ordem.',
        body: (
          <g>
            <rect x={140} y={40} width={360} height={60} fill={C.copper} /><T x={320} y={76} a="middle" s={12.5} c="#1a1e24" w={700}>Base do cooler</T>
            <rect x={200} y={100} width={240} height={8} fill="#b9bec4" />
            <rect x={200} y={108} width={240} height={40} fill={C.metal} /><T x={320} y={133} a="middle" s={12} c="#1a1e24" w={700}>IHS</T>
            <rect x={270} y={148} width={100} height={6} fill="#d0c08a" />
            <rect x={270} y={154} width={100} height={24} fill={C.chip} /><T x={320} y={171} a="middle" s={11} c={C.ink}>Chip (die)</T>
            <rect x={200} y={178} width={240} height={28} fill={C.pcb} /><T x={320} y={197} a="middle" s={11} c={C.ink}>Substrato</T>
            {grid(22, 1, (c) => <rect x={206 + c * 10.6} y={206} width={6} height={6} fill={C.gold} />)}
            <rect x={180} y={212} width={280} height={44} fill={C.plastic} /><T x={320} y={240} a="middle" s={11.5} c={C.ink2}>Soquete da placa-mãe</T>
          </g>
        ),
        spots: [
          { x: 515, y: 70, t: 'Cooler', d: 'Retira o calor. Sem contato firme e uniforme, a CPU atinge o limite de temperatura e reduz o clock (thermal throttling).' },
          { x: 455, y: 104, t: 'Pasta térmica', d: 'Camada fina entre IHS e cooler que preenche microirregularidades. Seca com os anos e deve ser trocada na manutenção.' },
          { x: 385, y: 166, t: 'Die', d: 'O silício com os núcleos, a cache e os controladores. Ligado ao IHS por um material térmico interno.' },
          { x: 475, y: 234, t: 'Soquete', d: 'Fixa o processador com uma alavanca ou moldura de retenção e liga cada contato à placa.' },
        ],
      },
    ]} />
  )
}

export function CpuDie({ caption }: { caption?: string }) {
  const block = (x: number, y: number, w: number, h: number, t: string, col: string, blink?: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={col} opacity={0.2} stroke={col} />
      {blink !== undefined && <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={3} fill={col} opacity={0.35} className="fig-blink" style={{ animationDelay: `${blink}s` }} />}
      <T x={x + w / 2} y={y + h / 2 + 4} a="middle" s={11} c={C.ink} w={600}>{t}</T>
    </g>
  )
  return (
    <Fig title="O que há dentro do chip" vb="0 0 640 330" animated caption={caption} views={[{
      id: 'd', label: 'Esquema do chip',
      note: 'Esquema genérico de um processador híbrido. O arranjo real varia por modelo; muitos processadores atuais são formados por vários chips (chiplets).',
      body: (
        <g>
          <rect x={20} y={20} width={600} height={290} rx={10} fill={C.chip} stroke={C.metal} />
          {[0, 1, 2, 3, 4, 5].map((i) => block(36 + i * 72, 36, 64, 92, `P-core ${i + 1}`, C.blue, i * 0.27))}
          {[0, 1].map((k) => <g key={k}>{block(36 + k * 150, 140, 140, 70, '', '#a99cf0')}{[0, 1, 2, 3].map((i) => <rect key={i} x={44 + k * 150 + i * 33} y={150} width={27} height={50} rx={3} fill="#a99cf0" opacity={0.45} className="fig-blink" style={{ animationDelay: `${0.2 + i * 0.3 + k * 0.5}s` }} />)}<T x={106 + k * 150} y={225} a="middle" s={10.5}>Cluster de E-cores</T></g>)}
          {block(340, 140, 130, 70, 'Cache L3', C.accent)}
          {block(478, 36, 128, 174, 'GPU integrada', C.warn)}
          {block(36, 240, 250, 56, 'Controlador de memória (DDR)', '#5fd4a8')}
          {block(296, 240, 310, 56, 'PCI Express · E/S · link com o chipset', C.metal)}
        </g>
      ),
      spots: [
        { x: 60, y: 30, t: 'Núcleos de desempenho', d: 'P-cores executam tarefas pesadas e de primeiro plano, com clock mais alto. Com Hyper-Threading, cada um atende duas threads.' },
        { x: 106, y: 148, t: 'Núcleos de eficiência', d: 'E-cores atendem tarefas em segundo plano com menos energia. O sistema operacional distribui o trabalho entre os tipos de núcleo.' },
        { x: 405, y: 148, t: 'Cache L3', d: 'Memória rápida compartilhada pelos núcleos. Reduz as idas à RAM.' },
        { x: 542, y: 46, t: 'GPU integrada', d: 'Gera a imagem sem placa de vídeo dedicada. Ausente em modelos como os de sufixo F.' },
        { x: 160, y: 250, t: 'Controlador de memória', d: 'Fica no processador: por isso a CPU define o tipo de memória suportado (DDR4 ou DDR5).' },
        { x: 450, y: 250, t: 'PCIe e E/S', d: 'Pistas para a placa de vídeo e SSDs NVMe, e o link com o chipset da placa-mãe.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ memória
function Module({ x, y, len, notch, ddr5, label }: { x: number; y: number; len: number; notch: number; ddr5?: boolean; label: string }) {
  const h = 110, nx = x + len * notch
  const chips = Math.round(len / 70)
  return (
    <g>
      <path d={`M${x} ${y} H${x + len} V${y + h} H${nx + 5} V${y + h - 10} H${nx - 5} V${y + h} H${x} Z`} fill={C.pcb} stroke={C.trace} strokeWidth={1.5} />
      <rect x={x - 1} y={y + 40} width={8} height={16} fill={C.bg} /><rect x={x + len - 7} y={y + 40} width={8} height={16} fill={C.bg} />
      {grid(chips, 1, (c) => <rect x={x + 20 + c * ((len - 40) / chips)} y={y + 14} width={(len - 40) / chips - 14} height={48} rx={2} fill={C.chip} stroke="#3a424c" />)}
      {ddr5 && <rect x={x + len / 2 - 14} y={y + 66} width={28} height={14} rx={2} fill={C.chip2} stroke={C.warn} />}
      <rect x={x + 20} y={y + 70} width={70} height={10} fill={C.metal2} opacity={0.75} />
      {grid(Math.floor((len - 20) / 5), 1, (c) => (Math.abs(x + 10 + c * 5 - nx) < 7 ? null : <rect x={x + 10 + c * 5} y={y + h - 16} width={3} height={14} fill={C.gold} />))}
      <T x={x} y={y - 12} s={13} c={C.ink} w={600}>{label}</T>
    </g>
  )
}

export function ModulosMemoria({ caption }: { caption?: string }) {
  return (
    <Fig title="Módulos de memória" vb="0 0 640 260" caption={caption} views={[
      {
        id: 'ddr4', label: 'DIMM DDR4',
        note: 'Posição do chanfro ilustrativa: o importante é que ela muda entre gerações e impede encaixar o módulo errado.',
        body: <Module x={30} y={70} len={580} notch={0.43} label="DDR4 DIMM · 288 contatos · 1,2 V" />,
        spots: [
          { x: 279, y: 210, t: 'Chanfro (key)', d: 'Recorte que só coincide com o slot da mesma geração. Se não alinhar, o módulo é de outra geração: não force.' },
          { x: 120, y: 190, t: 'Contatos', d: 'Dourados. Não toque com os dedos; oxidação ou sujeira causam falhas intermitentes.' },
          { x: 300, y: 100, t: 'Chips de DRAM', d: 'Onde os dados ficam. Módulos podem ter chips em um ou nos dois lados.' },
          { x: 55, y: 145, t: 'Etiqueta', d: 'Traz capacidade, velocidade e o part number para comparar com a lista de módulos testados (QVL) da placa.' },
          { x: 20, y: 120, t: 'Entalhe da trava', d: 'As travas do slot prendem aqui. Módulo bem instalado tem as duas travas fechadas.' },
        ],
      },
      {
        id: 'ddr5', label: 'DIMM DDR5',
        note: 'Posição do chanfro ilustrativa.',
        body: <Module x={30} y={70} len={580} notch={0.49} ddr5 label="DDR5 DIMM · 288 contatos · 1,1 V" />,
        spots: [
          { x: 314, y: 210, t: 'Chanfro em outra posição', d: 'DDR5 tem o mesmo número de contatos que DDR4, mas o chanfro em outra posição. Um não encaixa no slot do outro.' },
          { x: 320, y: 128, t: 'PMIC', d: 'DDR5 traz o regulador de tensão (PMIC) no próprio módulo, em vez de na placa-mãe.' },
        ],
      },
      {
        id: 'so', label: 'SO-DIMM (notebook)',
        body: <Module x={170} y={70} len={300} notch={0.38} label="SO-DIMM · notebooks e mini PCs" />,
        spots: [{ x: 320, y: 100, t: 'Formato compacto', d: 'Usado em notebooks e mini PCs. Entra inclinado e é abaixado até as travas laterais prenderem. Muitos notebooks atuais têm memória soldada, sem slot.' }],
      },
    ]} />
  )
}

// ------------------------------------------------------------ armazenamento
export function HddPorDentro({ caption }: { caption?: string }) {
  return (
    <Fig title="HD mecânico por dentro" vb="0 0 640 340" animated caption={caption} views={[{
      id: 'h', label: 'Tampa aberta',
      note: 'Nunca abra um HD em uso: a poeira danifica os pratos. Ilustração para estudo.',
      body: (
        <g>
          <rect x={60} y={20} width={520} height={300} rx={16} fill="#8b939c" stroke={C.metal2} strokeWidth={2} />
          <circle cx={250} cy={170} r={132} fill="#20262d" />
          <g className="fig-spin-slow">
            <circle cx={250} cy={170} r={125} fill="url(#plat)" />
            {[0, 30, 60, 90, 120, 150].map((a) => <line key={a} x1={250} y1={170} x2={250 + 125 * Math.cos((a * Math.PI) / 180)} y2={170 + 125 * Math.sin((a * Math.PI) / 180)} stroke="#ffffff" strokeOpacity={0.06} strokeWidth={6} />)}
          </g>
          <defs><radialGradient id="plat"><stop offset="0" stopColor="#e3e7eb" /><stop offset="0.6" stopColor="#aab2ba" /><stop offset="1" stopColor="#d2d7dc" /></radialGradient></defs>
          <circle cx={250} cy={170} r={28} fill={C.metal} stroke="#6b737c" /><circle cx={250} cy={170} r={6} fill="#5b636c" />
          <g className="fig-swing" style={{ transformOrigin: '470px 250px', transformBox: 'view-box' }}>
            <path d="M470 250 L300 118 L294 126 L462 262 Z" fill={C.metal2} stroke="#6b737c" />
            <rect x={290} y={112} width={14} height={10} fill={C.chip} transform="rotate(38 297 117)" />
          </g>
          <circle cx={470} cy={250} r={22} fill={C.metal} stroke="#6b737c" /><circle cx={470} cy={250} r={6} fill="#5b636c" />
          <rect x={510} y={200} width={50} height={90} rx={4} fill="#3a2f2a" />
        </g>
      ),
      spots: [
        { x: 160, y: 80, t: 'Pratos', d: 'Discos magnéticos girando a 5.400 ou 7.200 rpm em computadores comuns. Quedas e pancadas com o disco girando podem riscar a superfície.' },
        { x: 300, y: 98, t: 'Cabeça de leitura', d: 'Flutua a uma distância mínima do prato. Contato físico destrói setores: daí os setores realocados no SMART.' },
        { x: 440, y: 200, t: 'Braço atuador', d: 'Move as cabeças até a trilha certa. Esse movimento é o que torna o acesso aleatório lento (milissegundos).' },
        { x: 250, y: 205, t: 'Eixo e motor', d: 'Mantém a rotação. Ruído de “tec-tec” ou zumbido diferente do normal é sinal de alerta: faça backup.' },
      ],
    }]} />
  )
}

function M2Stick({ x, y, len, label, keys }: { x: number; y: number; len: number; label: string; keys: number[] }) {
  const s = 4, h = 22 * s, L = len * s
  return (
    <g>
      <rect x={x} y={y} width={L} height={h} rx={3} fill={C.pcb} stroke={C.trace} strokeWidth={1.5} />
      <circle cx={x + L} cy={y + h / 2} r={9} fill={C.bg} stroke={C.trace} />
      {grid(Math.floor(h / 4.2) - 1, 1, (c) => (keys.some((k) => Math.abs(c * 4.2 + 4 - k) < 6) ? null : <rect x={x - 1} y={y + 3 + c * 4.2} width={10} height={2.6} fill={C.gold} />))}
      {keys.map((k) => <rect key={k} x={x - 2} y={y + k - 3} width={13} height={6} fill={C.bg} />)}
      {len >= 42 && <rect x={x + 26} y={y + 18} width={Math.min(70, L - 70)} height={h - 36} rx={2} fill={C.chip} />}
      {len >= 60 && <rect x={x + 110} y={y + 14} width={L - 140} height={h - 28} rx={2} fill={C.chip2} />}
      <T x={x + L + 20} y={y + h / 2 + 4} s={12.5} c={C.ink}>{label}</T>
    </g>
  )
}

export function FormatosSsd({ caption }: { caption?: string }) {
  return (
    <Fig title="Formatos de SSD e conectores" vb="0 0 640 340" caption={caption} views={[
      {
        id: 'm2', label: 'Tamanhos M.2',
        note: 'Na mesma escala: os dois primeiros números são a largura (22 mm) e os seguintes, o comprimento.',
        body: (
          <g>
            <M2Stick x={40} y={20} len={30} label="2230 · 22 × 30 mm" keys={[66]} />
            <M2Stick x={40} y={125} len={42} label="2242 · 22 × 42 mm" keys={[66]} />
            <M2Stick x={40} y={230} len={80} label="2280 · 22 × 80 mm" keys={[66]} />
          </g>
        ),
        spots: [
          { x: 30, y: 280, t: 'Conector de borda', d: 'Encaixa inclinado no slot M.2 e é abaixado até o parafuso ou trava.' },
          { x: 340, y: 246, t: 'Meia-lua do parafuso', d: 'Prende a ponta do SSD. A placa precisa ter o furo para o comprimento do SSD; 2280 é o mais comum em desktops.' },
          { x: 150, y: 14, t: '2230', d: 'Comum em notebooks finos e consoles portáteis. Confira o manual de serviço antes de comprar.' },
        ],
      },
      {
        id: 'keys', label: 'Key M × B+M',
        body: (
          <g>
            <M2Stick x={60} y={50} len={20} label="Key M: NVMe (PCIe x4)" keys={[66]} />
            <M2Stick x={60} y={190} len={20} label="Key B+M: comum em SSD M.2 SATA" keys={[22, 66]} />
          </g>
        ),
        spots: [
          { x: 45, y: 116, t: 'Recorte M', d: 'Um recorte. Típico de SSDs NVMe.' },
          { x: 45, y: 212, t: 'Recortes B e M', d: 'Dois recortes. Muitos SSDs M.2 SATA têm B+M. Encaixar não garante funcionar: o slot precisa suportar o protocolo (NVMe ou SATA).' },
        ],
      },
      {
        id: 'sata', label: 'SATA 2,5"',
        body: (
          <g>
            <rect x={60} y={40} width={300} height={210} rx={8} fill={C.plastic} stroke={C.metal} />
            <rect x={90} y={70} width={200} height={110} rx={4} fill={C.metal2} />
            <T x={190} y={130} a="middle" s={15} c="#1a1e24" w={700}>SSD SATA 2,5"</T>
            <rect x={360} y={70} width={14} height={50} fill={C.chip} stroke={C.metal} /><rect x={360} y={70} width={14} height={8} fill={C.chip} />
            <rect x={360} y={140} width={14} height={90} fill={C.chip} stroke={C.metal} />
            <path d="M374 95 C450 95 450 60 600 60" stroke="#c9372c" strokeWidth={8} fill="none" />
            <path d="M374 185 C450 185 470 230 600 230" stroke="#222" strokeWidth={10} fill="none" />
            <path d="M374 192 C450 192 470 240 600 240" stroke="#e3c34a" strokeWidth={3} fill="none" />
            <T x={490} y={50} s={11.5}>cabo de dados SATA</T>
            <T x={470} y={270} s={11.5}>cabo de energia (da fonte)</T>
          </g>
        ),
        spots: [
          { x: 390, y: 95, t: 'Dados (7 pinos)', d: 'Liga o disco à porta SATA da placa-mãe. Erros de CRC no SMART (atributo 199) costumam ser este cabo.' },
          { x: 390, y: 185, t: 'Energia (15 pinos)', d: 'Vem da fonte. Os dois conectores têm formato em L para encaixar num só sentido.' },
          { x: 190, y: 220, t: 'Formato 2,5"', d: 'Mesmo formato de HDs de notebook. Em desktops, pode precisar de adaptador para baia de 3,5".' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ placa-mãe
export function FormatosPlaca({ caption }: { caption?: string }) {
  return (
    <Fig title="Formatos de placa-mãe em escala" vb="0 0 640 340" caption={caption} views={[{
      id: 'f', label: 'ATX × micro-ATX × Mini-ITX',
      note: 'Escala 1 px = 1 mm. As placas compartilham o canto do painel traseiro e os furos principais.',
      body: (
        <g>
          <rect x={30} y={20} width={244} height={305} fill={C.blue} opacity={0.12} stroke={C.blue} strokeWidth={2} />
          <rect x={30} y={20} width={244} height={244} fill={C.accent} opacity={0.14} stroke={C.accent} strokeWidth={2} strokeDasharray="6 4" />
          <rect x={30} y={20} width={170} height={170} fill={C.warn} opacity={0.18} stroke={C.warn} strokeWidth={2} />
          <rect x={30} y={30} width={22} height={70} fill={C.metal} opacity={0.6} /><T x={58} y={60} s={10}>painel traseiro</T>
          <T x={300} y={60} s={14} c={C.blue} w={700}>ATX · 305 × 244 mm</T><T x={300} y={78} s={11}>até 7 slots de expansão; desktops em geral</T>
          <T x={300} y={130} s={14} c={C.accent} w={700}>micro-ATX · 244 × 244 mm</T><T x={300} y={148} s={11}>até 4 slots; estações corporativas</T>
          <T x={300} y={200} s={14} c={C.warn} w={700}>Mini-ITX · 170 × 170 mm</T><T x={300} y={218} s={11}>1 slot; mini PCs; geralmente 2 slots de RAM</T>
        </g>
      ),
      spots: [
        { x: 250, y: 300, t: 'ATX', d: 'A maior das três. Exige gabinete ATX (mid tower ou maior).' },
        { x: 250, y: 240, t: 'micro-ATX', d: 'Cabe em gabinetes micro-ATX e ATX. Formato muito comum em desktops corporativos.' },
        { x: 185, y: 175, t: 'Mini-ITX', d: 'Cabe em quase qualquer gabinete. Pouca expansão: confira antes de prometer upgrade.' },
      ],
    }]} />
  )
}

export function PainelFrontal({ caption }: { caption?: string }) {
  const pins: [string, string | null][] = [['HDD_LED+', 'PWR_LED+'], ['HDD_LED−', 'PWR_LED−'], ['RESET', 'PWR_SW'], ['RESET', 'PWR_SW'], ['(n.c.)', null]]
  return (
    <Fig title="Conector do painel frontal (F_PANEL)" vb="0 0 640 300" caption={caption} views={[{
      id: 'p', label: 'Pinos',
      note: 'Exemplo de pinagem comum. A ordem muda entre fabricantes: confira sempre a figura do manual da placa.',
      body: (
        <g>
          <rect x={220} y={40} width={200} height={240} rx={6} fill={C.pcb} stroke={C.trace} />
          {pins.map(([a, b], r) => (
            <g key={r}>
              <rect x={268} y={58 + r * 44} width={24} height={24} fill={C.chip} /><rect x={276} y={66 + r * 44} width={8} height={8} fill={C.gold} />
              {b !== null && <><rect x={348} y={58 + r * 44} width={24} height={24} fill={C.chip} /><rect x={356} y={66 + r * 44} width={8} height={8} fill={C.gold} /></>}
              <T x={255} y={75 + r * 44} a="end" s={12} c={a.includes('LED') ? C.warn : C.ink}>{a}</T>
              {b && <T x={385} y={75 + r * 44} s={12} c={b.includes('LED') ? C.accent : C.ink}>{b}</T>}
            </g>
          ))}
          <rect x={60} y={152} width={70} height={18} rx={3} fill={C.chip} /><T x={95} y={192} a="middle" s={11}>cabo POWER SW</T>
          <path d="M130 161 C200 161 200 157 268 160" stroke={C.ink3} strokeWidth={2} fill="none" />
        </g>
      ),
      spots: [
        { x: 462, y: 158, t: 'Botão de ligar (PWR_SW)', d: 'Dois pinos, sem polaridade. Em bancada, é aqui que se confirma se o defeito é o botão do gabinete.' },
        { x: 176, y: 140, t: 'Reset', d: 'Também sem polaridade. Muitos gabinetes atuais nem têm botão de reset.' },
        { x: 470, y: 70, t: 'LED de energia', d: 'LEDs têm polaridade (+ e −). Invertido, o LED não acende, mas nada queima.' },
        { x: 176, y: 70, t: 'LED do disco', d: 'Pisca com a atividade de armazenamento.' },
        { x: 360, y: 250, t: 'Posição sem pino', d: 'Funciona como guia de orientação do conector.' },
      ],
    }]} />
  )
}

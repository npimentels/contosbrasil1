// Figuras da Trilha 02 — fonte, vídeo, impressoras e manutenção.
import type { ReactNode } from 'react'
import { Arrow, C, Fig, grid, T } from './kit'

// ------------------------------------------------------------ fonte
function Housing({ x, y, cols, rows, label, sub, split, cell = 13 }: { x: number; y: number; cols: number; rows: number; label: string; sub: string; split?: number; cell?: number }) {
  const w = cols * cell + 8 + (split ? 6 : 0), h = rows * cell + 8
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} fill="#16191d" stroke={C.metal} />
      {grid(cols, rows, (c, r) => <rect x={x + 4 + c * cell + (split && c >= split ? 6 : 0)} y={y + 4 + r * cell} width={cell - 3} height={cell - 3} rx={2} fill="#2c3137" stroke="#454c55" />)}
      {split && <rect x={x + 4 + split * cell} y={y - 2} width={4} height={h + 4} fill={C.bg} />}
      <rect x={x + w / 2 - 8} y={y - 6} width={16} height={6} fill="#16191d" stroke={C.metal} />
      <T x={x} y={y + h + 18} s={12.5} c={C.ink} w={600}>{label}</T>
      <T x={x} y={y + h + 33} s={10.5}>{sub}</T>
    </g>
  )
}

export function ConectoresFonte({ caption }: { caption?: string }) {
  return (
    <Fig title="Fonte ATX: conectores e painel traseiro" vb="0 0 640 340" caption={caption} views={[
      {
        id: 'con', label: 'Conectores',
        note: 'Desenhos esquemáticos vistos de frente. Cada conector encaixa num só sentido (trava e formato dos furos).',
        body: (
          <g>
            <Housing x={20} y={30} cols={12} rows={2} label="ATX 24 pinos (20+4)" sub="placa-mãe" split={10} />
            <Housing x={260} y={30} cols={4} rows={2} label="EPS 8 pinos (4+4)" sub="processador" split={2} />
            <Housing x={420} y={30} cols={4} rows={2} label="PCIe 8 pinos (6+2)" sub="placa de vídeo · até 150 W" split={3} />
            <g>
              <Housing x={20} y={190} cols={6} rows={2} label="12V-2x6 (16 pinos)" sub="placas de vídeo recentes · até 600 W" cell={10} />
              {grid(4, 1, (c) => <rect x={26 + c * 10} y={180} width={6} height={6} fill="#2c3137" />)}
            </g>
            <g>
              <path d="M260 196 H410 V214 H272 V222 H260 Z" fill="#16191d" stroke={C.metal} />
              {grid(15, 1, (c) => <rect x={276 + c * 8.8} y={202} width={4} height={8} fill={C.gold} />)}
              <T x={260} y={246} s={12.5} c={C.ink} w={600}>SATA (15 pinos)</T><T x={260} y={261} s={10.5}>SSDs 2,5" e HDs</T>
            </g>
            <g>
              <path d="M460 190 H560 V222 H460 Z" fill="#e8e3d6" stroke={C.metal} />
              {grid(4, 1, (c) => <circle cx={475 + c * 23} cy={206} r={7} fill="#2c3137" />)}
              <T x={460} y={246} s={12.5} c={C.ink} w={600}>Molex 4 pinos</T><T x={460} y={261} s={10.5}>periféricos antigos (legado)</T>
            </g>
          </g>
        ),
        spots: [
          { x: 100, y: 20, t: 'ATX 24 pinos', d: 'Alimentação principal da placa-mãe. A parte de 4 pinos se separa para placas antigas de 20 pinos.' },
          { x: 300, y: 20, t: 'EPS do processador', d: 'Leva 12 V ao VRM da CPU. Não confundir com o PCIe de 8 pinos: os formatos dos furos são diferentes e não devem ser forçados.' },
          { x: 460, y: 20, t: 'PCIe 6+2', d: 'Placa de vídeo. Use cabos separados quando a placa pedir dois conectores, conforme a fonte permitir.' },
          { x: 60, y: 170, t: '12V-2x6', d: 'Conector de alta potência com 4 pinos de sinal. Deve entrar até o fim, sem curva forçada junto ao conector.' },
          { x: 420, y: 190, t: 'SATA power', d: 'Formato em L. Um cabo costuma ter vários conectores em série.' },
        ],
      },
      {
        id: 'back', label: 'Fonte por fora',
        body: (
          <g>
            <rect x={120} y={40} width={400} height={260} rx={8} fill="#1d2228" stroke={C.metal} strokeWidth={2} />
            <circle cx={380} cy={170} r={95} fill="#12161a" stroke={C.metal} />
            {[25, 45, 65, 85].map((r) => <circle key={r} cx={380} cy={170} r={r} fill="none" stroke={C.metal} strokeOpacity={0.5} />)}
            <g className="fig-spin"><path d="M380 170 L380 90 M380 170 L449 210 M380 170 L311 210" stroke={C.ink3} strokeWidth={10} strokeLinecap="round" /></g>
            <path d="M160 80 H230 V115 L220 128 H170 L160 115 Z" fill="#0c0e10" stroke={C.metal} />
            {grid(3, 1, (c) => <rect x={177 + c * 15} y={96} width={5} height={14} fill={C.metal2} />)}
            <rect x={168} y={170} width={54} height={30} rx={4} fill="#0c0e10" stroke={C.metal} />
            <rect x={176} y={176} width={18} height={18} fill={C.red} /><T x={185} y={190} a="middle" s={12} c="#fff" w={700}>I</T>
            <T x={208} y={190} a="middle" s={12} c={C.ink3} w={700}>O</T>
            <rect x={160} y={230} width={120} height={50} rx={3} fill={C.metal2} />
            <T x={170} y={250} s={10} c="#1a1e24" w={700}>650 W · 80 PLUS Gold</T><T x={170} y={266} s={9.5} c="#1a1e24">+12V: 54 A · 100–240 V~</T>
          </g>
        ),
        spots: [
          { x: 245, y: 90, t: 'Entrada de energia', d: 'Conector IEC C14 para o cabo de força. Cabo frouxo ou danificado é causa de “não liga” intermitente.' },
          { x: 245, y: 185, t: 'Chave I/O', d: '“I” ligado, “O” desligado. Confira depois de limpeza ou transporte, antes de suspeitar da fonte.' },
          { x: 470, y: 80, t: 'Ventoinha', d: 'Ventoinha da fonte parada leva a superaquecimento. Fonte não se abre: substitua.' },
          { x: 300, y: 255, t: 'Etiqueta', d: 'Potência total, corrente na linha de +12 V, faixa de entrada e certificação. Valores fictícios no desenho.' },
        ],
      },
    ]} />
  )
}

// ------------------------------------------------------------ vídeo
export function SaidasVideoPc({ caption }: { caption?: string }) {
  return (
    <Fig title="Onde ligar o monitor" vb="0 0 640 360" animated caption={caption} views={[{
      id: 'v', label: 'Traseira de um desktop',
      body: (
        <g>
          <rect x={170} y={10} width={240} height={340} rx={8} fill="#1b1f25" stroke={C.metal} strokeWidth={2} />
          <rect x={186} y={24} width={70} height={150} rx={3} fill="#2a3038" stroke={C.metal} />
          {[0, 1].map((i) => <rect key={i} x={196} y={34 + i * 18} width={22} height={10} fill="#2f6fd6" />)}
          <rect x={196} y={74} width={22} height={22} fill={C.chip} stroke={C.metal} />
          <path d="M196 110 H232 V118 L228 124 H200 L196 118 Z" fill={C.chip} stroke={C.metal} />
          <path d="M196 134 H232 V146 H202 L196 140 Z" fill={C.chip} stroke={C.metal} />
          <T x={264} y={122} s={10.5}>saídas da placa-mãe</T><T x={264} y={136} s={10.5}>(vídeo integrado)</T>
          <g stroke={C.red} strokeWidth={4}><line x1={238} y1={104} x2={252} y2={150} /><line x1={252} y1={104} x2={238} y2={150} /></g>
          {grid(1, 4, (_, r) => <rect x={186} y={196 + r * 22} width={150} height={12} rx={2} fill="#2a3038" stroke="#3a424c" />)}
          <rect x={186} y={218} width={150} height={34} rx={2} fill="#30363e" stroke={C.accent} strokeWidth={2} />
          {grid(3, 1, (c) => <path d={`M${198 + c * 30} 228 H${220 + c * 30} V242 H${203 + c * 30} L${198 + c * 30} 237 Z`} fill={C.chip} stroke={C.metal} />)}
          <path d="M290 228 H318 V238 L313 243 H295 L290 238 Z" fill={C.chip} stroke={C.metal} />
          <rect x={186} y={300} width={150} height={40} rx={3} fill="#25292f" stroke={C.metal} />
          <T x={196} y={325} s={10.5}>fonte</T>
          <Arrow x1={560} y1={235} x2={345} y2={235} c={C.accent} flow w={3} />
          <rect x={500} y={150} width={120} height={70} rx={6} fill={C.screen} stroke={C.metal} />
          <rect x={548} y={220} width={24} height={20} fill={C.metal} />
          <T x={560} y={190} a="middle" s={12} c={C.accent} w={600}>ligue aqui</T>
        </g>
      ),
      spots: [
        { x: 236, y: 20, t: 'Painel da placa-mãe', d: 'Saídas de vídeo daqui só funcionam com processador que tenha vídeo integrado.' },
        { x: 262, y: 160, t: 'Saídas desativadas', d: 'Com placa de vídeo dedicada instalada, a maioria das placas desativa o vídeo integrado. Monitor ligado aqui = “sem sinal”.' },
        { x: 350, y: 210, t: 'Placa de vídeo', d: 'Saídas horizontais na altura dos slots de expansão. É aqui que o monitor deve ser ligado.' },
        { x: 560, y: 140, t: 'Monitor', d: 'Confira também a entrada selecionada no menu do próprio monitor (HDMI 1, HDMI 2, DP…).' },
      ],
    }]} />
  )
}

export function Resolucoes({ caption }: { caption?: string }) {
  const r: [number, number, string, string, string][] = [[3840, 2160, '4K UHD', '8,3 milhões de pixels', C.warn], [2560, 1440, 'QHD', '3,7 milhões', C.blue], [1920, 1080, 'Full HD', '2,1 milhões', C.accent]]
  return (
    <Fig title="Resoluções em escala" vb="0 0 640 310" caption={caption} views={[{
      id: 'r', label: 'Pixels',
      note: 'Áreas proporcionais ao número de pixels (1 px do desenho = 8 pixels da tela).',
      body: (
        <g>
          {r.map(([w, h, n, px, col]) => (
            <g key={n}>
              <rect x={20} y={20} width={w / 8} height={h / 8} fill={col} opacity={0.12} stroke={col} strokeWidth={2} />
              <T x={20 + w / 8 - 8} y={20 + h / 8 - 24} a="end" s={13} c={col} w={700}>{n} · {w} × {h}</T>
              <T x={20 + w / 8 - 8} y={20 + h / 8 - 9} a="end" s={11}>{px}</T>
            </g>
          ))}
          <T x={515} y={60} s={11}>4K tem 4× os</T><T x={515} y={75} s={11}>pixels do Full HD</T>
        </g>
      ),
      spots: [
        { x: 40, y: 40, t: 'Mais pixels, mais detalhe', d: 'No mesmo tamanho de tela, mais pixels = imagem mais nítida (maior PPI). Em telas pequenas, use escala de 125–150% para o texto não ficar minúsculo.' },
        { x: 560, y: 150, t: 'Exige mais da GPU e do cabo', d: '4K a 60 Hz precisa de HDMI 2.0 ou DisplayPort 1.2 ou superior, e GPU capaz.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ impressora laser
export function CaminhoPapelLaser({ caption }: { caption?: string }) {
  const path = 'M70 290 H150 Q180 290 180 260 V225 Q180 200 210 200 H470 Q520 200 520 150 V95 Q520 62 555 62 H615'
  return (
    <Fig title="O caminho do papel numa impressora laser" vb="0 0 640 340" animated caption={caption} views={[{
      id: 'l', label: 'Corte lateral',
      note: 'Esquema simplificado. A disposição real varia por modelo; consulte o manual de serviço.',
      body: (
        <g>
          <rect x={20} y={20} width={600} height={300} rx={14} fill="#161b21" stroke={C.metal} />
          <path d={path} stroke={C.line} strokeWidth={10} fill="none" strokeLinecap="round" />
          <rect x={40} y={282} width={140} height={18} fill="#eef0f2" opacity={0.85} /><rect x={36} y={300} width={150} height={10} fill={C.plastic2} />
          <g className="fig-spin"><circle cx={160} cy={272} r={13} fill={C.chip2} stroke={C.metal} /><line x1={160} y1={259} x2={160} y2={285} stroke={C.metal} /></g>
          <rect x={235} y={40} width={130} height={42} rx={6} fill={C.chip2} stroke={C.metal} /><T x={300} y={66} a="middle" s={11.5} c={C.ink}>Unidade laser</T>
          <line x1={300} y1={82} x2={300} y2={140} stroke={C.red} strokeWidth={3} className="fig-blink" />
          <rect x={340} y={100} width={100} height={70} rx={8} fill="#22272e" stroke={C.metal} /><T x={390} y={128} a="middle" s={11} c={C.ink}>Cartucho</T><T x={390} y={143} a="middle" s={10}>toner</T>
          <g className="fig-spin"><circle cx={300} cy={170} r={29} fill="#2b6e4f" stroke={C.accent} /><line x1={300} y1={141} x2={300} y2={199} stroke={C.accent} strokeOpacity={0.5} /></g>
          <g className="fig-spin"><circle cx={343} cy={160} r={11} fill={C.chip} stroke={C.metal} /><line x1={343} y1={149} x2={343} y2={171} stroke={C.metal} /></g>
          <g className="fig-spin"><circle cx={300} cy={215} r={13} fill={C.chip2} stroke={C.metal} /><line x1={287} y1={215} x2={313} y2={215} stroke={C.metal} /></g>
          <circle cx={430} cy={183} r={16} fill="#5a2a1a" stroke="#ff7a45" strokeWidth={2} className="fig-blink" />
          <circle cx={430} cy={216} r={14} fill={C.chip2} stroke={C.metal} />
          <T x={430} y={250} a="middle" s={11} c="#ff9b6a" w={600}>Fusor (quente)</T>
          <rect x={540} y={45} width={70} height={8} fill="#eef0f2" opacity={0.6} />
          <rect x={-15} y={-3} width={30} height={6} fill="#ffffff">
            <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path={path} />
          </rect>
        </g>
      ),
      spots: [
        { x: 110, y: 270, t: 'Bandeja e rolo de tração', d: 'Puxa uma folha por vez. Rolo gasto ou papel úmido causam atolamento e “puxa várias folhas”.' },
        { x: 380, y: 50, t: 'Laser', d: 'Desenha a página no cilindro, descarregando os pontos da imagem (etapa de exposição).' },
        { x: 455, y: 110, t: 'Cartucho e revelador', d: 'O rolo revelador leva o toner até o cilindro (etapa de revelação).' },
        { x: 262, y: 145, t: 'Cilindro (drum)', d: 'Onde a imagem se forma com toner. Riscos nele aparecem como linhas repetidas na página.' },
        { x: 268, y: 228, t: 'Rolo de transferência', d: 'Puxa o toner do cilindro para o papel (etapa de transferência).' },
        { x: 470, y: 185, t: 'Fusor', d: 'Calor e pressão fixam o toner. Fica muito quente: desligue e espere esfriar antes de retirar papel preso aqui.' },
        { x: 590, y: 85, t: 'Saída', d: 'A folha sai ainda morna, por causa do fusor.' },
      ],
    }]} />
  )
}

// ------------------------------------------------------------ manutenção
export function PulseiraEsd({ caption }: { caption?: string }) {
  return (
    <Fig title="Proteção contra descarga eletrostática" vb="0 0 640 300" caption={caption} views={[{
      id: 'e', label: 'Bancada',
      body: (
        <g>
          <rect x={20} y={250} width={600} height={30} rx={4} fill="#2b4a5c" /><T x={30} y={270} s={11} c={C.ink}>manta antiestática</T>
          <ellipse cx={110} cy={150} rx={40} ry={52} fill="none" stroke="#2d6cc9" strokeWidth={16} />
          <rect x={136} y={136} width={26} height={30} rx={4} fill={C.metal} />
          <path d="M162 151 C200 151 200 120 230 120 S 260 170 290 150 S 330 110 360 130" stroke="#d64a4a" strokeWidth={3} fill="none" strokeDasharray="2 0" />
          <rect x={225} y={110} width={34} height={14} rx={3} fill={C.chip} stroke={C.warn} /><T x={242} y={102} a="middle" s={10} c={C.warn}>resistor</T>
          <path d="M360 130 l22 -10 l4 8 l-22 10 Z M360 130 l22 10 l-4 8 l-22 -10 Z" fill={C.metal2} />
          <rect x={385} y={60} width={220} height={190} rx={4} fill="#3a4049" stroke={C.metal} />
          <rect x={385} y={100} width={30} height={60} fill={C.metal2} /><T x={430} y={90} s={10.5}>chassi sem pintura</T>
          <rect x={430} y={110} width={150} height={120} rx={4} fill={C.pcb} stroke={C.trace} />
          <T x={505} y={175} a="middle" s={11} c={C.ink}>placa-mãe</T>
        </g>
      ),
      spots: [
        { x: 60, y: 100, t: 'Pulseira', d: 'Em contato com a pele. Mantém você no mesmo potencial do equipamento, evitando a descarga ao tocar nos componentes.' },
        { x: 242, y: 140, t: 'Resistor de segurança', d: 'O cabo da pulseira tem um resistor (tipicamente 1 MΩ) que limita a corrente: nunca substitua por um fio comum.' },
        { x: 400, y: 170, t: 'Garra no chassi', d: 'Presa em metal sem pintura do gabinete, com o equipamento fora da tomada.' },
        { x: 580, y: 265, t: 'Manta', d: 'Superfície dissipativa para apoiar placas e módulos. Saco plástico comum não é proteção antiestática.' },
      ],
    }]} />
  )
}

export function PastaTermica({ caption }: { caption?: string }) {
  const ihs = (inner: ReactNode) => (
    <g>
      <rect x={200} y={30} width={240} height={240} rx={8} fill={C.pcb} />
      <rect x={225} y={55} width={190} height={190} rx={10} fill={C.metal} />
      {inner}
    </g>
  )
  return (
    <Fig title="Pasta térmica" vb="0 0 640 300" caption={caption} views={[
      { id: 'a', label: 'Aplicação', body: ihs(<circle cx={320} cy={150} r={14} fill="#c8ccd0" stroke="#8a9096" />), spots: [{ x: 360, y: 125, t: 'Pouca quantidade', d: 'Uma pequena porção no centro (muitos fabricantes falam em algo como um grão de ervilha). A pressão do cooler espalha. Excesso transborda e não melhora a troca de calor.' }] },
      { id: 'b', label: 'Depois de apertar', body: ihs(<ellipse cx={320} cy={150} rx={80} ry={76} fill="#c8ccd0" opacity={0.85} />), spots: [{ x: 410, y: 85, t: 'Camada fina e uniforme', d: 'Cobre quase todo o IHS. Aperte o cooler em cruz, aos poucos, para a pressão ficar uniforme.' }] },
      { id: 'c', label: 'Pasta ressecada', body: ihs(<g>{[[280, 110, 30], [350, 130, 22], [300, 190, 26], [370, 200, 18]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8d8f7a" opacity={0.9} />)}</g>), spots: [{ x: 330, y: 160, t: 'Hora de trocar', d: 'Pasta seca e quebradiça piora a troca de calor. Limpe com álcool isopropílico e pano sem fiapos antes de aplicar a nova.' }] },
    ]} />
  )
}

export function BateriaEstufada({ caption }: { caption?: string }) {
  return (
    <Fig title="Bateria de notebook estufada" vb="0 0 640 300" caption={caption} views={[{
      id: 'b', label: 'Vista lateral',
      body: (
        <g>
          <T x={40} y={40} s={13} c={C.ink} w={600}>Normal</T>
          <path d="M40 100 L200 60 L206 66 L48 108 Z" fill={C.plastic2} />
          <rect x={40} y={108} width={240} height={22} rx={4} fill={C.plastic2} stroke={C.metal} />
          <rect x={70} y={114} width={120} height={10} fill="#3c6e5a" />
          <T x={360} y={40} s={13} c={C.warn} w={600}>Estufada</T>
          <path d="M360 92 L520 52 L526 58 L368 100 Z" fill={C.plastic2} />
          <path d="M360 100 H600 V130 H360 Z" fill={C.plastic2} stroke={C.metal} />
          <path d="M390 116 Q450 70 520 112 V124 H390 Z" fill="#b46a3a" stroke={C.warn} />
          <path d="M430 100 Q470 84 500 100" stroke={C.warn} strokeWidth={4} fill="none" />
          <T x={480} y={160} a="middle" s={11.5} c={C.warn}>touchpad empurrado · tampa não fecha · carcaça abrindo</T>
          <rect x={40} y={200} width={560} height={70} rx={8} fill="#2a1717" stroke="#7a3b3b" />
          <T x={60} y={228} s={12.5} c="#f2a3a3" w={700}>Não use, não carregue, não perfure, não aperte.</T>
          <T x={60} y={250} s={11.5} c={C.ink2}>Desligue, guarde em local seguro e encaminhe para substituição e descarte adequado.</T>
        </g>
      ),
      spots: [
        { x: 455, y: 78, t: 'Sinais', d: 'Touchpad saltado ou com clique estranho, tampa que não fecha, frestas na carcaça, aquecimento anormal.' },
        { x: 130, y: 94, t: 'Comparação', d: 'Uma base que antes era plana e passou a ficar arqueada é sinal clássico. Trate como prioridade de segurança.' },
      ],
    }]} />
  )
}

// Widgets interativos da Trilha 02 (Hardware). Toda lógica calculável fica em engines/hardware.ts e engines/pcBuilder.ts.
import { useEffect, useRef, useState } from 'react'
import { aspectRatio, memBandwidth, parseCpuName, PLUS80_50, ppi, ramLayout, screenSizeCm, wallWatts, type Slot } from '../engines/hardware'
import { CATALOG, estimatePeakWatts, PLATFORM_BASE_W, PSU_MARGIN, recommendedPsu } from '../engines/pcBuilder'
import { Badge, Button, Icon } from './ui'
import { Frame, pill } from './widget-frame'

const fieldCls = 'h-10 w-full min-w-0 rounded-lg border border-line-strong bg-bg px-3 font-mono text-[14px] text-ink outline-none focus:border-accent'
const selCls = 'h-10 w-full min-w-0 rounded-lg border border-line-strong bg-bg px-2 text-[13.5px] text-ink outline-none focus:border-accent'
const num = (n: number, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: 0 })

// ------------------------------------------------------------ decodificador de CPU
const CPU_EXAMPLES = ['Core i5-12400F', 'Core i7-14700K', 'Core i7-1165G7', 'Core Ultra 7 155H', 'Ryzen 5 5600G', 'Ryzen 5 7600', 'Ryzen 7 7800X3D', 'Ryzen 7 7840U']

export function CpuDecoder() {
  const [name, setName] = useState('Core i5-12400F')
  const d = parseCpuName(name)
  return (
    <Frame title="Decodificador de nomes de processador" note="Regras gerais de nomenclatura publicadas pela Intel e pela AMD. Sempre confirme o modelo exato na ficha oficial do fabricante.">
      <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">
        Nome do processador
        <input value={name} onChange={(e) => setName(e.target.value)} className={fieldCls} spellCheck={false} autoComplete="off" />
      </label>
      <div className="flex flex-wrap gap-1.5">
        {CPU_EXAMPLES.map((x) => <button key={x} className={pill(x === name)} onClick={() => setName(x)}>{x}</button>)}
      </div>
      {d.ok ? (
        <dl aria-live="polite" className="m-0 grid grid-cols-1 gap-x-4 gap-y-2 rounded-lg border border-line p-4 text-[13.5px] sm:grid-cols-[170px_1fr]">
          <dt className="text-ink-3">Fabricante / família</dt><dd className="m-0 text-ink">{d.vendor} {d.family}</dd>
          <dt className="text-ink-3">Posicionamento</dt><dd className="m-0 text-ink-2">{d.tier}</dd>
          <dt className="text-ink-3">Geração / série</dt><dd className="m-0 text-ink-2">{d.generation}</dd>
          <dt className="text-ink-3">Número do modelo (SKU)</dt><dd className="m-0 font-mono text-ink-2">{d.sku}</dd>
          <dt className="text-ink-3">Sufixo</dt><dd className="m-0 text-ink-2"><span className="font-mono text-accent-ink">{d.suffix}</span> · {d.suffixMeaning.join('; ')}</dd>
          <dt className="text-ink-3">Segmento</dt><dd className="m-0 text-ink-2">{d.segment === 'notebook' ? 'Notebook' : d.segment === 'desktop' ? 'Desktop' : 'Confirmar na ficha'}</dd>
          <dt className="text-ink-3">Vídeo integrado?</dt>
          <dd className="m-0">{d.igpu === 'sim' ? <Badge tone="accent">Sim</Badge> : d.igpu === 'não' ? <Badge tone="warn">Não: precisa de placa de vídeo</Badge> : <Badge tone="muted">Verificar na ficha</Badge>}</dd>
          {d.notes.length > 0 && <><dt className="text-ink-3">Observações</dt><dd className="m-0 flex flex-col gap-1 text-ink-2">{d.notes.map((n) => <span key={n}>{n}</span>)}</dd></>}
        </dl>
      ) : (
        <p aria-live="polite" className="m-0 rounded-lg border border-line p-4 text-[13.5px] text-ink-2">{d.notes[0]}</p>
      )}
    </Frame>
  )
}

// ------------------------------------------------------------ canais de memória
const SLOTS: Slot[] = ['A1', 'A2', 'B1', 'B2']
const RAM_SPEEDS = [{ label: 'DDR4-3200', mts: 3200 }, { label: 'DDR5-5600', mts: 5600 }]

export function RamChannels() {
  const [filled, setFilled] = useState<Slot[]>(['A1', 'A2'])
  const [speed, setSpeed] = useState(0)
  const l = ramLayout(filled)
  const bw = memBandwidth(RAM_SPEEDS[speed].mts, l.channels)
  const toggle = (s: Slot) => setFilled(filled.includes(s) ? filled.filter((x) => x !== s) : [...filled, s])
  const msg =
    l.modules === 0 ? 'Sem memória o POST não passa: o computador liga, mas não dá vídeo (LED DRAM aceso).'
    : l.mode === 'single channel' ? (l.modules === 1 ? 'Um módulo: single channel. Funciona, mas com metade da banda possível.' : 'Os dois módulos estão no mesmo canal: single channel. Mova um deles para o outro canal.')
    : l.mode === 'dual channel parcial (flex)' ? 'Canais com quantidades diferentes: parte da memória opera em dual channel e o restante em single (modo flex, conforme a plataforma).'
    : l.recommended ? 'Dual channel nos slots normalmente indicados pelo manual.'
    : 'Dual channel. Para dois módulos, muitos manuais indicam A2 e B2: confira o manual da placa.'
  return (
    <Frame title="Canais de memória" note="Placa didática com 4 slots (dois canais). A ordem recomendada varia: siga sempre o manual da placa-mãe.">
      <div className="flex flex-wrap gap-1.5">
        {RAM_SPEEDS.map((x, i) => <button key={x.label} className={pill(i === speed)} onClick={() => setSpeed(i)}>{x.label}</button>)}
      </div>
      <div className="grid grid-cols-2 gap-3" role="group" aria-label="Slots de memória">
        {(['A', 'B'] as const).map((ch) => (
          <div key={ch} className="flex flex-col gap-2 rounded-lg border border-line p-3">
            <span className="text-[12px] uppercase tracking-[0.06em] text-ink-3">Canal {ch}</span>
            {SLOTS.filter((s) => s[0] === ch).map((s) => {
              const on = filled.includes(s)
              return (
                <button key={s} aria-pressed={on} onClick={() => toggle(s)}
                  className={`flex h-11 items-center justify-between rounded-md border px-3 font-mono text-[13px] transition-colors ${on ? 'border-accent bg-accent-muted text-accent-ink' : 'border-dashed border-line-strong text-ink-3 hover:bg-surface-2'}`}>
                  <span>DIMM {s}</span><span className="text-[11.5px]">{on ? 'módulo instalado' : 'vazio'}</span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <div aria-live="polite" className="grid grid-cols-1 gap-2 text-[13.5px] sm:grid-cols-3">
        <div className="rounded-lg border border-line p-2.5"><span className="block text-[11px] text-ink-3">Modo</span><span className="text-ink">{l.mode}</span></div>
        <div className="rounded-lg border border-line p-2.5"><span className="block text-[11px] text-ink-3">Canais em uso</span><span className="font-mono text-ink">{l.channels}</span></div>
        <div className="rounded-lg border border-line p-2.5"><span className="block text-[11px] text-ink-3">Banda teórica máx.</span><span className="font-mono text-ink">{num(bw)} GB/s</span></div>
      </div>
      <p className="m-0 text-[13.5px] text-ink-2">{msg}</p>
    </Frame>
  )
}

// ------------------------------------------------------------ leitor SMART
type Verdict = 'ok' | 'cabo' | 'falhando' | 'desgaste'
const VERDICTS: { id: Verdict; label: string }[] = [
  { id: 'ok', label: 'Saudável' },
  { id: 'cabo', label: 'Problema de cabo/conexão' },
  { id: 'falhando', label: 'Falhando: backup imediato e troca' },
  { id: 'desgaste', label: 'Desgaste avançado: planejar troca' },
]
const DISKS: { name: string; rows: [string, string][]; answer: Verdict; why: string }[] = [
  {
    name: 'HD SATA 1 TB — estação FIN-023',
    rows: [['5 Reallocated Sectors Count', '0'], ['197 Current Pending Sector', '0'], ['198 Offline Uncorrectable', '0'], ['199 UDMA CRC Error Count', '0'], ['9 Power-On Hours', '12.480'], ['194 Temperature', '36 °C']],
    answer: 'ok',
    why: 'Nenhum setor realocado, pendente ou ilegível e nenhum erro de comunicação. Temperatura normal. Horas de uso altas não são defeito por si só.',
  },
  {
    name: 'SSD SATA 480 GB — estação RH-007',
    rows: [['5 Reallocated Sectors Count', '0'], ['197 Current Pending Sector', '0'], ['198 Offline Uncorrectable', '0'], ['199 UDMA CRC Error Count', '1.874 (era 12 na semana passada)'], ['9 Power-On Hours', '8.130'], ['194 Temperature', '34 °C']],
    answer: 'cabo',
    why: 'Mídia íntegra (5, 197 e 198 zerados), mas o contador 199 cresce rápido: erros de comunicação. Troque o cabo SATA ou a porta e acompanhe se o contador para de subir.',
  },
  {
    name: 'HD SATA 2 TB — servidor de arquivos de teste',
    rows: [['5 Reallocated Sectors Count', '312'], ['197 Current Pending Sector', '48'], ['198 Offline Uncorrectable', '48'], ['199 UDMA CRC Error Count', '0'], ['9 Power-On Hours', '41.205'], ['194 Temperature', '41 °C']],
    answer: 'falhando',
    why: 'Setores realocados, pendentes e ilegíveis: a mídia está degradando. Prioridade é copiar os dados agora e substituir o disco. Não rode varreduras longas antes do backup.',
  },
  {
    name: 'SSD NVMe 512 GB — notebook ENG-114',
    rows: [['Critical Warning', '0x00'], ['Available Spare', '100%'], ['Percentage Used', '97%'], ['Media and Data Integrity Errors', '0'], ['Data Units Written', '≈ 595 TB'], ['Temperature', '45 °C']],
    answer: 'desgaste',
    why: 'Sem erros nem alerta crítico, mas o desgaste estimado está perto da resistência informada pelo fabricante. Garanta backup e planeje a substituição antes da falha.',
  },
]

export function SmartReader() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<Verdict | null>(null)
  const d = DISKS[i]
  return (
    <Frame title="Leitor de relatórios SMART" note="Dados fictícios. A interpretação exata de cada atributo varia por fabricante.">
      <div className="flex flex-wrap gap-1.5">
        {DISKS.map((x, j) => <button key={x.name} className={pill(j === i)} onClick={() => { setI(j); setPick(null) }}>Disco {j + 1}</button>)}
      </div>
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full border-collapse font-mono text-[12.5px]">
          <caption className="border-b border-line px-3 py-2 text-left font-sans text-[13px] text-ink">{d.name}</caption>
          <tbody>
            {d.rows.map(([k, v]) => <tr key={k} className="border-b border-line last:border-0"><td className="px-3 py-1.5 text-ink-2">{k}</td><td className="px-3 py-1.5 text-right text-ink">{v}</td></tr>)}
          </tbody>
        </table>
      </div>
      <span className="text-[13px] text-ink-2">Qual é o diagnóstico?</span>
      <div className="flex flex-wrap gap-1.5">
        {VERDICTS.map((v) => <button key={v.id} className={pill(pick === v.id)} onClick={() => setPick(v.id)}>{v.label}</button>)}
      </div>
      {pick && (
        <p aria-live="polite" className={`m-0 flex gap-2 rounded-lg border p-3 text-[13.5px] ${pick === d.answer ? 'border-accent-line text-ink-2' : 'border-warn-line text-ink-2'}`}>
          <Icon name={pick === d.answer ? 'check' : 'warn'} size={16} className={`mt-0.5 shrink-0 ${pick === d.answer ? 'text-accent-ink' : 'text-warn'}`} />
          <span>{pick === d.answer ? <><strong className="text-ink">Correto.</strong> {d.why}</> : 'Ainda não. Releia os atributos 5, 197, 198 e 199 (ou, no NVMe, Percentage Used e erros de mídia) e tente de novo.'}</span>
        </p>
      )}
    </Frame>
  )
}

// ------------------------------------------------------------ mapa da placa-mãe
const MB: { id: string; label: string; n: string; x: number; y: number; w: number; h: number; d: string }[] = [
  { id: 'io', label: 'I/O', n: 'Painel traseiro (I/O)', x: 2, y: 4, w: 14, h: 28, d: 'Portas externas: USB, rede, áudio e saídas de vídeo da GPU integrada. As saídas de vídeo daqui só funcionam se o processador tiver vídeo integrado.' },
  { id: 'eps', label: 'EPS', n: 'Conector EPS 8 pinos (4+4)', x: 18, y: 1, w: 16, h: 5, d: 'Alimentação de 12 V para o VRM do processador. Sem ele, o PC não inicia (LED CPU aceso em muitas placas).' },
  { id: 'vrm', label: 'VRM', n: 'VRM (regulador de tensão)', x: 18, y: 8, w: 40, h: 6, d: 'Converte 12 V na tensão baixa e precisa do processador. Fica perto do soquete, geralmente sob dissipadores.' },
  { id: 'socket', label: 'Soquete', n: 'Soquete do processador', x: 24, y: 16, w: 28, h: 22, d: 'Encaixe do processador (LGA ou PGA). Define a compatibilidade de CPU. Cuidado com pinos: qualquer dano é grave.' },
  { id: 'dimm', label: 'DIMM', n: 'Slots de memória (DIMM)', x: 62, y: 4, w: 16, h: 36, d: 'Slots de RAM. Uma única geração por placa (DDR4 ou DDR5). Ordem para dual channel conforme o manual.' },
  { id: 'atx', label: '24p', n: 'Conector ATX 24 pinos', x: 82, y: 12, w: 12, h: 22, d: 'Alimentação principal da placa-mãe vinda da fonte.' },
  { id: 'm2', label: 'M.2', n: 'Slot M.2', x: 24, y: 41, w: 34, h: 5, d: 'SSD NVMe (PCIe) e/ou SATA, conforme a placa. Pode compartilhar pistas com portas SATA ou slots PCIe.' },
  { id: 'pcie', label: 'PCIe x16', n: 'Slot PCIe x16 principal', x: 4, y: 50, w: 70, h: 5, d: 'Placa de vídeo dedicada. Ligado diretamente às pistas PCIe do processador.' },
  { id: 'pcie1', label: 'PCIe x1', n: 'Slot PCIe x1', x: 4, y: 60, w: 24, h: 4, d: 'Placas de expansão menores: rede, Wi-Fi, captura, portas extras. Normalmente ligado ao chipset.' },
  { id: 'chipset', label: 'Chipset', n: 'Chipset', x: 60, y: 62, w: 16, h: 12, d: 'Fornece portas USB, SATA, slots M.2 e PCIe extras. Liga-se ao processador por um link dedicado.' },
  { id: 'sata', label: 'SATA', n: 'Portas SATA', x: 82, y: 58, w: 12, h: 16, d: 'Dados de SSDs 2,5" e HDs. A energia vem por outro cabo, da fonte.' },
  { id: 'cmos', label: 'CR2032', n: 'Bateria CMOS (CR2032)', x: 32, y: 68, w: 10, h: 8, d: 'Mantém relógio e configurações do firmware. Relógio atrasando a cada boot indica bateria fraca.' },
  { id: 'bios', label: 'BIOS', n: 'Chip de firmware (UEFI)', x: 46, y: 70, w: 10, h: 6, d: 'Memória flash com o firmware UEFI. Atualize só com a versão oficial do fabricante e energia estável.' },
  { id: 'front', label: 'F_PANEL', n: 'Painel frontal (F_PANEL)', x: 68, y: 90, w: 26, h: 6, d: 'Botões power e reset e LEDs do gabinete. A posição dos pinos está no manual da placa.' },
  { id: 'usbh', label: 'USB int.', n: 'Conectores USB internos', x: 36, y: 90, w: 26, h: 6, d: 'Ligam as portas USB frontais do gabinete à placa-mãe.' },
]

export function MotherboardMap() {
  const [sel, setSel] = useState('socket')
  const [quiz, setQuiz] = useState<{ target: string; result?: 'ok' | 'erro' } | null>(null)
  const [score, setScore] = useState({ hit: 0, total: 0 })
  const cur = MB.find((x) => x.id === sel)!
  const newQuiz = () => setQuiz({ target: MB[Math.floor(Math.random() * MB.length)].id })
  const click = (id: string) => {
    setSel(id)
    if (quiz && !quiz.result) {
      const ok = id === quiz.target
      setQuiz({ ...quiz, result: ok ? 'ok' : 'erro' })
      setScore({ hit: score.hit + (ok ? 1 : 0), total: score.total + 1 })
    }
  }
  const target = quiz && MB.find((x) => x.id === quiz.target)
  return (
    <Frame title="Mapa da placa-mãe" note="Layout esquemático de uma placa ATX. A posição real de cada componente varia por modelo.">
      <div className="flex flex-wrap items-center gap-2 text-[13px]">
        <Button onClick={newQuiz}>{quiz ? 'Próximo desafio' : 'Modo desafio: encontre o componente'}</Button>
        {quiz && target && (
          <span aria-live="polite" className="text-ink-2">
            Clique em: <strong className="text-ink">{target.n}</strong>{' '}
            {quiz.result === 'ok' && <span className="text-accent-ink">Correto!</span>}
            {quiz.result === 'erro' && <span className="text-warn">Não é aí. Veja a descrição abaixo e tente o próximo.</span>}
            <span className="ml-2 text-ink-3">({score.hit}/{score.total})</span>
          </span>
        )}
      </div>
      <div className="relative mx-auto aspect-[244/305] w-full max-w-[420px] rounded-lg border border-line-strong bg-[#0f1a16]">
        {MB.map((r) => (
          <button key={r.id} onClick={() => click(r.id)} aria-label={r.n} aria-pressed={sel === r.id}
            style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}
            className={`absolute flex items-center justify-center overflow-hidden rounded border text-[10px] leading-tight sm:text-[11px] ${sel === r.id ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line-strong bg-surface/80 text-ink-2 hover:border-accent-line'}`}>
            {quiz && !quiz.result ? '' : r.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex flex-col gap-1 rounded-lg border border-line p-4">
        <span className="text-[14px] font-semibold text-ink">{cur.n}</span>
        <span className="text-[13.5px] leading-relaxed text-ink-2">{cur.d}</span>
      </div>
    </Frame>
  )
}

// ------------------------------------------------------------ calculadora de fonte
export function PsuCalculator() {
  const [cpu, setCpu] = useState(CATALOG.cpus[4].id)
  const [gpu, setGpu] = useState('')
  const [level, setLevel] = useState('Gold')
  const build = { cpu, gpu: gpu || undefined, storage: [] }
  const peak = estimatePeakWatts(build)
  const rec = recommendedPsu(build)
  const c = CATALOG.cpus.find((x) => x.id === cpu)!
  const g = CATALOG.gpus.find((x) => x.id === gpu)
  const eff = PLUS80_50[level]
  return (
    <Frame title="Dimensionamento de fonte" note={`Estimativa didática: plataforma ${PLATFORM_BASE_W} W + pico da CPU + consumo da placa de vídeo, com margem de ${Math.round((PSU_MARGIN - 1) * 100)}% e respeitando a fonte recomendada pelo fabricante da GPU. A eficiência usa o mínimo 80 PLUS a 50% de carga (115 V).`}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] text-ink-2">Processador
          <select value={cpu} onChange={(e) => setCpu(e.target.value)} className={selCls}>
            {CATALOG.cpus.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] text-ink-2">Placa de vídeo
          <select value={gpu} onChange={(e) => setGpu(e.target.value)} className={selCls}>
            <option value="">Nenhuma (vídeo integrado)</option>
            {CATALOG.gpus.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] text-ink-2">Certificação da fonte
          <select value={level} onChange={(e) => setLevel(e.target.value)} className={selCls}>
            {Object.keys(PLUS80_50).map((k) => <option key={k} value={k}>80 PLUS {k}</option>)}
          </select>
        </label>
      </div>
      {!c.igpu && !g && <p className="m-0 flex gap-2 text-[13px] text-warn"><Icon name="warn" size={15} className="mt-0.5 shrink-0" /> Este processador não tem vídeo integrado: sem placa de vídeo, não haverá imagem.</p>}
      <div className="grid grid-cols-2 gap-2 font-mono text-[13px] sm:grid-cols-4">
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">Plataforma</span>{PLATFORM_BASE_W} W</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">CPU (pico)</span>{c.peak} W</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">GPU</span>{g ? `${g.power} W` : '—'}</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">Pico estimado</span>{peak} W</div>
      </div>
      <div aria-live="polite" className="flex flex-col gap-1.5 rounded-lg border border-accent-line p-4 text-[13.5px] text-ink-2">
        <span>Fonte recomendada: <strong className="font-mono text-accent-ink">{rec} W</strong>{g && g.recommendedPsu >= rec ? ` (recomendação do fabricante da GPU: ${g.recommendedPsu} W)` : ''}</span>
        <span>No pico, com eficiência de {Math.round(eff * 100)}%, o PC retiraria da tomada cerca de <strong className="font-mono text-ink">{Math.round(wallWatts(peak, eff))} W</strong>; {Math.round(wallWatts(peak, eff) - peak)} W viram calor na fonte.</span>
        <span className="text-ink-3">Fontes do catálogo do laboratório que atendem: {CATALOG.psus.filter((p) => p.watts >= rec).map((p) => p.name).join(' · ') || 'nenhuma'}</span>
      </div>
    </Frame>
  )
}

// ------------------------------------------------------------ calculadora de PPI
const PPI_PRESETS: [string, number, number, number][] = [
  ['24" Full HD', 1920, 1080, 24], ['27" Full HD', 1920, 1080, 27], ['27" QHD', 2560, 1440, 27], ['27" 4K', 3840, 2160, 27],
  ['34" Ultrawide', 3440, 1440, 34], ['14" notebook Full HD', 1920, 1080, 14], ['24" WUXGA', 1920, 1200, 24],
]
const RATIO_NAMES: Record<string, string> = { '16:9': '16:9', '8:5': '16:10', '43:18': '≈21:9', '64:27': '≈21:9', '4:3': '4:3', '5:4': '5:4', '3:2': '3:2' }

export function PpiCalculator() {
  const [w, setW] = useState('1920')
  const [h, setH] = useState('1080')
  const [d, setD] = useState('24')
  const W = Number(w), H = Number(h), D = Number(d.replace(',', '.'))
  const val = ppi(W, H, D)
  const ar = aspectRatio(W, H)
  const size = Number.isFinite(val) ? screenSizeCm(W, H, D) : null
  return (
    <Frame title="Calculadora de PPI" note="PPI = √(largura² + altura²) ÷ diagonal em polegadas. Tamanho físico aproximado da área de imagem.">
      <div className="flex flex-wrap gap-1.5">
        {PPI_PRESETS.map(([n, a, b, c]) => <button key={n} className={pill(W === a && H === b && D === c)} onClick={() => { setW(String(a)); setH(String(b)); setD(String(c)) }}>{n}</button>)}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] text-ink-2">Largura (px)<input inputMode="numeric" value={w} onChange={(e) => setW(e.target.value)} className={fieldCls} /></label>
        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] text-ink-2">Altura (px)<input inputMode="numeric" value={h} onChange={(e) => setH(e.target.value)} className={fieldCls} /></label>
        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] text-ink-2">Diagonal (pol.)<input inputMode="decimal" value={d} onChange={(e) => setD(e.target.value)} className={fieldCls} /></label>
      </div>
      <div aria-live="polite" className="grid grid-cols-1 gap-2 font-mono text-[13px] sm:grid-cols-3">
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">Densidade</span>{Number.isFinite(val) ? `${num(val)} PPI` : 'valores inválidos'}</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">Proporção</span>{ar}{RATIO_NAMES[ar] && RATIO_NAMES[ar] !== ar ? ` (${RATIO_NAMES[ar]})` : ''}</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block font-sans text-[11px] text-ink-3">Área de imagem</span>{size ? `${num(size.width)} × ${num(size.height)} cm` : '—'}</div>
      </div>
    </Frame>
  )
}

// ------------------------------------------------------------ processo laser
const LASER: { n: string; d: string; defect: string; sym: string }[] = [
  { n: 'Processamento', d: 'O driver e o processador de imagem da impressora (RIP) convertem a página numa imagem rasterizada, ponto a ponto, na memória.', defect: 'Driver errado: páginas com códigos e símbolos. Página complexa demais para a memória: erro de memória ou página incompleta.', sym: 'A impressora imprime páginas cheias de códigos e símbolos em vez do documento.' },
  { n: 'Carga', d: 'O rolo de carga primário (ou fio corona) aplica uma carga negativa uniforme sobre o cilindro fotossensível.', defect: 'Carga irregular: fundo acinzentado, toner onde não deveria haver.', sym: 'Todo o fundo da página sai acinzentado, com toner espalhado.' },
  { n: 'Exposição', d: 'O laser, guiado por espelhos, descarrega os pontos do cilindro que formarão a imagem.', defect: 'Laser ou espelho com falha ou sujeira: páginas em branco ou faixas claras.', sym: 'Páginas saem em branco ou com faixas claras, mesmo com toner cheio; a imagem nem chega a se formar no cilindro.' },
  { n: 'Revelação', d: 'O rolo revelador aplica toner, que adere apenas às áreas descarregadas pelo laser.', defect: 'Toner baixo ou revelador com problema: impressão clara, desbotada ou com falhas.', sym: 'A impressão sai cada vez mais clara e desbotada; o indicador mostra toner quase vazio.' },
  { n: 'Transferência', d: 'O rolo de transferência carrega o papel com polaridade oposta e puxa o toner do cilindro para o papel; em seguida, a carga do papel é neutralizada.', defect: 'Transferência falha: páginas muito claras ou em branco. Papel úmido piora o resultado.', sym: 'A imagem se forma no cilindro, mas quase não passa para o papel: página muito clara.' },
  { n: 'Fusão', d: 'O fusor aplica calor e pressão para derreter e fixar o toner no papel.', defect: 'Toner que sai ao passar o dedo; papel enrugado. O fusor fica muito quente.', sym: 'O texto sai nítido, mas borra e sai ao passar o dedo.' },
  { n: 'Limpeza', d: 'Uma lâmina remove o toner residual do cilindro e a carga remanescente é apagada para a próxima página.', defect: 'Limpeza falha: imagem fantasma (ghosting). Cilindro riscado: linhas verticais repetidas.', sym: 'Uma cópia clara de parte da página se repete mais abaixo (imagem fantasma).' },
]

export function LaserProcess() {
  const [i, setI] = useState(0)
  const [q, setQ] = useState<number | null>(null)
  const [pick, setPick] = useState<number | null>(null)
  return (
    <Frame title="Processo de impressão laser" note="Sequência de 7 etapas usada nos objetivos CompTIA A+. A construção de cada impressora varia: consulte o manual de serviço do modelo.">
      <ol className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {LASER.map((s, j) => (
          <li key={s.n}><button onClick={() => setI(j)} aria-current={j === i ? 'step' : undefined} className={pill(j === i)}>{j + 1}. {s.n}</button></li>
        ))}
      </ol>
      <div aria-live="polite" className="flex flex-col gap-2 rounded-lg border border-line p-4">
        <span className="text-[14px] font-semibold text-ink">{i + 1}. {LASER[i].n}</span>
        <span className="text-[13.5px] leading-relaxed text-ink-2">{LASER[i].d}</span>
        <span className="flex gap-2 text-[13px] text-warn"><Icon name="warn" size={15} className="mt-0.5 shrink-0" /> <span><strong>Defeito associado:</strong> {LASER[i].defect}</span></span>
      </div>
      <div className="flex flex-col gap-2 rounded-lg border border-line p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={() => { let n = Math.floor(Math.random() * LASER.length); if (n === q) n = (n + 1) % LASER.length; setQ(n); setPick(null) }}>{q === null ? 'Desafio: qual etapa falhou?' : 'Outro defeito'}</Button>
        </div>
        {q !== null && (
          <>
            <span className="text-[13.5px] text-ink">Sintoma: <span className="text-ink-2">{LASER[q].sym}</span></span>
            <div className="flex flex-wrap gap-1.5">
              {LASER.map((s, j) => <button key={s.n} className={pill(pick === j)} onClick={() => setPick(j)}>{s.n}</button>)}
            </div>
            {pick !== null && <span aria-live="polite" className={`text-[13.5px] ${pick === q ? 'text-accent-ink' : 'text-warn'}`}>{pick === q ? 'Correto.' : 'Não é essa. Releia a descrição das etapas e tente de novo.'}</span>}
          </>
        )}
      </div>
    </Frame>
  )
}

// ------------------------------------------------------------ LEDs de diagnóstico
const LEDS = ['CPU', 'DRAM', 'VGA', 'BOOT'] as const
const LED_CASES: { id: string; label: string; stop: number | null; cause: string }[] = [
  { id: 'ok', label: 'Tudo encaixado', stop: null, cause: 'POST concluído: todos os LEDs apagaram e o sistema iniciou.' },
  { id: 'eps', label: 'Cabo EPS desconectado', stop: 0, cause: 'LED CPU aceso: processador sem alimentação (EPS), mal instalado ou sem suporte na BIOS.' },
  { id: 'ram', label: 'Memória mal encaixada', stop: 1, cause: 'LED DRAM aceso: módulo mal encaixado, slot errado, incompatível ou com defeito.' },
  { id: 'gpu', label: 'Placa de vídeo sem energia', stop: 2, cause: 'LED VGA aceso: placa de vídeo mal encaixada ou sem cabo PCIe, ou CPU sem vídeo integrado e sem GPU.' },
  { id: 'disk', label: 'SSD não detectado', stop: 3, cause: 'LED BOOT aceso: nenhum dispositivo inicializável. Confira se o SSD aparece na UEFI e a ordem de boot.' },
]

export function DebugLeds() {
  const [caseId, setCaseId] = useState('ram')
  const [mystery, setMystery] = useState<string | null>(null)
  const [guess, setGuess] = useState<string | null>(null)
  const [lit, setLit] = useState<number | null>(null)
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle')
  const timer = useRef<number | undefined>(undefined)
  const active = LED_CASES.find((c) => c.id === (mystery ?? caseId))!
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const run = (c = active) => {
    window.clearTimeout(timer.current)
    setState('running')
    setGuess(null)
    let k = 0
    const tick = () => {
      setLit(k)
      if (c.stop === k) { setState('done'); return }
      k += 1
      if (k >= LEDS.length) { setLit(null); setState('done'); return }
      timer.current = window.setTimeout(tick, 550)
    }
    tick()
  }
  const startMystery = () => {
    const c = LED_CASES[Math.floor(Math.random() * LED_CASES.length)]
    setMystery(c.id)
    run(c)
  }
  return (
    <Frame title="LEDs de diagnóstico (POST)" note="Comportamento genérico de placas com LEDs CPU/DRAM/VGA/BOOT. O significado exato de cada LED e de piscadas está no manual do modelo.">
      <div className="flex flex-wrap gap-1.5">
        {LED_CASES.map((c) => <button key={c.id} className={pill(!mystery && c.id === caseId)} onClick={() => { setMystery(null); setCaseId(c.id); setState('idle'); setLit(null) }}>{c.label}</button>)}
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line p-4" role="status" aria-label="LEDs da placa-mãe">
        {LEDS.map((n, j) => {
          const on = lit === j
          const stuck = state === 'done' && on
          return (
            <span key={n} className="flex items-center gap-2 font-mono text-[13px]">
              <span aria-hidden className={`h-3.5 w-3.5 rounded-full border ${on ? (stuck ? 'border-[#f87171] bg-[#ef4444] shadow-[0_0_10px_#ef4444]' : 'border-warn bg-warn shadow-[0_0_8px_var(--color-warn)]') : 'border-line-strong bg-sunken'}`} />
              <span className={on ? 'text-ink' : 'text-ink-3'}>{n}{stuck ? ' (aceso)' : ''}</span>
            </span>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => { setMystery(null); run(LED_CASES.find((c) => c.id === caseId)!) }} disabled={state === 'running'}>Ligar o PC</Button>
        <Button onClick={startMystery} disabled={state === 'running'}>Caso misterioso</Button>
      </div>
      {state === 'done' && !mystery && <p aria-live="polite" className="m-0 text-[13.5px] text-ink-2">{active.cause}</p>}
      {state === 'done' && mystery && (
        <div className="flex flex-col gap-2">
          <span className="text-[13.5px] text-ink">Qual é a causa mais provável?</span>
          <div className="flex flex-wrap gap-1.5">
            {LED_CASES.map((c) => <button key={c.id} className={pill(guess === c.id)} onClick={() => setGuess(c.id)}>{c.label}</button>)}
          </div>
          {guess && <span aria-live="polite" className={`text-[13.5px] ${guess === mystery ? 'text-accent-ink' : 'text-warn'}`}>{guess === mystery ? `Correto. ${active.cause}` : 'Não é isso. Observe em qual LED a sequência parou.'}</span>}
        </div>
      )}
    </Frame>
  )
}

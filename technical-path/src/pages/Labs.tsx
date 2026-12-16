import { useMemo, useState, type ReactNode } from 'react'
import { getLesson } from '../content/trilhas'
import { competencyName } from '../content/competencias'
import { Badge, Button, Card, Empty, Icon, LEVEL_LABEL, LinkButton, PageHeader } from '../components/ui'
import { actions, useAppState } from '../store/store'
import { LABS, labUnlocked } from '../store/selectors'
import { rng } from '../engines/assessment'
import { formatIp, parseIp, subnetInfo, validateHostConfig, type HostIssue } from '../engines/ipv4'
import { CATALOG, checkBuild, estimatePeakWatts, MISSIONS, missionResult, recommendedPsu, type Build } from '../engines/pcBuilder'
import { NotFound } from './shared'

export function LabsPage() {
  const s = useAppState()
  return (
    <>
      <PageHeader title="Laboratórios">Prática guiada por tarefas. A correção só aparece quando você envia: nada de resposta pronta durante o exercício. Aprovação gera evidência forte de competência e XP.</PageHeader>
      <div className="grid gap-3 md:grid-cols-3">
        {LABS.map((lab) => {
          const ok = labUnlocked(s, lab)
          const st = s.labs[lab.id]
          return (
            <Card key={lab.id} className={`flex flex-col gap-2 ${ok ? '' : 'opacity-75'}`}>
              <div className="flex items-center justify-between"><Badge tone="muted">{LEVEL_LABEL[lab.level]}</Badge>{st?.passedAt ? <Badge tone="accent"><Icon name="check" size={11} /> Aprovado</Badge> : st ? <Badge tone="info">{st.runs} tentativa(s)</Badge> : null}</div>
              <span className="text-[15px] font-semibold">{lab.title}</span>
              <span className="text-[13px] leading-relaxed text-ink-2">{lab.description}</span>
              <span className="text-[12px] text-ink-3">{lab.competencies.map((c) => `${c} · ${competencyName(c)}`).join(' / ')}</span>
              <div className="mt-auto pt-2">
                {ok ? <LinkButton variant={st?.passedAt ? 'secondary' : 'primary'} href={`#/lab/${lab.id}`}>{st ? 'Abrir laboratório' : 'Começar'}</LinkButton>
                  : <span className="flex items-center gap-2 text-[12.5px] text-ink-3"><Icon name="lock" size={13} /> Libera com a aprovação em “{getLesson(lab.requiresLesson)?.title}”</span>}
              </div>
            </Card>
          )
        })}
      </div>
    </>
  )
}

export function LabPage({ id }: { id: string }) {
  const s = useAppState()
  const lab = LABS.find((x) => x.id === id)
  if (!lab) return <NotFound what="Laboratório" />
  const header = <PageHeader back={{ href: '#/labs', label: 'Laboratórios' }} eyebrow={`Laboratório · ${LEVEL_LABEL[lab.level]}${s.labs[id]?.best ? ` · melhor resultado ${s.labs[id].best}%` : ''}`} title={lab.title}>{lab.description}</PageHeader>
  if (!labUnlocked(s, lab)) return <>{header}<Empty icon="lock" title="Laboratório bloqueado">Seja aprovado em “{getLesson(lab.requiresLesson)?.title}” para liberar.</Empty></>
  return <>{header}{id === 'bases' ? <BasesLab /> : id === 'ip-config' ? <IpLab /> : <PcLab />}</>
}

const inputCls = (state?: 'ok' | 'bad') => `h-10 w-full rounded-lg border bg-bg px-3 font-mono text-[14px] text-ink outline-none focus:border-accent ${state === 'ok' ? 'border-accent' : state === 'bad' ? 'border-[#a04a4a]' : 'border-line-strong'}`

// ---------------------------------------------------------------- bases
type Base = 'dec' | 'bin' | 'hex'
const BASE_LABEL: Record<Base, string> = { dec: 'decimal', bin: 'binário', hex: 'hexadecimal' }
const toBase = (n: number, b: Base) => (b === 'dec' ? String(n) : b === 'bin' ? n.toString(2) : n.toString(16).toUpperCase())
const PAIRS: [Base, Base][] = [['dec', 'bin'], ['bin', 'dec'], ['dec', 'hex'], ['hex', 'dec'], ['bin', 'hex'], ['hex', 'bin']]

function genBases(seed: number) {
  const r = rng(seed)
  return Array.from({ length: 12 }, (_, i) => {
    const [from, to] = PAIRS[i % PAIRS.length]
    const n = i < 6 ? 1 + Math.floor(r() * 255) : 256 + Math.floor(r() * 3840) // segunda metade: valores de 12 bits
    return { n, from, to }
  })
}
function checkBase(ans: string, n: number, to: Base) {
  const a = ans.trim().toLowerCase().replace(/^0x/, '').replace(/^0b/, '').replace(/\s+/g, '')
  if (!a) return false
  const v = to === 'dec' ? (/^\d+$/.test(a) ? parseInt(a, 10) : NaN) : to === 'bin' ? (/^[01]+$/.test(a) ? parseInt(a, 2) : NaN) : /^[0-9a-f]+$/.test(a) ? parseInt(a, 16) : NaN
  return v === n
}

function BasesLab() {
  const [seed, setSeed] = useState(() => Date.now() >>> 0)
  const items = useMemo(() => genBases(seed), [seed])
  const [ans, setAns] = useState<string[]>(() => Array(12).fill(''))
  const [done, setDone] = useState<null | { pct: number; ok: boolean }>(null)
  const res = items.map((it, i) => checkBase(ans[i], it.n, it.to))
  const submit = () => {
    const pct = Math.round((res.filter(Boolean).length / items.length) * 100)
    const ok = pct >= 80
    actions.labResult('bases', pct, ok, ['C01'], 'basico')
    setDone({ pct, ok })
  }
  return (
    <div className="flex flex-col gap-4">
      <Card className="text-[13.5px] leading-relaxed text-ink-2">Sem calculadora: use o método dos pesos e grupos de 4 bits para hexadecimal. Aceita resposta com ou sem prefixo (0x, 0b) e zeros à esquerda. Aprovação com <strong className="text-ink">80%</strong> (10 de 12).</Card>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((it, i) => (
          <Card key={i} className="flex flex-col gap-2 p-4">
            <label htmlFor={`b-${i}`} className="text-[13.5px] text-ink-2">
              <span className="font-mono text-[11.5px] text-ink-3">{String(i + 1).padStart(2, '0')} · </span>
              Converta <strong className="font-mono text-ink">{toBase(it.n, it.from)}</strong>{it.from !== 'dec' && <sub className="text-ink-3">{it.from === 'bin' ? '2' : '16'}</sub>} ({BASE_LABEL[it.from]}) para {BASE_LABEL[it.to]}
            </label>
            <input id={`b-${i}`} disabled={!!done} value={ans[i]} onChange={(e) => setAns(ans.map((x, j) => (j === i ? e.target.value : x)))} className={inputCls(done ? (res[i] ? 'ok' : 'bad') : undefined)} autoComplete="off" spellCheck={false} />
            {done && !res[i] && <span className="font-mono text-[12px] text-ink-3">Resposta: {toBase(it.n, it.to)}</span>}
          </Card>
        ))}
      </div>
      {done ? (
        <LabResult pct={done.pct} ok={done.ok} min={80} onRetry={() => { setSeed(Date.now() >>> 0); setAns(Array(12).fill('')); setDone(null); window.scrollTo({ top: 0 }) }} />
      ) : (
        <Button variant="primary" className="w-fit" onClick={submit}>Corrigir laboratório</Button>
      )}
    </div>
  )
}

function LabResult({ pct, ok, min, onRetry, children }: { pct: number; ok: boolean; min: number; onRetry: () => void; children?: ReactNode }) {
  return (
    <div className={`flex flex-col gap-3 rounded-xl border p-5 ${ok ? 'border-accent-line bg-accent-muted/30' : 'border-warn-line bg-warn-muted/40'}`} role="status">
      <span className={`text-[13px] font-semibold uppercase tracking-wide ${ok ? 'text-accent-ink' : 'text-warn'}`}>{ok ? 'Laboratório aprovado' : 'Ainda não aprovado'}</span>
      <span className="font-mono text-[28px] leading-none">{pct}%</span>
      <span className="text-[13.5px] text-ink-2">Mínimo {min}%. {ok ? 'Repetir gera outro exercício e um pouco de XP de manutenção (uma vez por dia).' : 'Revise os itens marcados e tente um novo conjunto.'}</span>
      {children}
      <Button className="w-fit" onClick={onRetry}>Novo exercício</Button>
    </div>
  )
}

// ---------------------------------------------------------------- IP
const ISSUE_MSG: Record<HostIssue, string> = {
  'ip-invalido': 'Endereço IP inválido.',
  'mascara-invalida': 'Máscara inválida (os bits 1 precisam ser contíguos, da esquerda para a direita).',
  'gateway-invalido': 'Gateway inválido.',
  'ip-e-endereco-de-rede': 'O IP é o endereço da própria rede: não pode ser usado por um host.',
  'ip-e-broadcast': 'O IP é o endereço de broadcast: não pode ser usado por um host.',
  'gateway-fora-da-rede': 'O gateway não está na mesma sub-rede do host.',
  'ip-igual-gateway': 'O IP do host é igual ao do gateway (conflito).',
  'ip-apipa': 'Endereço APIPA (169.254.x.x): não é configuração válida para esta rede.',
  'dns-invalido': 'DNS inválido.',
}
const NET = { network: '10.20.0.0', prefix: 24, gw: '10.20.0.1', dns: ['10.20.0.10', '10.20.0.11'], used: ['10.20.0.1', '10.20.0.10', '10.20.0.11', '10.20.0.20'], dhcp: [100, 199] }
const HOSTS = [
  { id: 'h1', name: 'FIN-PC07 (financeiro)', symptom: 'Nenhuma comunicação na rede.', cfg: { ip: '10.20.0.255', mask: '255.255.255.0', gateway: '10.20.0.1', dns: '10.20.0.10' } },
  { id: 'h2', name: 'RH-PC03 (recursos humanos)', symptom: 'Acessa o servidor de arquivos local, mas não sai para a internet.', cfg: { ip: '10.20.0.57', mask: '255.255.255.0', gateway: '10.20.1.1', dns: '10.20.0.10' } },
  { id: 'h3', name: 'COM-NB12 (comercial)', symptom: 'Internet abre, a intranet intranet.contoso.lab não abre, e a configuração foi feita “às pressas”.', cfg: { ip: '10.20.0.80', mask: '255.255.0.255', gateway: '10.20.0.1', dns: '8.8.8.8' } },
]

function hostProblems(cfg: { ip: string; mask: string; gateway: string; dns: string }, others: string[]): string[] {
  const out = validateHostConfig(cfg).map((c) => ISSUE_MSG[c])
  const ip = parseIp(cfg.ip)
  const mask = parseIp(cfg.mask)
  if (ip !== null && mask !== null && cfg.mask.trim() !== '255.255.255.0') out.push('A rede da empresa usa /24 (255.255.255.0).')
  if (ip !== null && formatIp((ip & 0xffffff00) >>> 0) !== NET.network) out.push('O IP não pertence à rede 10.20.0.0/24.')
  if (cfg.gateway.trim() !== NET.gw) out.push(`O gateway da rede é ${NET.gw}.`)
  if (!NET.dns.includes(cfg.dns.trim())) out.push('Use o DNS interno (10.20.0.10 ou 10.20.0.11): DNS público não resolve nomes do domínio interno.')
  if (NET.used.includes(cfg.ip.trim())) out.push('Este IP já está em uso por outro equipamento (conflito).')
  if (ip !== null) { const last = ip & 255; if (last >= NET.dhcp[0] && last <= NET.dhcp[1]) out.push('IP dentro da faixa do DHCP: pode gerar conflito com uma concessão.') }
  if (others.includes(cfg.ip.trim())) out.push('Mesmo IP de outra estação deste exercício (conflito).')
  return [...new Set(out)]
}

function genSubnets(seed: number) {
  const r = rng(seed)
  const prefixes = [26, 27, 28, 25, 29, 30]
  return Array.from({ length: 3 }, (_, i) => {
    const prefix = prefixes[Math.floor(r() * prefixes.length)]
    const base = i === 0 ? [192, 168, Math.floor(r() * 255)] : i === 1 ? [172, 16 + Math.floor(r() * 16), Math.floor(r() * 255)] : [10, Math.floor(r() * 255), Math.floor(r() * 255)]
    const ip = ((base[0] << 24) | (base[1] << 16) | (base[2] << 8) | (1 + Math.floor(r() * 253))) >>> 0
    return { ip: formatIp(ip), prefix, info: subnetInfo(ip, prefix) }
  })
}
const SUB_FIELDS = [['network', 'Endereço de rede'], ['broadcast', 'Broadcast'], ['firstHost', 'Primeiro host'], ['lastHost', 'Último host'], ['usableHosts', 'Hosts utilizáveis']] as const

function IpLab() {
  const [seed, setSeed] = useState(() => Date.now() >>> 0)
  const subs = useMemo(() => genSubnets(seed), [seed])
  const [a, setA] = useState<Record<string, string>>({})
  const [hosts, setHosts] = useState(() => HOSTS.map((h) => ({ ...h.cfg })))
  const [done, setDone] = useState<null | { pct: number; ok: boolean }>(null)
  const subOk = (i: number, f: (typeof SUB_FIELDS)[number][0]) => (a[`${i}-${f}`] ?? '').trim() === String(subs[i].info[f])
  const hostIssues = hosts.map((h, i) => hostProblems(h, hosts.filter((_, j) => j !== i).map((x) => x.ip.trim())))
  const submit = () => {
    const partA = subs.reduce((n, _, i) => n + SUB_FIELDS.filter(([f]) => subOk(i, f)).length, 0) / (subs.length * SUB_FIELDS.length)
    const partB = hostIssues.filter((x) => x.length === 0).length / HOSTS.length
    const pct = Math.round((partA * 0.5 + partB * 0.5) * 100)
    const ok = pct >= 80
    actions.labResult('ip-config', pct, ok, ['C15', 'C16'], 'intermediario')
    setDone({ pct, ok })
    window.scrollTo({ top: 0 })
  }
  const reset = () => { setSeed(Date.now() >>> 0); setA({}); setHosts(HOSTS.map((h) => ({ ...h.cfg }))); setDone(null); window.scrollTo({ top: 0 }) }
  return (
    <div className="flex flex-col gap-5">
      {done && <LabResult pct={done.pct} ok={done.ok} min={80} onRetry={reset}><span className="text-[13px] text-ink-2">Parte A e parte B valem 50% cada. Os erros estão marcados abaixo.</span></LabResult>}
      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[16px] font-semibold">Parte A · Cálculo de sub-redes</h2>
        <p className="m-0 text-[13.5px] text-ink-2">Para cada endereço, informe os dados da sub-rede. Use notação decimal com pontos.</p>
        <div className="grid gap-3 lg:grid-cols-3">
          {subs.map((sb, i) => (
            <Card key={i} className="flex flex-col gap-2.5 p-4">
              <span className="font-mono text-[15px] text-ink">{sb.ip}/{sb.prefix}</span>
              {SUB_FIELDS.map(([f, label]) => (
                <label key={f} className="flex flex-col gap-1 text-[12px] text-ink-3">
                  {label}
                  <input disabled={!!done} value={a[`${i}-${f}`] ?? ''} onChange={(e) => setA({ ...a, [`${i}-${f}`]: e.target.value })} className={inputCls(done ? (subOk(i, f) ? 'ok' : 'bad') : undefined)} autoComplete="off" spellCheck={false} />
                  {done && !subOk(i, f) && <span className="font-mono text-ink-3">Correto: {String(sb.info[f])}</span>}
                </label>
              ))}
            </Card>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[16px] font-semibold">Parte B · Corrija as estações</h2>
        <Card className="font-mono text-[12.5px] leading-relaxed text-ink-2">
          Rede da filial (fictícia): 10.20.0.0/24 · gateway 10.20.0.1 · DNS internos 10.20.0.10 e 10.20.0.11<br />
          Faixa do DHCP: 10.20.0.100–10.20.0.199 (não usar em IP fixo) · em uso: .1 (gateway), .10 e .11 (DNS), .20 (impressora)
        </Card>
        <div className="grid gap-3 lg:grid-cols-3">
          {HOSTS.map((h, i) => (
            <Card key={h.id} className="flex flex-col gap-2.5 p-4">
              <span className="text-[14px] font-semibold">{h.name}</span>
              <span className="text-[12.5px] text-ink-3">Sintoma: {h.symptom}</span>
              {(['ip', 'mask', 'gateway', 'dns'] as const).map((f) => (
                <label key={f} className="flex flex-col gap-1 text-[12px] text-ink-3">
                  {{ ip: 'Endereço IP', mask: 'Máscara', gateway: 'Gateway padrão', dns: 'DNS preferencial' }[f]}
                  <input disabled={!!done} value={hosts[i][f]} onChange={(e) => setHosts(hosts.map((x, j) => (j === i ? { ...x, [f]: e.target.value } : x)))} className={inputCls()} autoComplete="off" spellCheck={false} />
                </label>
              ))}
              {done && (hostIssues[i].length === 0
                ? <span className="flex items-center gap-1.5 text-[12.5px] text-accent-ink"><Icon name="check" size={13} /> Configuração correta</span>
                : <ul className="m-0 flex flex-col gap-1 pl-4 text-[12.5px] text-warn">{hostIssues[i].map((m) => <li key={m}>{m}</li>)}</ul>)}
            </Card>
          ))}
        </div>
      </section>
      {!done && <Button variant="primary" className="w-fit" onClick={submit}>Corrigir laboratório</Button>}
    </div>
  )
}

// ---------------------------------------------------------------- montagem de PC
const SLOTS = [
  { key: 'cpu', label: 'Processador', list: CATALOG.cpus, desc: (x: (typeof CATALOG.cpus)[number]) => `${x.socket} · ${x.cores} · ${x.mem.join('/')} · TDP ${x.tdp} W, pico ${x.peak} W · ${x.igpu ? 'com vídeo integrado' : 'sem vídeo integrado'} · ${x.boxCooler ? 'cooler na caixa' : 'sem cooler na caixa'}` },
  { key: 'board', label: 'Placa-mãe', list: CATALOG.boards, desc: (x: (typeof CATALOG.boards)[number]) => `${x.socket} · ${x.chipset} · ${x.mem} · ${x.form} · ${x.m2}` },
  { key: 'ram', label: 'Memória', list: CATALOG.ram, desc: (x: (typeof CATALOG.ram)[number]) => `${x.type} · ${x.modules} módulo(s) · ${x.totalGb} GB` },
  { key: 'gpu', label: 'Placa de vídeo (opcional)', list: CATALOG.gpus, desc: (x: (typeof CATALOG.gpus)[number]) => `consumo ~${x.power} W · fonte recomendada pelo fabricante ${x.recommendedPsu} W` },
  { key: 'cooler', label: 'Cooler (opcional)', list: CATALOG.coolers, desc: (x: (typeof CATALOG.coolers)[number]) => `soquetes ${x.sockets.join(', ')}` },
  { key: 'psu', label: 'Fonte', list: CATALOG.psus, desc: (x: (typeof CATALOG.psus)[number]) => `${x.watts} W` },
  { key: 'case', label: 'Gabinete', list: CATALOG.cases, desc: (x: (typeof CATALOG.cases)[number]) => `suporta ${x.supports.join(', ')}` },
] as const

function PcLab() {
  const s = useAppState()
  const [mi, setMi] = useState(0)
  const [builds, setBuilds] = useState<Build[]>(() => MISSIONS.map(() => ({ storage: [] })))
  const [checked, setChecked] = useState<(null | ReturnType<typeof missionResult>)[]>(() => MISSIONS.map(() => null))
  const [attempts, setAttempts] = useState<number[]>(() => MISSIONS.map(() => 0))
  const b = builds[mi]
  const m = MISSIONS[mi]
  const setB = (patch: Partial<Build>) => { setBuilds(builds.map((x, i) => (i === mi ? { ...x, ...patch } : x))); setChecked(checked.map((c, i) => (i === mi ? null : c))) }
  const issues = checked[mi] ? checkBuild(b) : []
  const verify = () => {
    const r = missionResult(m, b)
    const nextChecked = checked.map((c, i) => (i === mi ? r : c))
    setChecked(nextChecked)
    setAttempts(attempts.map((a, i) => (i === mi ? a + 1 : a)))
    const doneCount = nextChecked.filter((c) => c?.done).length
    if (r.done) actions.labResult('pc-builder', Math.round((doneCount / MISSIONS.length) * 100), doneCount === MISSIONS.length, ['C04', 'C05'], 'intermediario')
  }
  return (
    <div className="flex flex-col gap-4">
      <Card className="text-[13.5px] leading-relaxed text-ink-2">
        Escolha as peças e clique em <strong className="text-ink">Verificar montagem</strong>. A verificação aponta erros de compatibilidade e quais requisitos da missão faltam, mas não indica a peça certa. Aprovação: concluir as duas missões{s.labs['pc-builder']?.passedAt ? ' (já aprovado)' : ''}. Catálogo didático com especificações de fabricantes; não considera preços nem disponibilidade.
      </Card>
      <div className="flex flex-wrap gap-2" role="tablist">
        {MISSIONS.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={i === mi} onClick={() => setMi(i)} className={`min-h-10 rounded-lg border px-3 text-[13px] ${i === mi ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line-strong text-ink-2'}`}>
            {checked[i]?.done && '✓ '}{x.title}
          </button>
        ))}
      </div>
      <Card className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold">{m.title}</span><span className="text-[13.5px] leading-relaxed text-ink-2">{m.brief}</span></Card>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid content-start gap-3 sm:grid-cols-2">
          {SLOTS.map((slot) => {
            const val = b[slot.key as keyof Build] as string | undefined
            const sel = (slot.list as readonly { id: string; name: string }[]).find((x) => x.id === val)
            return (
              <Card key={slot.key} className="flex flex-col gap-1.5 p-4">
                <label htmlFor={`pc-${slot.key}`} className="text-[12px] text-ink-3">{slot.label}</label>
                <select id={`pc-${slot.key}`} value={val ?? ''} onChange={(e) => setB({ [slot.key]: e.target.value || undefined } as Partial<Build>)} className="h-10 w-full min-w-0 rounded-lg border border-line-strong bg-bg px-2 text-[13.5px] text-ink">
                  <option value="">{slot.key === 'gpu' || slot.key === 'cooler' ? 'Nenhum' : 'Selecione…'}</option>
                  {(slot.list as readonly { id: string; name: string }[]).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </select>
                {sel && <span className="text-[12px] text-ink-3">{(slot.desc as (x: unknown) => string)(sel)}</span>}
              </Card>
            )
          })}
          <Card className="flex flex-col gap-2 p-4 sm:col-span-2">
            <span className="text-[12px] text-ink-3">Armazenamento (um ou mais)</span>
            {CATALOG.storage.map((st) => (
              <label key={st.id} className="flex items-center gap-2.5 text-[13.5px] text-ink-2">
                <input type="checkbox" className="accent-[#34D399]" checked={b.storage.includes(st.id)} onChange={() => setB({ storage: b.storage.includes(st.id) ? b.storage.filter((x) => x !== st.id) : [...b.storage, st.id] })} />
                {st.name}
              </label>
            ))}
          </Card>
        </div>
        <div className="flex flex-col gap-3 lg:sticky lg:top-6 lg:self-start">
          <Button variant="primary" onClick={verify}>Verificar montagem</Button>
          <span className="text-[12px] text-ink-3">Verificações nesta missão: {attempts[mi]}</span>
          {checked[mi] && (
            <>
              <Card className="flex flex-col gap-2 p-4" >
                <span className="text-[13px] font-semibold">Compatibilidade</span>
                {issues.length === 0 ? <span className="text-[13px] text-accent-ink">Nenhum problema encontrado.</span> : issues.map((i) => (
                  <span key={i.code + i.message} className={`flex gap-2 text-[12.5px] ${i.severity === 'erro' ? 'text-[#f2a3a3]' : i.severity === 'aviso' ? 'text-warn' : 'text-ink-2'}`}>
                    <Icon name={i.severity === 'erro' ? 'x' : i.severity === 'aviso' ? 'warn' : 'info'} size={14} className="mt-0.5" />{i.message}
                  </span>
                ))}
                {b.cpu && <span className="border-t border-line pt-2 font-mono text-[12px] text-ink-3">Pico estimado: {estimatePeakWatts(b)} W · fonte recomendada: ≥ {recommendedPsu(b)} W</span>}
              </Card>
              <Card className="flex flex-col gap-2 p-4">
                <span className="text-[13px] font-semibold">Requisitos da missão</span>
                {checked[mi]!.reqs.map((r) => <span key={r.label} className={`flex gap-2 text-[12.5px] ${r.met ? 'text-accent-ink' : 'text-ink-2'}`}><Icon name={r.met ? 'check' : 'x'} size={14} className="mt-0.5" />{r.label}</span>)}
                {checked[mi]!.done && <span className="text-[13px] font-medium text-accent-ink">Missão concluída.</span>}
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

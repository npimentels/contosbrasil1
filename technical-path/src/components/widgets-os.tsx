// Widgets interativos da Trilha 03 (Sistemas Operacionais). A lógica está em engines/os.ts.
import { useState } from 'react'
import { EVENTS, filterEvents, octalToPerms, permString, permsToOctal, permWarnings, searchShell, type EventLevel, type EventLog, type WinEvent } from '../engines/os'
import { Badge } from './ui'
import { Frame, pill } from './widget-frame'

const fieldCls = 'h-10 w-full min-w-0 rounded-lg border border-line-strong bg-bg px-3 font-mono text-[14px] text-ink outline-none focus:border-accent'
const selCls = 'h-10 w-full min-w-0 rounded-lg border border-line-strong bg-bg px-2 text-[13.5px] text-ink outline-none focus:border-accent'

// ------------------------------------------------------------ calculadora chmod
const WHO = ['Dono (u)', 'Grupo (g)', 'Outros (o)']
const WHAT = ['r · ler', 'w · gravar', 'x · executar']
const PRESETS: [string, string][] = [['644', 'arquivo comum'], ['600', 'arquivo privado'], ['755', 'script ou pasta pública'], ['750', 'pasta da equipe'], ['777', 'tudo para todos']]

export function ChmodCalc() {
  const [bits, setBits] = useState<boolean[]>(octalToPerms('640')!)
  const [txt, setTxt] = useState('640')
  const [dir, setDir] = useState(false)
  const oct = permsToOctal(bits)
  const set = (b: boolean[]) => { setBits(b); setTxt(permsToOctal(b)) }
  const onTxt = (v: string) => { setTxt(v); const b = octalToPerms(v); if (b) setBits(b) }
  const warns = permWarnings(bits)
  const name = dir ? 'equipe' : 'relatorio.sh'
  return (
    <Frame title="Calculadora de permissões (chmod)" note="Simulação: nenhum arquivo real é alterado. Usuário, grupo e arquivo fictícios.">
      <div className="flex flex-wrap gap-1.5">
        <button className={pill(!dir)} onClick={() => setDir(false)}>Arquivo</button>
        <button className={pill(dir)} onClick={() => setDir(true)}>Diretório</button>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-label="Permissões">
        {WHO.map((w, g) => (
          <div key={w} className="flex flex-col gap-1.5 rounded-lg border border-line p-3">
            <span className="text-[12px] uppercase tracking-[0.06em] text-ink-3">{w} · <span className="font-mono text-accent-ink">{oct[g]}</span></span>
            {WHAT.map((x, i) => {
              const k = g * 3 + i
              return (
                <button key={x} aria-pressed={bits[k]} onClick={() => set(bits.map((v, j) => (j === k ? !v : v)))}
                  className={`flex h-9 items-center justify-between rounded-md border px-3 text-[13px] ${bits[k] ? 'border-accent bg-accent-muted text-accent-ink' : 'border-dashed border-line-strong text-ink-3 hover:bg-surface-2'}`}>
                  <span>{x}</span><span className="font-mono text-[12px]">{bits[k] ? ['4', '2', '1'][i] : '0'}</span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">
        Ou digite o valor octal (3 dígitos de 0 a 7)
        <input value={txt} onChange={(e) => onTxt(e.target.value)} className={fieldCls} inputMode="numeric" maxLength={3} spellCheck={false} aria-invalid={!octalToPerms(txt)} />
      </label>
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map(([o, d]) => <button key={o} className={pill(oct === o)} onClick={() => set(octalToPerms(o)!)}>{o} · {d}</button>)}
      </div>
      <div aria-live="polite" className="flex flex-col gap-2 rounded-lg border border-line bg-bg p-4 font-mono text-[13px] text-ink-2">
        <span><span className="text-ink-3">$</span> chmod {oct} {name}</span>
        <span><span className="text-ink-3">$</span> ls -l{dir ? 'd' : ''} {name}</span>
        <span className="break-all text-ink">{permString(bits, dir ? 'd' : '-')} 1 ana financeiro 4096 mar 3 10:12 {name}</span>
      </div>
      {dir && <p className="m-0 text-[13px] text-ink-2">Em diretórios: <strong className="text-ink">r</strong> lista os nomes, <strong className="text-ink">w</strong> cria e apaga arquivos dentro, <strong className="text-ink">x</strong> permite entrar (cd) e acessar os arquivos.</p>}
      {warns.map((w) => <p key={w} className="m-0 rounded-lg border border-warn/40 bg-warn-muted px-3 py-2 text-[13px] text-warn">{w}</p>)}
    </Frame>
  )
}

// ------------------------------------------------------------ tradutor de comandos
export function ShellTranslator() {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const rows = searchShell(q)
  const r = rows[Math.min(sel, rows.length - 1)]
  return (
    <Frame title="CMD × PowerShell × Linux" note="Equivalências para tarefas comuns. Os comandos não são executados aqui. Opções e saída variam entre versões.">
      <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">
        Buscar tarefa ou comando
        <input value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }} className={fieldCls} placeholder="ex.: processo, ping, grep" spellCheck={false} />
      </label>
      <div className="flex max-h-48 flex-wrap gap-1.5 overflow-y-auto">
        {rows.map((x, i) => <button key={x.task} className={pill(r === x)} onClick={() => setSel(i)}>{x.task}</button>)}
      </div>
      {r ? (
        <div aria-live="polite" className="flex flex-col gap-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {([['CMD', r.cmd, 'C:\\>'], ['PowerShell', r.ps, 'PS>'], ['Linux (bash)', r.sh, '$']] as const).map(([t, c, pr]) => (
              <div key={t} className="flex min-w-0 flex-col gap-1.5 rounded-lg border border-line p-3">
                <span className="text-[12px] uppercase tracking-[0.06em] text-ink-3">{t}</span>
                <code className="break-words rounded bg-bg px-2 py-1.5 font-mono text-[13px] text-accent-ink"><span className="text-ink-3">{pr} </span>{c}</code>
              </div>
            ))}
          </div>
          {r.note && <p className="m-0 text-[13px] text-ink-2">{r.note}</p>}
        </div>
      ) : <p className="m-0 text-[13.5px] text-ink-2">Nenhuma tarefa encontrada.</p>}
    </Frame>
  )
}

// ------------------------------------------------------------ Visualizador de Eventos
const LEVELS: EventLevel[] = ['Crítico', 'Erro', 'Aviso', 'Informações']
const LOGS: (EventLog | 'todos')[] = ['todos', 'Sistema', 'Aplicativo', 'Segurança']
const levelTone = (l: EventLevel) => (l === 'Crítico' || l === 'Erro' ? 'warn' : l === 'Aviso' ? 'info' : 'muted') as 'warn' | 'info' | 'muted'
const MISSIONS: { q: string; ids: number[]; a: string }[] = [
  { q: 'O computador desligou sozinho à tarde. Que eventos comprovam?', ids: [41, 6008], a: 'Kernel-Power 41 (crítico) e EventLog 6008: desligamento inesperado às 14:02. Não diz a causa sozinho: investigue energia, temperatura e o disco.' },
  { q: 'Qual serviço falhou ao iniciar, e por quê?', ids: [7000], a: 'Service Control Manager 7000: Agente de Backup Contoso, arquivo não encontrado. Verifique se o programa foi removido ou o caminho mudou.' },
  { q: 'Houve sinal de problema físico no disco?', ids: [7], a: 'disk 7: bloco inválido no Harddisk0. Faça backup e verifique o SMART (Trilha 02).' },
  { q: 'Quem reiniciou o computador às 18:10?', ids: [1074], a: 'User32 1074: reinício iniciado em nome de CONTOSO\\ana.lima. Reinício planejado, não falha.' },
]

export function EventFilter() {
  const [log, setLog] = useState<EventLog | 'todos'>('Sistema')
  const [levels, setLevels] = useState<EventLevel[]>([])
  const [source, setSource] = useState('')
  const [id, setId] = useState('')
  const [open, setOpen] = useState<WinEvent | null>(null)
  const [mi, setMi] = useState<number | null>(null)
  const list = filterEvents(EVENTS, { log, levels, source, id })
  const sources = [...new Set(EVENTS.filter((e) => log === 'todos' || e.log === log).map((e) => e.source))].sort()
  const toggle = (l: EventLevel) => setLevels(levels.includes(l) ? levels.filter((x) => x !== l) : [...levels, l])
  const solved = mi !== null && list.length > 0 && list.every((e) => MISSIONS[mi].ids.includes(e.id)) && MISSIONS[mi].ids.every((x) => list.some((e) => e.id === x))
  return (
    <Frame title="Visualizador de Eventos: filtrar o log" note="Eventos fictícios do computador PC-FIN-07. Origens, IDs e níveis correspondem a eventos reais do Windows; os textos são aproximados.">
      <div className="flex flex-col gap-2 rounded-lg border border-line p-3">
        <span className="text-[12px] uppercase tracking-[0.06em] text-ink-3">Missão (opcional)</span>
        <div className="flex flex-wrap gap-1.5">
          {MISSIONS.map((m, i) => <button key={m.q} className={pill(mi === i)} onClick={() => setMi(mi === i ? null : i)}>{i + 1}</button>)}
        </div>
        {mi !== null && (
          <div aria-live="polite" className="flex flex-col gap-1 text-[13.5px]">
            <span className="text-ink">{MISSIONS[mi].q}</span>
            {solved ? <span className="text-accent-ink">✓ Filtro certo. {MISSIONS[mi].a}</span> : <span className="text-ink-3">Use os filtros até a lista mostrar só os eventos que respondem à pergunta.</span>}
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">Log
          <select value={log} onChange={(e) => { setLog(e.target.value as EventLog | 'todos'); setSource('') }} className={selCls}>
            {LOGS.map((l) => <option key={l} value={l}>{l === 'todos' ? 'Todos' : l}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">Origem
          <select value={source} onChange={(e) => setSource(e.target.value)} className={selCls}>
            <option value="">Todas</option>
            {sources.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">IDs do evento
          <input value={id} onChange={(e) => setId(e.target.value)} className={fieldCls} placeholder="ex.: 41, 6008" spellCheck={false} />
        </label>
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Nível">
        {LEVELS.map((l) => <button key={l} aria-pressed={levels.includes(l)} className={pill(levels.includes(l))} onClick={() => toggle(l)}>{l}</button>)}
        <span className="self-center text-[12.5px] text-ink-3">{list.length} de {EVENTS.length} eventos</span>
      </div>
      <div className="flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line">
        {list.map((e) => (
          <button key={e.n} onClick={() => setOpen(open?.n === e.n ? null : e)} aria-expanded={open?.n === e.n}
            className={`flex flex-col gap-1 px-3 py-2 text-left text-[13px] hover:bg-surface-2 ${open?.n === e.n ? 'bg-surface-2' : ''}`}>
            <span className="flex flex-wrap items-center gap-2">
              <Badge tone={levelTone(e.level)}>{e.level}</Badge>
              <span className="font-mono text-[12px] text-ink-3">{e.when}</span>
              <span className="text-ink">{e.source}</span>
              <span className="font-mono text-[12px] text-ink-2">ID {e.id}</span>
              <span className="text-[12px] text-ink-3">{e.log}</span>
            </span>
            {open?.n === e.n && <span className="text-[13px] leading-relaxed text-ink-2">{e.text}</span>}
          </button>
        ))}
        {list.length === 0 && <span className="px-3 py-3 text-[13px] text-ink-3">Nenhum evento corresponde ao filtro.</span>}
      </div>
    </Frame>
  )
}

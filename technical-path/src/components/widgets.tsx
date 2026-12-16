import { useMemo, useState, type ReactNode } from 'react'
import type { WidgetName } from '../content/types'
import { Md } from '../lib/md'
import { Badge, Button, Icon } from './ui'

function Frame({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <section aria-label={title} className="not-prose flex flex-col gap-3 rounded-xl border border-accent-line/60 bg-sunken/60 p-4 sm:p-5">
      <span className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.07em] text-accent-ink"><Icon name="lab" size={14} /> Interativo · {title}</span>
      {children}
      {note && <span className="text-[12px] text-ink-3">{note}</span>}
    </section>
  )
}

const pill = (active: boolean) =>
  `min-h-9 rounded-lg border px-3 text-[13px] transition-colors ${active ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line-strong text-ink-2 hover:bg-surface-2'}`

// ---------------------------------------------------------------- bits
function BitToggler() {
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0])
  const [target, setTarget] = useState<number | null>(null)
  const value = bits.reduce((s, b, i) => s + b * 2 ** (7 - i), 0)
  const hex = value.toString(16).toUpperCase().padStart(2, '0')
  const hit = target !== null && value === target
  return (
    <Frame title="Bits de um byte">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Bits, do mais significativo ao menos significativo">
        {bits.map((b, i) => (
          <button key={i} aria-pressed={b === 1} aria-label={`Bit de peso ${2 ** (7 - i)}: ${b}`} onClick={() => setBits(bits.map((x, j) => (j === i ? 1 - x : x)))}
            className={`flex w-[calc(12.5%-6px)] min-w-10 flex-col items-center gap-1 rounded-lg border py-2 font-mono transition-colors ${b ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line-strong text-ink-3 hover:bg-surface-2'}`}>
            <span className="text-[20px] leading-none">{b}</span>
            <span className="text-[10.5px] text-ink-3">{2 ** (7 - i)}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 font-mono text-[13px]">
        <div className="rounded-lg border border-line p-2.5"><span className="block text-[11px] text-ink-3">Binário</span>{bits.join('')}</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block text-[11px] text-ink-3">Decimal</span>{value}</div>
        <div className="rounded-lg border border-line p-2.5"><span className="block text-[11px] text-ink-3">Hexadecimal</span>0x{hex}</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-[13px]">
        <Button onClick={() => { setTarget(Math.floor(Math.random() * 256)); setBits([0, 0, 0, 0, 0, 0, 0, 0]) }}>Desafio: monte um número</Button>
        <Button variant="ghost" onClick={() => setBits([0, 0, 0, 0, 0, 0, 0, 0])}>Zerar</Button>
        {target !== null && (
          <span aria-live="polite" className={hit ? 'text-accent-ink' : 'text-ink-2'}>
            Monte <strong className="font-mono">{target}</strong> em binário. {hit ? 'Correto!' : ''}
          </span>
        )}
      </div>
    </Frame>
  )
}

// ---------------------------------------------------------------- unidades
const UNITS = [
  { u: 'B', f: 1 }, { u: 'KB', f: 1e3 }, { u: 'MB', f: 1e6 }, { u: 'GB', f: 1e9 }, { u: 'TB', f: 1e12 },
  { u: 'KiB', f: 2 ** 10 }, { u: 'MiB', f: 2 ** 20 }, { u: 'GiB', f: 2 ** 30 }, { u: 'TiB', f: 2 ** 40 },
]
const fmt = (n: number) => (n >= 1e15 || (n > 0 && n < 0.001) ? n.toExponential(3) : n.toLocaleString('pt-BR', { maximumFractionDigits: 3 }))

function UnitConverter() {
  const [mode, setMode] = useState<'arm' | 'rede'>('arm')
  const [val, setVal] = useState('1')
  const [unit, setUnit] = useState('TB')
  const [mbps, setMbps] = useState('300')
  const n = Number(val.replace(',', '.'))
  const bytes = Number.isFinite(n) && n >= 0 ? n * UNITS.find((x) => x.u === unit)!.f : NaN
  const sp = Number(mbps.replace(',', '.'))
  return (
    <Frame title="Conversor de unidades" note="Prefixos decimais (SI): KB, MB, GB, TB. Prefixos binários (IEC): KiB, MiB, GiB, TiB. O Windows Explorer calcula em base 2, mas exibe os rótulos GB/TB.">
      <div className="flex gap-2">
        <button className={pill(mode === 'arm')} onClick={() => setMode('arm')}>Armazenamento</button>
        <button className={pill(mode === 'rede')} onClick={() => setMode('rede')}>Velocidade de rede</button>
      </div>
      {mode === 'arm' ? (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="uc-v">Valor</label>
            <input id="uc-v" inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} className="h-10 w-32 rounded-lg border border-line-strong bg-bg px-3 font-mono text-[14px] text-ink outline-none focus:border-accent" />
            <label className="sr-only" htmlFor="uc-u">Unidade</label>
            <select id="uc-u" value={unit} onChange={(e) => setUnit(e.target.value)} className="h-10 rounded-lg border border-line-strong bg-bg px-2 font-mono text-[14px] text-ink">
              {UNITS.map((x) => <option key={x.u}>{x.u}</option>)}
            </select>
          </div>
          {Number.isNaN(bytes) ? <span className="text-[13px] text-warn">Digite um número válido (maior ou igual a zero).</span> : (
            <>
              <div className="grid gap-2 sm:grid-cols-2">
                {[UNITS.slice(0, 5), UNITS.slice(5)].map((g, gi) => (
                  <div key={gi} className="rounded-lg border border-line p-3 font-mono text-[12.5px]">
                    <span className="mb-1 block font-sans text-[11px] text-ink-3">{gi === 0 ? 'Decimal (base 10)' : 'Binário (base 2)'}</span>
                    {(gi === 1 ? [UNITS[0], ...g] : g).map((x) => <div key={x.u} className="flex justify-between gap-3"><span className="text-ink-3">{x.u}</span><span>{fmt(bytes / x.f)}</span></div>)}
                  </div>
                ))}
              </div>
              <p className="m-0 text-[13px] text-ink-2">O Windows exibiria cerca de <strong className="font-mono text-ink">{fmt(bytes / 2 ** 30)} “GB”</strong> (na verdade GiB) para essa quantidade.</p>
            </>
          )}
        </>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <label htmlFor="uc-m" className="text-[13px] text-ink-2">Link de</label>
            <input id="uc-m" inputMode="decimal" value={mbps} onChange={(e) => setMbps(e.target.value)} className="h-10 w-28 rounded-lg border border-line-strong bg-bg px-3 font-mono text-[14px] text-ink outline-none focus:border-accent" />
            <span className="font-mono text-[13px] text-ink-2">Mbit/s</span>
          </div>
          {Number.isFinite(sp) && sp > 0 ? (
            <p className="m-0 text-[13px] leading-relaxed text-ink-2">
              Máximo teórico: <strong className="font-mono text-ink">{fmt(sp / 8)} MB/s</strong> (÷ 8). Na prática, cabeçalhos de protocolo e outras perdas reduzem o valor. Um arquivo de 1 GB levaria pelo menos <strong className="font-mono text-ink">{fmt(1e9 / ((sp * 1e6) / 8))} s</strong>.
            </p>
          ) : <span className="text-[13px] text-warn">Digite uma velocidade maior que zero.</span>}
        </>
      )}
    </Frame>
  )
}

// ---------------------------------------------------------------- ciclo de instrução
const PROGRAM = ['LOAD 4', 'ADD 5', 'STORE 6', 'HALT']
interface Cpu { pc: number; ir: string; acc: number; mem: (string | number)[]; phase: 0 | 1 | 2; halted: boolean; msg: string; hl: number | null }
const cpu0 = (): Cpu => ({ pc: 0, ir: '—', acc: 0, mem: [...PROGRAM, 7, 5, 0], phase: 0, halted: false, msg: 'Pronto. O programa soma os valores dos endereços 4 e 5 e guarda o resultado no endereço 6. Clique em “Próxima etapa”.', hl: null })

function stepCpu(c: Cpu): Cpu {
  if (c.halted) return c
  if (c.phase === 0) {
    const ir = String(c.mem[c.pc])
    return { ...c, ir, pc: c.pc + 1, phase: 1, hl: c.pc, msg: `BUSCA: a UC envia o endereço do PC (${c.pc}) à memória; a instrução “${ir}” vem pelo barramento para o registrador de instrução (IR). O PC avança para ${c.pc + 1}.` }
  }
  const [op, arg] = c.ir.split(' ')
  if (c.phase === 1) {
    const what: Record<string, string> = { LOAD: 'copiar um valor da memória para o acumulador', ADD: 'somar um valor da memória ao acumulador (trabalho da ULA)', STORE: 'gravar o acumulador na memória', HALT: 'parar a execução' }
    return { ...c, phase: 2, hl: null, msg: `DECODIFICAÇÃO: a unidade de controle interpreta “${op}”: ${what[op]}${arg ? `, operando no endereço ${arg}` : ''}.` }
  }
  const a = Number(arg)
  if (op === 'LOAD') return { ...c, acc: Number(c.mem[a]), phase: 0, hl: a, msg: `EXECUÇÃO: ACC ← memória[${a}] = ${c.mem[a]}.` }
  if (op === 'ADD') return { ...c, acc: c.acc + Number(c.mem[a]), phase: 0, hl: a, msg: `EXECUÇÃO: a ULA soma ${c.acc} + ${c.mem[a]} = ${c.acc + Number(c.mem[a])}. O resultado fica no ACC.` }
  if (op === 'STORE') return { ...c, mem: c.mem.map((v, i) => (i === a ? c.acc : v)), phase: 0, hl: a, msg: `EXECUÇÃO: memória[${a}] ← ACC (${c.acc}). Instruções e dados estão na mesma memória: é o modelo de programa armazenado.` }
  return { ...c, halted: true, hl: null, msg: 'EXECUÇÃO: HALT. Fim do programa. Uma CPU real repete esse ciclo bilhões de vezes por segundo, com pipeline e várias instruções em paralelo.' }
}

function VonNeumannCycle() {
  const [c, setC] = useState(cpu0)
  const phases = ['Busca', 'Decodificação', 'Execução']
  const active = c.halted ? -1 : c.phase === 0 ? (c.ir === '—' ? -1 : 2) : c.phase - 1
  return (
    <Frame title="Ciclo busca → decodificação → execução" note="Modelo didático simplificado (acumulador único). CPUs x86 reais têm muitos registradores, pipeline e execução fora de ordem.">
      <div className="flex gap-1.5" aria-hidden="true">
        {phases.map((p, i) => <span key={p} className={`flex-1 rounded-md border px-2 py-1.5 text-center text-[12px] ${i === active ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line text-ink-3'}`}>{p}</span>)}
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-2 rounded-lg border border-line p-3">
          <span className="text-[11px] uppercase tracking-wide text-ink-3">CPU</span>
          {[['PC', c.pc], ['IR', c.ir], ['ACC', c.acc]].map(([k, v]) => (
            <div key={k} className="flex justify-between font-mono text-[13px]"><span className="text-ink-3">{k}</span><span className="text-ink">{v}</span></div>
          ))}
        </div>
        <div className="rounded-lg border border-line p-3">
          <span className="text-[11px] uppercase tracking-wide text-ink-3">Memória principal</span>
          <div className="mt-1.5 grid grid-cols-1 gap-1 font-mono text-[12.5px]">
            {c.mem.map((v, i) => (
              <div key={i} className={`flex justify-between rounded px-2 py-0.5 ${c.hl === i ? 'bg-accent-muted text-accent-ink' : i === c.pc && !c.halted ? 'bg-surface-2' : ''}`}>
                <span className="text-ink-3">[{i}]</span><span>{v}</span><span className="w-12 text-right text-[10.5px] text-ink-3">{i < 4 ? 'instr.' : 'dado'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p aria-live="polite" className="m-0 min-h-[3.2em] text-[13.5px] leading-relaxed text-ink-2">{c.msg}</p>
      <div className="flex gap-2">
        <Button variant="primary" onClick={() => setC(stepCpu(c))} disabled={c.halted}>Próxima etapa</Button>
        <Button variant="ghost" onClick={() => setC(cpu0())}>Reiniciar</Button>
      </div>
    </Frame>
  )
}

// ---------------------------------------------------------------- boot
const BOOT = {
  uefi: [
    ['Energia', 'O botão liga a fonte, que estabiliza as tensões e sinaliza “Power Good” à placa-mãe. A CPU sai do reset e começa a executar o firmware.', 'Nada liga, ou liga e desliga: cabo, tomada, fonte, botão do gabinete.'],
    ['Firmware UEFI', 'O código gravado na flash da placa-mãe inicializa CPU, memória e chipset.', 'Bipes ou LEDs de diagnóstico da placa. Memória mal encaixada é causa clássica.'],
    ['POST e dispositivos', 'Teste e inicialização de controladoras, vídeo, USB e armazenamento. Aparece a tela do fabricante; aqui se entra no setup (tecla varia: Del, F2, F10…).', 'Data e hora erradas a cada boot: bateria CMOS fraca.'],
    ['Gerenciador de boot', 'O UEFI consulta a ordem de boot guardada na NVRAM e procura a entrada válida.', '“No bootable device”: disco não detectado, ordem de boot errada ou modo de boot alterado.'],
    ['Carregador .efi + Secure Boot', 'Carrega da partição de sistema EFI (FAT32) o arquivo \\EFI\\Microsoft\\Boot\\bootmgfw.efi. Com Secure Boot, a assinatura é verificada antes da execução.', 'Mídia com carregador não assinado não inicia com Secure Boot ligado.'],
    ['Windows Boot Manager', 'Lê o BCD (Boot Configuration Data) e carrega o winload.efi.', 'BCD corrompido: o Windows oferece o Ambiente de Recuperação (WinRE).'],
    ['Kernel e drivers', 'O winload carrega o kernel (ntoskrnl.exe) e os drivers de inicialização. Com BitLocker, o TPM libera a chave se as medições do boot conferirem.', 'Tela de recuperação do BitLocker após mudança no firmware; INACCESSIBLE_BOOT_DEVICE após trocar o modo da controladora (ex.: AHCI ↔ RAID).'],
    ['Logon', 'Serviços iniciam e a tela de logon aparece.', 'Lentidão nesta fase costuma estar em serviços, políticas de grupo ou perfil do usuário, não no firmware.'],
  ],
  bios: [
    ['Energia', 'Mesma etapa elétrica: fonte, Power Good, CPU sai do reset.', 'Nada liga: fonte, cabo, botão.'],
    ['BIOS e POST', 'O BIOS executa o POST e inicializa os dispositivos básicos.', 'Bipes de erro (o código varia por fabricante).'],
    ['Leitura do MBR', 'O BIOS lê o primeiro setor (512 bytes) do disco escolhido na ordem de boot: o MBR, com código de boot e tabela de partições.', '“Operating system not found”, “Missing operating system”.'],
    ['Partição ativa (VBR)', 'O código do MBR encontra a partição marcada como ativa e carrega o setor de boot dela.', 'Partição ativa errada: o PC não inicia.'],
    ['bootmgr + BCD', 'O setor de boot carrega o bootmgr, que lê o BCD e chama o winload.exe.', '“BOOTMGR is missing”.'],
    ['Kernel e logon', 'Kernel, drivers, serviços e tela de logon.', 'Mesmas causas da etapa UEFI equivalente.'],
  ],
} as const

function BootSequence() {
  const [mode, setMode] = useState<'uefi' | 'bios'>('uefi')
  const [i, setI] = useState(0)
  const list = BOOT[mode]
  const [title, text, fail] = list[i]
  return (
    <Frame title="Sequência de inicialização" note="Fluxo simplificado para fins didáticos. Nomes de teclas e mensagens variam por fabricante e versão.">
      <div className="flex flex-wrap gap-2">
        <button className={pill(mode === 'uefi')} onClick={() => { setMode('uefi'); setI(0) }}>UEFI + GPT (atual)</button>
        <button className={pill(mode === 'bios')} onClick={() => { setMode('bios'); setI(0) }}>BIOS + MBR (legado)</button>
      </div>
      <ol className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {list.map((s, j) => (
          <li key={s[0]}>
            <button onClick={() => setI(j)} aria-current={j === i ? 'step' : undefined} className={`min-h-8 rounded-md border px-2 text-[12px] ${j === i ? 'border-accent bg-accent-muted text-accent-ink' : j < i ? 'border-line text-ink-2' : 'border-line text-ink-3'}`}>{j + 1}. {s[0]}</button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="flex flex-col gap-2 rounded-lg border border-line p-4">
        <span className="text-[14px] font-semibold text-ink">{i + 1}. {title}</span>
        <span className="text-[13.5px] leading-relaxed text-ink-2">{text}</span>
        <span className="flex gap-2 text-[13px] text-warn"><Icon name="warn" size={15} className="mt-0.5" /> <span><strong>Se falhar aqui:</strong> {fail}</span></span>
      </div>
      <div className="flex gap-2">
        <Button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Anterior</Button>
        <Button variant="primary" onClick={() => setI(Math.min(list.length - 1, i + 1))} disabled={i === list.length - 1}>Próxima etapa</Button>
      </div>
    </Frame>
  )
}

// ---------------------------------------------------------------- matriz de prioridade
const LV = ['Alto', 'Médio', 'Baixo'] as const
const PRIO = [[1, 2, 3], [2, 3, 4], [3, 4, 5]]
const PRIO_LABEL = ['', 'P1 — Crítica', 'P2 — Alta', 'P3 — Média', 'P4 — Baixa', 'P5 — Planejada']

function PriorityMatrix() {
  const [sel, setSel] = useState<[number, number] | null>(null)
  return (
    <Frame title="Matriz impacto × urgência" note="Matriz de exemplo. Cada organização define a sua na política de atendimento ou na ferramenta ITSM.">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center text-[13px]">
          <thead>
            <tr><th className="p-2 text-left text-[11.5px] font-medium text-ink-3">Impacto ↓ · Urgência →</th>{LV.map((u) => <th key={u} scope="col" className="p-2 text-[12px] font-medium text-ink-2">{u === 'Alto' ? 'Alta' : u === 'Baixo' ? 'Baixa' : 'Média'}</th>)}</tr>
          </thead>
          <tbody>
            {LV.map((imp, r) => (
              <tr key={imp}>
                <th scope="row" className="p-2 text-left text-[12px] font-medium text-ink-2">{imp}</th>
                {PRIO[r].map((p, c) => {
                  const on = sel?.[0] === r && sel?.[1] === c
                  return (
                    <td key={c} className="p-1">
                      <button onClick={() => setSel([r, c])} aria-pressed={on} className={`h-11 w-full rounded-lg border font-mono transition-colors ${on ? 'border-accent bg-accent-muted text-accent-ink' : p === 1 ? 'border-[#7a3b3b] text-[#f2a3a3] hover:bg-surface-2' : p === 2 ? 'border-warn-line text-warn hover:bg-surface-2' : 'border-line text-ink-2 hover:bg-surface-2'}`}>P{p}</button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p aria-live="polite" className="m-0 text-[13.5px] text-ink-2">
        {sel ? <>Impacto <strong>{LV[sel[0]].toLowerCase()}</strong> + urgência <strong>{['alta', 'média', 'baixa'][sel[1]]}</strong> → <strong className="text-ink">{PRIO_LABEL[PRIO[sel[0]][sel[1]]]}</strong>. A prioridade define a ordem de atendimento e o prazo do SLA.</> : 'Clique em uma célula para ver a prioridade resultante.'}
      </p>
    </Frame>
  )
}

// ---------------------------------------------------------------- classificador de chamados
type TType = 'incidente' | 'requisicao' | 'problema' | 'mudanca'
const TTYPES: { id: TType; label: string }[] = [{ id: 'incidente', label: 'Incidente' }, { id: 'requisicao', label: 'Requisição' }, { id: 'problema', label: 'Problema' }, { id: 'mudanca', label: 'Mudança' }]
const TICKETS: { text: string; type: TType; why: string }[] = [
  { text: 'A impressora do RH parou de imprimir hoje cedo.', type: 'incidente', why: 'Um serviço que funcionava foi interrompido.' },
  { text: 'Preciso de acesso à pasta compartilhada do Financeiro, com aprovação do meu gestor.', type: 'requisicao', why: 'Pedido previsto no catálogo, com aprovação.' },
  { text: 'A VPN cai para vários usuários toda semana. Queremos descobrir a causa.', type: 'problema', why: 'Investigação da causa de incidentes recorrentes.' },
  { text: 'Atualizar o firmware do switch do 2º andar no sábado, com plano de retorno.', type: 'mudanca', why: 'Alteração no ambiente que pode afetar serviços.' },
  { text: 'O sistema de ponto está muito lento para todos desde as 9h.', type: 'incidente', why: 'Degradação da qualidade de um serviço também é incidente.' },
  { text: 'Novo colaborador começa na segunda: criar conta de rede e e-mail.', type: 'requisicao', why: 'Ação padrão de serviço, prevista e repetível.' },
  { text: 'Doze notebooks do mesmo modelo tiveram a mesma tela azul neste mês. Abrir investigação.', type: 'problema', why: 'Vários incidentes semelhantes indicam uma causa comum a investigar.' },
  { text: 'Migrar o servidor de arquivos para um novo hardware.', type: 'mudanca', why: 'Modificação planejada na infraestrutura.' },
]

function TicketClassifier() {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<(TType | null)[]>(() => TICKETS.map(() => null))
  const t = TICKETS[i]
  const a = answers[i]
  const done = answers.filter(Boolean).length
  const right = answers.filter((x, j) => x === TICKETS[j].type).length
  return (
    <Frame title="Classifique o chamado" note="Cenários fictícios. Na vida real, o contexto (catálogo de serviços, política) pode mudar a classificação.">
      <div className="flex items-center justify-between text-[12px] text-ink-3"><span>Chamado {i + 1} de {TICKETS.length}</span><span>{right}/{done} corretos</span></div>
      <blockquote className="m-0 rounded-lg border border-line bg-surface p-4 text-[14px] text-ink">“{t.text}”</blockquote>
      <div className="flex flex-wrap gap-2">
        {TTYPES.map((o) => {
          const chosen = a === o.id
          const cls = !a ? pill(false) : o.id === t.type ? 'min-h-9 rounded-lg border border-accent bg-accent-muted px-3 text-[13px] text-accent-ink' : chosen ? 'min-h-9 rounded-lg border border-[#7a3b3b] bg-[#2a1717] px-3 text-[13px] text-[#f2a3a3]' : 'min-h-9 rounded-lg border border-line px-3 text-[13px] text-ink-3'
          return <button key={o.id} disabled={!!a} className={cls} onClick={() => setAnswers(answers.map((x, j) => (j === i ? o.id : x)))}>{o.label}</button>
        })}
      </div>
      {a && <p aria-live="polite" className="m-0 text-[13.5px] text-ink-2"><strong className={a === t.type ? 'text-accent-ink' : 'text-[#f2a3a3]'}>{a === t.type ? 'Correto.' : `Não: é ${TTYPES.find((x) => x.id === t.type)!.label.toLowerCase()}.`}</strong> {t.why}</p>}
      <div className="flex gap-2">
        <Button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Anterior</Button>
        <Button variant="primary" onClick={() => setI(Math.min(TICKETS.length - 1, i + 1))} disabled={i === TICKETS.length - 1 || !a}>Próximo</Button>
        {done === TICKETS.length && <Button variant="ghost" onClick={() => { setAnswers(TICKETS.map(() => null)); setI(0) }}>Recomeçar</Button>}
      </div>
    </Frame>
  )
}

// ---------------------------------------------------------------- linha do tempo
const TIMELINE = [
  { y: '1945', t: 'Relatório do EDVAC', d: 'John von Neumann descreve o conceito de **programa armazenado**: instruções e dados na mesma memória.' },
  { y: '1945–46', t: 'ENIAC', d: 'Computador eletrônico com cerca de 18 mil **válvulas**, concluído em 1945 e apresentado em 1946. Era reprogramado por fiação e chaves.' },
  { y: '1947', t: 'Transistor', d: 'Inventado nos Bell Labs. Faz a função de chave com semicondutor: menor, mais frio, mais confiável que a válvula.' },
  { y: '1958–59', t: 'Circuito integrado', d: 'Jack Kilby (1958) e Robert Noyce (1959): vários transistores no mesmo pedaço de semicondutor.' },
  { y: '1965', t: 'Lei de Moore', d: 'Observação de Gordon Moore sobre a duplicação de componentes por CI. Revisada em 1975 para cerca de dois anos. Não é lei física.' },
  { y: '1971', t: 'Intel 4004', d: 'Primeiro **microprocessador** comercial: uma CPU inteira em um chip, com cerca de 2.300 transistores.' },
  { y: '1978', t: 'Intel 8086', d: 'Origem da família **x86**, base dos PCs até hoje (compatibilidade retroativa).' },
  { y: '1981', t: 'IBM PC', d: 'Popularizou o computador pessoal e o padrão “PC compatível”.' },
  { y: '2003', t: 'AMD64', d: 'Primeiro Opteron: extensão de 64 bits do x86 (x86-64/x64), adotada depois pela Intel.' },
]

function ComputingTimeline() {
  const [i, setI] = useState(5)
  return (
    <Frame title="Linha do tempo">
      <div className="overflow-x-auto pb-1">
        <ol className="m-0 flex min-w-max list-none gap-1.5 p-0">
          {TIMELINE.map((e, j) => (
            <li key={e.y + e.t}>
              <button onClick={() => setI(j)} aria-pressed={i === j} className={`flex min-h-14 flex-col items-start rounded-lg border px-3 py-2 text-left ${i === j ? 'border-accent bg-accent-muted' : 'border-line hover:bg-surface-2'}`}>
                <span className={`font-mono text-[12px] ${i === j ? 'text-accent-ink' : 'text-ink-3'}`}>{e.y}</span>
                <span className="text-[12.5px] text-ink">{e.t}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p aria-live="polite" className="m-0 text-[14px] leading-relaxed text-ink-2"><strong className="text-ink">{TIMELINE[i].y} · {TIMELINE[i].t}.</strong> <Md text={TIMELINE[i].d} /></p>
    </Frame>
  )
}

// ---------------------------------------------------------------- interfaces
const IFACES = [
  { id: 'usb2', n: 'USB 2.0', kind: 'Externa', status: 'atual', sig: 'Dados', spd: '480 Mbit/s', use: 'Teclado, mouse, leitores, impressoras.', tip: 'Limite prático perto de 35–40 MB/s: lento para HDs e SSDs externos.' },
  { id: 'usb3', n: 'USB 5/10/20 Gbps (USB 3.x)', kind: 'Externa', status: 'atual', sig: 'Dados (+ energia)', spd: '5, 10 ou 20 Gbit/s', use: 'Armazenamento externo, dockings, adaptadores de rede.', tip: 'O nome comercial atual indica a velocidade. A cor azul da porta é comum, mas não padronizada.' },
  { id: 'usbc', n: 'USB-C (conector)', kind: 'Externa', status: 'atual', sig: 'Depende: USB, vídeo (DP Alt Mode), Thunderbolt/USB4, energia (Power Delivery)', spd: 'De 480 Mbit/s a 40/80 Gbit/s', use: 'Notebooks, dockings, celulares, monitores.', tip: 'USB-C é o formato do conector. O que ele transporta depende da porta e do cabo.' },
  { id: 'tb', n: 'Thunderbolt 4 / USB4', kind: 'Externa', status: 'atual', sig: 'Dados, vídeo, PCIe, energia', spd: '40 Gbit/s (USB4 v2: 80 Gbit/s)', use: 'Dockings com vários monitores, armazenamento rápido.', tip: 'Usa conector USB-C. Verifique o símbolo ou a especificação da porta.' },
  { id: 'hdmi', n: 'HDMI', kind: 'Externa', status: 'atual', sig: 'Vídeo e áudio digitais', spd: 'HDMI 2.1: até 48 Gbit/s', use: 'Monitores, TVs, projetores.', tip: 'Monitor “sem sinal”: confira a entrada selecionada no próprio monitor.' },
  { id: 'dp', n: 'DisplayPort', kind: 'Externa', status: 'atual', sig: 'Vídeo e áudio digitais', spd: 'DP 1.4: 32,4 Gbit/s · DP 2.1: até 80 Gbit/s', use: 'Monitores corporativos e de alta taxa de atualização; encadeamento (MST).', tip: 'Muitas placas de vídeo trazem mais saídas DisplayPort que HDMI.' },
  { id: 'vga', n: 'VGA (D-sub 15)', kind: 'Externa', status: 'legado', sig: 'Vídeo analógico (sem áudio)', spd: '—', use: 'Projetores e monitores antigos.', tip: 'De HDMI/DP para VGA é preciso adaptador ativo. O áudio não passa.' },
  { id: 'rj45', n: 'RJ-45 (Ethernet)', kind: 'Externa', status: 'atual', sig: 'Rede', spd: 'Cat5e/Cat6: 1 Gbit/s até 100 m · Cat6a: 10 Gbit/s até 100 m', use: 'Rede cabeada de estações, impressoras, telefones IP.', tip: 'LED apagado na placa de rede: cabo solto, cabo danificado ou porta do switch desativada.' },
  { id: 'sata', n: 'SATA III', kind: 'Interna', status: 'atual', sig: 'Dados (armazenamento)', spd: '6 Gbit/s (~600 MB/s úteis)', use: 'SSDs 2,5" e HDs.', tip: 'Precisa de dois cabos: dados (SATA) e energia (vindo da fonte).' },
  { id: 'm2', n: 'M.2 (NVMe ou SATA)', kind: 'Interna', status: 'atual', sig: 'PCIe (NVMe) ou SATA, conforme o SSD e o slot', spd: 'NVMe PCIe 3.0 x4 ≈ 3,9 GB/s · PCIe 4.0 x4 ≈ 7,9 GB/s (teóricos)', use: 'SSDs em desktops e notebooks.', tip: 'M.2 é o formato. Um SSD M.2 SATA não é mais rápido que um SATA 2,5". Confira o que o slot suporta.' },
] as const

function InterfaceExplorer() {
  const [id, setId] = useState<string>('usbc')
  const it = IFACES.find((x) => x.id === id)!
  return (
    <Frame title="Explorador de interfaces" note="Velocidades são máximos teóricos das especificações. O desempenho real depende do dispositivo, do cabo e da porta.">
      <div className="flex flex-wrap gap-1.5">
        {IFACES.map((x) => <button key={x.id} className={pill(x.id === id)} onClick={() => setId(x.id)}>{x.n}</button>)}
      </div>
      <dl aria-live="polite" className="m-0 grid gap-x-4 gap-y-2 rounded-lg border border-line p-4 text-[13.5px] sm:grid-cols-[150px_1fr]">
        <dt className="text-ink-3">Interface</dt><dd className="m-0 flex items-center gap-2 text-ink">{it.n} {it.status === 'legado' ? <Badge tone="warn">Legado</Badge> : <Badge tone="accent">Atual</Badge>} <Badge tone="muted">{it.kind}</Badge></dd>
        <dt className="text-ink-3">Transporta</dt><dd className="m-0 text-ink-2">{it.sig}</dd>
        <dt className="text-ink-3">Velocidade</dt><dd className="m-0 font-mono text-[12.5px] text-ink-2">{it.spd}</dd>
        <dt className="text-ink-3">Uso típico</dt><dd className="m-0 text-ink-2">{it.use}</dd>
        <dt className="text-ink-3">No suporte</dt><dd className="m-0 text-ink-2">{it.tip}</dd>
      </dl>
    </Frame>
  )
}

// ---------------------------------------------------------------- níveis de suporte
const TIERS = [
  { n: 'N0', t: 'Autoatendimento', d: 'Portal, base de conhecimento, redefinição de senha por autoatendimento, chatbot. O usuário resolve sozinho.', ex: 'Redefinir a própria senha pelo portal com MFA.' },
  { n: 'N1', t: 'Primeiro atendimento', d: 'Recebe e registra os chamados, classifica, prioriza, faz o diagnóstico inicial com scripts e base de conhecimento, resolve o que está no escopo e escala com evidências.', ex: 'Impressora com fila travada; mapear unidade de rede; desbloquear conta após verificar identidade.' },
  { n: 'N2', t: 'Suporte especializado', d: 'Análise técnica mais profunda e acessos administrativos ampliados: servidores, Active Directory, redes, sistemas corporativos.', ex: 'Política de grupo que não aplica em um setor inteiro; falha no servidor de impressão.' },
  { n: 'N3', t: 'Engenharia e fornecedores', d: 'Especialistas, desenvolvimento, arquitetura e fabricantes. Corrigem defeitos de produto e problemas complexos de infraestrutura.', ex: 'Defeito no sistema interno que exige correção de código; acionamento de garantia do fabricante.' },
]

function SupportTiers() {
  const [i, setI] = useState(1)
  return (
    <Frame title="Níveis de suporte" note="Convenção de mercado. As fronteiras entre níveis variam de empresa para empresa.">
      <div className="grid grid-cols-4 gap-1.5">
        {TIERS.map((t, j) => (
          <button key={t.n} onClick={() => setI(j)} aria-pressed={i === j} className={`flex flex-col items-center gap-0.5 rounded-lg border py-2.5 ${i === j ? 'border-accent bg-accent-muted' : 'border-line hover:bg-surface-2'}`}>
            <span className={`font-mono text-[16px] ${i === j ? 'text-accent-ink' : 'text-ink'}`}>{t.n}</span>
            <span className="hidden text-[11px] text-ink-3 sm:block">{t.t}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex flex-col gap-1.5 rounded-lg border border-line p-4">
        <span className="text-[14px] font-semibold text-ink">{TIERS[i].n} · {TIERS[i].t}</span>
        <span className="text-[13.5px] leading-relaxed text-ink-2">{TIERS[i].d}</span>
        <span className="text-[13px] text-ink-3"><strong className="text-ink-2">Exemplo:</strong> {TIERS[i].ex}</span>
      </div>
    </Frame>
  )
}

const MAP: Record<WidgetName, () => ReactNode> = {
  'bit-toggler': BitToggler,
  'unit-converter': UnitConverter,
  'von-neumann-cycle': VonNeumannCycle,
  'boot-sequence': BootSequence,
  'priority-matrix': PriorityMatrix,
  'ticket-classifier': TicketClassifier,
  'computing-timeline': ComputingTimeline,
  'interface-explorer': InterfaceExplorer,
  'support-tiers': SupportTiers,
}

export function Widget({ name }: { name: WidgetName }) {
  const C = useMemo(() => MAP[name], [name])
  return <C />
}

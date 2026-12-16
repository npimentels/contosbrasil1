// Figuras da Trilha 06 — Service Desk.
import { Arrow, C, Fig, Packet, T } from './kit'

export function NiveisSuporte({ caption }: { caption?: string }) {
  const lv: [string, string, string, number][] = [
    ['N0', 'Autoatendimento', 'portal, base de conhecimento, redefinição de senha', 560],
    ['N1', 'Primeiro atendimento', 'registro, triagem, soluções documentadas', 470],
    ['N2', 'Suporte especializado', 'análise técnica, acesso remoto, configurações', 380],
    ['N3', 'Especialistas e engenharia', 'infraestrutura, desenvolvimento, causa raiz', 290],
  ]
  return (
    <Fig title="Níveis de suporte e escalonamento" vb="0 0 640 330" animated caption={caption} views={[{
      id: 'n', label: 'Fluxo de um chamado',
      note: 'N0–N3 são convenção de mercado. As fronteiras entre os níveis variam por empresa e contrato.',
      body: (
        <g>
          {lv.map(([n, t, sub, w], i) => {
            const y = 20 + i * 72, x = 320 - w / 2
            return (
              <g key={n}>
                <rect x={x} y={y} width={w} height={58} rx={10} fill={[C.accent, C.blue, '#a99cf0', C.warn][i]} opacity={0.14} stroke={[C.accent, C.blue, '#a99cf0', C.warn][i]} />
                <T x={x + 16} y={y + 26} s={16} c={C.ink} w={800}>{n}</T>
                <T x={x + 56} y={y + 25} s={13} c={C.ink} w={600}>{t}</T>
                <T x={x + 56} y={y + 43} s={10.5}>{sub}</T>
              </g>
            )
          })}
          {[0, 1, 2].map((i) => <Arrow key={i} x1={600 - i * 45} y1={64 + i * 72} x2={600 - i * 45} y2={102 + i * 72} c={C.ink3} />)}
          <Packet path="M600 50 V95 M555 120 V167 M510 192 V240" dur={4} c={C.warn} />
          <path d="M40 300 H600" stroke={C.line} />
          <T x={320} y={322} a="middle" s={11}>Escalonar transfere a execução, não a responsabilidade pelo acompanhamento com o usuário.</T>
        </g>
      ),
      spots: [
        { x: 40, y: 30, t: 'N0', d: 'O próprio usuário resolve com o portal e artigos. Reduz a fila do N1 em demandas repetitivas.' },
        { x: 85, y: 102, t: 'N1', d: 'Porta de entrada: registra, classifica, resolve o que está documentado e escalona o resto com evidências.' },
        { x: 130, y: 174, t: 'N2', d: 'Recebe o chamado com o diagnóstico do N1 e aprofunda. Um bom registro evita repetir testes.' },
        { x: 175, y: 246, t: 'N3', d: 'Especialistas, fornecedores e desenvolvimento. Atua também em problemas (causa raiz de incidentes recorrentes).' },
      ],
    }]} />
  )
}

export function CicloChamado({ caption }: { caption?: string }) {
  const st: [string, number, number, string][] = [
    ['Novo', 80, 90, C.ink2], ['Em atendimento', 260, 90, C.blue], ['Pendente', 260, 230, C.warn], ['Resolvido', 450, 90, C.accent], ['Fechado', 580, 90, C.metal],
  ]
  return (
    <Fig title="Ciclo de vida de um chamado" vb="0 0 660 300" animated caption={caption} views={[{
      id: 'c', label: 'Status',
      note: 'Nomes de status variam por ferramenta (no GLPI, por exemplo: Novo, Em atendimento, Pendente, Solucionado, Fechado).',
      body: (
        <g>
          <Arrow x1={130} y1={90} x2={190} y2={90} c={C.ink3} />
          <Arrow x1={330} y1={90} x2={385} y2={90} c={C.ink3} />
          <Arrow x1={515} y1={90} x2={535} y2={90} c={C.ink3} />
          <Arrow x1={245} y1={118} x2={245} y2={202} c={C.warn} />
          <Arrow x1={275} y1={202} x2={275} y2={118} c={C.blue} />
          <path d="M450 118 C450 175 340 175 300 118" stroke={C.red} strokeWidth={2} fill="none" strokeDasharray="5 4" />
          <T x={380} y={185} a="middle" s={10.5} c={C.red}>reaberto: usuário não confirmou</T>
          {st.map(([n, x, y, col]) => (
            <g key={n}>
              <rect x={x - 62} y={y - 26} width={124} height={52} rx={26} fill={col} opacity={0.15} stroke={col} strokeWidth={1.5} />
              <T x={x} y={y + 5} a="middle" s={13} c={C.ink} w={600}>{n}</T>
            </g>
          ))}
          <Packet path="M80 90 H260 V230 V90 H450 H580" dur={7} c={C.warn} r={6} />
        </g>
      ),
      spots: [
        { x: 30, y: 60, t: 'Novo', d: 'Registrado e aguardando triagem: classificação (incidente, requisição…), categoria e prioridade.' },
        { x: 210, y: 55, t: 'Em atendimento', d: 'Atribuído a um técnico. Atualize o registro a cada ação relevante.' },
        { x: 330, y: 230, t: 'Pendente', d: 'Depende do usuário ou de terceiros. Registre o motivo; usar Pendente só para parar o relógio do SLA é má prática.' },
        { x: 410, y: 55, t: 'Resolvido', d: 'Solução aplicada e validada com o usuário. Registre causa e solução: isso alimenta a base de conhecimento.' },
        { x: 620, y: 55, t: 'Fechado', d: 'Encerrado após confirmação do usuário ou prazo definido. Se o problema volta, o chamado é reaberto ou um novo é relacionado.' },
      ],
    }]} />
  )
}

export function RelogioSla({ caption }: { caption?: string }) {
  return (
    <Fig title="Relógio do SLA" vb="0 0 640 260" animated caption={caption} views={[{
      id: 's', label: 'Linha do tempo',
      note: 'Exemplo: SLA de solução de 4 horas úteis. Se o tempo em Pendente pausa ou não o SLA depende do contrato e da configuração da ferramenta.',
      body: (
        <g>
          <rect x={40} y={90} width={560} height={30} rx={6} fill={C.chip2} />
          <rect x={40} y={90} width={200} height={30} rx={6} fill={C.blue} opacity={0.7} />
          <rect x={240} y={90} width={120} height={30} fill={C.warn} opacity={0.35} />
          <rect x={360} y={90} width={150} height={30} fill={C.blue} opacity={0.7} />
          <line x1={600} y1={70} x2={600} y2={140} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
          <T x={600} y={60} a="middle" s={11} c={C.red}>vencimento</T>
          <T x={140} y={150} a="middle" s={11}>em atendimento</T>
          <T x={300} y={150} a="middle" s={11} c={C.warn}>pendente: usuário</T>
          <T x={300} y={165} a="middle" s={10.5} c={C.warn}>(relógio pausado)</T>
          <T x={435} y={150} a="middle" s={11}>em atendimento</T>
          <T x={510} y={80} a="middle" s={11} c={C.accent}>resolvido ✓</T>
          <line x1={40} y1={78} x2={40} y2={130} stroke={C.ink3} /><T x={40} y={60} a="middle" s={11}>abertura</T>
          <rect x={38} y={86} width={4} height={38} fill={C.accent}>
            <animate attributeName="x" values="38;238;238;358;508;508" keyTimes="0;0.35;0.55;0.6;0.9;1" dur="6s" repeatCount="indefinite" />
          </rect>
          <rect x={40} y={200} width={560} height={40} rx={8} fill={C.bg} stroke={C.line} />
          <T x={56} y={225} s={11.5}>Tempo contado: 3 h 10 min de 4 h · registro do motivo da pendência anexado ao chamado</T>
        </g>
      ),
      spots: [
        { x: 40, y: 40, t: 'Início', d: 'O relógio começa na abertura (ou na triagem, conforme o contrato). Prioridade define o prazo.' },
        { x: 300, y: 185, t: 'Pendência', d: 'Aguardando o usuário: o relógio pode pausar, se o contrato prever. O motivo precisa estar registrado.' },
        { x: 600, y: 160, t: 'Vencimento', d: 'Acompanhe chamados próximos do vencimento e escalone antes de estourar, não depois.' },
      ],
    }]} />
  )
}

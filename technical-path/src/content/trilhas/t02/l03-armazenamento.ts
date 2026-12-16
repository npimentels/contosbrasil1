import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, legacy, multi, order, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l03: Lesson = {
  id: 't02-l03',
  trackId: 't02',
  module: 3,
  order: 3,
  title: 'Armazenamento: HDD, SSD SATA, NVMe e saúde do disco (SMART)',
  summary: 'Como cada tecnologia guarda dados, M.2 × NVMe × SATA, sistemas de arquivos, leitura do SMART e a regra de ouro: backup antes de qualquer reparo.',
  durationMin: 50,
  competencies: ['C06', 'C04'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'IDE/PATA, mSATA', status: 'legado' },
    { name: 'HDD SATA, SSD SATA, SSD NVMe (M.2, PCIe 3.0/4.0/5.0)', status: 'atual' },
  ],
  sources: [SRC.sataIo, SRC.nvme, SRC.pcisig, SRC.msPhysicalDisk, SRC.msStorageRel, SRC.msChkdsk, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('**Armazenamento** é a memória não volátil: guarda sistema, programas e arquivos mesmo desligado. Três tecnologias convivem nas empresas:'),
      table(
        ['', 'HDD', 'SSD SATA', 'SSD NVMe'],
        [
          ['Como guarda', 'Magnetização de pratos que giram (5.400 ou 7.200 rpm) lidos por um cabeçote', 'Memória flash NAND + controlador', 'Memória flash NAND + controlador'],
          ['Interface', 'SATA', 'SATA (protocolo AHCI)', 'PCI Express (protocolo NVMe)'],
          ['Tempo de acesso', 'Milissegundos', 'Dezenas de microssegundos', 'Dezenas de microssegundos'],
          ['Taxa sequencial típica', '~100–250 MB/s', 'até ~550 MB/s (limite do SATA)', 'de ~3,5 GB/s (PCIe 3.0 x4) a mais de 10 GB/s (PCIe 5.0 x4)'],
          ['Ponto fraco', 'Peças móveis: impacto, ruído, desgaste mecânico', 'Desgaste por escrita (limitado e monitorado)', 'Desgaste por escrita; aquecimento em uso intenso'],
        ],
        'Ordens de grandeza para comparação; o valor real depende do modelo.',
      ),
      legacy('IDE/PATA e mSATA', 'Cabos IDE (flat, 40/80 vias) e SSDs mSATA aparecem em equipamentos antigos. Não são usados em máquinas novas.'),
      figure('hdd-por-dentro'),
    ],
    paraQueServe: [
      ul(
        'Trocar HD por SSD é o upgrade de maior impacto em estações antigas: boot e abertura de programas ficam várias vezes mais rápidos.',
        'Ler a saúde do disco permite agir **antes** da falha: backup e troca planejada, em vez de perda de dados.',
        'Escolher o SSD certo para o slot evita a compra de um M.2 SATA para um slot só NVMe, ou o contrário.',
      ),
    ],
    comoFunciona: [
      figure('formatos-ssd'),
      p('**M.2 é formato, não protocolo.** Um slot M.2 pode aceitar SSD **NVMe** (PCIe), SSD **SATA** ou ambos, conforme a placa. O tamanho vem no nome: **2280** = 22 mm de largura × 80 mm de comprimento (também existem 2230, 2242, 2260). O chanfro (**key**) ajuda a identificar: SSDs NVMe x4 usam **key M**; muitos SSDs M.2 SATA têm **key B+M**.'),
      p('**PCI Express** dobra a taxa por pista a cada geração. Um SSD NVMe usa até 4 pistas (x4): cerca de 3,9 GB/s teóricos no PCIe 3.0, 7,9 GB/s no 4.0 e 15,8 GB/s no 5.0. Um SSD PCIe 4.0 instalado em slot 3.0 funciona, mas limitado ao 3.0.'),
      p('**Desgaste do SSD.** Cada célula NAND suporta um número limitado de gravações. Células que guardam mais bits (SLC 1, MLC 2, TLC 3, QLC 4 bits) são mais baratas e menos duráveis. O fabricante informa a resistência em **TBW** (terabytes gravados). O controlador distribui as gravações (*wear leveling*) e o comando **TRIM** informa quais blocos foram apagados. O Windows executa o TRIM em **Otimizar unidades**.'),
      p('**SMART** (Self-Monitoring, Analysis and Reporting Technology) é o automonitoramento do disco. Em HDs e SSDs SATA, os atributos mais úteis no suporte são:'),
      table(
        ['ID', 'Atributo', 'O que indica'],
        [
          ['5 (0x05)', 'Reallocated Sectors Count', 'Setores defeituosos substituídos por reservas. Crescendo = disco degradando'],
          ['197 (0xC5)', 'Current Pending Sector Count', 'Setores instáveis aguardando realocação. Sinal de risco'],
          ['198 (0xC6)', 'Offline Uncorrectable', 'Setores que não puderam ser lidos'],
          ['199 (0xC7)', 'UDMA CRC Error Count', 'Erros de comunicação: costuma ser **cabo SATA** ou conector, não a mídia'],
          ['9 / 194', 'Power-On Hours / Temperature', 'Horas de uso e temperatura'],
        ],
        'Nomes e IDs são de uso comum, mas a interpretação exata varia por fabricante.',
      ),
      p('SSDs **NVMe** têm um registro de saúde padronizado na especificação NVMe, com campos como *Critical Warning*, *Available Spare*, *Percentage Used* (desgaste estimado) e *Media and Data Integrity Errors*.'),
      p('Analise relatórios reais de discos (dados fictícios):'),
      widget('smart-reader'),
      info('Sistemas de arquivos', '**NTFS**: padrão do Windows (permissões, criptografia, arquivos grandes). **exFAT**: pendrives e discos externos usados entre Windows e macOS. **FAT32**: compatibilidade máxima, mas arquivos de no máximo 4 GiB menos 1 byte. A partição EFI de boot usa FAT32 (Trilha 01).'),
    ],
    ondeUsado: [
      ul(
        'Inventário e renovação: identificar máquinas ainda com HD e priorizar a troca por SSD.',
        'Atendimento de lentidão: disco em 100% no Gerenciador de Tarefas com HD antigo ou degradado.',
        'Monitoramento: ferramentas de gestão leem o SMART e alertam antes da falha.',
        'Descarte e reaproveitamento: apagamento seguro do disco antes de doar ou descartar (LGPD).',
      ),
    ],
    exemplos: [
      cases(
        ['“Meu computador está travando ao abrir arquivos”', 'Disco em 100% com tempo de resposta altíssimo. SMART: setores realocados e pendentes crescendo. Prioridade: backup imediato, depois troca do disco.'],
        ['Erros CRC subindo, mídia boa', 'Atributo 199 aumentando e nenhum setor realocado. A causa era um cabo SATA dobrado. Trocado o cabo, os erros pararam de crescer.'],
        ['SSD novo não aparece', 'O SSD M.2 SATA foi instalado em um slot que só aceita NVMe. Na especificação da placa, o slot dizia “PCIe 4.0 x4”.'],
        ['Disco aparece no firmware, mas não no Explorador', 'Disco novo sem partição. Em **Gerenciamento de Disco** (diskmgmt.msc), inicialize (GPT), crie o volume e formate.'],
      ),
    ],
    demonstracao: [
      code('Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, HealthStatus, Size', 'PowerShell — discos físicos, tipo e saúde'),
      code('Get-PhysicalDisk | Get-StorageReliabilityCounter |\n  Select-Object DeviceId, Temperature, Wear, PowerOnHours, ReadErrorsTotal, ReadErrorsUncorrected', 'PowerShell (administrador) — contadores de confiabilidade'),
      p('Alguns controladores e drivers não informam todos os contadores. Campo vazio não significa disco saudável: use também a ferramenta do fabricante.'),
      code('chkdsk C: /scan     # verifica o volume NTFS online, sem desmontar\nchkdsk D: /f        # corrige erros do sistema de arquivos (desmonta o volume)', 'Prompt (administrador) — verificação do sistema de arquivos'),
      warn('chkdsk /r em disco falhando', 'O /r lê a superfície inteira para localizar setores defeituosos. Em um HD que já está falhando, isso força o disco por horas e pode acelerar a perda. **Faça o backup antes.**'),
    ],
    problemas: [
      ul(
        'Disco em 100% e sistema muito lento (HD antigo, disco degradado, poucos recursos).',
        'Setores realocados ou pendentes crescendo: disco em falha.',
        'Disco não detectado: cabo de dados ou de energia, slot M.2 incompatível, pistas compartilhadas com portas SATA, disco morto.',
        'Ruídos de clique em HD: falha mecânica iminente.',
        'Disco cheio: atualizações falham e o sistema fica lento.',
      ),
    ],
    diagnostico: [
      tree('Suspeita de problema no disco', [
        ['HealthStatus “Warning” / “Unhealthy” ou setores realocados/pendentes crescendo?', 'Pare o que for não essencial. **Backup imediato** dos dados do usuário. Depois, abra a troca do disco.'],
        ['Só erros CRC (199) aumentando?', 'Troque o cabo SATA e confira o conector. Monitore se o contador parou de subir.'],
        ['Disco não aparece no Windows, mas aparece no firmware?', 'Gerenciamento de Disco: inicializar, criar volume, atribuir letra. Cuidado para não formatar o disco errado.'],
        ['Disco não aparece nem no firmware?', 'Reencaixe o SSD/cabos, confira compatibilidade do slot (NVMe × SATA) e o manual sobre pistas compartilhadas. Teste em outra máquina.'],
      ]),
    ],
    erros: [
      dont('Reparar antes de copiar', 'Ferramentas de reparo (chkdsk /r, utilitários de superfície) estressam um disco que está falhando. Copie primeiro os dados importantes.'),
      dont('Desfragmentar SSD manualmente', 'O Windows já trata SSDs corretamente em “Otimizar unidades” (TRIM). Desfragmentação tradicional só gasta ciclos de gravação.'),
      dont('Formatar sem confirmar o disco', 'Em Gerenciamento de Disco, confira número, tamanho e modelo antes de qualquer operação destrutiva.'),
    ],
    dicas: [
      tip('Clonagem HD → SSD', 'Para trocar o disco sem reinstalar, clone para um SSD de capacidade igual ou maior com ferramenta homologada, confirme o boot e só então apague o disco antigo.'),
      tip('RAID não é backup', 'RAID 1 (espelhamento) protege contra a falha de um disco, mas replica na hora exclusões acidentais, ransomware e corrupção. Backup é outra cópia, separada.'),
      warn('Dados de terceiros', 'Discos de usuários contêm dados pessoais. Ao enviar para garantia, descarte ou doação, siga o procedimento de apagamento seguro e a política de privacidade (LGPD).'),
    ],
  },
  practice: [
    single({ id: 't02l03-p1', prompt: 'Um slot é descrito como “M.2 PCIe 4.0 x4”. Que SSD ele aceita com certeza?', competency: 'C06', explanation: 'NVMe PCIe. Se aceitará M.2 SATA, só o manual pode dizer.', ref: 'comoFunciona' }, ['M.2 SATA', 'M.2 NVMe', 'mSATA', 'SSD 2,5"'], 1),
    single({ id: 't02l03-p2', prompt: 'O atributo SMART 199 (UDMA CRC Error Count) subindo costuma indicar:', competency: 'C06', explanation: 'Erros de comunicação, geralmente cabo SATA ou conector.', ref: 'comoFunciona' }, ['Setores defeituosos', 'Problema de cabo ou conector', 'Disco cheio', 'Desgaste do SSD'], 1),
  ],
  bank: [
    single({ id: 't02l03-q1', prompt: 'O SMART de um HD mostra setores realocados e pendentes aumentando a cada dia. Primeira ação:', competency: 'C06', explanation: 'O disco está degradando. O primeiro passo é proteger os dados com backup imediato.', ref: 'diagnostico', critical: true }, ['Rodar chkdsk /r imediatamente', 'Backup imediato dos dados', 'Desfragmentar', 'Formatar e reinstalar'], 1),
    single({ id: 't02l03-q2', prompt: 'O que significa “2280” em um SSD M.2?', competency: 'C06', explanation: '22 mm de largura e 80 mm de comprimento.', ref: 'comoFunciona' }, ['Velocidade de 2280 MB/s', '22 mm × 80 mm', 'Geração PCIe 2.2', 'Capacidade de 2280 GB'], 1),
    single({ id: 't02l03-q3', prompt: 'Qual interface limita um SSD a ~550 MB/s?', competency: 'C06', explanation: 'O SATA III tem 6 Gbit/s; descontada a codificação, sobram ~600 MB/s, na prática ~550 MB/s.', ref: 'oQueE' }, ['NVMe PCIe 4.0', 'SATA III', 'USB4', 'Thunderbolt'], 1),
    single({ id: 't02l03-q4', prompt: 'Um pendrive vai ser usado em Windows e macOS para arquivos de vídeo de 8 GB. Qual sistema de arquivos?', competency: 'C06', explanation: 'exFAT: compatível com os dois sistemas e sem o limite de 4 GiB do FAT32.', ref: 'comoFunciona' }, ['FAT32', 'exFAT', 'NTFS somente', 'ext4'], 1),
    single({ id: 't02l03-q5', prompt: 'Qual cmdlet mostra a saúde (HealthStatus) dos discos físicos?', competency: 'C06', explanation: 'Get-PhysicalDisk lista FriendlyName, MediaType, BusType e HealthStatus.', ref: 'demonstracao' }, ['Get-Volume -Smart', 'Get-PhysicalDisk', 'Get-Disk -Repair', 'Test-Disk'], 1),
    single({ id: 't02l03-q6', prompt: 'Por que SSDs QLC tendem a ter menor resistência a gravações que TLC?', competency: 'C06', explanation: 'Guardam 4 bits por célula; mais níveis de carga tornam a célula mais sensível ao desgaste.', ref: 'comoFunciona' }, ['Porque são mais antigos', 'Porque guardam mais bits por célula', 'Porque usam pratos magnéticos', 'Porque não têm controlador'], 1),
    single({ id: 't02l03-q7', prompt: 'Um disco novo aparece no firmware, mas não no Explorador de Arquivos. O que fazer?', competency: 'C06', explanation: 'Inicializar o disco (GPT), criar volume e formatar em Gerenciamento de Disco.', ref: 'exemplos' }, ['Trocar o disco', 'Inicializar, criar volume e formatar em Gerenciamento de Disco', 'Atualizar o Office', 'Desativar o TRIM'], 1),
    multi({ id: 't02l03-q8', prompt: 'Quais afirmações sobre RAID 1 estão corretas? (marque todas)', competency: 'C06', explanation: 'RAID 1 tolera a falha de um disco, mas replica exclusões e ransomware: não substitui backup.', ref: 'dicas' }, ['Tolera a falha de um disco', 'Substitui o backup', 'Replica exclusões acidentais imediatamente', 'Protege contra ransomware'], [0, 2]),
    order({ id: 't02l03-q9', prompt: 'Ordene a troca de um HD por SSD sem reinstalar o sistema:', competency: 'C05', explanation: 'Backup, clonagem, teste de boot pelo SSD e só depois apagar/descartar o disco antigo.', ref: 'dicas' }, ['Fazer backup dos dados', 'Clonar o HD para o SSD', 'Confirmar o boot pelo SSD', 'Apagar com segurança o disco antigo']),
    single({ id: 't02l03-q10', prompt: 'O que o Windows faz em um SSD ao executar “Otimizar unidades”?', competency: 'C06', explanation: 'Envia o TRIM (retrim). Não faz desfragmentação tradicional em SSD.', ref: 'comoFunciona' }, ['Desfragmentação completa', 'TRIM', 'Formatação rápida', 'Teste de superfície'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'NVMe', def: 'Protocolo de acesso a SSDs pelo barramento PCI Express, com baixa latência e muitas filas paralelas.' },
    { term: 'M.2', def: 'Formato de placa de expansão compacta, usado por SSDs NVMe ou SATA.' },
    { term: 'SMART', def: 'Automonitoramento do disco que registra indicadores de saúde e falha.' },
    { term: 'TRIM', def: 'Comando que informa ao SSD quais blocos não estão mais em uso.' },
    { term: 'TBW', def: 'Terabytes gravados: resistência a gravações garantida pelo fabricante do SSD.' },
    { term: 'Setor realocado', def: 'Setor defeituoso substituído por uma reserva do próprio disco.' },
    { term: 'exFAT', def: 'Sistema de arquivos para mídias removíveis, compatível entre sistemas e sem o limite de 4 GiB do FAT32.' },
  ],
}

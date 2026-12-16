import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, input, multi, p, single, table, tip, tree, ul, widget } from '../../helpers'

export const t01l03: Lesson = {
  id: 't01-l03',
  trackId: 't01',
  module: 3,
  order: 3,
  title: 'Bits, bytes e unidades de armazenamento',
  summary: 'Por que um HD de 1 TB aparece como 931 GB, e por que a internet de 500 Mega não baixa a 500 MB por segundo.',
  durationMin: 30,
  competencies: ['C01'],
  reviewedAt: '2026-12-15',
  sources: [SRC.nistPrefixes, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('**Bit** (b minúsculo) é um dígito binário. **Byte** (B maiúsculo) é um grupo de **8 bits**, a unidade usada para medir armazenamento e memória. Para quantidades grandes usamos prefixos, e é aqui que mora a confusão: existem **dois sistemas de prefixos**.'),
      table(
        ['Prefixo decimal (SI)', 'Valor', 'Prefixo binário (IEC)', 'Valor'],
        [
          ['kB (quilobyte)', '10³ = 1.000 B', 'KiB (kibibyte)', '2¹⁰ = 1.024 B'],
          ['MB (megabyte)', '10⁶ B', 'MiB (mebibyte)', '2²⁰ = 1.048.576 B'],
          ['GB (gigabyte)', '10⁹ B', 'GiB (gibibyte)', '2³⁰ = 1.073.741.824 B'],
          ['TB (terabyte)', '10¹² B', 'TiB (tebibyte)', '2⁴⁰ B'],
        ],
        'Prefixos binários padronizados pela IEC em 1998 (referência: NIST).',
      ),
    ],
    paraQueServe: [
      ul(
        'Explicar ao usuário, sem rodeios, por que o disco novo “veio menor”.',
        'Dimensionar armazenamento, cotas de e-mail, backup e transferência de arquivos.',
        'Interpretar velocidade de link (bits por segundo) e de transferência de arquivo (bytes por segundo).',
      ),
    ],
    comoFunciona: [
      p('Fabricantes de discos e SSDs anunciam capacidade em **prefixos decimais**: 1 TB = 1.000.000.000.000 bytes. O Windows Explorer calcula em **potências de 2**, mas exibe com os rótulos “GB/TB”. A mesma quantidade de bytes, dividida por 2³⁰ em vez de 10⁹, gera um número menor:'),
      code('1 TB anunciado = 1.000.000.000.000 bytes\n1.000.000.000.000 ÷ 1.073.741.824 ≈ 931,32  → o Windows mostra “931 GB”', 'Nenhum byte sumiu: é a mesma quantidade em outra unidade'),
      p('Em **redes**, a velocidade é medida em **bits por segundo** (bps, Mbps, Gbps), com prefixos decimais. Para estimar bytes por segundo, divida por 8 e lembre que parte da banda vai para os cabeçalhos dos protocolos.'),
      widget('unit-converter'),
    ],
    ondeUsado: [
      ul(
        'Ficha técnica de discos, SSDs e pendrives (decimal) × Explorer do Windows (binário com rótulo SI).',
        'Memória RAM é sempre fabricada em potências de 2. Um pente de “16 GB” tem 16 GiB.',
        'Planos de internet e portas de rede: 100 Mbps, 1 Gbps (bits).',
        'Cotas de caixa de correio e limites de anexo do Microsoft 365 aparecem em MB/GB.',
      ),
    ],
    exemplos: [
      figure('rotulo-vs-windows'),
      cases(
        ['“Fui enganado na loja”', 'O usuário comprou um SSD de 480 GB e vê 447 GB. Conta: 480 × 10⁹ ÷ 2³⁰ ≈ 447. O produto está correto. Além disso, uma pequena parte do espaço é usada por partições do sistema e pela tabela do sistema de arquivos.'],
        ['Download “lento”', 'O plano é de 300 Mbps e o download mostra 35 MB/s. 300 ÷ 8 = 37,5 MB/s teóricos. 35 MB/s está ótimo, considerando a sobrecarga dos protocolos.'],
        ['Backup que não cabe', 'São 2 TB de dados para um HD externo de 2 TB: não cabe com folga. O Windows verá cerca de 1,81 “TB” e o sistema de arquivos também ocupa espaço. Dimensione com margem.'],
      ),
    ],
    demonstracao: [
      p('No Explorer, abra **Propriedades** de uma unidade: ali aparecem os bytes exatos e o valor arredondado. Pelo PowerShell:'),
      code('Get-Volume | Select-Object DriveLetter, FileSystemLabel,\n  @{n="Tamanho (bytes)"; e={$_.Size}},\n  @{n="GiB"; e={[math]::Round($_.Size / 1GB, 2)}}', 'No PowerShell, o sufixo 1GB vale 1.073.741.824 (binário)'),
      tip('Detalhe do PowerShell', 'Os sufixos KB, MB, GB e TB do PowerShell são binários (1KB = 1024). Isso é coerente com o Explorer, mas diferente da embalagem do disco.'),
    ],
    problemas: [
      ul(
        'Usuário questionando capacidade “menor” de disco, pendrive ou cartão.',
        'Expectativa errada de velocidade de download por confusão entre Mbps e MB/s.',
        'Anexo rejeitado por limite de tamanho de e-mail.',
        'Disco “cheio” sem arquivos visíveis: pontos de restauração, arquivo de paginação, hibernação, lixeira.',
      ),
    ],
    diagnostico: [
      tree('“Meu disco/internet está menor/mais lento que o contratado”', [
        ['A diferença é de cerca de 7% (GB) ou 9% (TB)?', 'É a conversão decimal → binária. Explique e mostre a conta.'],
        ['A diferença é bem maior?', 'Verifique partições ocultas, espaço não alocado no Gerenciamento de Disco ou um disco falsificado (pendrives de procedência duvidosa).'],
        ['É velocidade de rede?', 'Divida Mbps por 8, teste por cabo e verifique se a porta negociou 100 Mbps em vez de 1 Gbps (cabo ou porta com defeito).'],
      ]),
    ],
    erros: [
      dont('Confundir b com B', '100 Mb (megabits) é 8 vezes menor que 100 MB (megabytes). Escreva sempre a unidade corretamente nos chamados.'),
      dont('Dizer que “o Windows ocupa a diferença”', 'A diferença entre 1 TB e 931 GB é só de unidade, não do sistema operacional.'),
    ],
    dicas: [
      tip('Fatores rápidos', 'GB→GiB: multiplique por ~0,931. TB→TiB: por ~0,909. Mbps→MB/s: divida por 8.'),
      tip('Como responder ao usuário', '“Os fabricantes contam 1 GB como 1 bilhão de bytes; o Windows conta em blocos de 1.024. É a mesma quantidade, medida de outro jeito.”'),
    ],
  },
  practice: [
    input({ id: 'l03-p1', prompt: 'Quantos bits tem 1 byte?', competency: 'C01', explanation: '1 byte = 8 bits.', ref: 'oQueE' }, ['8']),
    single({ id: 'l03-p2', prompt: 'Um link de 800 Mbps transfere, no máximo teórico, quantos MB/s?', competency: 'C01', explanation: '800 ÷ 8 = 100 MB/s.', ref: 'comoFunciona' }, ['800 MB/s', '100 MB/s', '80 MB/s', '1 GB/s'], 1),
  ],
  bank: [
    single({ id: 'l03-q1', prompt: 'Por que um HD de 1 TB aparece como cerca de 931 GB no Windows?', competency: 'C01', explanation: 'O fabricante usa 10¹² bytes; o Windows divide por 2³⁰ e mostra o resultado com rótulo “GB”.', ref: 'comoFunciona' }, ['O Windows reserva 69 GB para o sistema', 'Fabricante usa prefixo decimal e o Windows calcula em binário', 'O disco tem setores defeituosos de fábrica', 'A formatação NTFS consome 7% do disco'], 1),
    input({ id: 'l03-q2', prompt: 'Quantos bytes tem 1 KiB?', competency: 'C01', explanation: '1 KiB = 2¹⁰ = 1024 bytes.', ref: 'oQueE' }, ['1024', '1.024']),
    single({ id: 'l03-q3', prompt: 'Qual unidade é usada para velocidade de rede contratada?', competency: 'C01', explanation: 'Links de rede são medidos em bits por segundo (Mbps, Gbps).', ref: 'comoFunciona' }, ['MB/s (megabytes por segundo)', 'Mbps (megabits por segundo)', 'MiB (mebibytes)', 'GHz'], 1),
    input({ id: 'l03-q4', prompt: 'Um plano de 400 Mbps baixa, no máximo teórico, quantos MB/s?', competency: 'C01', explanation: '400 ÷ 8 = 50 MB/s.', ref: 'comoFunciona' }, ['50']),
    single({ id: 'l03-q5', prompt: 'Um pente de memória de “8 GB” contém:', competency: 'C01', explanation: 'Memória RAM é organizada em potências de 2: 8 × 2³⁰ bytes (8 GiB).', ref: 'ondeUsado' }, ['8.000.000.000 bytes', '8 × 1.073.741.824 bytes', '8 × 1.000.000 bytes', 'Depende do sistema operacional'], 1),
    multi({ id: 'l03-q6', prompt: 'O disco C: aparece quase cheio, mas as pastas do usuário são pequenas. Quais itens podem ocupar espaço sem aparecer à primeira vista?', competency: 'C01', explanation: 'Pontos de restauração, pagefile.sys, hiberfil.sys e a lixeira ocupam espaço e não são visíveis por padrão.', ref: 'problemas' }, ['Pontos de restauração', 'Arquivo de paginação (pagefile.sys)', 'Arquivo de hibernação (hiberfil.sys)', 'A memória RAM instalada'], [0, 1, 2]),
    single({ id: 'l03-q7', prompt: 'Qual está escrito corretamente para “cem megabits por segundo”?', competency: 'C01', explanation: 'b minúsculo = bit. “100 Mbps” ou “100 Mb/s”.', ref: 'erros' }, ['100 MBps', '100 Mbps', '100 mbps (megabytes)', '100 MB'], 1),
    single({ id: 'l03-q8', prompt: 'Um SSD de 500 GB anunciado aparecerá no Windows com aproximadamente:', competency: 'C01', explanation: '500 × 10⁹ ÷ 2³⁰ ≈ 465,7.', ref: 'comoFunciona' }, ['500 GB', '488 GB', '465 GB', '400 GB'], 2),
    single({ id: 'l03-q9', prompt: 'Um pendrive “de 256 GB” de procedência duvidosa mostra 256 GB, mas corrompe arquivos depois de 16 GB gravados. Hipótese mais provável:', competency: 'C01', explanation: 'É um padrão típico de dispositivo falsificado, cujo controlador informa capacidade maior que a real.', ref: 'diagnostico' }, ['Diferença decimal × binária', 'Dispositivo falsificado que informa capacidade maior que a real', 'Sistema de arquivos FAT32', 'Porta USB 2.0'], 1),
    input({ id: 'l03-q10', prompt: 'Quantos bits há em 2 bytes?', competency: 'C01', explanation: '2 × 8 = 16.', ref: 'oQueE' }, ['16']),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Byte', def: 'Conjunto de 8 bits; unidade básica de armazenamento.' },
    { term: 'Prefixo SI', def: 'Prefixos decimais (k, M, G, T = 10³, 10⁶, 10⁹, 10¹²).' },
    { term: 'Prefixo IEC', def: 'Prefixos binários (Ki, Mi, Gi, Ti = 2¹⁰, 2²⁰, 2³⁰, 2⁴⁰).' },
    { term: 'Mbps', def: 'Megabits por segundo: unidade de velocidade de rede.' },
  ],
}

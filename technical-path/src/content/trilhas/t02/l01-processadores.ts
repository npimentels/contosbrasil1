import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, legacy, multi, order, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l01: Lesson = {
  id: 't02-l01',
  trackId: 't02',
  module: 1,
  order: 1,
  title: 'Processadores: núcleos, cache, clock, consumo e nomenclatura',
  summary: 'Como ler a especificação de uma CPU Intel ou AMD, o que muda entre x86-64 e ARM e como diagnosticar CPU em 100% e superaquecimento.',
  durationMin: 45,
  competencies: ['C04', 'C02'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'x86 de 32 bits', status: 'legado', note: 'o Windows 11 só existe em 64 bits' },
    { name: 'x86-64 (Intel Core, Core Ultra, AMD Ryzen)', status: 'atual' },
    { name: 'ARM64 em notebooks Windows', status: 'atual', note: 'ex.: Snapdragon X' },
  ],
  sources: [SRC.intelLetters, SRC.intelCoreUltra, SRC.amdSpecs, SRC.getCim, SRC.msWin11Req, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A **CPU** (unidade central de processamento) busca, decodifica e executa as instruções dos programas. Um processador atual reúne vários **núcleos** (cores) no mesmo chip, além de **cache**, controlador de memória, controlador PCI Express e, em muitos modelos, uma **GPU integrada**.'),
      table(
        ['Termo', 'Significado', 'Onde aparece'],
        [
          ['Núcleo (core)', 'Unidade completa de execução. Mais núcleos = mais tarefas em paralelo.', '“6 núcleos”'],
          ['Thread (processador lógico)', 'Fluxo de execução que o sistema enxerga. Com **SMT** (Hyper-Threading na Intel), um núcleo atende duas threads.', '“6 núcleos / 12 threads”'],
          ['Clock (GHz)', 'Ciclos por segundo. **Base** é o garantido; **boost/turbo** é o máximo oportunista, quando há margem térmica e de energia.', '“até 4,4 GHz”'],
          ['Cache L1/L2/L3', 'Memória SRAM dentro do chip, muito mais rápida que a RAM. O L3 costuma ser compartilhado entre núcleos.', '“32 MB de L3”'],
          ['Consumo (W)', 'AMD informa **TDP** e **PPT** (limite de pico). A Intel informa **Processor Base Power** e **Maximum Turbo Power**.', '“65 W”'],
          ['Soquete', 'Encaixe físico na placa-mãe. Define com quais placas o processador é compatível.', '“AM5”, “LGA1700”'],
        ],
      ),
      legacy('32 bits', 'Processadores e sistemas x86 de 32 bits só endereçam cerca de 4 GB de memória. O Windows 11 é exclusivamente de 64 bits. Ainda existem máquinas legadas com Windows de 32 bits em automação e equipamentos antigos.'),
      figure('cpu-anatomia', 'Alterne entre as vistas para comparar LGA e PGA.'),
    ],
    paraQueServe: [
      ul(
        'Especificar compras e upgrades sem desperdício: um computador de escritório não precisa de um processador de 125 W desbloqueado.',
        'Saber se o computador atende aos requisitos de um sistema (por exemplo, a lista de processadores suportados pelo Windows 11).',
        'Explicar lentidão: muitos núcleos não ajudam um programa que usa uma só thread, e CPU quente reduz o clock.',
        'Fazer inventário: ler o modelo no GLPI ou no Windows e saber geração, núcleos e se tem vídeo integrado.',
      ),
    ],
    comoFunciona: [
      figure('cpu-die'),
      p('**Desempenho não é só GHz.** O desempenho por núcleo depende do clock **e** de quantas instruções o núcleo completa por ciclo (**IPC**), que melhora a cada geração. Um processador novo de 4 GHz pode ser bem mais rápido que um antigo de 4 GHz.'),
      p('**Núcleos híbridos.** Desde a 12ª geração Core, muitos processadores Intel combinam **P-cores** (desempenho) e **E-cores** (eficiência). O sistema operacional distribui as tarefas entre eles. Por isso uma especificação como “14 núcleos (6P + 8E)” é comum.'),
      p('**Limites de energia e temperatura.** O boost só se mantém enquanto há margem. Se o cooler não dá conta, a CPU reduz o clock para se proteger (**thermal throttling**). Se o limite de energia é atingido, ela também reduz. Um cooler ruim deixa o mesmo processador mais lento.'),
      p('Decodifique nomes reais de processadores:'),
      widget('cpu-decoder'),
      info('x86-64 × ARM', 'São **conjuntos de instruções** diferentes. Programas compilados para x86-64 não rodam nativamente em ARM. O Windows em ARM (notebooks com Snapdragon X, por exemplo) usa emulação para muitos programas x86-64, mas drivers precisam ser nativos para ARM64. Antes de homologar um notebook ARM, confirme drivers de impressoras, VPN e softwares corporativos.'),
    ],
    ondeUsado: [
      ul(
        'Especificação de estações: escritório (6 núcleos com vídeo integrado costuma bastar), engenharia e edição (mais núcleos, mais cache e GPU dedicada).',
        'Inventário e renovação do parque: geração antiga + Windows 11 não suportado = candidato a substituição.',
        'Atendimento de lentidão: Gerenciador de Tarefas, temperatura e limpeza do cooler.',
        'Virtualização: VT-x (Intel) ou AMD-V precisa estar habilitado no firmware para Hyper-V, WSL2 e VMs de laboratório.',
      ),
    ],
    exemplos: [
      cases(
        ['“Comprei um i5 F e não tem imagem”', 'O sufixo **F** indica processador sem vídeo integrado. Sem placa de vídeo dedicada, a saída de vídeo da placa-mãe não funciona.'],
        ['Notebook lento só na bateria', 'O plano de energia limita o processador na bateria para economizar. Não é defeito: ajuste o modo de energia se a política permitir.'],
        ['Planilha pesada não acelera com mais núcleos', 'O cálculo usa uma thread só. Um núcleo fica em 100% e os outros ociosos. Ajuda mais o desempenho por núcleo do que a quantidade de núcleos.'],
        ['PC desliga sozinho ao renderizar', 'A CPU chega a 100 °C e o sistema desliga para proteção. O cooler estava cheio de poeira e a pasta térmica, ressecada.'],
      ),
    ],
    demonstracao: [
      p('**Gerenciador de Tarefas → Desempenho → CPU** mostra modelo, velocidade atual, núcleos, processadores lógicos, cache e se a virtualização está habilitada.'),
      code('Get-CimInstance Win32_Processor |\n  Select-Object Name, NumberOfCores, NumberOfLogicalProcessors, MaxClockSpeed, L3CacheSize', 'PowerShell — identificação do processador'),
      code('Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU', 'PowerShell — processos que mais consumiram tempo de CPU'),
      p('Para temperatura, use o utilitário do fabricante da placa ou do notebook, ou ferramentas homologadas pela empresa. O Windows não exibe a temperatura da CPU de forma padronizada.'),
    ],
    problemas: [
      ul(
        'CPU em 100% constante: processo travado, atualização em segundo plano, antivírus em varredura, malware.',
        'Superaquecimento: poeira, ventoinha parada, pasta térmica seca, cooler mal fixado, gabinete sem fluxo de ar.',
        'Processador novo não inicia em placa antiga do mesmo soquete: firmware sem suporte (precisa de atualização de BIOS).',
        'Sem vídeo: processador sem gráfico integrado (F, KF, alguns Ryzen) e sem placa de vídeo.',
        'Windows 11 recusado: processador fora da lista de suportados da Microsoft.',
      ),
    ],
    diagnostico: [
      tree('Computador lento com suspeita de CPU', [
        ['A CPU está alta no Gerenciador de Tarefas?', 'Ordene por CPU e identifique o processo. Se for atualização ou antivírus, aguarde ou agende. Se for desconhecido, trate como possível malware (Trilha 09).'],
        ['A CPU está baixa, mas tudo trava?', 'O gargalo é outro: memória (paginação) ou disco em 100%. Veja Memória e Disco no mesmo painel.'],
        ['O clock fica muito abaixo do base sob carga?', 'Suspeite de throttling: temperatura alta ou plano de energia limitando. Verifique cooler, poeira e plano de energia.'],
        ['Desliga sozinho sob carga?', 'Proteção térmica ou fonte insuficiente. Limpe o cooler e verifique a fonte (aula 5).'],
      ]),
    ],
    erros: [
      dont('Escolher pelo GHz', 'Comparar só o clock entre gerações ou fabricantes diferentes engana. Compare geração, núcleos, cache e testes de desempenho do tipo de uso.'),
      dont('Ignorar o sufixo', 'K, F, T, G e X mudam o produto: vídeo integrado, consumo, desbloqueio. Leia o sufixo antes de comprar.'),
      dont('Reaproveitar pasta térmica', 'Ao remover o cooler, limpe a pasta antiga (álcool isopropílico) e aplique nova. Pasta velha ou bolhas de ar aumentam a temperatura.'),
    ],
    dicas: [
      tip('Ficha oficial', 'Confirme especificações na página oficial do fabricante (Intel ou AMD), não em anúncios de loja. Lá estão soquete, memória suportada, consumo e vídeo integrado.'),
      tip('Antes de trocar o processador', 'Verifique a lista de CPUs suportadas da placa-mãe e a versão mínima de BIOS. Atualize o firmware **antes** de remover o processador antigo.'),
      warn('Overclock em ambiente corporativo', 'Não faça. Aumenta temperatura, consumo e instabilidade, e pode violar políticas e garantias.'),
    ],
  },
  practice: [
    single({ id: 't02l01-p1', prompt: 'Um processador “6 núcleos / 12 threads” tem quantos processadores lógicos visíveis para o Windows?', competency: 'C04', explanation: 'Com SMT, cada núcleo atende duas threads: 6 × 2 = 12 processadores lógicos.', ref: 'oQueE' }, ['6', '12', '24', '3'], 1),
    single({ id: 't02l01-p2', prompt: 'O que indica o sufixo **F** em um processador Intel de desktop?', competency: 'C04', explanation: 'F = sem gráfico integrado. É preciso uma placa de vídeo dedicada.', ref: 'comoFunciona' }, ['Desbloqueado para overclock', 'Sem gráfico integrado', 'Baixo consumo', 'Para notebooks'], 1),
    single({ id: 't02l01-p3', prompt: 'Sob carga pesada, o clock da CPU cai muito abaixo do valor base e a temperatura está em 100 °C. Isso é:', competency: 'C04', explanation: 'É thermal throttling: a CPU reduz o clock para se proteger do calor.', ref: 'comoFunciona' }, ['Turbo boost', 'Thermal throttling', 'Hyper-Threading', 'Overclock'], 1),
  ],
  bank: [
    single({ id: 't02l01-q1', prompt: 'Por que comparar só GHz entre gerações diferentes engana?', competency: 'C04', explanation: 'O desempenho por núcleo depende também do IPC (instruções por ciclo), que melhora a cada geração.', ref: 'comoFunciona' }, ['Porque GHz mede a memória', 'Porque o IPC muda entre gerações', 'Porque o clock é sempre igual', 'Porque o GHz só vale em notebooks'], 1),
    single({ id: 't02l01-q2', prompt: 'Um usuário montou um PC com Core i5-12400F, sem placa de vídeo, e liga o monitor na saída da placa-mãe. Resultado esperado:', competency: 'C04', explanation: 'O F não tem gráfico integrado. Sem GPU dedicada, não há vídeo.', ref: 'exemplos' }, ['Imagem normal', 'Sem imagem', 'Imagem só em 720p', 'Imagem só no firmware'], 1),
    multi({ id: 't02l01-q3', prompt: 'Quais informações estão na especificação oficial de um processador? (marque todas)', competency: 'C04', explanation: 'Soquete, núcleos/threads, memória suportada e consumo constam da ficha oficial. O preço não faz parte da especificação técnica.', ref: 'dicas' }, ['Soquete', 'Núcleos e threads', 'Tipo de memória suportado', 'Preço de varejo', 'Consumo (TDP / Base Power)'], [0, 1, 2, 4]),
    single({ id: 't02l01-q4', prompt: 'O que são P-cores e E-cores?', competency: 'C02', explanation: 'Núcleos de desempenho e de eficiência no mesmo processador (arquitetura híbrida Intel desde a 12ª geração).', ref: 'comoFunciona' }, ['Núcleos físicos e virtuais', 'Núcleos de desempenho e de eficiência', 'Núcleos de PC e de servidor', 'Núcleos da CPU e da GPU'], 1),
    single({ id: 't02l01-q5', prompt: 'A planilha demora para recalcular; um núcleo fica em 100% e os outros ociosos. O que ajuda mais?', competency: 'C04', explanation: 'O cálculo é de uma thread: ajuda um processador com melhor desempenho por núcleo, não mais núcleos.', ref: 'exemplos' }, ['Mais núcleos', 'Melhor desempenho por núcleo', 'Mais RAM', 'Placa de vídeo dedicada'], 1),
    single({ id: 't02l01-q6', prompt: 'Qual cmdlet do PowerShell lista o modelo, núcleos e processadores lógicos da CPU?', competency: 'C04', explanation: 'Get-CimInstance Win32_Processor retorna Name, NumberOfCores e NumberOfLogicalProcessors.', ref: 'demonstracao' }, ['Get-Cpu', 'Get-CimInstance Win32_Processor', 'Get-Process -Cpu', 'ipconfig /cpu'], 1),
    single({ id: 't02l01-q7', prompt: 'Um processador novo do mesmo soquete não inicia na placa-mãe. A placa é anterior ao lançamento do processador. Causa provável:', competency: 'C04', explanation: 'O firmware da placa não reconhece o processador mais novo. É preciso atualizar a BIOS (de preferência antes, com o processador antigo).', ref: 'problemas' }, ['Memória queimada', 'BIOS sem suporte ao processador', 'Fonte com 80 PLUS Bronze', 'Monitor incompatível'], 1),
    single({ id: 't02l01-q8', prompt: 'Um notebook com processador ARM64 vai ser homologado na empresa. O que verificar primeiro?', competency: 'C04', explanation: 'Drivers precisam ser nativos ARM64. Impressoras, VPN e softwares corporativos podem não ter versão compatível.', ref: 'comoFunciona' }, ['Se tem HDMI', 'Drivers e softwares corporativos compatíveis com ARM64', 'Se o teclado é ABNT2', 'A cor do gabinete'], 1),
    order({ id: 't02l01-q9', prompt: 'Ordene a investigação de “computador lento” com suspeita de CPU:', competency: 'C04', explanation: 'Primeiro meça (Gerenciador de Tarefas), depois identifique o processo, depois verifique throttling/temperatura e só então pense em hardware.', ref: 'diagnostico' }, ['Abrir o Gerenciador de Tarefas e ver o uso de CPU', 'Identificar o processo que consome CPU', 'Verificar temperatura e clock sob carga', 'Avaliar limpeza do cooler ou upgrade']),
    single({ id: 't02l01-q10', prompt: 'Ao reinstalar o cooler, o que fazer com a pasta térmica antiga?', competency: 'C04', explanation: 'Remova a pasta antiga com álcool isopropílico e aplique pasta nova.', ref: 'erros' }, ['Reaproveitar, se ainda estiver úmida', 'Limpar e aplicar pasta nova', 'Não usar pasta em coolers novos', 'Usar cola térmica'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Núcleo (core)', def: 'Unidade de execução completa dentro do processador.' },
    { term: 'SMT / Hyper-Threading', def: 'Tecnologia que permite a um núcleo executar duas threads, aparecendo como dois processadores lógicos.' },
    { term: 'IPC', def: 'Instruções por ciclo: quanto trabalho o núcleo faz a cada ciclo de clock.' },
    { term: 'Boost / Turbo', def: 'Aumento oportunista do clock acima do base, enquanto houver margem térmica e de energia.' },
    { term: 'Thermal throttling', def: 'Redução automática do clock para proteger o processador contra superaquecimento.' },
    { term: 'TDP', def: 'Referência de consumo e dissipação térmica informada pelo fabricante; o pico pode ser maior.' },
    { term: 'iGPU', def: 'Processador gráfico integrado ao processador principal.' },
  ],
}

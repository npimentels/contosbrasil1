import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, legacy, multi, p, single, table, tip, tree, ul, widget } from '../../helpers'

export const t01l06: Lesson = {
  id: 't01-l06',
  trackId: 't01',
  module: 6,
  order: 6,
  title: 'Periféricos, interfaces e conectores',
  summary: 'USB e suas gerações, vídeo (VGA, DVI, HDMI, DisplayPort), SATA, PCIe, rede e áudio: identificar, escolher o cabo certo e diagnosticar.',
  durationMin: 40,
  competencies: ['C02', 'C04'],
  reviewedAt: '2026-12-15',
  technologies: [
    { name: 'VGA, DVI, PS/2, serial RS-232', status: 'legado' },
    { name: 'USB-C, USB4, HDMI 2.x, DisplayPort', status: 'atual' },
  ],
  sources: [SRC.usbIfDocs, SRC.hdmi, SRC.vesaDp, SRC.sataIo, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('**Periférico** é qualquer dispositivo conectado ao computador para entrada (teclado, mouse, leitor), saída (monitor, impressora) ou ambos (armazenamento externo, multifuncional). **Interface** é o padrão de comunicação: conector físico, sinais elétricos e protocolo. O **conector** é só a parte física. O mesmo conector pode carregar interfaces diferentes.'),
      tip('Conector não é velocidade', 'USB-C é um formato de conector. Um cabo USB-C pode transportar USB 2.0 (480 Mbit/s), USB 10 Gbit/s, USB4, DisplayPort ou só energia, dependendo do cabo e das portas.'),
    ],
    paraQueServe: [
      ul(
        'Identificar a porta certa para cada dispositivo e o cabo ou adaptador necessário.',
        'Explicar por que um HD externo está lento ou um monitor está “sem sinal”.',
        'Especificar compras corretas: cabos, dockings, adaptadores e monitores.',
      ),
    ],
    comoFunciona: [
      figure('conectores-externos'),
      p('Explore as interfaces mais comuns e suas características:'),
      widget('interface-explorer'),
      table(
        ['Nome comercial atual', 'Nome antigo', 'Velocidade máxima'],
        [
          ['USB 2.0 Hi-Speed', '—', '480 Mbit/s'],
          ['USB 5 Gbps (USB 3.2 Gen 1)', 'USB 3.0 / USB 3.1 Gen 1', '5 Gbit/s'],
          ['USB 10 Gbps (USB 3.2 Gen 2)', 'USB 3.1 Gen 2', '10 Gbit/s'],
          ['USB 20 Gbps (USB 3.2 Gen 2x2)', '—', '20 Gbit/s (só USB-C)'],
          ['USB4 40 Gbps', '—', '40 Gbit/s (só USB-C); USB4 v2 chega a 80 Gbit/s'],
        ],
        'Nomenclatura USB-IF. Portas USB 3.x Type-A costumam ter a lingueta azul, mas a cor não é padronizada.',
      ),
      p('**Vídeo analógico × digital.** O VGA transmite sinal analógico; DVI-D, HDMI e DisplayPort, digital. Converter HDMI ou DisplayPort para VGA exige um **adaptador ativo** (com conversor de sinal). Um cabo “passivo” não funciona nesse sentido.'),
      p('**Interfaces internas.** O SATA III chega a 6 Gbit/s (~600 MB/s úteis) para SSDs 2,5" e HDs. O NVMe usa pistas **PCI Express** diretamente: cada geração do PCIe dobra a taxa por pista. Por isso um SSD NVMe PCIe 4.0 x4 é várias vezes mais rápido que um SSD SATA.'),
    ],
    ondeUsado: [
      ul(
        'Estações com dois monitores: identificar as saídas disponíveis (HDMI + DisplayPort) e os cabos necessários.',
        'Notebooks com USB-C: dockings que fornecem vídeo, rede e carregamento por um único cabo (Power Delivery, DisplayPort Alt Mode ou Thunderbolt/USB4, conforme o modelo).',
        'Varejo e indústria: leitores de código de barras USB (modo teclado), impressoras térmicas USB, serial ou rede, gavetas de dinheiro acionadas pela impressora.',
        'Infraestrutura: porta de console de switches e roteadores (RJ-45 serial ou USB), acessada com cabo de console.',
      ),
    ],
    exemplos: [
      cases(
        ['Monitor sem sinal em PC novo', 'O cabo está na saída de vídeo da **placa-mãe**, mas o computador tem placa de vídeo dedicada (e o processador pode nem ter vídeo integrado). Conecte o monitor na placa de vídeo.'],
        ['Backup lento', 'Um HD externo USB 3.x copia a ~35 MB/s. Estava na porta USB 2.0 frontal (limite prático de ~35–40 MB/s). Na porta USB 5 Gbps traseira, a cópia sobe para a velocidade do próprio HD.'],
        ['Projetor antigo da sala de reunião', 'O projetor só tem VGA e o notebook só tem HDMI. É preciso adaptador **ativo** HDMI→VGA. O áudio não passa pelo VGA.'],
      ),
    ],
    demonstracao: [
      p('No **Gerenciador de Dispositivos** (devmgmt.msc), expanda “Controladores USB” e “Monitores”. Para listar os dispositivos USB conectados pelo PowerShell:'),
      code("Get-PnpDevice -PresentOnly | Where-Object { $_.InstanceId -like 'USB*' } |\n  Select-Object Status, Class, FriendlyName", 'PowerShell — dispositivos USB presentes'),
      p('Status diferente de “OK” (por exemplo, “Error”) indica dispositivo com problema de driver ou de comunicação.'),
    ],
    problemas: [
      ul(
        'Monitor “sem sinal”: entrada errada selecionada no monitor, cabo na saída errada, cabo ou adaptador incompatível.',
        '“Dispositivo USB não reconhecido”: cabo ruim, porta com energia insuficiente (hub sem fonte), driver.',
        'Dispositivo lento: porta de geração inferior.',
        'Docking USB-C sem vídeo: porta do notebook sem suporte a vídeo (DisplayPort Alt Mode) ou cabo sem suporte.',
      ),
    ],
    diagnostico: [
      tree('Periférico não funciona', [
        ['Funciona em outra porta ou outro computador?', 'Se sim, o problema é da porta ou do computador original. Se não, do periférico ou do cabo.'],
        ['Aparece no Gerenciador de Dispositivos?', 'Com erro: driver (reinstale o oficial do fabricante). Não aparece: físico (cabo, porta, energia).'],
        ['É vídeo?', 'Confira a fonte de entrada do monitor, a saída correta (dedicada × integrada) e troque o cabo. Teste a resolução e a taxa suportadas.'],
        ['Usa hub ou adaptador?', 'Teste conectado direto. Hubs sem fonte podem não entregar energia suficiente.'],
      ]),
    ],
    erros: [
      dont('Comprar cabo pelo conector', 'Dois cabos USB-C idênticos por fora podem ter capacidades totalmente diferentes. Verifique a especificação (velocidade, vídeo, potência).'),
      dont('Usar adaptador passivo HDMI→VGA', 'HDMI é digital e VGA é analógico: sem conversor ativo não há imagem.'),
    ],
    dicas: [
      legacy('Interfaces legadas que ainda aparecem', 'PS/2 (teclado/mouse antigos), serial RS-232 DB-9 (equipamentos industriais, fiscais e console), VGA (projetores antigos), impressoras paralelas (LPT). Tenha adaptadores homologados na bancada.'),
      tip('Teste de troca (swap)', 'Trocar cabo, porta e periférico por um sabidamente bom é o teste mais barato e rápido. Faça antes de mexer em drivers.'),
    ],
  },
  practice: [
    single({ id: 'l06-p1', prompt: 'Qual a velocidade máxima do USB 2.0?', competency: 'C02', explanation: 'O USB 2.0 Hi-Speed chega a 480 Mbit/s.', ref: 'comoFunciona' }, ['12 Mbit/s', '480 Mbit/s', '5 Gbit/s', '10 Gbit/s'], 1),
    single({ id: 'l06-p2', prompt: 'Qual interface de vídeo é analógica?', competency: 'C02', explanation: 'VGA transmite sinal analógico; HDMI, DisplayPort e DVI-D são digitais.', ref: 'comoFunciona' }, ['HDMI', 'DisplayPort', 'VGA', 'DVI-D'], 2),
  ],
  bank: [
    single({ id: 'l06-q1', prompt: 'Sobre o conector USB-C, é correto afirmar:', competency: 'C02', explanation: 'USB-C é um formato de conector. A velocidade e as funções dependem do cabo e das portas.', ref: 'oQueE' }, ['Sempre transmite a 40 Gbit/s', 'É um formato de conector; velocidade e funções dependem do cabo e da porta', 'Não transmite vídeo', 'É exclusivo de celulares'], 1),
    single({ id: 'l06-q2', prompt: 'PC novo com placa de vídeo dedicada: o monitor está “sem sinal”, ligado à saída de vídeo da placa-mãe. O que fazer primeiro?', competency: 'C04', explanation: 'Com placa dedicada, o vídeo sai por ela. Muitos processadores nem têm vídeo integrado.', ref: 'exemplos' }, ['Reinstalar o Windows', 'Ligar o monitor na saída da placa de vídeo dedicada', 'Trocar a fonte', 'Atualizar o BIOS'], 1),
    single({ id: 'l06-q3', prompt: 'Para ligar uma saída HDMI a um projetor somente VGA, é necessário:', competency: 'C02', explanation: 'HDMI é digital e VGA é analógico: é preciso adaptador ativo (com conversor).', ref: 'comoFunciona' }, ['Cabo passivo HDMI–VGA', 'Adaptador ativo HDMI→VGA', 'Nada; são compatíveis', 'Placa de som'], 1),
    single({ id: 'l06-q4', prompt: '“USB 3.2 Gen 1” corresponde a qual velocidade?', competency: 'C02', explanation: '5 Gbit/s, o antigo USB 3.0, comercialmente “USB 5Gbps”.', ref: 'comoFunciona' }, ['480 Mbit/s', '5 Gbit/s', '10 Gbit/s', '20 Gbit/s'], 1),
    single({ id: 'l06-q5', prompt: 'Um HD externo copia a cerca de 35 MB/s. Qual a primeira hipótese a testar?', competency: 'C02', explanation: 'Esse valor é típico do limite prático do USB 2.0. Confirme a porta usada.', ref: 'exemplos' }, ['HD com defeito', 'Conectado em porta USB 2.0', 'Vírus', 'Falta de RAM'], 1),
    multi({ id: 'l06-q6', prompt: 'Quais transmitem vídeo digital? (marque todas)', competency: 'C02', explanation: 'HDMI, DisplayPort e DVI-D são digitais; VGA é analógico.', ref: 'comoFunciona' }, ['HDMI', 'DisplayPort', 'DVI-D', 'VGA'], [0, 1, 2]),
    single({ id: 'l06-q7', prompt: 'Velocidade da interface SATA III:', competency: 'C04', explanation: 'SATA III opera a 6 Gbit/s (cerca de 600 MB/s úteis).', ref: 'comoFunciona' }, ['1,5 Gbit/s', '3 Gbit/s', '6 Gbit/s', '32 Gbit/s'], 2),
    single({ id: 'l06-q8', prompt: 'Dispositivo USB não reconhecido em um hub sem fonte, mas funciona direto no PC. Causa provável:', competency: 'C02', explanation: 'Energia insuficiente fornecida pelo hub passivo.', ref: 'diagnostico' }, ['Driver de vídeo', 'Energia insuficiente no hub passivo', 'Windows sem ativação', 'Firewall'], 1),
    single({ id: 'l06-q9', prompt: 'Por que um SSD NVMe é muito mais rápido que um SSD SATA?', competency: 'C04', explanation: 'O NVMe usa pistas PCI Express diretamente, com largura de banda muito maior que o SATA III (6 Gbit/s).', ref: 'comoFunciona' }, ['Porque usa memória RAM', 'Porque usa pistas PCI Express em vez do barramento SATA', 'Porque é maior fisicamente', 'Porque usa cabo de rede'], 1),
    single({ id: 'l06-q10', prompt: 'Primeiro passo para diagnosticar um periférico que não funciona:', competency: 'C02', explanation: 'Testar em outra porta ou outro computador isola o problema (periférico × computador) com custo mínimo.', ref: 'diagnostico' }, ['Formatar o computador', 'Testar em outra porta ou outro computador', 'Comprar um novo periférico', 'Editar o Registro'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Interface', def: 'Padrão de comunicação (físico, elétrico e lógico) entre dispositivos.' },
    { term: 'USB-C', def: 'Conector USB reversível de 24 pinos; as capacidades dependem do cabo e da porta.' },
    { term: 'DisplayPort Alt Mode', def: 'Modo em que uma porta USB-C transmite sinal DisplayPort.' },
    { term: 'Adaptador ativo', def: 'Adaptador com eletrônica de conversão de sinal (ex.: digital → analógico).' },
    { term: 'PCI Express', def: 'Barramento serial ponto a ponto, organizado em pistas (x1, x4, x16), usado por placas de vídeo e SSDs NVMe.' },
  ],
}

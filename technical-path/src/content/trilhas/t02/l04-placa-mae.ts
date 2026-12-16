import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l04: Lesson = {
  id: 't02-l04',
  trackId: 't02',
  module: 4,
  order: 4,
  title: 'Placa-mãe: soquete, chipset, VRM, slots e conectores',
  summary: 'Formatos ATX, micro-ATX e Mini-ITX, o papel do chipset e do VRM, os conectores internos e como ler o manual antes de qualquer upgrade.',
  durationMin: 45,
  competencies: ['C04', 'C05'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Soquetes AM4 (PGA), LGA1200 e anteriores', status: 'legado', note: 'ainda comuns no parque instalado' },
    { name: 'AM5 (LGA1718), LGA1700, LGA1851', status: 'atual' },
  ],
  sources: [SRC.amdSpecs, SRC.intelLetters, SRC.pcisig, SRC.uefiSpec, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A **placa-mãe** interliga todos os componentes: processador, memória, armazenamento, placas de expansão, fonte e portas externas. Ela define **o que é compatível** com o computador.'),
      table(
        ['Formato', 'Dimensões (padrão)', 'Uso típico'],
        [
          ['ATX', '305 × 244 mm', 'Desktops com vários slots de expansão'],
          ['micro-ATX', '244 × 244 mm', 'Estações corporativas e gabinetes compactos'],
          ['Mini-ITX', '170 × 170 mm', 'Mini PCs; geralmente 2 slots de memória e 1 slot PCIe'],
        ],
        'Placas de fabricantes de PCs corporativos (Dell, HP, Lenovo) muitas vezes usam formatos e conectores proprietários.',
      ),
      p('**Soquete** é o encaixe do processador. No tipo **LGA** os pinos ficam no soquete (Intel e AMD AM5); no tipo **PGA** os pinos ficam no processador (AMD AM4). Pino entortado é um dano físico grave nos dois casos.'),
      figure('formatos-placa'),
    ],
    paraQueServe: [
      ul(
        'Determinar quais processadores, memórias, SSDs e placas de expansão podem ser instalados.',
        'Localizar conectores na manutenção: painel frontal, ventoinhas, USB internos.',
        'Entender limitações: um slot M.2 que desativa portas SATA, um slot x16 que trabalha em x4.',
      ),
    ],
    comoFunciona: [
      p('Nos processadores atuais, o **controlador de memória** e as principais pistas **PCI Express** (para a placa de vídeo e um SSD) ficam **dentro do processador**. O **chipset** fornece conexões adicionais: mais portas USB e SATA, mais slots M.2, rede e áudio. Ele se liga ao processador por um link dedicado, compartilhado por tudo o que está pendurado nele.'),
      table(
        ['Faixa', 'Intel (ex.)', 'AMD (ex.)', 'Diferença prática'],
        [
          ['Entrada', 'H610', 'A520', 'Menos portas e slots; sem overclock de CPU'],
          ['Intermediária', 'B760, B860', 'B550, B650', 'Equilíbrio; a mais comum em estações'],
          ['Alta', 'Z790, Z890', 'X670, X870', 'Mais pistas e portas; overclock de CPUs desbloqueadas'],
        ],
        'Exemplos de gerações recentes. Os recursos exatos variam por modelo de placa: consulte a ficha do fabricante.',
      ),
      p('O **VRM** (módulo regulador de tensão) converte os 12 V que chegam da fonte pelo conector **EPS** na tensão baixa e muito precisa que o processador usa (próxima de 1 V), entregando dezenas ou centenas de ampères. VRM fraco ou sem dissipador adequado esquenta e faz a CPU reduzir o clock em processadores de alto consumo.'),
      p('Clique nas áreas da placa para identificar cada componente:'),
      widget('motherboard-map'),
      info('Pistas compartilhadas', 'Como o número de pistas PCIe é limitado, os fabricantes compartilham recursos: usar um segundo slot M.2 pode desativar duas portas SATA, ou reduzir um slot x16 para x8. Isso está na tabela de especificações do manual da placa.'),
    ],
    ondeUsado: [
      ul(
        'Upgrade: conferir a lista de processadores suportados (CPU support list) e a versão mínima de BIOS.',
        'Manutenção: reconectar painel frontal, ventoinhas e USB frontais depois de uma limpeza.',
        'Diagnóstico: LEDs de diagnóstico (CPU, DRAM, VGA, BOOT) e, em algumas placas, display de códigos POST.',
        'Recuperação: jumper ou botão de **Clear CMOS** para voltar as configurações de firmware ao padrão.',
      ),
    ],
    exemplos: [
      cases(
        ['Botão do gabinete não liga o PC', 'Depois de uma limpeza, o conector **POWER SW** do painel frontal ficou solto. Reconectado nos pinos indicados no manual, o botão voltou a funcionar.'],
        ['Segundo SSD desativou portas SATA', 'Ao instalar um SSD no slot M.2_2, dois HDs SATA sumiram. O manual informava que o M.2_2 compartilha pistas com SATA5 e SATA6.'],
        ['Placa nova, processador novo, sem vídeo', 'A placa (lançada antes do processador) precisava de BIOS atualizada. A placa tinha botão de *BIOS Flashback*, que permitiu atualizar por pendrive sem processador compatível.'],
        ['Configuração errada no firmware', 'Depois de mudanças no firmware, o PC não inicia. O **Clear CMOS** restaurou o padrão e o PC voltou a ligar.'],
      ),
    ],
    demonstracao: [
      figure('painel-frontal'),
      code('Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer, Product, Version, SerialNumber\nGet-CimInstance Win32_BIOS | Select-Object Manufacturer, SMBIOSBIOSVersion, ReleaseDate', 'PowerShell — modelo da placa e versão do firmware'),
      p('Com o modelo exato (`Product`), baixe o manual no site do fabricante. O `msinfo32` também mostra “Fabricante da placa de base”, “Produto da placa de base” e “Versão/data do BIOS”.'),
    ],
    problemas: [
      ul(
        'Botão de ligar, LED ou USB frontal sem funcionar: conector do painel frontal solto ou invertido.',
        'Processador não suportado pela versão da BIOS.',
        'Dispositivo desaparece ao instalar outro: pistas compartilhadas.',
        'Capacitores estufados (comuns em placas antigas) causando travamentos e desligamentos.',
        'Pinos do soquete tortos depois de uma troca de processador.',
      ),
    ],
    diagnostico: [
      tree('Problema relacionado à placa-mãe', [
        ['Algum LED de diagnóstico da placa fica aceso?', 'Ele indica a etapa que falhou: CPU, DRAM, VGA ou BOOT. Comece por essa área (aula 8).'],
        ['Um dispositivo sumiu depois de instalar outro?', 'Consulte a tabela de compartilhamento de pistas no manual.'],
        ['O PC não inicia depois de mudar o firmware?', 'Clear CMOS com o PC fora da tomada (jumper ou botão, conforme o manual).'],
        ['Travamentos em placa antiga?', 'Inspecione visualmente capacitores estufados ou vazando. Se houver, a placa precisa ser substituída.'],
      ]),
    ],
    erros: [
      dont('Encaixar o processador com força', 'O processador entra sem pressão, alinhado pelo triângulo e pelos entalhes. Força entorta pinos.'),
      dont('Ligar sem os conectores de energia da CPU', 'Sem o conector EPS (4+4 pinos), a placa não alimenta o processador. Também não confunda EPS com o conector PCIe da placa de vídeo: são diferentes.'),
      dont('Usar parafusos e espaçadores errados', 'Espaçador (standoff) fora da furação da placa pode causar curto-circuito.'),
    ],
    dicas: [
      tip('Manual sempre à mão', 'Ordem de memória, compartilhamento de pistas, pinagem do painel frontal e versão mínima de BIOS estão no manual. Leia antes de abrir o gabinete.'),
      tip('Fotografe antes de desconectar', 'Uma foto dos conectores do painel frontal e dos cabos economiza muito tempo na remontagem.'),
      warn('Atualização de BIOS', 'Use o arquivo oficial do modelo exato, energia garantida (nobreak) e siga o procedimento do fabricante. Em empresas, siga a janela de mudança aprovada.'),
    ],
  },
  practice: [
    single({ id: 't02l04-p1', prompt: 'Onde ficam o controlador de memória e as principais pistas PCIe nos processadores atuais?', competency: 'C04', explanation: 'Dentro do próprio processador. O chipset fornece conexões adicionais.', ref: 'comoFunciona' }, ['No chipset', 'No processador', 'No VRM', 'Na fonte'], 1),
    single({ id: 't02l04-p2', prompt: 'Qual a função do VRM?', competency: 'C04', explanation: 'Converter os 12 V da fonte na baixa tensão precisa usada pelo processador.', ref: 'comoFunciona' }, ['Gerar sinal de vídeo', 'Converter 12 V na tensão do processador', 'Guardar o firmware', 'Controlar o Wi-Fi'], 1),
  ],
  bank: [
    single({ id: 't02l04-q1', prompt: 'Qual o formato de placa com 244 × 244 mm?', competency: 'C04', explanation: 'micro-ATX mede 244 × 244 mm.', ref: 'oQueE' }, ['ATX', 'micro-ATX', 'Mini-ITX', 'E-ATX'], 1),
    single({ id: 't02l04-q2', prompt: 'No soquete AM4, onde ficam os pinos?', competency: 'C04', explanation: 'AM4 é PGA: os pinos ficam no processador. O AM5 é LGA (pinos no soquete).', ref: 'oQueE' }, ['No soquete', 'No processador', 'No cooler', 'Não há pinos'], 1),
    single({ id: 't02l04-q3', prompt: 'Depois de instalar um SSD no segundo slot M.2, dois HDs SATA sumiram. Causa provável:', competency: 'C04', explanation: 'Compartilhamento de pistas entre o slot M.2 e portas SATA, descrito no manual.', ref: 'comoFunciona' }, ['HDs queimados', 'Pistas compartilhadas entre M.2 e SATA', 'Fonte fraca', 'Vírus'], 1),
    single({ id: 't02l04-q4', prompt: 'O botão do gabinete não liga o PC depois de uma limpeza interna. Primeiro item a verificar:', competency: 'C05', explanation: 'O conector POWER SW do painel frontal pode ter se soltado.', ref: 'exemplos' }, ['Trocar a placa-mãe', 'Conector POWER SW do painel frontal', 'Reinstalar o Windows', 'Trocar o monitor'], 1),
    single({ id: 't02l04-q5', prompt: 'Qual comando mostra fabricante e modelo da placa-mãe?', competency: 'C04', explanation: 'Get-CimInstance Win32_BaseBoard retorna Manufacturer e Product.', ref: 'demonstracao' }, ['Get-CimInstance Win32_BaseBoard', 'ipconfig /all', 'Get-PhysicalDisk', 'whoami'], 0),
    single({ id: 't02l04-q6', prompt: 'Para que serve o Clear CMOS?', competency: 'C05', explanation: 'Restaura as configurações do firmware para o padrão de fábrica.', ref: 'ondeUsado' }, ['Atualizar a BIOS', 'Restaurar as configurações do firmware ao padrão', 'Formatar o disco', 'Apagar o Windows'], 1),
    multi({ id: 't02l04-q7', prompt: 'O que normalmente se conecta ao chipset (e não direto ao processador)? (marque todos)', competency: 'C04', explanation: 'Portas USB adicionais, portas SATA e slots M.2 extras costumam vir do chipset. O controlador de memória fica no processador.', ref: 'comoFunciona' }, ['Portas SATA', 'Portas USB adicionais', 'Controlador de memória', 'Slots M.2 adicionais'], [0, 1, 3]),
    single({ id: 't02l04-q8', prompt: 'Um processador lançado depois da placa-mãe não dá vídeo. Algumas placas permitem atualizar a BIOS sem processador compatível por meio de:', competency: 'C04', explanation: 'O recurso de BIOS Flashback (nome varia por fabricante) grava o firmware a partir de um pendrive.', ref: 'exemplos' }, ['Clear CMOS', 'BIOS Flashback por pendrive', 'Modo de segurança do Windows', 'Troca da bateria'], 1),
    single({ id: 't02l04-q9', prompt: 'Por que um espaçador (standoff) fora da furação da placa é perigoso?', competency: 'C05', explanation: 'Pode encostar em trilhas no verso da placa e causar curto-circuito.', ref: 'erros' }, ['Aumenta o ruído', 'Pode causar curto-circuito', 'Diminui o Wi-Fi', 'Não há risco'], 1),
    single({ id: 't02l04-q10', prompt: 'Qual faixa de chipset Intel é voltada a overclock de processadores K?', competency: 'C04', explanation: 'A linha Z (ex.: Z790, Z890).', ref: 'comoFunciona' }, ['H', 'B', 'Z', 'Q'], 2),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Chipset', def: 'Circuito da placa-mãe que fornece conexões adicionais (USB, SATA, M.2, rede) ligadas ao processador.' },
    { term: 'VRM', def: 'Módulo regulador de tensão que alimenta o processador a partir dos 12 V da fonte.' },
    { term: 'Soquete LGA', def: 'Encaixe em que os pinos de contato ficam no soquete da placa-mãe.' },
    { term: 'Conector EPS', def: 'Conector de 12 V (4 ou 8 pinos, 4+4) que alimenta o processador.' },
    { term: 'Clear CMOS', def: 'Procedimento que restaura as configurações do firmware ao padrão.' },
    { term: 'Painel frontal (F_PANEL)', def: 'Conector da placa-mãe que recebe botão de ligar, reset e LEDs do gabinete.' },
  ],
}

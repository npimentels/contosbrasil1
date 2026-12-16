import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, legacy, multi, order, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t01l05: Lesson = {
  id: 't01-l05',
  trackId: 't01',
  module: 5,
  order: 5,
  title: 'Firmware, BIOS e UEFI: do botão liga ao Windows',
  summary: 'POST, ordem de boot, MBR × GPT, Secure Boot e TPM. Por que o pendrive não dá boot e por que o Windows 11 recusa a instalação.',
  durationMin: 45,
  competencies: ['C03'],
  reviewedAt: '2026-12-15',
  technologies: [
    { name: 'BIOS legado / CSM e MBR', status: 'legado', note: 'ainda presente em equipamentos antigos' },
    { name: 'UEFI, GPT e Secure Boot', status: 'atual', note: 'exigidos pelo Windows 11' },
  ],
  sources: [SRC.uefiSpec, SRC.msUefiBoot, SRC.msGpt, SRC.msSecureBoot, SRC.msWin11Req, SRC.msConfirmSB],
  sections: {
    oQueE: [
      p('**Hardware** é o equipamento físico; **software** são os programas; **firmware** é o software gravado em um chip do próprio hardware, que o controla em baixo nível. O firmware da placa-mãe fica em uma memória flash (normalmente um chip SPI) e é o primeiro código executado ao ligar o computador.'),
      table(
        ['', 'BIOS (legado)', 'UEFI'],
        [
          ['Origem', 'IBM PC (1981)', 'Especificação do UEFI Forum (sucessora do EFI da Intel)'],
          ['Tabela de partição de boot', 'MBR', 'GPT (MBR possível via CSM)'],
          ['Limite prático de disco de boot', '2 TiB (com setores de 512 bytes)', 'Muito além do que existe hoje'],
          ['Carregador de boot', 'Código no setor 0 do disco', 'Arquivo .efi na partição de sistema EFI (ESP, FAT32)'],
          ['Secure Boot', 'Não', 'Sim'],
          ['Interface', 'Texto, teclado', 'Gráfica, com mouse (depende do fabricante)'],
        ],
      ),
      legacy('CSM', 'O Compatibility Support Module emula o BIOS legado sobre o UEFI. Muitos fabricantes já removeram o CSM das placas novas.'),
    ],
    paraQueServe: [
      ul(
        'Testar o hardware ao ligar (**POST**, Power-On Self-Test).',
        'Inicializar CPU, memória, controladoras e dispositivos.',
        'Localizar e carregar o sistema operacional, conforme a **ordem de boot**.',
        'Oferecer configurações: data e hora, ordem de boot, virtualização (VT-x/AMD-V), TPM, Secure Boot, modo SATA, senhas.',
      ),
    ],
    comoFunciona: [
      p('Avance pela sequência de inicialização de um PC UEFI com Windows:'),
      widget('boot-sequence'),
      p('**MBR × GPT.** O MBR guarda a tabela de partições no primeiro setor: até 4 partições primárias e endereçamento de 32 bits (2 TiB com setores de 512 bytes). O GPT usa identificadores únicos (GUID), mantém cópia de segurança da tabela no fim do disco e, no Windows, permite 128 partições.'),
      p('**Secure Boot.** O firmware só executa carregadores de boot assinados por chaves confiáveis, armazenadas no próprio firmware. Isso impede que um malware (bootkit) se instale antes do sistema operacional. Um pendrive com carregador não assinado não dá boot com o Secure Boot ligado.'),
      p('**TPM** (Trusted Platform Module) é um componente de segurança que guarda chaves criptográficas e medições do boot. O BitLocker usa o TPM. Pode ser um chip dedicado ou implementado no processador (Intel PTT, AMD fTPM).'),
      warn('Requisitos do Windows 11', 'Segundo a Microsoft, o Windows 11 exige firmware UEFI com Secure Boot capaz e TPM 2.0, entre outros requisitos. Máquinas aptas às vezes falham na verificação só porque o TPM ou o Secure Boot está desativado no firmware.'),
    ],
    ondeUsado: [
      ul(
        'Instalação e reinstalação de sistemas (modo UEFI + GPT é o padrão atual).',
        'Preparação de pendrives de instalação e de ferramentas de diagnóstico.',
        'Habilitar virtualização no firmware para usar Hyper-V, WSL2 ou máquinas virtuais de laboratório.',
        'Política corporativa: senha de administrador do firmware e boot só pelo disco interno, para impedir boot por pendrive não autorizado.',
      ),
    ],
    exemplos: [
      cases(
        ['Data e hora voltam para 2000', 'A cada desligamento da tomada, data e hora voltam ao padrão de fábrica. A bateria da placa-mãe (geralmente CR2032), que mantém o relógio (RTC), está fraca. Problemas de certificado e de login no domínio podem aparecer por causa do horário errado.'],
        ['“No bootable device”', 'Um SSD novo foi instalado e o PC não inicia. A ordem de boot aponta para o disco errado, ou o sistema foi instalado em modo diferente (UEFI × legado) do configurado.'],
        ['Upgrade para Windows 11 recusado', 'O PC Health Check informa TPM ausente. No firmware, o fTPM/PTT estava desativado. Depois de habilitar, a verificação passa.'],
      ),
    ],
    demonstracao: [
      figure('tela-firmware'),
      p('**Verifique o modo de inicialização e o Secure Boot sem abrir o firmware:**'),
      code('msinfo32', 'Informações do Sistema → “Modo da BIOS: UEFI” e “Estado da Inicialização Segura: Ativado”'),
      code('Confirm-SecureBootUEFI        # PowerShell como administrador: True / False\nGet-Tpm                        # presença e estado do TPM (administrador)\nGet-Disk | Select-Object Number, FriendlyName, PartitionStyle   # GPT ou MBR', 'PowerShell — consultas'),
      p('Para entrar no firmware: tecla durante o POST (comum: Del, F2, F10, F12 para o menu de boot, variando por fabricante) ou, no Windows, **Configurações → Sistema → Recuperação → Inicialização avançada → Solução de problemas → Opções avançadas → Configurações de Firmware UEFI**.'),
    ],
    problemas: [
      ul(
        'Relógio que reinicia (bateria CMOS/RTC).',
        'Boot pelo pendrive não aparece: pendrive em modo diferente do firmware, Secure Boot bloqueando, ordem de boot.',
        '“No bootable device” / “Reboot and select proper boot device”.',
        'Bipes no POST sem imagem (memória, vídeo). O significado dos bipes varia por fabricante do firmware.',
        'Atualização de firmware interrompida (falta de energia) deixando a placa inoperante.',
      ),
    ],
    diagnostico: [
      tree('O computador não inicializa o sistema', [
        ['Há imagem e o logo do fabricante aparece?', 'O POST passou. O problema está na etapa de boot: confira a ordem de boot e se o disco é detectado no firmware.'],
        ['O disco não aparece no firmware?', 'Cabo SATA ou de energia, SSD M.2 mal encaixado, slot M.2 que compartilha pistas com portas SATA (consulte o manual), disco com defeito.'],
        ['O disco aparece, mas não inicia?', 'Verifique UEFI × legado: um sistema instalado em GPT/UEFI não inicia com o CSM forçado, e vice-versa. Depois, ferramentas de reparo de inicialização (Trilha 03).'],
        ['Nenhuma imagem e bipes?', 'Anote o padrão dos bipes e consulte o manual da placa. Reencaixe a memória e teste com um pente de cada vez.'],
      ]),
    ],
    erros: [
      dont('Converter MBR → GPT sem backup', 'Existem ferramentas oficiais (mbr2gpt), mas qualquer operação em tabela de partições exige backup e validação antes.'),
      dont('Desativar o Secure Boot “para resolver”', 'Desativar sem motivo reduz a segurança e pode exigir a chave de recuperação do BitLocker no próximo boot. Só faça com justificativa e procedimento aprovado.'),
      dont('Atualizar firmware sem energia garantida', 'Use nobreak (ou bateria carregada no notebook) e somente o arquivo oficial do fabricante para o modelo exato.'),
    ],
    dicas: [
      warn('BitLocker', 'Alterações no firmware (Secure Boot, TPM, ordem de boot) podem fazer o BitLocker pedir a chave de recuperação. Em ambiente corporativo, confirme onde está a chave (AD, Entra ID) antes de mexer.'),
      tip('Menu de boot único', 'Para um boot pontual por pendrive, use o menu de boot (F12, F11, Esc… conforme o fabricante) em vez de alterar a ordem de boot permanente.'),
    ],
  },
  practice: [
    order({ id: 'l05-p1', prompt: 'Ordene a inicialização de um PC UEFI com Windows:', competency: 'C03', explanation: 'Energia → firmware/POST → gerenciador de boot UEFI lê a ESP → Windows Boot Manager → carregador do Windows e kernel.', ref: 'comoFunciona' }, ['Fonte estabiliza a energia', 'Firmware executa o POST', 'UEFI carrega o arquivo .efi da partição ESP', 'Windows Boot Manager', 'Carregador do Windows inicia o kernel']),
    single({ id: 'l05-p2', prompt: 'Qual tabela de partição é usada no boot UEFI padrão?', competency: 'C03', explanation: 'GPT (GUID Partition Table). O MBR é o esquema do BIOS legado.', ref: 'oQueE' }, ['MBR', 'GPT', 'FAT32', 'NTFS'], 1),
  ],
  bank: [
    single({ id: 'l05-q1', prompt: 'A data e a hora do computador voltam para o padrão sempre que ele fica fora da tomada. Causa mais provável:', competency: 'C03', explanation: 'A bateria da placa-mãe (CR2032) mantém o relógio quando não há energia.', ref: 'exemplos' }, ['Vírus', 'Bateria da placa-mãe fraca', 'Windows desatualizado', 'Fonte com defeito'], 1),
    single({ id: 'l05-q2', prompt: 'Qual o limite de tamanho de disco de boot do MBR com setores de 512 bytes?', competency: 'C03', explanation: '2³² setores × 512 bytes = 2 TiB.', ref: 'comoFunciona' }, ['512 GB', '2 TiB', '16 TB', 'Sem limite'], 1),
    single({ id: 'l05-q3', prompt: 'O que o Secure Boot faz?', competency: 'C03', explanation: 'Permite apenas carregadores de boot assinados por chaves confiáveis, bloqueando bootkits.', ref: 'comoFunciona' }, ['Criptografa o disco', 'Só permite executar carregadores de boot assinados por chaves confiáveis', 'Exige senha para ligar o computador', 'Impede a instalação de programas'], 1),
    multi({ id: 'l05-q4', prompt: 'Quais são requisitos do Windows 11 relacionados ao firmware/segurança? (marque todos)', competency: 'C03', explanation: 'Firmware UEFI com Secure Boot capaz e TPM 2.0.', ref: 'comoFunciona' }, ['Firmware UEFI', 'Capacidade de Secure Boot', 'TPM 2.0', 'Partição MBR'], [0, 1, 2]),
    single({ id: 'l05-q5', prompt: 'Como verificar rapidamente se o Windows inicializou em modo UEFI?', competency: 'C03', explanation: 'msinfo32 mostra “Modo da BIOS: UEFI”.', ref: 'demonstracao' }, ['ipconfig /all', 'msinfo32 → Modo da BIOS', 'Painel de Controle → Som', 'ping localhost'], 1),
    single({ id: 'l05-q6', prompt: 'Você precisa alterar a ordem de boot de um notebook corporativo com BitLocker. O que verificar ANTES?', competency: 'C03', explanation: 'Mudanças no firmware podem disparar a recuperação do BitLocker. Garanta acesso à chave de recuperação e siga o procedimento aprovado.', ref: 'dicas', critical: true }, ['Nada, a ordem de boot não afeta o BitLocker', 'Se a chave de recuperação do BitLocker está disponível e se o procedimento é autorizado', 'Se o monitor é Full HD', 'Se o usuário tem Microsoft 365'], 1),
    single({ id: 'l05-q7', prompt: 'Onde fica o carregador de boot em um sistema UEFI?', competency: 'C03', explanation: 'Na partição de sistema EFI (ESP), formatada em FAT32, como arquivo .efi.', ref: 'oQueE' }, ['No setor 0 do disco (MBR)', 'Na partição de sistema EFI (ESP), como arquivo .efi', 'Dentro da memória RAM', 'No chip TPM'], 1),
    single({ id: 'l05-q8', prompt: 'Um pendrive de diagnóstico não aparece como opção de boot com Secure Boot ligado. Explicação provável:', competency: 'C03', explanation: 'O carregador do pendrive não é assinado por uma chave confiável, ou o pendrive foi preparado para modo legado.', ref: 'problemas' }, ['Pendrive maior que 32 GB', 'Carregador não assinado ou pendrive preparado só para modo legado', 'Falta de memória RAM', 'Teclado desconectado'], 1),
    order({ id: 'l05-q9', prompt: 'Ordene o diagnóstico de “não inicializa o sistema”:', competency: 'C03', explanation: 'Primeiro confirme se o POST passou (imagem/logo), depois a detecção do disco, depois o modo de boot e só então o reparo do sistema.', ref: 'diagnostico' }, ['Verificar se há imagem e o POST passou', 'Verificar se o disco é detectado no firmware', 'Conferir ordem de boot e modo UEFI/legado', 'Usar ferramentas de reparo de inicialização']),
    single({ id: 'l05-q10', prompt: 'Qual prática é correta ao atualizar o firmware (BIOS/UEFI)?', competency: 'C03', explanation: 'Use arquivo oficial do modelo exato, com energia garantida. Interromper a gravação pode inutilizar a placa.', ref: 'erros', critical: true }, ['Baixar de qualquer site que tenha o arquivo', 'Usar o arquivo oficial do modelo exato, com energia garantida (nobreak/bateria)', 'Atualizar durante uma queda de energia para testar', 'Desligar no meio para economizar tempo'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Firmware', def: 'Software gravado em memória não volátil de um dispositivo, que controla seu funcionamento em baixo nível.' },
    { term: 'POST', def: 'Power-On Self-Test: testes executados pelo firmware ao ligar o computador.' },
    { term: 'UEFI', def: 'Unified Extensible Firmware Interface: padrão de firmware que substitui o BIOS legado.' },
    { term: 'GPT', def: 'GUID Partition Table: esquema de particionamento usado com UEFI.' },
    { term: 'MBR', def: 'Master Boot Record: esquema de particionamento legado (até 4 primárias, 2 TiB).' },
    { term: 'ESP', def: 'EFI System Partition: partição FAT32 com os carregadores de boot UEFI.' },
    { term: 'Secure Boot', def: 'Recurso UEFI que só permite carregadores de boot assinados por chaves confiáveis.' },
    { term: 'TPM', def: 'Trusted Platform Module: componente que guarda chaves e medições de integridade do boot.' },
  ],
}

import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, order, p, single, steps, table, tip, tree, ul, warn } from '../../helpers'

export const t03l03: Lesson = {
  id: 't03-l03',
  trackId: 't03',
  module: 3,
  order: 3,
  title: 'Instalação, drivers e atualizações',
  summary: 'Instalação limpa × atualização no local, mídia oficial, partições UEFI/GPT, drivers e Gerenciador de Dispositivos (códigos 10, 28 e 43), Windows Update e como desfazer uma atualização.',
  durationMin: 55,
  competencies: ['C08'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Instalação em modo BIOS legado / disco MBR', status: 'legado' },
    { name: 'UEFI + GPT, Windows Update, atualização de drivers pelo Windows Update e pelo fabricante', status: 'atual' },
  ],
  sources: [SRC.msDownloadWin11, SRC.msGpt, SRC.msDevMgrCodes, SRC.msUpdateChannels, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('**Instalar** o Windows é copiar o sistema para o disco e prepará-lo para o primeiro uso. **Drivers** são os programas que permitem ao sistema usar cada hardware. **Atualizações** corrigem falhas e vulnerabilidades e trazem recursos novos.'),
      p('Em empresas, a instalação quase nunca é manual: usa-se uma **imagem padrão** ou provisionamento automático (como o Windows Autopilot), para que todas as máquinas fiquem iguais. Mesmo assim, o N1 precisa entender o processo para diagnosticar falhas e reinstalar equipamentos avulsos.'),
    ],
    paraQueServe: [
      ul(
        'Preparar equipamentos novos ou reaproveitados.',
        'Resolver dispositivos que não funcionam (driver ausente ou com defeito).',
        'Manter o sistema protegido com as correções mensais.',
        'Desfazer uma atualização ou driver que causou problema.',
      ),
    ],
    comoFunciona: [
      table(
        ['Tipo', 'O que acontece', 'Quando usar'],
        [
          ['Instalação limpa', 'Apaga a partição do sistema e instala do zero', 'Equipamento novo, troca de disco, sistema muito comprometido'],
          ['Atualização no local (in-place)', 'Reinstala o Windows mantendo arquivos, configurações e aplicativos', 'Reparar o sistema sem perder dados; mudar de versão'],
          ['Imagem corporativa', 'Aplica uma imagem pronta com aplicativos e configurações da empresa', 'Padrão em frotas gerenciadas'],
        ],
      ),
      p('**Partições.** Em computadores UEFI, o instalador cria um disco **GPT** com partições específicas. Cada uma tem uma função e não deve ser apagada:'),
      figure('particoes-gpt'),
      p('**Drivers** chegam por três caminhos: já incluídos no Windows, pelo **Windows Update** (inclusive drivers de fabricantes, que podem aparecer em Atualizações opcionais) ou pelo **site oficial do fabricante** do computador ou da peça. O **Gerenciador de Dispositivos** (devmgmt.msc) mostra o estado de cada um:'),
      table(
        ['Código', 'Mensagem (resumo)', 'Primeira ação'],
        [
          ['10', 'O dispositivo não pode ser iniciado', 'Atualizar ou reinstalar o driver; verificar conexão física'],
          ['28', 'Os drivers do dispositivo não estão instalados', 'Instalar o driver pelo Windows Update ou do fabricante'],
          ['43', 'O Windows parou o dispositivo porque ele relatou problemas', 'Reiniciar, reconectar, atualizar o driver; pode indicar falha de hardware'],
          ['22', 'O dispositivo está desativado', 'Habilitar o dispositivo, se a desativação não foi intencional'],
        ],
        'Códigos documentados pela Microsoft em “Error codes in Device Manager”.',
      ),
      p('**Windows Update** entrega atualizações **mensais de qualidade** (segurança e correções), **atualizações de recursos** anuais, drivers e atualizações de outros produtos Microsoft, quando configurado. Em empresas, o que é instalado e quando costuma ser controlado por política (Intune, WSUS ou Configuration Manager).'),
    ],
    ondeUsado: [
      ul(
        'Bancada: reinstalação de máquinas com a imagem padrão e conferência de drivers.',
        'Atendimento: dispositivo não reconhecido, som, vídeo, Wi-Fi e impressoras.',
        'Ciclo mensal de atualizações: acompanhamento de máquinas que falharam ao atualizar.',
        'Incidentes pós-atualização: identificar e remover a atualização ou driver problemático.',
      ),
    ],
    exemplos: [
      cases(
        ['Instalador não encontra o SSD', 'Notebook com controladora em modo Intel RST/VMD. Na tela de escolha do disco, “Carregar driver” com o driver de armazenamento do fabricante fez o SSD aparecer.'],
        ['Wi-Fi sumiu após reinstalar', 'Gerenciador de Dispositivos com “Controlador de Rede” e Código 28. Driver baixado em outro computador, do site do fabricante, e instalado por pendrive.'],
        ['Som parou depois de uma atualização de driver', 'Propriedades do dispositivo > Driver > **Reverter Driver** devolveu a versão anterior. Chamado registrado com as duas versões para o N2.'],
        ['Computador reiniciando após atualização mensal', 'A atualização foi desinstalada pelo Ambiente de Recuperação (aula 7) e o caso foi relatado para a equipe que gerencia as atualizações.'],
      ),
    ],
    demonstracao: [
      steps(
        [
          ['Backup e conferência', 'Confirme o backup dos dados do usuário, a licença/edição e os requisitos do Windows 11 (aula 2).'],
          ['Mídia oficial', 'Crie o pendrive com a Ferramenta de Criação de Mídia, baixada do site da Microsoft (pendrive de 8 GB ou mais; ele será apagado).'],
          ['Boot pelo pendrive', 'Use o menu de boot do firmware (tecla varia por fabricante) e escolha a entrada UEFI do pendrive.'],
          ['Instalação personalizada', 'Escolha o disco correto. Em instalação limpa, exclua apenas as partições do disco de sistema, depois de conferir modelo e tamanho.'],
          ['Configuração inicial (OOBE)', 'Região, teclado (ABNT2 no Brasil), rede e conta. Em equipamento corporativo, siga o procedimento da empresa (conta de trabalho ou provisionamento).'],
          ['Drivers e atualizações', 'Windows Update até não haver pendências; Gerenciador de Dispositivos sem alertas; drivers faltantes do site do fabricante.'],
        ],
        'Instalação limpa de referência (equipamento avulso)',
      ),
      p('**Listar dispositivos com problema** no PowerShell:'),
      code('Get-PnpDevice | Where-Object Status -ne \'OK\' | Select-Object Status, Class, FriendlyName', 'Mostra dispositivos com erro, desconectados ou sem driver.'),
      p('**Desinstalar uma atualização recente:** Configurações > Windows Update > Histórico de atualizações > Desinstalar atualizações.'),
    ],
    problemas: [
      ul(
        'Instalador não encontra o disco (driver de controladora ausente).',
        'Dispositivo desconhecido ou com ícone de alerta no Gerenciador de Dispositivos.',
        'Atualização falha repetidamente com código de erro.',
        'Problema que começou logo após uma atualização ou um driver novo.',
        'Pendrive de instalação não aparece no menu de boot (formato ou modo de boot).',
      ),
    ],
    diagnostico: [
      tree('Dispositivo não funciona', [
        ['Aparece no Gerenciador de Dispositivos?', 'Se não aparece nem como desconhecido, verifique conexão, porta e se está habilitado no firmware.'],
        ['Ícone amarelo com Código 28?', 'Instale o driver: Windows Update (inclusive opcionais) ou site oficial do fabricante.'],
        ['Código 10 ou 43?', 'Reinicie, reconecte, atualize o driver; teste em outra porta ou outro computador para descartar hardware.'],
        ['Começou após atualizar o driver?', 'Reverter Driver nas propriedades do dispositivo.'],
        ['Persistiu após tudo isso?', 'Escalone com modelo, versão do driver, código de erro e testes feitos.'],
      ]),
    ],
    erros: [
      dont('Baixar drivers de sites “atualizadores de drivers”', 'Pacotes de origem desconhecida são vetor comum de malware e instalam drivers errados. Use o Windows Update ou o site oficial do fabricante.'),
      dont('Excluir partições sem conferir o disco', 'Em instalação limpa, conferir modelo e tamanho do disco antes de excluir. Com dois discos, é fácil apagar o de dados.'),
      warn('BitLocker e reinstalação', 'Antes de reinstalar ou mexer no firmware de uma máquina com BitLocker, confirme que a chave de recuperação está guardada (Trilha 01, aula 5, e aula 7).'),
    ],
    dicas: [
      tip('Atualizações opcionais', 'Drivers de fabricantes oferecidos pelo Windows Update ficam em Windows Update > Opções avançadas > Atualizações opcionais. Instale-os quando resolverem um problema concreto.'),
      tip('Registre versões', 'Ao trocar um driver, anote no chamado a versão anterior e a nova. Se o problema voltar, isso orienta o N2.'),
      info('Dispositivos ocultos', 'No Gerenciador de Dispositivos, Exibir > Mostrar dispositivos ocultos mostra dispositivos já conectados que não estão presentes agora, como impressoras e adaptadores USB antigos.'),
    ],
  },
  practice: [
    single({ id: 't03l03-p1', prompt: 'Um dispositivo aparece com ícone amarelo e Código 28. Isso indica:', competency: 'C08', explanation: 'Código 28: os drivers do dispositivo não estão instalados.', ref: 'comoFunciona' }, ['Dispositivo desativado', 'Driver não instalado', 'Hardware queimado com certeza', 'Falta de memória'], 1),
    order({ id: 't03l03-p2', prompt: 'Ordene a instalação limpa de um equipamento avulso:', competency: 'C08', explanation: 'Backup → mídia oficial → boot UEFI pelo pendrive → instalação personalizada → OOBE → drivers e atualizações.', ref: 'demonstracao' }, ['Backup e conferência de requisitos', 'Criar a mídia oficial', 'Dar boot pelo pendrive (UEFI)', 'Instalação personalizada no disco correto', 'Configuração inicial (OOBE)', 'Drivers e atualizações']),
  ],
  bank: [
    single({ id: 't03l03-q1', prompt: 'O que diferencia uma atualização no local (in-place) de uma instalação limpa?', competency: 'C08', explanation: 'A atualização no local reinstala o sistema mantendo arquivos, configurações e aplicativos; a limpa apaga e instala do zero.', ref: 'comoFunciona' }, ['Nenhuma diferença', 'A atualização no local mantém arquivos e aplicativos', 'A instalação limpa mantém os aplicativos', 'A atualização no local formata o disco'], 1),
    single({ id: 't03l03-q2', prompt: 'Durante a instalação, o SSD de um notebook não aparece na lista de discos. Ação adequada:', competency: 'C08', explanation: 'Usar “Carregar driver” com o driver de armazenamento (ex.: Intel RST/VMD) do fabricante.', ref: 'exemplos' }, ['Trocar o SSD', 'Carregar o driver de armazenamento do fabricante', 'Instalar em modo 32 bits', 'Desligar o Secure Boot definitivamente'], 1),
    single({ id: 't03l03-q3', prompt: 'Código 43 no Gerenciador de Dispositivos significa:', competency: 'C08', explanation: 'O Windows parou o dispositivo porque ele relatou problemas. Pode ser driver ou falha de hardware.', ref: 'comoFunciona' }, ['Driver não instalado', 'O Windows parou o dispositivo porque ele relatou problemas', 'Dispositivo desativado pelo usuário', 'Dispositivo funcionando'], 1),
    single({ id: 't03l03-q4', prompt: 'O áudio parou logo após uma atualização de driver. Primeira ação mais adequada:', competency: 'C08', explanation: 'Reverter Driver, nas propriedades do dispositivo, devolve a versão anterior.', ref: 'exemplos' }, ['Reinstalar o Windows', 'Reverter Driver nas propriedades do dispositivo', 'Trocar a placa-mãe', 'Desativar o Windows Update'], 1),
    single({ id: 't03l03-q5', prompt: 'Onde obter drivers de forma segura?', competency: 'C08', explanation: 'Windows Update ou site oficial do fabricante.', ref: 'erros', critical: true }, ['Qualquer site que apareça primeiro na busca', 'Windows Update ou site oficial do fabricante', 'Programas “atualizadores de drivers” gratuitos', 'Pendrive de um colega'], 1),
    single({ id: 't03l03-q6', prompt: 'Qual ferramenta oficial cria um pendrive de instalação do Windows 11?', competency: 'C08', explanation: 'A Ferramenta de Criação de Mídia, no site da Microsoft.', ref: 'demonstracao' }, ['Gerenciamento de Disco', 'Ferramenta de Criação de Mídia', 'msconfig', 'Restauração do Sistema'], 1),
    single({ id: 't03l03-q7', prompt: 'Qual partição de um disco GPT guarda o Gerenciador de Inicialização do Windows?', competency: 'C08', explanation: 'A Partição do Sistema EFI (ESP), em FAT32.', ref: 'comoFunciona' }, ['MSR', 'Partição do Sistema EFI', 'Partição de Recuperação', 'Partição C:'], 1),
    multi({ id: 't03l03-q8', prompt: 'Por quais caminhos um driver chega ao computador? (marque todas)', competency: 'C08', explanation: 'Incluído no Windows, pelo Windows Update ou pelo site oficial do fabricante.', ref: 'comoFunciona' }, ['Já incluído no Windows', 'Windows Update', 'Site oficial do fabricante', 'Anexo de e-mail desconhecido'], [0, 1, 2]),
    single({ id: 't03l03-q9', prompt: 'Onde desinstalar uma atualização recente do Windows, com o sistema iniciando normalmente?', competency: 'C08', explanation: 'Configurações > Windows Update > Histórico de atualizações > Desinstalar atualizações.', ref: 'demonstracao' }, ['Gerenciador de Dispositivos', 'Configurações > Windows Update > Histórico de atualizações > Desinstalar atualizações', 'msinfo32', 'Gerenciamento de Disco'], 1),
    single({ id: 't03l03-q10', prompt: 'Qual comando do PowerShell lista dispositivos com status diferente de OK?', competency: 'C08', explanation: 'Get-PnpDevice filtrado por Status -ne OK.', ref: 'demonstracao' }, ["Get-PnpDevice | Where-Object Status -ne 'OK'", 'Get-Volume', 'Get-Service', 'ipconfig /all'], 0),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Instalação limpa', def: 'Instalação do zero, apagando a partição do sistema.' },
    { term: 'Atualização no local', def: 'Reinstalação que mantém arquivos, configurações e aplicativos.' },
    { term: 'Imagem padrão', def: 'Instalação pronta da empresa, aplicada igualmente em todas as máquinas.' },
    { term: 'OOBE', def: 'Experiência inicial do Windows: região, teclado, rede e conta.' },
    { term: 'Gerenciador de Dispositivos', def: 'Console (devmgmt.msc) que mostra hardware e drivers, com códigos de erro.' },
    { term: 'Reverter Driver', def: 'Opção que devolve a versão anterior de um driver atualizado.' },
    { term: 'Atualizações opcionais', def: 'Área do Windows Update com drivers e atualizações não obrigatórias.' },
  ],
}

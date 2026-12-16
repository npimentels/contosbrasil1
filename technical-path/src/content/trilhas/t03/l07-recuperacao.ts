import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, legacy, multi, order, p, single, steps, tip, tree, ul, warn } from '../../helpers'

export const t03l07: Lesson = {
  id: 't03-l07',
  trackId: 't03',
  module: 7,
  order: 7,
  title: 'Recuperação do Windows',
  summary: 'Escada de recuperação do menos ao mais invasivo, Ambiente de Recuperação (WinRE), Modo de Segurança, desinstalar atualizações, Restauração do Sistema, DISM e SFC, Restaurar o PC e BitLocker.',
  durationMin: 60,
  competencies: ['C11'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Backup e Restauração (Windows 7) / Imagem do Sistema; F8 no boot', status: 'legado', note: 'Em computadores UEFI atuais, o F8 em geral não abre o menu: use o WinRE.' },
    { name: 'WinRE, Restaurar o PC, DISM + SFC, desinstalação de atualizações', status: 'atual' },
  ],
  sources: [SRC.msWinRE, SRC.msSfc, SRC.msPbr, SRC.msBitlockerRec, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('**Recuperação** é o conjunto de ferramentas para fazer o Windows voltar a funcionar quando ele não inicia, fica instável ou tem arquivos de sistema danificados, de preferência **sem perder dados**.'),
      p('O centro dessas ferramentas é o **Ambiente de Recuperação do Windows (WinRE)**, um sistema mínimo baseado no Windows PE que fica numa partição própria do disco (aula 3).'),
    ],
    paraQueServe: [
      ul(
        'Recuperar computadores que não iniciam após atualização, driver ou falha de energia.',
        'Corrigir arquivos de sistema corrompidos.',
        'Voltar o sistema a um estado anterior sem apagar documentos.',
        'Como último recurso, reinstalar preservando ou não os arquivos, de forma controlada.',
      ),
    ],
    comoFunciona: [
      p('**O WinRE abre sozinho** quando há duas tentativas seguidas de inicialização com falha, entre outras situações. Também pode ser aberto por **Configurações > Sistema > Recuperação > Inicialização avançada**, ou segurando **Shift** ao clicar em **Reiniciar**.'),
      figure('winre-menu', 'Alterne entre as telas do WinRE.'),
      p('**Escada de recuperação.** Comece pelo menos invasivo e só suba um degrau quando o anterior não resolver:'),
      steps(
        [
          ['Desfazer a mudança recente', 'Reverter driver, desinstalar a atualização ou o programa instalado logo antes do problema.'],
          ['Modo de Segurança', 'Carrega o mínimo. Se o problema some, a causa é driver, serviço ou programa de inicialização.'],
          ['Reparo de Inicialização', 'Para quando o Windows nem chega à tela de logon.'],
          ['Restauração do Sistema', 'Volta arquivos de sistema, drivers e Registro a um ponto anterior. Não apaga documentos, mas remove programas instalados depois do ponto.'],
          ['DISM e SFC', 'Reparam a imagem e os arquivos de sistema protegidos.'],
          ['Restaurar o PC', '“Manter meus arquivos” reinstala o Windows e remove aplicativos; “Remover tudo” apaga também os dados.'],
          ['Reinstalação ou imagem padrão', 'Com backup confirmado, conforme o procedimento da empresa.'],
        ],
        'Do menos ao mais invasivo',
      ),
      p('**DISM e SFC.** O **SFC** (System File Checker) verifica e substitui arquivos de sistema protegidos danificados. Ele usa uma cópia de referência guardada no próprio Windows; se essa cópia também estiver danificada, o **DISM** a repara primeiro. Por isso a Microsoft orienta executar o DISM e depois o SFC.'),
      warn('BitLocker', 'Em discos protegidos pelo BitLocker, o WinRE e algumas alterações de firmware pedem a **chave de recuperação** (48 dígitos). Ela fica guardada na conta Microsoft, no Microsoft Entra ID, no Active Directory ou impressa, conforme a configuração. Só é entregue a quem tem direito, após verificação de identidade. Sem a chave, os dados do disco são inacessíveis.'),
    ],
    ondeUsado: [
      ul(
        'Computador que reinicia em loop após atualização mensal.',
        'Tela azul repetida após instalar um driver.',
        'Arquivos de sistema corrompidos após desligamento por falta de energia.',
        'Malware removido, mas sistema instável: reinstalação controlada.',
      ),
    ],
    exemplos: [
      cases(
        ['Loop de reinício após a atualização da noite', 'O WinRE abriu sozinho. Solução de Problemas > Opções avançadas > Desinstalar Atualizações > Desinstalar a atualização de qualidade mais recente. O Windows voltou e o caso foi informado à equipe de atualizações.'],
        ['Tela azul após driver de VPN', 'Configurações de Inicialização > 4 (Modo de Segurança). No Modo de Segurança, o driver foi removido pelo Gerenciador de Dispositivos e o Windows voltou a iniciar normalmente.'],
        ['Menu Iniciar e Configurações não abrem', 'DISM /RestoreHealth e depois sfc /scannow encontraram e corrigiram arquivos danificados. Após reiniciar, tudo funcionou.'],
        ['Pedido de chave do BitLocker após atualizar o firmware', 'A chave foi localizada no Entra ID pelo técnico autorizado, depois de verificar a identidade do usuário pelo procedimento. Os números foram informados por canal oficial, e não por e-mail.'],
      ),
    ],
    demonstracao: [
      p('**Reparar arquivos de sistema** (Prompt de Comando como administrador, com o Windows iniciando):'),
      code('DISM.exe /Online /Cleanup-Image /RestoreHealth\nsfc /scannow', 'Ordem orientada pela Microsoft. O DISM pode levar vários minutos e usar o Windows Update como fonte.'),
      p('Ao final, o SFC informa se encontrou e reparou arquivos. O registro fica em %windir%\\Logs\\CBS\\CBS.log.'),
      p('**Verificar se o WinRE está habilitado:**'),
      code('reagentc /info', 'Mostra “Status do Windows RE: Enabled” e a partição onde ele está.'),
      p('**Pontos de restauração:** Win + R > `rstrui` abre a Restauração do Sistema. A proteção precisa estar ativa no disco (Propriedades do Sistema > Proteção do Sistema) para existirem pontos.'),
    ],
    problemas: [
      ul(
        'Windows reinicia em loop ou mostra “Reparo automático” repetidamente.',
        'Tela azul durante o boot.',
        'Nenhum ponto de restauração disponível (proteção desativada).',
        'Pedido de chave de recuperação do BitLocker.',
        'WinRE desabilitado ou partição de recuperação apagada.',
      ),
    ],
    diagnostico: [
      tree('O Windows não inicia', [
        ['Começou após atualização?', 'WinRE > Desinstalar Atualizações (qualidade mais recente primeiro).'],
        ['Começou após instalar driver ou programa?', 'Configurações de Inicialização > Modo de Segurança e remova o item.'],
        ['Para antes da tela de logon sem causa aparente?', 'Reparo de Inicialização.'],
        ['Inicia, mas instável?', 'Restauração do Sistema, depois DISM + SFC.'],
        ['Nada resolveu?', 'Confirme o backup e escalone para Restaurar o PC ou reimagem, conforme o procedimento.'],
      ]),
    ],
    erros: [
      dont('Começar por “Restaurar o PC > Remover tudo”', 'Apaga dados e aplicativos. É o último degrau, só com backup confirmado e autorização.'),
      dont('Passar a chave do BitLocker sem verificar identidade', 'A chave dá acesso a todos os dados do disco. Siga o procedimento de verificação e use canal oficial.'),
      dont('Executar comandos de reparo de disco e boot sem procedimento', 'Comandos como bootrec, bcdedit e diskpart no Prompt do WinRE podem deixar o sistema sem inicializar ou apagar partições. No N1, só com procedimento documentado ou orientação do N2.'),
    ],
    dicas: [
      tip('Pergunte “o que mudou?”', 'A maioria das falhas de inicialização tem uma mudança recente: atualização, driver, programa ou queda de energia. Ela indica o degrau certo da escada.'),
      tip('Guarde a evidência', 'Antes de reparar, anote o código da tela azul ou da mensagem do Reparo Automático. Foto do celular serve.'),
      info('“Manter meus arquivos”', 'Mantém os arquivos pessoais, mas remove aplicativos e configurações. Liste os programas do usuário antes, para reinstalar depois.'),
      legacy('F8 e Imagem do Sistema', 'O menu do F8 era comum em BIOS legado; em computadores UEFI atuais, use o WinRE. A Recuperação de Imagem do Sistema depende do antigo “Backup e Restauração (Windows 7)”, considerado legado.'),
    ],
  },
  practice: [
    order({ id: 't03l07-p1', prompt: 'Ordene a escada de recuperação do menos ao mais invasivo:', competency: 'C11', explanation: 'Desfazer a mudança → Modo de Segurança → Restauração do Sistema → Restaurar o PC.', ref: 'comoFunciona' }, ['Desfazer a mudança recente', 'Modo de Segurança', 'Restauração do Sistema', 'Restaurar o PC']),
    single({ id: 't03l07-p2', prompt: 'Qual a ordem orientada pela Microsoft para reparar arquivos de sistema?', competency: 'C11', explanation: 'DISM /RestoreHealth primeiro, depois sfc /scannow.', ref: 'comoFunciona' }, ['sfc e depois DISM', 'DISM /RestoreHealth e depois sfc /scannow', 'chkdsk e depois format', 'Só reiniciar'], 1),
  ],
  bank: [
    single({ id: 't03l07-q1', prompt: 'O computador reinicia em loop desde a atualização da noite e o WinRE abriu. Melhor primeira ação:', competency: 'C11', explanation: 'Desinstalar a atualização mais recente pelo WinRE: desfaz a mudança sem apagar dados.', ref: 'exemplos' }, ['Restaurar o PC removendo tudo', 'Desinstalar a atualização mais recente pelo WinRE', 'Formatar o disco', 'Trocar o SSD'], 1),
    single({ id: 't03l07-q2', prompt: 'Quando o WinRE abre automaticamente?', competency: 'C11', explanation: 'Entre outras situações, após duas tentativas seguidas de inicialização com falha.', ref: 'comoFunciona' }, ['Toda vez que o computador liga', 'Após duas tentativas seguidas de inicialização com falha', 'Só quando o usuário pressiona F8', 'Nunca abre sozinho'], 1),
    single({ id: 't03l07-q3', prompt: 'O que a Restauração do Sistema NÃO faz?', competency: 'C11', explanation: 'Não apaga documentos pessoais. Ela volta arquivos de sistema, drivers e Registro e remove programas instalados após o ponto.', ref: 'comoFunciona' }, ['Volta drivers ao estado anterior', 'Apaga os documentos do usuário', 'Remove programas instalados depois do ponto', 'Restaura configurações do Registro'], 1),
    single({ id: 't03l07-q4', prompt: 'Um usuário liga pedindo a chave do BitLocker. O que fazer antes de informá-la?', competency: 'C11', explanation: 'Verificar a identidade pelo procedimento e usar canal oficial: a chave dá acesso a todos os dados.', ref: 'erros', critical: true }, ['Enviar por e-mail imediatamente', 'Verificar a identidade pelo procedimento e informar por canal oficial', 'Desativar o BitLocker', 'Formatar o disco'], 1),
    single({ id: 't03l07-q5', prompt: 'Em “Restaurar o PC”, a opção “Manter meus arquivos”:', competency: 'C11', explanation: 'Reinstala o Windows mantendo arquivos pessoais, mas remove aplicativos e configurações.', ref: 'comoFunciona' }, ['Mantém tudo, inclusive aplicativos', 'Mantém arquivos pessoais e remove aplicativos e configurações', 'Apaga todos os arquivos', 'Só reinicia o computador'], 1),
    single({ id: 't03l07-q6', prompt: 'Qual comando mostra se o WinRE está habilitado?', competency: 'C11', explanation: 'reagentc /info.', ref: 'demonstracao' }, ['winver', 'reagentc /info', 'sfc /verifyonly', 'msconfig'], 1),
    single({ id: 't03l07-q7', prompt: 'Tela azul começou após instalar um driver. Onde iniciar para removê-lo?', competency: 'C11', explanation: 'No Modo de Segurança (WinRE > Configurações de Inicialização > 4).', ref: 'exemplos' }, ['Modo de Segurança', 'Configurações de Firmware UEFI', 'Recuperação de Imagem do Sistema', 'Restaurar o PC removendo tudo'], 0),
    multi({ id: 't03l07-q8', prompt: 'Quais opções ficam em Solução de Problemas > Opções avançadas do WinRE? (marque todas)', competency: 'C11', explanation: 'Reparo de Inicialização, Desinstalar Atualizações, Restauração do Sistema, Prompt de Comando, Configurações de Inicialização e de Firmware.', ref: 'comoFunciona' }, ['Reparo de Inicialização', 'Desinstalar Atualizações', 'Restauração do Sistema', 'Gerenciador de Tarefas'], [0, 1, 2]),
    single({ id: 't03l07-q9', prompt: 'A Restauração do Sistema não mostra nenhum ponto. Causa provável:', competency: 'C11', explanation: 'A Proteção do Sistema estava desativada no disco.', ref: 'demonstracao' }, ['Disco cheio de documentos', 'Proteção do Sistema desativada no disco', 'Falta de internet', 'BitLocker ativo'], 1),
    single({ id: 't03l07-q10', prompt: 'No Prompt de Comando do WinRE, um colega sugere usar diskpart para “limpar” o disco e resolver. Isso é:', competency: 'C11', explanation: 'Perigoso: diskpart pode apagar partições e dados. No N1, só com procedimento documentado.', ref: 'erros', critical: true }, ['Procedimento padrão de N1', 'Perigoso: pode apagar partições e dados; só com procedimento', 'Inofensivo', 'Obrigatório antes do SFC'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'WinRE', def: 'Ambiente de Recuperação do Windows, baseado no Windows PE.' },
    { term: 'Modo de Segurança', def: 'Inicialização com drivers e serviços mínimos, para isolar a causa de falhas.' },
    { term: 'Reparo de Inicialização', def: 'Ferramenta do WinRE que corrige problemas que impedem o boot.' },
    { term: 'Restauração do Sistema', def: 'Volta sistema, drivers e Registro a um ponto anterior sem apagar documentos.' },
    { term: 'SFC', def: 'Verificador de Arquivos do Sistema (sfc /scannow).' },
    { term: 'DISM', def: 'Ferramenta que repara a imagem do Windows usada como referência pelo SFC.' },
    { term: 'Restaurar o PC', def: 'Reinstalação do Windows mantendo ou não os arquivos pessoais.' },
    { term: 'Chave de recuperação do BitLocker', def: 'Senha numérica de 48 dígitos que desbloqueia o disco criptografado.' },
  ],
}

import type { Lesson, Track } from '../types'
import { input, multi, single } from '../helpers'
import { t01l01 } from './t01/l01-historia'
import { t01l02 } from './t01/l02-numeracao'
import { t01l03 } from './t01/l03-unidades'
import { t01l04 } from './t01/l04-arquitetura'
import { t01l05 } from './t01/l05-bios-uefi'
import { t01l06 } from './t01/l06-interfaces'
import { t02l01 } from './t02/l01-processadores'
import { t02l02 } from './t02/l02-memoria'
import { t02l03 } from './t02/l03-armazenamento'
import { t02l04 } from './t02/l04-placa-mae'
import { t02l05 } from './t02/l05-fontes'
import { t02l06 } from './t02/l06-video'
import { t02l07 } from './t02/l07-impressoras'
import { t02l08 } from './t02/l08-montagem'
import { t03l01 } from './t03/l01-conceitos'
import { t03l02 } from './t03/l02-versoes-windows'
import { t03l03 } from './t03/l03-instalacao'
import { t03l04 } from './t03/l04-ferramentas'
import { t03l05 } from './t03/l05-registro-servicos'
import { t03l06 } from './t03/l06-contas-uac'
import { t03l07 } from './t03/l07-recuperacao'
import { t03l08 } from './t03/l08-cmd-powershell'
import { t03l09 } from './t03/l09-linux'
import { t06l01 } from './t06/l01-service-desk'
import { t06l02 } from './t06/l02-tipos-de-chamado'
import { t06l03 } from './t06/l03-prioridade-sla'

const PLANNED = 'Fase 9 do roteiro'

export const TRACKS: Track[] = [
  {
    id: 't01',
    number: '01',
    title: 'Fundamentos da Informática',
    short: 'Fundamentos',
    description: 'Representação de dados, unidades, arquitetura do computador, firmware e interfaces. A base para todas as outras trilhas.',
    prerequisites: [],
    modules: [
      { n: 1, title: 'História e evolução da computação' },
      { n: 2, title: 'Representação de dados' },
      { n: 3, title: 'Unidades e capacidades' },
      { n: 4, title: 'Arquitetura do computador' },
      { n: 5, title: 'Firmware, BIOS e UEFI' },
      { n: 6, title: 'Periféricos e interfaces' },
    ],
    lessons: [t01l01, t01l02, t01l03, t01l04, t01l05, t01l06],
    exam: {
      drawCount: 20,
      passPct: 75,
      requiredLabs: ['bases'],
      extraBank: [
        single({ id: 'ex01-1', prompt: 'Um SSD de 1 TB, usado como disco de boot em modo UEFI, aparece com 931 GB no Windows. Qual afirmação está correta?', competency: 'C01', explanation: 'A diferença é de unidade (decimal × binária). Em UEFI, o disco usa GPT, que não tem o limite de 2 TiB do MBR.', ref: 'comoFunciona' }, ['O disco está com defeito e a tabela deveria ser MBR', 'A diferença é de unidade; o disco usa GPT normalmente', 'O UEFI reserva 69 GB', 'O GPT ocupa 7% do disco'], 1),
        input({ id: 'ex01-2', prompt: 'Converta 172 (decimal) para hexadecimal.', competency: 'C01', explanation: '172 = 10×16 + 12 → AC.', ref: 'comoFunciona' }, ['ac', '0xac']),
        single({ id: 'ex01-3', prompt: 'Um PC com 4 GB de RAM e HD fica com disco em 100% e memória em 98% ao abrir o navegador. A explicação que conecta arquitetura e sintoma é:', competency: 'C02', explanation: 'Sem RAM livre, o sistema pagina em disco. O HD, muito mais lento que a RAM, vira o gargalo.', ref: 'comoFunciona' }, ['O processador não executa o navegador', 'Falta RAM; o sistema pagina em um disco muito mais lento', 'O firmware está desatualizado', 'A placa de vídeo está sem driver'], 1),
        single({ id: 'ex01-4', prompt: 'Depois de trocar a bateria CR2032, o PC volta a manter a data, mas agora não dá boot pelo SSD (“no bootable device”). O que verificar primeiro?', competency: 'C03', explanation: 'A troca da bateria pode ter restaurado os padrões do firmware (ordem de boot, modo UEFI/CSM, modo SATA). Verifique essas configurações.', ref: 'diagnostico' }, ['Trocar o SSD', 'Configurações do firmware restauradas: ordem de boot e modo UEFI/CSM/SATA', 'Reinstalar o Windows imediatamente', 'Trocar a fonte'], 1),
        single({ id: 'ex01-5', prompt: 'Um notebook com porta USB-C não exibe imagem no monitor ligado por um cabo USB-C → HDMI. A causa possível é:', competency: 'C02', explanation: 'A porta precisa suportar saída de vídeo (DisplayPort Alt Mode, Thunderbolt/USB4). Nem toda porta USB-C transmite vídeo.', ref: 'problemas' }, ['USB-C nunca transmite vídeo', 'A porta pode não suportar saída de vídeo (DP Alt Mode)', 'O monitor precisa de mais RAM', 'Falta driver de impressora'], 1),
        single({ id: 'ex01-6', prompt: 'Qual destas ações exige mais cautela em um computador corporativo com BitLocker?', competency: 'C03', explanation: 'Alterações de firmware (Secure Boot, TPM, ordem de boot) podem disparar a recuperação do BitLocker.', ref: 'dicas', critical: true }, ['Trocar o mouse', 'Alterar configurações de Secure Boot ou TPM no firmware', 'Ajustar o brilho da tela', 'Limpar a lixeira'], 1),
      ],
    },
  },
  {
    id: 't02', number: '02', title: 'Hardware e Arquitetura de Computadores', short: 'Hardware',
    description: 'Processadores Intel e AMD, memórias SDRAM a DDR5, armazenamento, placas-mãe, fontes, GPUs, impressoras, montagem e manutenção.',
    prerequisites: ['t01'],
    modules: [
      { n: 1, title: 'Processadores: evolução, x86/x64/ARM, núcleos, cache, TDP' }, { n: 2, title: 'Memória: SRAM/DRAM, SDRAM → DDR5, canais' },
      { n: 3, title: 'Armazenamento: HDD, SATA, NVMe, SMART' }, { n: 4, title: 'Placa-mãe, chipset e VRM' }, { n: 5, title: 'Fontes ATX e energia' },
      { n: 6, title: 'GPU, monitores e imagem' }, { n: 7, title: 'Impressoras' }, { n: 8, title: 'Montagem, upgrade e manutenção' },
    ],
    lessons: [t02l01, t02l02, t02l03, t02l04, t02l05, t02l06, t02l07, t02l08],
    exam: {
      drawCount: 20,
      passPct: 75,
      requiredLabs: ['pc-builder'],
      extraBank: [
        single({ id: 'ex02-1', prompt: 'Um usuário comprou um Core i5-14400F e uma placa B760 para substituir um PC antigo e ligou o monitor na saída HDMI da placa-mãe. Não há imagem. O que explica?', competency: 'C04', explanation: 'O sufixo F indica processador sem gráfico integrado: as saídas de vídeo da placa-mãe não funcionam sem uma placa de vídeo dedicada.', ref: 'comoFunciona' }, ['A placa B760 não aceita processadores de 14ª geração', 'Processador F não tem vídeo integrado; é preciso placa de vídeo', 'Falta ativar o XMP', 'O HDMI da placa-mãe exige driver'], 1),
        single({ id: 'ex02-2', prompt: 'Estação com 2 módulos de 8 GB nos slots A1 e A2 tem desempenho de vídeo integrado abaixo do esperado. Qual ajuste corrige?', competency: 'C04', explanation: 'Os dois módulos estão no mesmo canal (single channel). Colocá-los em canais diferentes, nos slots indicados pelo manual (frequentemente A2 e B2), ativa o dual channel.', ref: 'comoFunciona' }, ['Ativar o modo de economia de energia', 'Mover os módulos para canais diferentes, conforme o manual (ex.: A2 e B2)', 'Trocar por um módulo único de 16 GB', 'Atualizar o driver de rede'], 1),
        single({ id: 'ex02-3', prompt: 'SMART de um HD: Reallocated 0, Pending 0, Uncorrectable 0, UDMA CRC Error Count subindo rápido. Ação mais adequada:', competency: 'C06', explanation: 'Mídia íntegra, mas erros de comunicação: trocar cabo SATA ou porta e acompanhar o contador.', ref: 'diagnostico' }, ['Substituir o disco imediatamente', 'Trocar o cabo SATA ou a porta e acompanhar o contador', 'Executar chkdsk /r várias vezes', 'Formatar o disco'], 1),
        single({ id: 'ex02-4', prompt: 'Um HD apresenta setores pendentes e realocados crescendo, e o usuário tem dados sem cópia. Qual a primeira ação?', competency: 'C06', explanation: 'Disco degradando: copiar os dados primeiro. Varreduras longas como chkdsk /r estressam a mídia e podem agravar a perda.', ref: 'diagnostico', critical: true }, ['chkdsk /r imediatamente', 'Backup dos dados antes de qualquer reparo, depois substituição', 'Desfragmentar', 'Reinstalar o Windows por cima'], 1),
        multi({ id: 'ex02-5', prompt: 'Upgrade: placa de vídeo de 220 W (fabricante recomenda fonte de 650 W) num PC com fonte de 450 W. Quais providências são corretas? (marque todas)', competency: 'C05', explanation: 'Dimensione a fonte pela recomendação do fabricante e pelo consumo estimado; use os conectores PCIe da fonte. Adaptador Molex para alimentar GPU é improvisação perigosa.', ref: 'comoFunciona' }, ['Trocar por uma fonte de qualidade de pelo menos 650 W', 'Ligar todos os conectores de energia PCIe exigidos pela placa', 'Usar adaptador Molex → PCIe para completar a energia', 'Conferir se a placa cabe no gabinete'], [0, 1, 3]),
        single({ id: 'ex02-6', prompt: 'Uma impressora laser do setor imprime com toner que borra ao toque e, às vezes, enruga o papel. Componente mais provável e cuidado:', competency: 'C07', explanation: 'Fusor com defeito ou no fim da vida útil. Ele trabalha muito quente: desligue e espere esfriar antes de manusear; substituição via kit de manutenção.', ref: 'comoFunciona' }, ['Cilindro; pode tocar com a mão', 'Fusor; aguardar esfriar antes de manusear', 'Cartucho de toner; agitar o cartucho', 'Driver; reinstalar'], 1),
      ],
    },
  },
  {
    id: 't03', number: '03', title: 'Sistemas Operacionais', short: 'Sistemas Operacionais',
    description: 'Windows do XP ao 11, ferramentas administrativas, registro, recuperação, CMD, PowerShell e Linux essencial.',
    prerequisites: ['t01'],
    lessons: [t03l01, t03l02, t03l03, t03l04, t03l05, t03l06, t03l07, t03l08, t03l09],
    exam: {
      drawCount: 20,
      passPct: 75,
      requiredLabs: [],
      extraBank: [
        single({ id: 'ex03-1', prompt: 'Depois da atualização mensal, um notebook entra em loop de reinício e abre o WinRE. O disco usa BitLocker e o usuário tem arquivos sem cópia. Qual a sequência mais adequada?', competency: 'C11', explanation: 'Comece pelo degrau menos invasivo: desinstalar a atualização mais recente pelo WinRE (com a chave do BitLocker obtida pelo procedimento, se pedida). Restaurar o PC só depois, com backup.', ref: 'diagnostico' }, ['Restaurar o PC removendo tudo', 'Desinstalar a atualização mais recente pelo WinRE, obtendo a chave do BitLocker pelo procedimento se for pedida', 'Formatar pelo diskpart', 'Trocar o SSD'], 1),
        single({ id: 'ex03-2', prompt: 'Um colaborador acessa \\\\fs01\\projetos pela rede. Compartilhamento: Alteração para Todos. NTFS: Leitura e Execução para o grupo dele. Ele consegue salvar?', competency: 'C10', explanation: 'Pela rede vale a mais restritiva entre compartilhamento (Alteração) e NTFS (Leitura e Execução): só leitura.', ref: 'comoFunciona' }, ['Sim, porque o compartilhamento permite Alteração', 'Não: vale a mais restritiva, Leitura e Execução', 'Sim, se for administrador local', 'Só se desativar o UAC'], 1),
        single({ id: 'ex03-3', prompt: 'O Spooler de Impressão está Parado com tipo Automático e o log Sistema tem o evento 7000 dele. O que o evento indica e qual o próximo passo?', competency: 'C09', explanation: 'Service Control Manager 7000: o serviço falhou ao iniciar. Leia a mensagem do evento, tente iniciar e escalone com o ID e o erro se falhar de novo.', ref: 'diagnostico' }, ['Desligamento inesperado; trocar a fonte', 'Falha ao iniciar o serviço; ler a mensagem, tentar iniciar e escalonar com o erro se persistir', 'Falha de logon; desbloquear a conta', 'Disco com bloco inválido; formatar'], 1),
        single({ id: 'ex03-4', prompt: 'Qual sequência repara arquivos de sistema conforme a orientação da Microsoft?', competency: 'C11', explanation: 'DISM /Online /Cleanup-Image /RestoreHealth e depois sfc /scannow, em prompt elevado.', ref: 'demonstracao' }, ['sfc /scannow e depois chkdsk /f', 'DISM /Online /Cleanup-Image /RestoreHealth e depois sfc /scannow', 'reagentc /disable e depois sfc', 'format C: e reinstalar'], 1),
        multi({ id: 'ex03-5', prompt: 'Um servidor Linux de intranet parou. O N2 pediu apenas coleta. Quais comandos são adequados ao N1? (marque todas)', competency: 'C13', explanation: 'Comandos de leitura: systemctl status, journalctl e df -h. rm -rf em logs é alteração destrutiva, fora do escopo.', ref: 'diagnostico' }, ['systemctl status nginx', 'journalctl -u nginx --since "1 hour ago"', 'df -h', 'sudo rm -rf /var/log/*'], [0, 1, 2]),
        single({ id: 'ex03-6', prompt: 'Para “acabar com os avisos”, um usuário pede para desativar o UAC e ser administrador do notebook. Qual resposta está correta?', competency: 'C10', explanation: 'Não. O UAC e a conta padrão aplicam o privilégio mínimo; instalações seguem requisição aprovada executada pela TI.', ref: 'erros', critical: true }, ['Atender, pois reduz chamados', 'Recusar e orientar a requisição de instalação: UAC e conta padrão aplicam o privilégio mínimo', 'Desativar só o UAC', 'Passar a senha do administrador local'], 1),
      ],
    },
    modules: [
      { n: 1, title: 'Conceitos de SO' }, { n: 2, title: 'Versões e arquitetura do Windows' }, { n: 3, title: 'Instalação, drivers e atualização' },
      { n: 4, title: 'Ferramentas administrativas' }, { n: 5, title: 'Registro, serviços e inicialização' }, { n: 6, title: 'Contas, UAC e permissões' },
      { n: 7, title: 'Recuperação' }, { n: 8, title: 'CMD e PowerShell' }, { n: 9, title: 'Linux essencial' },
    ],
  },
  {
    id: 't04', number: '04', title: 'Redes de Computadores', short: 'Redes',
    description: 'OSI e TCP/IP, IPv4/IPv6, sub-redes, DNS, DHCP, NAT, Wi-Fi, cabeamento, VLAN, VPN, firewall e diagnóstico.',
    prerequisites: ['t01'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [
      { n: 1, title: 'História e meios físicos' }, { n: 2, title: 'Modelos OSI e TCP/IP' }, { n: 3, title: 'Ethernet, switches e ARP' },
      { n: 4, title: 'IPv4, máscara e sub-redes' }, { n: 5, title: 'IPv6' }, { n: 6, title: 'DNS, DHCP e NAT' }, { n: 7, title: 'TCP, UDP e portas' },
      { n: 8, title: 'Wi-Fi' }, { n: 9, title: 'Cabeamento estruturado e fibra' }, { n: 10, title: 'VLAN, VPN e firewall' }, { n: 11, title: 'Diagnóstico de redes' },
    ],
  },
  {
    id: 't05', number: '05', title: 'Windows Corporativo e Administração', short: 'Windows Corporativo',
    description: 'Domínio, Active Directory, GPO, compartilhamentos, NTFS, DNS/DHCP corporativos, Entra ID e Intune.',
    prerequisites: ['t03', 't04'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [
      { n: 1, title: 'Domínio e Windows Server' }, { n: 2, title: 'AD: usuários, grupos e OUs' }, { n: 3, title: 'Operações N1 no AD' }, { n: 4, title: 'GPO' },
      { n: 5, title: 'Compartilhamentos e NTFS' }, { n: 6, title: 'DNS/DHCP corporativo' }, { n: 7, title: 'Ingresso no domínio' }, { n: 8, title: 'Entra ID e Intune' },
    ],
  },
  {
    id: 't06', number: '06', title: 'Service Desk e ITSM', short: 'Service Desk',
    description: 'Níveis de suporte, incidentes, requisições, problemas, mudanças, prioridade, SLA, documentação e ferramentas (GLPI e outras).',
    prerequisites: ['t01'],
    modules: [
      { n: 1, title: 'Help Desk × Service Desk; N1/N2/N3' }, { n: 2, title: 'Incidente, requisição, problema, mudança' }, { n: 3, title: 'Impacto, urgência, prioridade e SLA' },
      { n: 4, title: 'Escalonamento e comunicação' }, { n: 5, title: 'Base de conhecimento e documentação' }, { n: 6, title: 'Ativos e inventário' },
      { n: 7, title: 'GLPI na prática' }, { n: 8, title: 'Lógica comum das ferramentas ITSM' },
    ],
    lessons: [t06l01, t06l02, t06l03],
    plannedPhase: 'Módulos 4–8: Fase 9',
  },
  {
    id: 't07', number: '07', title: 'Ferramentas do Profissional de Suporte', short: 'Ferramentas',
    description: 'Microsoft 365, acesso remoto com autorização, Event Viewer, inventário, monitoramento e PowerShell aplicado.',
    prerequisites: ['t03'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [{ n: 1, title: 'Microsoft 365' }, { n: 2, title: 'Acesso remoto' }, { n: 3, title: 'Event Viewer' }, { n: 4, title: 'Inventário e monitoramento' }, { n: 5, title: 'PowerShell no suporte' }],
  },
  {
    id: 't08', number: '08', title: 'Manutenção e Troubleshooting', short: 'Troubleshooting',
    description: 'Metodologia de diagnóstico e os cenários clássicos: não liga, sem vídeo, lentidão, tela azul, rede, impressão, Outlook, domínio.',
    prerequisites: ['t02', 't03'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [
      { n: 1, title: 'Metodologia' }, { n: 2, title: 'Hardware' }, { n: 3, title: 'Windows' }, { n: 4, title: 'Rede' }, { n: 5, title: 'Impressão' },
      { n: 6, title: 'Aplicações e Outlook' }, { n: 7, title: 'Conta e domínio' }, { n: 8, title: 'Áudio e vídeo' }, { n: 9, title: 'Causa raiz e documentação' },
    ],
  },
  {
    id: 't09', number: '09', title: 'Segurança da Informação', short: 'Segurança',
    description: 'CID, autenticação, MFA, phishing, malware, EDR, privilégio mínimo, backup, criptografia e LGPD no atendimento.',
    prerequisites: ['t01'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [
      { n: 1, title: 'CID, autenticação e autorização' }, { n: 2, title: 'MFA e senhas' }, { n: 3, title: 'Engenharia social e phishing' }, { n: 4, title: 'Malware e ransomware' },
      { n: 5, title: 'Antivírus, EDR e endpoints' }, { n: 6, title: 'Privilégio mínimo' }, { n: 7, title: 'Backup e criptografia' }, { n: 8, title: 'Políticas e LGPD' },
    ],
  },
  {
    id: 't10', number: '10', title: 'Evolução para Suporte N2', short: 'Evolução N2',
    description: 'Windows Server, AD/GPO avançado, PowerShell, virtualização, monitoramento, logs, backup, Azure e runbooks.',
    prerequisites: ['t05', 't08', 't09'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [
      { n: 1, title: 'Limites do N1 e escalonamento' }, { n: 2, title: 'Windows Server avançado' }, { n: 3, title: 'AD/GPO avançado' }, { n: 4, title: 'PowerShell para administração' },
      { n: 5, title: 'Virtualização' }, { n: 6, title: 'Monitoramento e logs' }, { n: 7, title: 'Backup e recuperação' }, { n: 8, title: 'Cloud e Azure' },
      { n: 9, title: 'Runbooks' }, { n: 10, title: 'Projeto final' },
    ],
  },
]

export const ALL_LESSONS: Lesson[] = TRACKS.flatMap((t) => t.lessons)
export const getTrack = (id: string) => TRACKS.find((t) => t.id === id)
export const getLesson = (id: string) => ALL_LESSONS.find((l) => l.id === id)

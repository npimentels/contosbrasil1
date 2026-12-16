import type { Lesson, Track } from '../types'
import { input, single } from '../helpers'
import { t01l01 } from './t01/l01-historia'
import { t01l02 } from './t01/l02-numeracao'
import { t01l03 } from './t01/l03-unidades'
import { t01l04 } from './t01/l04-arquitetura'
import { t01l05 } from './t01/l05-bios-uefi'
import { t01l06 } from './t01/l06-interfaces'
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
    prerequisites: ['t01'], lessons: [], planned: true, plannedPhase: PLANNED,
    modules: [
      { n: 1, title: 'Processadores: evolução, x86/x64/ARM, núcleos, cache, TDP' }, { n: 2, title: 'Memória: SRAM/DRAM, SDRAM → DDR5, canais' },
      { n: 3, title: 'Armazenamento: HDD, SATA, NVMe, SMART' }, { n: 4, title: 'Placa-mãe, chipset e VRM' }, { n: 5, title: 'Fontes ATX e energia' },
      { n: 6, title: 'GPU, monitores e imagem' }, { n: 7, title: 'Impressoras' }, { n: 8, title: 'Montagem, upgrade e manutenção' },
    ],
  },
  {
    id: 't03', number: '03', title: 'Sistemas Operacionais', short: 'Sistemas Operacionais',
    description: 'Windows do XP ao 11, ferramentas administrativas, registro, recuperação, CMD, PowerShell e Linux essencial.',
    prerequisites: ['t01'], lessons: [], planned: true, plannedPhase: PLANNED,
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

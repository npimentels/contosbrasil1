import type { FigureName, Block, Question, Source, WidgetName } from './types'

export const p = (text: string): Block => ({ t: 'p', text })
export const ul = (...items: string[]): Block => ({ t: 'list', items })
export const ol = (...items: string[]): Block => ({ t: 'list', items, ordered: true })
export const warn = (title: string, text: string): Block => ({ t: 'callout', tone: 'warn', title, text })
export const tip = (title: string, text: string): Block => ({ t: 'callout', tone: 'tip', title, text })
export const dont = (title: string, text: string): Block => ({ t: 'callout', tone: 'dont', title, text })
export const info = (title: string, text: string): Block => ({ t: 'callout', tone: 'info', title, text })
export const legacy = (title: string, text: string): Block => ({ t: 'callout', tone: 'legacy', title, text })
export const code = (text: string, caption?: string): Block => ({ t: 'code', text, caption })
export const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: 'table', head, rows, caption })
export const steps = (items: [string, string][], title?: string): Block => ({ t: 'steps', title, items: items.map(([t, x]) => ({ title: t, text: x })) })
export const widget = (name: WidgetName): Block => ({ t: 'widget', name })
export const figure = (name: FigureName, caption?: string): Block => ({ t: 'figure', name, caption })
export const cases = (...items: [string, string][]): Block => ({ t: 'cases', items: items.map(([title, text]) => ({ title, text })) })
export const tree = (title: string, nodes: [string, string][]): Block => ({ t: 'tree', title, nodes: nodes.map(([i, t]) => ({ if: i, then: t })) })

type Common = Omit<Question, 'kind' | 'options' | 'answer' | 'items' | 'accept' | 'placeholder'>

export const single = (c: Common, options: string[], answer: number): Question => ({ ...c, kind: 'single', options, answer })
export const multi = (c: Common, options: string[], answer: number[]): Question => ({ ...c, kind: 'multi', options, answer })
export const order = (c: Common, items: string[]): Question => ({ ...c, kind: 'order', items })
export const input = (c: Common, accept: string[], placeholder?: string): Question => ({ ...c, kind: 'input', accept, placeholder })

export const SRC = {
  chmTimeline: { title: 'Timeline of Computer History', org: 'Computer History Museum', url: 'https://www.computerhistory.org/timeline/' },
  intel4004: { title: 'The Story of the Intel 4004', org: 'Intel', url: 'https://www.intel.com/content/www/us/en/history/museum-story-of-intel-4004.html' },
  edvac: { title: 'First Draft of a Report on the EDVAC (1945)', org: 'J. von Neumann — University of Pennsylvania', url: 'https://web.mit.edu/sts.035/www/PDFs/edvac.pdf' },
  nistPrefixes: { title: 'Prefixes for binary multiples', org: 'NIST', url: 'https://physics.nist.gov/cuu/Units/binary.html' },
  unicode: { title: 'The Unicode Standard — Basic Latin (ASCII)', org: 'Unicode Consortium', url: 'https://www.unicode.org/charts/PDF/U0000.pdf' },
  msBugCheck: { title: 'Bug Check Code Reference', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-code-reference2' },
  getCim: { title: 'Get-CimInstance', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance' },
  uefiSpec: { title: 'UEFI Specifications', org: 'UEFI Forum', url: 'https://uefi.org/specifications' },
  msUefiBoot: { title: 'Boot to UEFI Mode or legacy BIOS mode', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode' },
  msSecureBoot: { title: 'Secure Boot', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot' },
  msGpt: { title: 'UEFI/GPT-based hard drive partitions', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions' },
  msWin11Req: { title: 'Windows 11 specs and system requirements', org: 'Microsoft', url: 'https://www.microsoft.com/en-us/windows/windows-11-specifications' },
  msConfirmSB: { title: 'Confirm-SecureBootUEFI', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/secureboot/confirm-securebootuefi' },
  usbIfDocs: { title: 'USB 3.2 and USB4 Specifications', org: 'USB-IF', url: 'https://www.usb.org/documents' },
  hdmi: { title: 'HDMI Specifications', org: 'HDMI Licensing Administrator', url: 'https://www.hdmi.org/spec/index' },
  vesaDp: { title: 'DisplayPort — About', org: 'VESA', url: 'https://www.displayport.org/' },
  sataIo: { title: 'SATA Revision 3.x', org: 'SATA-IO', url: 'https://sata-io.org/' },
  comptiaAplus: { title: 'CompTIA A+ (220-1201 / 220-1202) — Exam Objectives', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a' },
  itil4Glossary: { title: 'ITIL 4 Foundation — glossário', org: 'PeopleCert / AXELOS', url: 'https://www.peoplecert.org/itil-4-foundation' },
  glpiDocs: { title: 'GLPI — Documentação do usuário', org: 'GLPI Project', url: 'https://glpi-user-documentation.readthedocs.io/' },
  ccstIt: { title: 'CCST IT Support (100-140)', org: 'Cisco', url: 'https://cisco.com/site/us/en/learn/training-certifications/exams/ccst-it-support.html' },
  // Trilha 02 — verificados em 16/12/2026
  intelLetters: { title: 'What Do the Letters Mean in Intel Processor Names?', org: 'Intel', url: 'https://www.intel.com/content/www/us/en/support/articles/000058567.html' },
  intelCoreUltra: { title: 'Intel Core Ultra processor names and numbers', org: 'Intel', url: 'https://www.intel.com/content/www/us/en/support/articles/000097596.html' },
  amdSpecs: { title: 'AMD Product Specifications', org: 'AMD', url: 'https://www.amd.com/en/products/specifications.html' },
  jedecDdr: { title: 'Main Memory: DDR SDRAM (DDR4 JESD79-4, DDR5 JESD79-5)', org: 'JEDEC', url: 'https://www.jedec.org/category/technology-focus-area/main-memory-ddr-sdram' },
  nvme: { title: 'NVM Express Specifications', org: 'NVM Express', url: 'https://nvmexpress.org/' },
  pcisig: { title: 'PCI Express Specifications', org: 'PCI-SIG', url: 'https://pcisig.com/specifications' },
  msStorageRel: { title: 'Get-StorageReliabilityCounter', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/storage/get-storagereliabilitycounter' },
  msPhysicalDisk: { title: 'Get-PhysicalDisk', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/storage/get-physicaldisk' },
  msChkdsk: { title: 'chkdsk', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk' },
  intelAtx3: { title: 'ATX Version 3 Multi Rail Desktop Platform Power Supply Design Guide (doc. 336521)', org: 'Intel', url: 'https://www.intel.com/content/www/us/en/content-details/336521/atx-version-3-multi-rail-desktop-platform-power-supply-design-guide.html' },
  plus80: { title: '80 PLUS — Program details', org: 'CLEAResult', url: 'https://www.clearesult.com/80plus/program-details' },
  displayHdr: { title: 'VESA DisplayHDR', org: 'VESA', url: 'https://displayhdr.org/' },
  msPowercfg: { title: 'Powercfg command-line options (/batteryreport)', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options' },
  msPrintMgmt: { title: 'PrintManagement Module (Get-PrintJob, Remove-PrintJob)', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/printmanagement/' },
  nist80088: { title: 'NIST SP 800-88 Rev. 2 — Guidelines for Media Sanitization (2025)', org: 'NIST', url: 'https://csrc.nist.gov/pubs/sp/800/88/r2/final' },
  pnrs: { title: 'Lei nº 12.305/2010 — Política Nacional de Resíduos Sólidos', org: 'Planalto (Presidência da República)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm' },
  // Trilha 03 — verificados em 16/12/2026
  msKernelMode: { title: 'User mode and kernel mode', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode' },
  msVirtualAddr: { title: 'Virtual address spaces', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/virtual-address-spaces' },
  msLifecycleFaq: { title: 'Lifecycle FAQ — Windows', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/lifecycle/faq/windows' },
  msW10End: { title: 'Products reaching end of support on October 14, 2025', org: 'Microsoft Lifecycle', url: 'https://learn.microsoft.com/en-us/lifecycle/announcements/october-14-2025-products-end-of-support' },
  msWin11Release: { title: 'Windows 11 release information', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information' },
  msUpdateChannels: { title: 'Windows client updates, channels, and tools', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/deployment/update/get-started-updates-channels-tools' },
  msDownloadWin11: { title: 'Download Windows 11 (Media Creation Tool)', org: 'Microsoft', url: 'https://www.microsoft.com/software-download/windows11' },
  msDevMgrCodes: { title: 'Error codes in Device Manager in Windows', org: 'Microsoft Support', url: 'https://support.microsoft.com/en-us/windows/hardware/drivers/error-codes-in-device-manager-in-windows' },
  msEventLog: { title: 'Windows Event Log', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/win32/wes/windows-event-log' },
  msGetWinEvent: { title: 'Get-WinEvent', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent' },
  msWinCommands: { title: 'Windows commands (referência)', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands' },
  msRegistry: { title: 'Windows registry for advanced users', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users' },
  msGetService: { title: 'Get-Service', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service' },
  msBootIssues: { title: 'Advanced troubleshooting for Windows boot problems', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/windows-boot-issues-troubleshooting' },
  msUac: { title: 'How User Account Control works', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works' },
  msIcacls: { title: 'icacls', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls' },
  msLaps: { title: 'Windows LAPS overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview' },
  msWinRE: { title: 'Windows Recovery Environment (Windows RE) — technical reference', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference' },
  msPbr: { title: 'Push-button reset overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/push-button-reset-overview' },
  msSfc: { title: 'Use the System File Checker tool to repair missing or corrupted system files', org: 'Microsoft Support', url: 'https://support.microsoft.com/en-us/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files' },
  msBitlockerRec: { title: 'BitLocker recovery overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview' },
  msPwsh: { title: 'What is PowerShell?', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/scripting/overview' },
  msPipelines: { title: 'about_Pipelines', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines' },
  msExecPolicy: { title: 'about_Execution_Policies', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies' },
  msInstallPwsh: { title: 'Install PowerShell on Windows', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/scripting/install/installing-powershell-on-windows' },
  msWsl: { title: 'Install WSL', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/wsl/install' },
  fhs: { title: 'Filesystem Hierarchy Standard 3.0', org: 'The Linux Foundation', url: 'https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html' },
  man7: { title: 'Linux man pages online', org: 'man7.org (Michael Kerrisk)', url: 'https://man7.org/linux/man-pages/' },
  ubuntuServer: { title: 'Ubuntu Server documentation', org: 'Canonical', url: 'https://documentation.ubuntu.com/server/' },
  kernelDocs: { title: 'The Linux Kernel documentation', org: 'kernel.org', url: 'https://docs.kernel.org/' },
} satisfies Record<string, Source>

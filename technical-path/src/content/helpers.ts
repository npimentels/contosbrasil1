import type { Block, Question, Source, WidgetName } from './types'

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
} satisfies Record<string, Source>

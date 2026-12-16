/** Cálculos IPv4 (RFC 791, RFC 4632 — CIDR; RFC 1918 — faixas privadas; RFC 3927 — link-local/APIPA). */

export function parseIp(s: string): number | null {
  const parts = s.trim().split('.')
  if (parts.length !== 4) return null
  let n = 0
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null
    const v = Number(p)
    if (v > 255) return null
    n = n * 256 + v
  }
  return n >>> 0
}

export function formatIp(n: number): string {
  return [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.')
}

export function prefixToMask(prefix: number): number {
  if (prefix < 0 || prefix > 32) throw new Error('prefixo inválido')
  return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0
}

/** Retorna o prefixo de uma máscara, ou null se a máscara não for contígua (ex.: 255.0.255.0). */
export function maskToPrefix(mask: number): number | null {
  const inv = ~mask >>> 0
  // máscara válida: os bits 1 são contíguos à esquerda => inv + 1 é potência de 2
  if (((inv + 1) & inv) >>> 0 !== 0) return null
  let p = 0
  for (let i = 31; i >= 0; i--) if ((mask >>> i) & 1) p++
  return p
}

export interface SubnetInfo {
  network: string
  broadcast: string
  mask: string
  prefix: number
  firstHost: string | null
  lastHost: string | null
  usableHosts: number
}

export function subnetInfo(ip: number, prefix: number): SubnetInfo {
  const mask = prefixToMask(prefix)
  const network = (ip & mask) >>> 0
  const broadcast = (network | (~mask >>> 0)) >>> 0
  const size = 2 ** (32 - prefix)
  // /31 (RFC 3021) e /32 são casos especiais: sem endereços de rede/broadcast reservados.
  let usableHosts: number
  let first: number | null
  let last: number | null
  if (prefix === 32) {
    usableHosts = 1
    first = last = network
  } else if (prefix === 31) {
    usableHosts = 2
    first = network
    last = broadcast
  } else {
    usableHosts = size - 2
    first = network + 1
    last = broadcast - 1
  }
  return {
    network: formatIp(network),
    broadcast: formatIp(broadcast),
    mask: formatIp(mask),
    prefix,
    firstHost: first === null ? null : formatIp(first >>> 0),
    lastHost: last === null ? null : formatIp(last >>> 0),
    usableHosts,
  }
}

export function sameSubnet(a: number, b: number, prefix: number): boolean {
  const m = prefixToMask(prefix)
  return ((a & m) >>> 0) === ((b & m) >>> 0)
}

export function isPrivate(ip: number): boolean {
  const a = ip >>> 24
  const b = (ip >>> 16) & 255
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}

export function isApipa(ip: number): boolean {
  return ip >>> 16 === ((169 << 8) | 254)
}

export function isLoopback(ip: number): boolean {
  return ip >>> 24 === 127
}

export type HostIssue =
  | 'ip-invalido'
  | 'mascara-invalida'
  | 'gateway-invalido'
  | 'ip-e-endereco-de-rede'
  | 'ip-e-broadcast'
  | 'gateway-fora-da-rede'
  | 'ip-igual-gateway'
  | 'ip-apipa'
  | 'dns-invalido'

/** Valida a configuração manual de um host e explica cada problema encontrado. */
export function validateHostConfig(cfg: { ip: string; mask: string; gateway: string; dns: string }): HostIssue[] {
  const issues: HostIssue[] = []
  const ip = parseIp(cfg.ip)
  const mask = parseIp(cfg.mask)
  const gw = parseIp(cfg.gateway)
  const dns = parseIp(cfg.dns)
  if (ip === null) issues.push('ip-invalido')
  const prefix = mask === null ? null : maskToPrefix(mask)
  if (mask === null || prefix === null || prefix === 0) issues.push('mascara-invalida')
  if (gw === null) issues.push('gateway-invalido')
  if (dns === null) issues.push('dns-invalido')
  if (ip !== null && isApipa(ip)) issues.push('ip-apipa')
  if (ip !== null && prefix !== null && prefix > 0 && prefix < 31) {
    const info = subnetInfo(ip, prefix)
    if (formatIp(ip) === info.network) issues.push('ip-e-endereco-de-rede')
    if (formatIp(ip) === info.broadcast) issues.push('ip-e-broadcast')
    if (gw !== null && !sameSubnet(ip, gw, prefix)) issues.push('gateway-fora-da-rede')
  }
  if (ip !== null && gw !== null && ip === gw) issues.push('ip-igual-gateway')
  return issues
}

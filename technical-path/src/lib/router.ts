import { useEffect, useSyncExternalStore } from 'react'

/** Roteamento por hash (#/caminho): funciona abrindo o HTML direto do disco. */
function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export function useRoute(): string[] {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const path = hash.replace(/^#\/?/, '').split('?')[0]
  return path ? path.split('/').map(decodeURIComponent) : []
}

export function navigate(to: string) {
  window.location.hash = to.startsWith('#') ? to : `#${to}`
}

export function useScrollTop(dep: unknown) {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [dep])
}

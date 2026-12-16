import { useEffect } from 'react'
import { Layout } from './components/Layout'
import { useRoute } from './lib/router'
import { Dashboard } from './pages/Dashboard'
import { AulaPage, AvaliacaoPage } from './pages/Aula'
import { AulasPage, CertificadoPage, ProvaPage, TrilhaPage, TrilhasPage } from './pages/Trilhas'
import { LabPage, LabsPage } from './pages/Labs'
import { SimulacaoPage, SimulacoesPage } from './pages/Simulacoes'
import { AvaliacoesPage, BibliotecaPage, ConquistasPage, PerfilPage, RevisaoPage } from './pages/Outros'
import { NotFound } from './pages/shared'

const TITLES: Record<string, string> = {
  trilhas: 'Trilhas', trilha: 'Trilha', aulas: 'Aulas', aula: 'Aula', avaliacao: 'Avaliação', prova: 'Prova', certificado: 'Certificado',
  labs: 'Laboratórios', lab: 'Laboratório', simulacoes: 'Simulações', simulacao: 'Simulação', avaliacoes: 'Avaliações',
  conquistas: 'Conquistas', biblioteca: 'Biblioteca Técnica', revisao: 'Revisão', perfil: 'Perfil',
}

export function App() {
  const route = useRoute()
  const [page, a, b] = route
  const key = route.slice(0, 2).join('/')
  useEffect(() => {
    if (!route[2] || page !== 'aula') window.scrollTo({ top: 0 })
    document.title = `${page ? `${TITLES[page] ?? 'Página'} · ` : ''}Technical Path`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  let view
  switch (page ?? '') {
    case '': view = <Dashboard />; break
    case 'trilhas': view = <TrilhasPage />; break
    case 'trilha': view = <TrilhaPage id={a} />; break
    case 'aulas': view = <AulasPage />; break
    case 'aula': view = <AulaPage key={a} id={a} section={b} />; break
    case 'avaliacao': view = <AvaliacaoPage key={a} id={a} />; break
    case 'prova': view = <ProvaPage key={a} id={a} />; break
    case 'certificado': view = <CertificadoPage id={a} />; break
    case 'labs': view = <LabsPage />; break
    case 'lab': view = <LabPage key={a} id={a} />; break
    case 'simulacoes': view = <SimulacoesPage />; break
    case 'simulacao': view = <SimulacaoPage key={a} id={a} />; break
    case 'avaliacoes': view = <AvaliacoesPage />; break
    case 'conquistas': view = <ConquistasPage />; break
    case 'biblioteca': view = <BibliotecaPage key={a ?? ''} sub={a} arg={b} />; break
    case 'revisao': view = <RevisaoPage />; break
    case 'perfil': view = <PerfilPage />; break
    default: view = <NotFound what="Página" />
  }
  return <Layout route={route}>{view}</Layout>
}

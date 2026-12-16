import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { initScheduler } from './store/store'

initScheduler()
  .catch(() => {
    // Sem o agendador, a plataforma funciona; apenas os flashcards ficam indisponíveis.
  })
  .finally(() => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })

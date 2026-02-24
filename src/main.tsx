import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import GifsApp from './GifsApp'
import { FavoritesProvider } from './context/FavoritesContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FavoritesProvider>
      <GifsApp />
    </FavoritesProvider>
  </StrictMode>,
)

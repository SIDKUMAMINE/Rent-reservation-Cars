import '@fontsource-variable/alexandria/wght.css'
import '@fontsource-variable/bodoni-moda/wght.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { initialLang } from './i18n/dict'
import './styles.css'

// Remplace le contenu statique, écrit à la compilation pour les moteurs de recherche.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App pageLang={initialLang()} />
  </StrictMode>,
)

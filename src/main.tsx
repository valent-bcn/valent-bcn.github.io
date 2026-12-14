import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CvPage } from './components/cv/CvPage'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CvPage />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Radix } from './Radix.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Radix />
  </StrictMode>,
)

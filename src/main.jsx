import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from 'next-themes'
import { AuthProvider } from './context/AuthContext.jsx'
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
    <AuthProvider>
      <Toaster richColors position='top-right' />
      <App/>
    </AuthProvider>
    </ThemeProvider>
    
  </StrictMode>,
)

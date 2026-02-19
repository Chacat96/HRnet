import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { EmployeeProvider } from './context/EmployeeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <EmployeeProvider>
      <App />
    </EmployeeProvider>
    </BrowserRouter>
  </StrictMode>
)

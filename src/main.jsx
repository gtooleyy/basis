import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { GoalProvider } from './context/GoalContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoalProvider>
        <App />
      </GoalProvider>
    </BrowserRouter>
  </StrictMode>,
)

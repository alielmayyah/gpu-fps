import { createRoot } from 'react-dom/client'
import { App } from './App'
import { baseData } from './state'
import './styles/tailwind.css'
import './styles/main.scss'

createRoot(document.getElementById('app')!).render(baseData
  ? <App />
  : <p className="pad py-10">GPU data could not be loaded. Keep a valid data.js next to this page.</p>)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Sub from '../context/Sub.jsx'

createRoot(document.getElementById('root')).render(
  <Sub>
    <App />
  </Sub>
)

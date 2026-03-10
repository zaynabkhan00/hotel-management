import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/webassets/css/variables.css';
import './assets/webassets/css/style.css';
import './assets/dashboard/style.css';
import { SocketProvider } from './context/SocketProvider';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SocketProvider>
      <App />
    </SocketProvider>
  </StrictMode>,
)

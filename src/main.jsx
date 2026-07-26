import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ReactLenis } from 'lenis/react';



createRoot(document.getElementById('root')).render(
  <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
    <App />
  </ReactLenis>,
)

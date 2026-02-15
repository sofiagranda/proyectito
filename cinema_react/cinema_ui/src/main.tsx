import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// En React 19, a veces es mejor que el Router esté un nivel abajo
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
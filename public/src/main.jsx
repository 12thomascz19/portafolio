// Importaciones de React y ReactDOM necesarias para renderizar la aplicación
import React from 'react'
import ReactDOM from 'react-dom/client'
// Importación del componente principal App
import App from './components/App'
// Importación de los estilos globales
import './index.css'

// Creación del punto de entrada de React y renderizado del componente App
// dentro de React.StrictMode para detectar problemas potenciales
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
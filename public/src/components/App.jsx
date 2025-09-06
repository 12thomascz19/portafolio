// Importación de componentes de react-router-dom para la navegación
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Importación de los componentes de páginas
import Home from './pages/Home';
import About from './pages/About/About';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Contact from './pages/Contact/Contact';
// Importación de los componentes de layout
import Header from './layout/Header';
import Footer from './layout/Footer';

function App() {
  return (
    // BrowserRouter envuelve toda la aplicación para habilitar la navegación
    <BrowserRouter>
      <div className="app">
        {/* Header se muestra en todas las páginas */}
        <Header />
        <main>
          {/* Configuración de rutas para las diferentes páginas */}
          <Routes>
            <Route path="/" element={<Home />} /> {/* Página de inicio */}
            <Route path="/about" element={<About />} /> {/* Página Sobre Mí */}
            <Route path="/skills" element={<Skills />} /> {/* Página Habilidades */}
            <Route path="/projects" element={<Projects />} /> {/* Página de Proyectos */}
            <Route path="/contact" element={<Contact />} /> {/* Página de Contacto */}
          </Routes>
        </main>
        {/* Footer se muestra en todas las páginas */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
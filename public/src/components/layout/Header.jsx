// Importación de useState para manejar el estado del menú
import { useState } from 'react';
// Importación de NavLink para la navegación con estilos activos
import { NavLink } from 'react-router-dom';
// Importación de estilos
import './Header.css';

const Header = () => {
  // Estado para controlar si el menú móvil está abierto o cerrado
  const [menuOpen, setMenuOpen] = useState(false);

  // Función para alternar el estado del menú
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="header">
      {/* Logo del sitio con enlace a la página principal */}
      <div className="logo">
        <NavLink to="/">Mi portafolio</NavLink>
      </div>
      
      {/* Icono de menú hamburguesa para dispositivos móviles */}
      <div className={`menu-icon ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      
      {/* Navegación principal */}
      <nav className={`nav ${menuOpen ? 'open' : ''}`}>
        <ul>
          {/* Enlaces de navegación que cierran el menú al hacer clic */}
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>Inicio</NavLink></li>
          <li><NavLink to="/about" onClick={() => setMenuOpen(false)}>Sobre Mí</NavLink></li>
          <li><NavLink to="/skills" onClick={() => setMenuOpen(false)}>Habilidades</NavLink></li>
          <li><NavLink to="/projects" onClick={() => setMenuOpen(false)}>Proyectos</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contacto</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
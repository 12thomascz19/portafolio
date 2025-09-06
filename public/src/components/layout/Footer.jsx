// Importación de estilos
import './Footer.css';

const Footer = () => {
  // Obtiene el año actual para el copyright
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Enlaces a redes sociales */}
        <div className="social-links">
          {/* Enlace a GitHub */}
          <a href="https://github.com/12thomascz19" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fab fa-github"></i>
          </a>
          {/* Enlace a LinkedIn */}
          <a href="https://linkedin.com/in/tuusuario" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fab fa-linkedin"></i>
          </a>
          {/* Enlace a Twitter */}
          <a href="https://twitter.com/tuusuario" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
        </div>
        {/* Texto de copyright con el año actual */}
        <p className="copyright">&copy; {currentYear} Thomas Cano Zapata. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
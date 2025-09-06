// Importación de motion de framer-motion para animaciones
import { motion } from 'framer-motion';
// Importación de Link para navegación interna
import { Link } from 'react-router-dom';
// Importación de estilos
import './Home.css';

const Home = () => {
  return (
    <section className="home-section">
      {/* Sección hero con presentación principal */}
      <div className="hero">
        <motion.div 
          className="hero-content"
          // Animaciones de entrada: comienza invisible y desplazado hacia abajo
          initial={{ opacity: 0, y: 20 }}
          // Estado final: visible y en posición
          animate={{ opacity: 1, y: 0 }}
          // Duración de la animación
          transition={{ duration: 0.8 }}
        >
          <h1>Thomas Cano Zapata</h1>
          <h2>Desarrollador Web</h2>
          <p>Creando experiencias digitales atractivas y funcionales</p>
          
          {/* Botones de llamada a la acción */}
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">Ver Proyectos</Link>
            <Link to="/contact" className="btn btn-secondary">Contactar</Link>
          </div>
        </motion.div>
      </div>
      
      {/* Sección de habilidades */}
      <motion.div 
        className="skills-overview"
        // Animación de entrada con retraso
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <h3>Mis Habilidades</h3>
        <div className="skills-container">
          {/* Iconos de habilidades con Font Awesome */}
          <div className="skill-item">
            <i className="fab fa-react"></i>
            <span>React</span>
          </div>
          <div className="skill-item">
            <i className="fab fa-js"></i>
            <span>JavaScript</span>
          </div>
          <div className="skill-item">
            <i className="fab fa-html5"></i>
            <span>HTML5</span>
          </div>
          <div className="skill-item">
            <i className="fab fa-css3-alt"></i>
            <span>CSS3</span>
          </div>
          <div className="skill-item">
            <i className="fab fa-node-js"></i>
            <span>Node.js</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
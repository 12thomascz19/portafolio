// Importación de motion de framer-motion para animaciones
import { motion } from 'framer-motion';
// Importación de estilos
import './About.css';

const About = () => {
  return (
    <section className="about-section">
      <div className="container">
        {/* Encabezado de la sección con animación */}
        <motion.div 
          className="about-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Sobre Mí</h1>
          <div className="divider"></div>
        </motion.div>
        
        <div className="about-content">
          {/* Imagen de perfil con animación */}
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img src="../../public/archivos/img/foto-perfil.jpeg" alt="Thomas Cano Zapata" />

          </motion.div>
          
          {/* Texto de presentación con animación */}
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2>¡Hola! Soy Thomas</h2>
            <p>
              Soy un desarrollador web apasionado por crear experiencias digitales atractivas y funcionales. 
              Me especializo en el desarrollo frontend con React y tengo experiencia trabajando con diversas 
              tecnologías web modernas.
            </p>
            <p>
              Mi objetivo es combinar diseño y funcionalidad para crear aplicaciones web que no solo se vean 
              bien, sino que también proporcionen una excelente experiencia de usuario. Me encanta aprender 
              nuevas tecnologías y enfrentar desafíos creativos.
            </p>
            
            {/* Detalles de educación y experiencia */}
            <div className="about-details">
              <div className="detail-item">
                <h3>Educación</h3>
                <p>Actualmente Media Tecnica En Desarrollo de Software</p>
              </div>
              
              <div className="detail-item">
                <h3>Experiencia</h3>
                <p>Desarrollador Frontend y quiero aprender más sobre UX/UI (2024-Presente)</p>
              </div>
            </div>
            
            {/* Botón para descargar CV */}
            <div className="about-cta">
              <a href="../../public/archivos/CV/CV_Thomas_Cano_Zapata.pdf" className="btn btn-primary" download>Descargar CV</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
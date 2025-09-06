// Importación de motion de framer-motion para animaciones
import { motion } from 'framer-motion';
// Importación de estilos
import './ProjectCard.css';

// Componente que recibe un objeto project y un índice para las animaciones escalonadas
const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      className="project-card"
      // Animación de entrada con retraso escalonado basado en el índice
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Imagen del proyecto con enlaces superpuestos */}
      <div className="project-image">
        <img src={project.image} alt={project.title} />
        <div className="project-links">
          {/* Enlace a la demo si existe */}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="project-link">
              <i className="fas fa-external-link-alt"></i> Demo
            </a>
          )}
          {/* Enlace al código si existe */}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="project-link">
              <i className="fab fa-github"></i> Código
            </a>
          )}
        </div>
      </div>
      {/* Información del proyecto */}
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {/* Etiquetas de tecnologías utilizadas */}
        <div className="project-tech">
          {project.technologies.map((tech, i) => (
            <span key={i} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
import { motion } from 'framer-motion';
import ProjectCard from '../ui/ProjectCard';
import './Projects.css';

const Projects = () => {
  // Datos de ejemplo para los proyectos
  const projects = [
    {
      id: 1,
      title: 'E-commerce App',
      description: 'Una aplicación de comercio electrónico completa con carrito de compras y pasarela de pago.',
      image: '/path-to-project-image-1.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 2,
      title: 'Task Manager',
      description: 'Aplicación de gestión de tareas con funcionalidades de arrastrar y soltar.',
      image: '/path-to-project-image-2.jpg',
      technologies: ['React', 'Firebase', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Sitio web de portafolio personal con animaciones y diseño responsive.',
      image: '/path-to-project-image-3.jpg',
      technologies: ['React', 'Framer Motion', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 4,
      title: 'Weather App',
      description: 'Aplicación del clima que muestra pronósticos actuales y futuros.',
      image: '/path-to-project-image-4.jpg',
      technologies: ['JavaScript', 'API', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    }
  ];

  return (
    <section className="projects-section">
      <div className="container">
        <motion.div 
          className="projects-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Mis Proyectos</h1>
          <div className="divider"></div>
          <p>Aquí hay una selección de proyectos en los que he trabajado recientemente.</p>
        </motion.div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
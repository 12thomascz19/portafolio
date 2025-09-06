// Importación de motion de framer-motion para animaciones
import { motion } from 'framer-motion';
// Importación del componente ProjectCard para mostrar cada proyecto
import ProjectCard from '../../ui/ProjectCard';
// Importación de estilos
import './Projects.css';

const Projects = () => {
  // Datos de ejemplo para los proyectos
  const projects = [
    {
      id: 1,
      title: 'E-commerce',
      description: 'Una aplicación de comercio electrónico completa con carrito de compras y pasarela de pago.',
      image: './../public/archivos/img/ecommerce.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 2,
      title: 'Gestor de Tareas',
      description: 'Aplicación de gestión de tareas con funcionalidades de arrastrar y soltar.',
      image: '../../public/archivos/img/gestor-tareas.webp',
      technologies: ['React', 'Firebase', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 3,
      title: 'Portafolio',
      description: 'Sitio web de portafolio personal con animaciones y diseño responsive.',
      image: '../../public/archivos/img/foto-portafolio.png',
      technologies: ['React', 'Framer Motion', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/12thomascz19/jovenes-creativos'
    },
    {
      id: 4,
      title: 'Reloj',
      description: 'Una aplicación de reloj digital con alarmas y cronómetro.',
      image: '../../public/archivos/img/reloj.webp',
      technologies: ['JavaScript', 'API', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 5,
      title: 'Calculadora',
      description: 'Una calculadora web simple con operaciones básicas.',
      image: '../../public/archivos/img/app-calculadora.png',
      technologies: ['JavaScript', 'API', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    },
    {
      id: 6,
      title: 'App del Clima',
      description: 'Aplicación del clima que muestra pronósticos actuales y futuros.',
      image: '../../public/archivos/img/app-clima.jpg',
      technologies: ['JavaScript', 'API', 'CSS'],
      demoUrl: 'https://demo-url.com',
      codeUrl: 'https://github.com/username/repo'
    }
  ];

  return (
    <section className="projects-section">
      <div className="container">
        {/* Encabezado de la sección con animación */}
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
        
        {/* Cuadrícula de proyectos */}
        <div className="projects-grid">
          {/* Mapeo del array de proyectos para renderizar cada tarjeta */}
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
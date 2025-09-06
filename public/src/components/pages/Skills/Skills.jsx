import { motion } from "framer-motion";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="skills-section">
      <div>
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
      </div>
    </section>
  );
};
export default Skills;

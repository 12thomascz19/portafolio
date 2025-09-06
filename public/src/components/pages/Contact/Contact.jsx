// Importaciones para estado, referencias y animaciones
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
// Importación de emailjs para el envío de correos electrónicos
import emailjs from '@emailjs/browser';
// Importación de estilos
import './Contact.css';

const Contact = () => {
  // Referencia al formulario para emailjs
  const formRef = useRef();
  // Estado para los campos del formulario
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  // Estados para controlar la carga y mensajes de éxito/error
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  // Manejador para actualizar el estado del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Manejador para enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    // Envío de email usando emailjs
    // Nota: Reemplazar con credenciales reales de EmailJS
    emailjs.send(
      'service_ub5nxzp',  // ID del servicio
      'template_37emxy8',  // ID de la plantilla
      {
        name: form.name,
        to_name: 'Thomas Cano',
        email: form.email,
        to_email: 'thomascanozapata571@gmail.com',
        message: form.message,
      },
      '33W68GlDYJvMUbl56'  // Clave pública
    )
      .then(() => {
        // Manejo de éxito
        setLoading(false);
        setSuccess(true);
        // Reseteo del formulario
        setForm({
          name: '',
          email: '',
          message: '',
        });
      })
      .catch((error) => {
        // Manejo de error
        setLoading(false);
        setError(true);
        console.error('Error al enviar el mensaje:', error);
      });
  };

  return (
    <section className="contact-section">
      <div className="container">
        {/* Encabezado de la sección con animación */}
        <motion.div 
          className="contact-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Contacto</h1>
          <div className="divider"></div>
          <p>¿Tienes alguna pregunta o quieres trabajar conmigo? ¡Envíame un mensaje!</p>
        </motion.div>
        
        <div className="contact-content">
          {/* Información de contacto con animación */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Email */}
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <div>
                <h3>Email</h3>
                <p>thomascanozapata571@gmail.com</p>
              </div>
            </div>
            
            {/* Ubicación */}
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h3>Ubicación</h3>
                <p>Medellín, Colombia</p>
              </div>
            </div>
            
            {/* Teléfono */}
            <div className="info-item">
              <i className="fas fa-phone"></i>
              <div>
                <h3>Teléfono</h3>
                <p>+57 312 291 6084</p>
              </div>
            </div>
            
            {/* Enlaces a redes sociales */}
            <div className="social-links">
              <a href="https://github.com/12thomascz19" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/tuusuario" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://twitter.com/tuusuario" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </motion.div>
          
          {/* Formulario de contacto con animación */}
          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              {/* Campo de nombre */}
              <div className="form-group">
                <label htmlFor="name">Nombre</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>
              
              {/* Campo de email */}
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Tu email"
                  required
                />
              </div>
              
              {/* Campo de mensaje */}
              <div className="form-group">
                <label htmlFor="message">Mensaje</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tu mensaje"
                  required
                ></textarea>
              </div>
              
              {/* Botón de envío */}
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Enviando...' : 'Enviar Mensaje'}
              </button>
              
              {/* Mensaje de éxito */}
              {success && (
                <div className="form-message success">
                  ¡Gracias! Tu mensaje ha sido enviado correctamente.
                </div>
              )}
              
              {/* Mensaje de error */}
              {error && (
                <div className="form-message error">
                  Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

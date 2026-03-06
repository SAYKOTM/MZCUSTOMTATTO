import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';
import './Contact.css';

// ⚙️ CONFIGURACIÓN — cambia este número por el del tatuador (sin +, sin espacios)
const WHATSAPP_NUMBER = '56991798218';

const ESTILOS = ['Realismo', 'Blackwork', 'Tradicional', 'Neo Tradicional', 'Cartoon Tattoo', 'Geométrico', 'Japonés', 'Minimalista', 'Otro'];
const ZONAS = ['Brazo', 'Antebrazo', 'Espalda', 'Pecho', 'Pierna', 'Tobillo/Pie', 'Cuello', 'Mano', 'Costilla', 'Otro'];

const Contact = () => {
    const [form, setForm] = useState({
        nombre: '',
        email: '',
        telefono: '',
        estilo: '',
        zona: '',
        tamano: '',
        descripcion: '',
    });

    const [enviado, setEnviado] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const mensaje = `Hola! Quiero cotizar un tatuaje 🖊️
*Nombre:* ${form.nombre}
*Email:* ${form.email}
*Teléfono:* ${form.telefono || 'No indicado'}
*Estilo:* ${form.estilo || 'No indicado'}
*Zona del cuerpo:* ${form.zona || 'No indicada'}
*Tamaño estimado:* ${form.tamano || 'No indicado'}
*Descripción de la idea:*
${form.descripcion}`;

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
        setEnviado(true);
        setTimeout(() => setEnviado(false), 4000);
    };

    return (
        <section id="contact" className="contact">
            <div className="contact-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>Cotiza tu Tatuaje</h2>
                    <div className="separator"></div>
                    <p className="section-subtitle">Completa el formulario y te respondemos por WhatsApp</p>
                </motion.div>

                <div className="contact-content">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="contact-info"
                    >
                        <h3>Información de Contacto</h3>
                        <p>¿Tienes una idea en mente? Escríbeme o visítame en el estudio.</p>

                        <div className="info-item">
                            <MapPin className="icon" />
                            <div>
                                <h4>Ubicación</h4>
                                <p>Av. Providencia 1234, Santiago</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Mail className="icon" />
                            <div>
                                <h4>Email</h4>
                                <p>contacto@inkart.cl</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Phone className="icon" />
                            <div>
                                <h4>WhatsApp</h4>
                                <p>+56 9 9179 8218</p>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="https://www.instagram.com/mzcustom_/" target="_blank" rel="noopener noreferrer" className="social-link"><Instagram /></a>
                        </div>

                        <div className="whatsapp-badge">
                            <MessageCircle className="wa-icon" />
                            <span>Respondemos en menos de 24 hs</span>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="form-row">
                            <div className="form-group">
                                <label>Nombre *</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    placeholder="Tu nombre completo"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Teléfono</label>
                                <input
                                    type="tel"
                                    name="telefono"
                                    placeholder="+56 9 ..."
                                    value={form.telefono}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Email *</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="tu@email.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Estilo</label>
                                <select name="estilo" value={form.estilo} onChange={handleChange}>
                                    <option value="">Selecciona un estilo</option>
                                    {ESTILOS.map(e => <option key={e} value={e}>{e}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Zona del cuerpo</label>
                                <select name="zona" value={form.zona} onChange={handleChange}>
                                    <option value="">¿Dónde lo quieres?</option>
                                    {ZONAS.map(z => <option key={z} value={z}>{z}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Tamaño estimado</label>
                            <input
                                type="text"
                                name="tamano"
                                placeholder="Ej: 10cm x 10cm, del tamaño de un puño..."
                                value={form.tamano}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Descripción de tu idea *</label>
                            <textarea
                                name="descripcion"
                                placeholder="Describe tu idea: referencias, colores, detalles importantes..."
                                rows="4"
                                value={form.descripcion}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className={`btn-whatsapp ${enviado ? 'enviado' : ''}`}>
                            <MessageCircle className="btn-icon" />
                            {enviado ? '¡Abriendo WhatsApp! 🎉' : 'Enviar Cotización por WhatsApp'}
                        </button>
                    </motion.form>
                </div>
            </div>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} MZCUSTOMTATTO. Todos los derechos reservados.</p>
            </footer>
        </section>
    );
};

export default Contact;

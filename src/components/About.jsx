import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about-container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="about-image"
                >
                    <img src="/gallery/realismo/realismo-2.jpeg" alt="Tattoo Artist" />
                    <div className="image-border"></div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="about-content"
                >
                    <h2>El Artista</h2>
                    <h3>Pasión por el detalle</h3>
                    <p>
                        Con más de 7 años de experiencia en el arte del tatuaje, me especializo en transformar ideas en obras de arte permanentes.
                        Mi enfoque combina técnicas tradicionales con un estilo moderno, asegurando que cada pieza sea única y personal.
                    </p>
                    <p>
                        Creo en la importancia de la conexión entre el artista y el cliente para lograr un resultado que supere las expectativas.
                        La higiene y la seguridad son pilares fundamentales en mi estudio.
                    </p>

                    <div className="stats">
                        <div className="stat-item">
                            <span className="stat-number">7+</span>
                            <span className="stat-label">Años Exp.</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">+1000</span>
                            <span className="stat-label">Tatuajes</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;

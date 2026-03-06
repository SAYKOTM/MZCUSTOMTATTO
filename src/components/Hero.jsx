import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-background">
                {/* Placeholder for background image/video */}
                <div className="overlay"></div>
            </div>

            <div className="hero-content">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-subtitle"
                >
                    Arte en tu Piel
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="hero-title"
                >
                    TATTOO STUDIO
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="hero-description"
                >
                    Especialistas en Realismo, Blackwork y Diseño Personalizado.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="hero-actions"
                >
                    <a href="#contact" className="btn-primary">Reservar Cita</a>
                    <a href="#gallery" className="btn-secondary">Ver Galería</a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

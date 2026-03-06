import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Gallery.css';

// ============================================================
//  INSTRUCCIONES PARA AGREGAR TUS FOTOS REALES
//  -----------------------------------------------------------
//  Guardá tus fotos en la carpeta public/gallery/ según su categoría:
//
//  📁 public/gallery/realismo/    → realismo-1.jpg, realismo-2.jpg ...
//  📁 public/gallery/blackwork/   → blackwork-1.jpg, blackwork-2.jpg ...
//  📁 public/gallery/lettering/   → lettering-1.jpg, lettering-2.jpg ...
//  📁 public/gallery/color/       → color-1.jpg, color-2.jpg ...
//  📁 public/gallery/geometrico/  → geometrico-1.jpg, geometrico-2.jpg ...
//  📁 public/gallery/oriental/    → oriental-1.jpg, oriental-2.jpg ...
//
//  Luego actualizá el "image" de cada obra acá abajo con la ruta:
//  Ejemplo: image: '/gallery/lettering/lettering-1.jpg'
//
//  Formatos admitidos: .jpg .jpeg .png .webp
// ============================================================

const works = [
    // --- REALISMO ---
    {
        id: 1,
        title: 'Retrato Realista',
        category: 'Realismo',
        image: '/gallery/realismo/realismo-1.jpeg',
    },
    {
        id: 2,
        title: 'Realismo Animal',
        category: 'Realismo',
        image: '/gallery/realismo/realismo-2.jpeg',
    },
    {
        id: 10,
        title: 'Realismo B&N',
        category: 'Realismo',
        image: '/gallery/realismo/realismo-3.jpeg',
    },
    {
        id: 11,
        title: 'Micro Realismo',
        category: 'Realismo',
        image: '/gallery/realismo/realismo-4.jpeg',
    },



    // --- LETTERING ---
    {
        id: 5,
        title: 'Lettering Script',
        category: 'Lettering',
        image: '/gallery/lettering/lettering-1.jpeg',
    },
    {
        id: 6,
        title: 'Lettering Fino',
        category: 'Lettering',
        image: '/gallery/lettering/lettering-2.jpeg',
    },
    {
        id: 12, // ID único
        title: 'Blackletter',
        category: 'Lettering',
        image: '/gallery/lettering/lettering-3.jpeg',
    },

    // --- COLOR ---
    {
        id: 7,
        title: 'Color Tradicional',
        category: 'Color',
        image: '/gallery/color/color-1.jpeg',
    },
    {
        id: 13,
        title: 'Neo Tradicional',
        category: 'Color',
        image: '/gallery/color/color-2.jpeg',
    },
    {
        id: 14,
        title: 'Cartoon Tattoo',
        category: 'Color',
        image: '/gallery/color/color-3.jpeg',
    },
    {
        id: 15,
        title: 'Full Color',
        category: 'Color',
        image: '/gallery/color/color-4.jpeg',
    },

    // --- COVER UP ---
    {
        id: 8,
        title: 'Cover Up - Batman',
        category: 'Cover Up',
        // Para Cover Up usamos un array de imágenes: [Antes, Después]
        images: [
            '/gallery/coverup/antes-1.jpeg',
            '/gallery/coverup/despues-1.jpeg'
        ],
    },
    {
        id: 16,
        title: 'Cover Up - Proyecto 2',
        category: 'Cover Up',
        images: [
            '/gallery/coverup/antes-2.jpeg',
            '/gallery/coverup/despues-2.jpeg'
        ],
    },


];

const categories = ['Todos', ...new Set(works.map(w => w.category))];

// Subcomponente para el Carrusel de Cover Ups
const CoverUpItem = ({ work }) => {
    const [currentIndex, setCurrentIndex] = React.useState(0); // Empezamos mostrando el "Antes" por defecto (0)

    // Carrusel automático
    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex((prev) => (prev === 0 ? 1 : 0));
        }, 3000); // Cambia cada 3 segundos

        return () => clearInterval(intervalId); // Limpia al desmontar
    }, []);

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev === 1 ? 0 : 1));
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev === 0 ? 1 : 0));
    };

    return (
        <div className="carousel-container">
            <AnimatePresence mode="wait">
                <motion.img
                    key={currentIndex}
                    src={work.images[currentIndex]}
                    alt={`${work.title} - ${currentIndex === 0 ? 'Antes' : 'Después'}`}
                    loading="lazy"
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.5 }}
                    transition={{ duration: 0.3 }}
                />
            </AnimatePresence>

            <div className="carousel-controls">
                <button className="carousel-btn" onClick={prevImage}><ChevronLeft size={20} /></button>
                <div className="carousel-indicator">
                    <span className={`dot ${currentIndex === 0 ? 'active' : ''}`}></span>
                    <span className={`dot ${currentIndex === 1 ? 'active' : ''}`}></span>
                </div>
                <button className="carousel-btn" onClick={nextImage}><ChevronRight size={20} /></button>
            </div>

            <div className="carousel-label">
                {currentIndex === 0 ? 'ANTES' : 'DESPUÉS'}
            </div>

            <div className="gallery-overlay">
                <h3>{work.title}</h3>
                <p>{work.category}</p>
            </div>
        </div>
    );
};

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('Todos');

    const filtered = activeCategory === 'Todos'
        ? works
        : works.filter(w => w.category === activeCategory);

    return (
        <section id="gallery" className="gallery">
            <div className="gallery-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>Trabajos Recientes</h2>
                    <div className="separator"></div>
                </motion.div>

                {/* Filtros de categoría */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="gallery-filters"
                >
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Grid de imágenes */}
                <motion.div layout className="gallery-grid">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((work, index) => (
                            <motion.div
                                key={work.id}
                                layout
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.85 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="gallery-item"
                            >
                                {work.images ? (
                                    <CoverUpItem work={work} />
                                ) : (
                                    <>
                                        <img src={work.image} alt={work.title} loading="lazy" />
                                        <div className="gallery-overlay">
                                            <h3>{work.title}</h3>
                                            <p>{work.category}</p>
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Gallery;

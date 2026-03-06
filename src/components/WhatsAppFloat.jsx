import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './WhatsAppFloat.css';

const WHATSAPP_NUMBER = '56991798218';
const MENSAJE_RAPIDO = 'Hola! Vi tu página y me gustaría cotizar un tatuaje 🖊️';

const WhatsAppFloat = () => {
    const [visible, setVisible] = useState(false);
    const [tooltip, setTooltip] = useState(true);

    // Aparece luego de hacer un poco de scroll
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300);
        window.addEventListener('scroll', onScroll);
        // Ocultar tooltip después de 4 segundos
        const t = setTimeout(() => setTooltip(false), 4000);
        return () => {
            window.removeEventListener('scroll', onScroll);
            clearTimeout(t);
        };
    }, []);

    const handleClick = () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MENSAJE_RAPIDO)}`;
        window.open(url, '_blank');
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="wa-float-wrapper"
                    initial={{ opacity: 0, scale: 0.5, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 30 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                    <AnimatePresence>
                        {tooltip && (
                            <motion.div
                                className="wa-tooltip"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.3 }}
                            >
                                ¡Escríbenos por WhatsApp!
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        className="wa-float-btn"
                        onClick={handleClick}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onHoverStart={() => setTooltip(true)}
                        onHoverEnd={() => setTooltip(false)}
                        aria-label="Contactar por WhatsApp"
                    >
                        {/* WhatsApp SVG oficial */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 32 32"
                            fill="white"
                            width="28"
                            height="28"
                        >
                            <path d="M16 0C7.164 0 0 7.163 0 16c0 2.82.734 5.463 2.018 7.761L0 32l8.469-2.001A15.93 15.93 0 0016 32c8.836 0 16-7.163 16-16S24.836 0 16 0zm0 29.333a13.27 13.27 0 01-6.77-1.849l-.485-.288-5.026 1.187 1.258-4.886-.317-.502A13.262 13.262 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.26-9.907c-.398-.199-2.354-1.162-2.72-1.294-.365-.133-.63-.199-.896.199-.265.397-1.029 1.294-1.261 1.56-.232.265-.464.298-.862.1-.398-.199-1.68-.619-3.2-1.975-1.183-1.055-1.981-2.358-2.213-2.756-.232-.398-.025-.613.174-.811.179-.178.398-.464.597-.696.199-.232.265-.398.398-.663.133-.265.066-.497-.033-.696-.1-.199-.896-2.161-1.228-2.959-.323-.776-.651-.671-.896-.683l-.763-.013c-.265 0-.696.1-1.061.497s-1.394 1.362-1.394 3.323 1.427 3.854 1.626 4.12c.199.265 2.808 4.287 6.803 6.014.951.411 1.693.656 2.271.84.954.303 1.823.26 2.51.158.766-.114 2.354-.962 2.686-1.891.332-.929.332-1.726.232-1.891-.099-.166-.365-.265-.763-.464z" />
                        </svg>
                        <span className="wa-pulse" />
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default WhatsAppFloat;

import React, { useState, useEffect } from 'react';
import { useSiteConfig } from '../contexts/SiteContext';

const Hero: React.FC = () => {
    const { config } = useSiteConfig();
    const slides = config.heroSlides;
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (slides.length === 0) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
            {slides.map((slide, index) => (
                 <div
                    key={index}
                    className="absolute inset-0 bg-black transition-opacity duration-1000"
                    style={{ opacity: index === currentSlide ? 1 : 0 }}
                >
                    <img src={slide.image} alt={slide.alt} className="w-full h-full object-cover opacity-50"/>
                </div>
            ))}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60"></div>

            <div className="relative z-10 text-center px-6 animate-on-scroll is-visible">
                <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4">
                    Vivez l'Excellence à Alger
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8">
                    Appartements haut standing & Résidences de prestige
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#appartements" className="btn-primary font-semibold px-8 py-4 rounded-lg text-base w-full sm:w-auto">
                        Découvrir nos projets
                    </a>
                    <a href="#contact" className="btn-secondary font-semibold px-8 py-4 rounded-lg text-base w-full sm:w-auto">
                        Prendre rendez-vous
                    </a>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
                <a href="#promo-video" aria-label="Scroll down">
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center items-start p-1">
                        <div className="w-1 h-2 bg-white rounded-full animate-bounce"></div>
                    </div>
                </a>
            </div>
             <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;
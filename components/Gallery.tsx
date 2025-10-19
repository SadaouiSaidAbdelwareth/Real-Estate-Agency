import React from 'react';
import { useSiteConfig } from '../contexts/SiteContext';

const Gallery: React.FC = () => {
    const { config } = useSiteConfig();
    const galleryItems = config.galleryItems;

    return (
        <section id="galerie" className="py-20 bg-gray-50 animate-on-scroll">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-heading font-bold text-center text-slate-800 mb-4">Nos Résidences Réalisées</h2>
                <p className="text-lg text-center text-gray-500 mb-12">Plus de 20 ans d'excellence et de savoir-faire</p>
                
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {galleryItems.map((item, index) => (
                        <div key={index} className="break-inside-avoid rounded-xl overflow-hidden group relative cursor-pointer shadow-lg">
                            <img src={item.src} alt={item.title} className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-end p-6">
                                <div className="text-white transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <h3 className="font-bold text-xl">{item.title}</h3>
                                    <p className="text-sm">{item.location} • {item.year}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;

import React from 'react';

const VirtualTour: React.FC = () => {
    return (
        <section id="visite-virtuelle" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-heading font-bold text-center text-gray-800 mb-4">Visitez Nos Appartements en 360°</h2>
                <p className="text-lg text-center text-gray-500 mb-12">Explorez chaque détail depuis le confort de votre foyer</p>
                
                <div className="bg-white p-4 rounded-2xl shadow-2xl">
                <iframe
                    width="100%"
                    height="600"
                    src="https://my.matterport.com/show/?m=eJ3j1oE99rS&play=1&brand=0"
                    frameBorder="0"
                    allowFullScreen
                    allow="xr-spatial-tracking; gyroscope; accelerometer"
                    className="rounded-xl"
                ></iframe>
                </div>

                
                <div className="mt-8 text-center text-gray-600">
                    <p>Pour une expérience optimale, cliquez sur l'icône "Plein écran" dans la visite.</p>
                </div>
            </div>
        </section>
    );
};

export default VirtualTour;
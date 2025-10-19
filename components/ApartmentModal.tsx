import React, { useState, useEffect } from 'react';
import { Apartment } from '../types';
import MatterportViewer from './MatterportViewer';

interface ApartmentModalProps {
    apartment: Apartment | null;
    onClose: () => void;
}

const ApartmentModal: React.FC<ApartmentModalProps> = ({ apartment, onClose }) => {
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [showMatterport, setShowMatterport] = useState(false);

    useEffect(() => {
        if (apartment) {
            setActiveImageIndex(0);
            setShowMatterport(false);
        }
    }, [apartment]);

    if (!apartment) return null;

    const handleNextImage = () => {
        setActiveImageIndex((prevIndex) => (prevIndex + 1) % apartment.images.length);
    };

    const handlePrevImage = () => {
        setActiveImageIndex((prevIndex) => (prevIndex - 1 + apartment.images.length) % apartment.images.length);
    };
    
    const handleToggleView = () => {
        if (apartment.matterportUrl) {
            setShowMatterport(!showMatterport);
        }
    }

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col lg:flex-row overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Left side: Images/Matterport */}
                <div className="w-full lg:w-3/5 h-1/2 lg:h-full relative bg-gray-200">
                    {showMatterport && apartment.matterportUrl ? (
                         <MatterportViewer url={apartment.matterportUrl} />
                    ) : (
                         <>
                            <img src={apartment.images[activeImageIndex]} alt={apartment.title} className="w-full h-full object-cover"/>
                            {apartment.images.length > 1 && (
                                <>
                                    <button onClick={handlePrevImage} className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/50 hover:bg-white p-2 rounded-full backdrop-blur-sm transition-all">&lt;</button>
                                    <button onClick={handleNextImage} className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/50 hover:bg-white p-2 rounded-full backdrop-blur-sm transition-all">&gt;</button>
                                </>
                            )}
                        </>
                    )}
                     <div className="absolute top-4 right-4 flex gap-2">
                        {apartment.matterportUrl && (
                             <button onClick={handleToggleView} className="bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                {showMatterport ? 'Voir Photos' : 'Visite 360°'}
                             </button>
                        )}
                        <button onClick={onClose} className="bg-slate-800 text-white w-7 h-7 flex items-center justify-center rounded-full shadow-lg">&times;</button>
                     </div>
                </div>

                {/* Right side: Details */}
                <div className="w-full lg:w-2/5 h-1/2 lg:h-full flex flex-col overflow-y-auto">
                    <div className="p-8 flex-grow">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${apartment.status === 'disponible' ? 'bg-green-100 text-green-800' : apartment.status === 'réservé' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                            {apartment.status.charAt(0).toUpperCase() + apartment.status.slice(1)}
                        </span>
                        <h2 className="font-heading text-3xl font-bold text-slate-800 mt-4 mb-2">{apartment.residence}</h2>
                        <p className="text-md text-gray-500 mb-4">{apartment.location}, Alger</p>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center my-6">
                            <div><p className="font-bold text-xl">{apartment.rooms}</p><p className="text-xs text-gray-500">Pièces</p></div>
                            <div><p className="font-bold text-xl">{apartment.surface}m²</p><p className="text-xs text-gray-500">Surface</p></div>
                            <div><p className="font-bold text-xl">{apartment.bathrooms}</p><p className="text-xs text-gray-500">Salles de bain</p></div>
                            <div><p className="font-bold text-xl">{apartment.floor}</p><p className="text-xs text-gray-500">Étage</p></div>
                        </div>

                        <h4 className="font-bold mt-6 mb-2">Description</h4>
                        <p className="text-gray-600 text-sm mb-6">{apartment.description}</p>
                        
                        <h4 className="font-bold mt-6 mb-3">Caractéristiques</h4>
                        <div className="flex flex-wrap gap-2">
                            {apartment.features.map(feature => (
                                <span key={feature} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">{feature}</span>
                            ))}
                        </div>
                    </div>
                    
                    <div className="p-8 bg-gray-50 border-t">
                        <p className="text-sm text-gray-600">Prix</p>
                        <p className="text-3xl font-bold text-slate-900 mb-4">
                            {new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD', minimumFractionDigits: 0 }).format(apartment.price)}
                        </p>
                         <a href="#contact" onClick={onClose} className="w-full btn-primary font-semibold py-3 rounded-lg flex items-center justify-center gap-2">
                            Prendre Rendez-vous
                         </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApartmentModal;

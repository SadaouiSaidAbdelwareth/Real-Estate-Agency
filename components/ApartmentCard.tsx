import React from 'react';
import { Apartment } from '../types';

interface ApartmentCardProps {
    apartment: Apartment;
    onSelect: (apartment: Apartment) => void;
}

const ApartmentCard: React.FC<ApartmentCardProps> = ({ apartment, onSelect }) => {
    return (
        <div 
            className="bg-white rounded-xl shadow-md hover:shadow-2xl overflow-hidden group transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            onClick={() => onSelect(apartment)}
        >
            <div className="relative">
                <img src={apartment.images[0]} alt={apartment.title} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-300"/>
                <div className="absolute top-0 left-0 right-0 p-4 flex justify-between">
                    {apartment.isNew && <span className="bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow">NOUVEAU</span>}
                    {apartment.matterportUrl && <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow">360° Visite</span>}
                </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold font-heading text-slate-800 mb-1">{apartment.residence}</h3>
                <p className="text-sm text-gray-500 mb-2 capitalize">{apartment.rooms} pièces • {apartment.surface}m² • {apartment.type}</p>
                <div className="flex items-center text-gray-600 mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <span>{apartment.location}, Alger</span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-4">
                    {new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD', minimumFractionDigits: 0 }).format(apartment.price)}
                </p>
                <button 
                    onClick={() => onSelect(apartment)} 
                    className="w-full text-center font-semibold text-amber-600 py-2 rounded-lg border border-amber-200 hover:bg-amber-50 transition-colors"
                >
                    Voir détails →
                </button>
            </div>
        </div>
    );
};

export default ApartmentCard;
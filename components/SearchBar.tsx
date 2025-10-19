import React, { useState } from 'react';

interface SearchBarProps {
    onSearch: (filters: { location: string; type: string; budget: number }) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
    const [location, setLocation] = useState('all');
    const [type, setType] = useState('all');
    const [budget, setBudget] = useState(100000000);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch({ location, type, budget });
    };
    
    const formatBudget = (value: number) => {
        if (value >= 100000000) return "100M+ DZD";
        return `${(value / 1000000).toFixed(1)}M DZD`;
    };

    const locations = ["Hydra", "Dely Ibrahim", "Cheraga", "Ben Aknoun", "El Biar", "Bouzareah", "Alger Centre"];
    const types = ["appartement", "duplex", "penthouse", "local commercial", "bureau"];

    return (
        <section id="search" className="py-10 bg-white animate-on-scroll">
            <div className="max-w-5xl mx-auto px-6">
                <form onSubmit={handleSearch} className="bg-white rounded-xl shadow-lg p-4 md:p-6 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 items-center border border-gray-100">
                    <div className="md:col-span-1">
                        <label htmlFor="location" className="block text-sm font-medium text-gray-500 mb-1">Localisation</label>
                        <select id="location" value={location} onChange={e => setLocation(e.target.value)} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                            <option value="all">Toutes</option>
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="type" className="block text-sm font-medium text-gray-500 mb-1">Type</label>
                        <select id="type" value={type} onChange={e => setType(e.target.value)} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 capitalize">
                            <option value="all">Tous</option>
                            {types.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div className="md:col-span-2 lg:col-span-2">
                        <label htmlFor="budget" className="block text-sm font-medium text-gray-500 mb-1">Budget Max: <span className="font-bold text-slate-800">{formatBudget(budget)}</span></label>
                        <input id="budget" type="range" min="5000000" max="100000000" step="1000000" value={budget} onChange={e => setBudget(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-500"/>
                    </div>
                    <div className="lg:col-span-1">
                         <label className="block text-sm font-medium text-transparent mb-1 hidden md:block">Rechercher</label>
                        <button type="submit" className="w-full btn-primary font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2">
                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <span>Rechercher</span>
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default SearchBar;
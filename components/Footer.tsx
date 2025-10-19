import React from 'react';
import { useSiteConfig } from '../contexts/SiteContext';

interface FooterProps {
  onNavigateToAdmin: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateToAdmin }) => {
    const { config } = useSiteConfig();

    const handleAdminClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavigateToAdmin();
    }

    return (
        <footer className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Column 1: About */}
                    <div className="md:col-span-2 lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-4">
                             <img src={config.logo} alt={config.agencyName} className="h-10 w-auto"/>
                            <span className="font-heading text-xl font-bold">{config.agencyName}</span>
                        </div>
                        <p className="text-gray-400 text-sm">Leader de la promotion immobilière en Algérie, nous construisons des espaces de vie d'exception depuis plus de 20 ans.</p>
                    </div>

                    {/* Column 2: Navigation */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Navigation</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Accueil</a></li>
                            <li><a href="#appartements" className="hover:text-white transition-colors">Appartements</a></li>
                            <li><a href="#realisations" className="hover:text-white transition-colors">Réalisations</a></li>
                            <li><a href="#galerie" className="hover:text-white transition-colors">Galerie</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Informations */}
                     <div>
                        <h4 className="font-bold text-lg mb-4">Informations</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Restez informés</h4>
                        <p className="text-gray-400 text-sm mb-4">Recevez nos dernières offres et nouveautés en avant-première.</p>
                        <form className="flex">
                            <input type="email" placeholder="Votre email" className="w-full bg-slate-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-500 border-transparent" />
                            <button type="submit" className="bg-amber-500 px-4 rounded-r-lg hover:bg-amber-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} {config.agencyName}. Tous droits réservés.</p>
                    <p className="mt-2"><a href="#" onClick={handleAdminClick} className="hover:text-white transition-colors">Admin Panel</a></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
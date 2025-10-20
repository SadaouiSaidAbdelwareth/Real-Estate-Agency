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
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-slate-800/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* 🏢 Column 1: About */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img src={config.logo} alt={config.agencyName} className="h-10 w-auto" />
              <span className="font-heading text-xl font-bold">{config.agencyName}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leader de la promotion immobilière en Algérie, nous construisons des espaces de vie d'exception depuis plus de 20 ans.
            </p>

            {/* 🌐 Social Icons */}
            <div className="flex space-x-4 mt-6">
              {[
                { href: '#', icon: 'facebook', color: 'hover:text-blue-500' },
                { href: '#', icon: 'instagram', color: 'hover:text-pink-500' },
                { href: '#', icon: 'linkedin', color: 'hover:text-blue-400' },
                { href: '#', icon: 'youtube', color: 'hover:text-red-500' },
              ].map(({ href, icon, color }) => (
                <a
                  key={icon}
                  href={href}
                  className={`text-gray-400 ${color} transition-all transform hover:scale-110`}
                  aria-label={icon}
                >
                  <i className={`fa-brands fa-${icon} text-2xl`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* 🧭 Column 2: Navigation */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Navigation</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#appartements" className="hover:text-white transition-colors">Appartements</a></li>
              <li><a href="#realisations" className="hover:text-white transition-colors">Réalisations</a></li>
              <li><a href="#galerie" className="hover:text-white transition-colors">Galerie</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* 🗂️ Column 3: Informations */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Informations</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* ✉️ Column 4: Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-lg mb-4 text-white">Restez informés</h4>
            <p className="text-gray-400 text-sm mb-4">
              Recevez nos dernières offres et nouveautés en avant-première.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full bg-slate-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-500 border-transparent"
              />
              <button
                type="submit"
                className="bg-amber-500 px-4 rounded-r-lg hover:bg-amber-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* 🔹 Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} {config.agencyName}. Tous droits réservés.</p>
          <p className="mt-2">
            <a href="#" onClick={handleAdminClick} className="hover:text-white transition-colors">
              Admin Panel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

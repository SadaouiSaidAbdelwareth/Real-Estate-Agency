import React, { useState, useEffect } from 'react';
import { useSiteConfig } from '../contexts/SiteContext';

const Logo: React.FC = () => {
    const { config } = useSiteConfig();
    return (
        <div className="flex items-center space-x-3">
            <img src={config.logo} alt={config.agencyName} className="h-10 w-auto"/>
            <span className="font-heading text-xl font-bold">{config.agencyName}</span>
        </div>
    );
};


const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "Accueil", href: "#" },
        { name: "Appartements", href: "#appartements" },
        { name: "Réalisations", href: "#realisations" },
        { name: "Galerie", href: "#galerie" },
        { name: "Contact", href: "#contact" },
    ];

    const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md text-slate-800' : 'bg-transparent text-white'}`;

    return (
        <header className={navClasses}>
            <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
                <a href="#"><Logo /></a>
                
                <div className="hidden lg:flex items-center space-x-8">
                    {navLinks.map(link => (
                         <a key={link.name} href={link.href} className={`font-medium ${isScrolled ? 'hover:text-amber-500' : 'hover:text-amber-300'} transition-colors`}>{link.name}</a>
                    ))}
                </div>

                <div className="hidden lg:flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-sm">
                        <button className="font-bold">FR</button>
                        <span>|</span>
                        <button className="opacity-70 hover:opacity-100">AR</button>
                    </div>
                    <a href="#contact" className="btn-primary font-semibold px-5 py-2.5 rounded-lg text-sm">
                        Contactez-nous
                    </a>
                </div>

                <div className="lg:hidden flex items-center">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}></div>
            <div className={`lg:hidden fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white text-slate-800 shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex justify-between items-center p-6 border-b">
                     <Logo />
                    <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <div className="flex flex-col p-6 space-y-4">
                     {navLinks.map(link => (
                         <a key={link.name} href={link.href} className="font-medium text-lg hover:text-amber-500 transition-colors" onClick={() => setIsMenuOpen(false)}>{link.name}</a>
                    ))}
                    <div className="border-t pt-4">
                        <a href="#contact" className="btn-primary w-full text-center font-semibold px-5 py-3 rounded-lg text-sm" onClick={() => setIsMenuOpen(false)}>
                            Contactez-nous
                        </a>
                    </div>
                </div>
            </div>

        </header>
    );
};

export default Navbar;
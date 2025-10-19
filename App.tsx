import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import ApartmentCard from './components/ApartmentCard';
import ApartmentModal from './components/ApartmentModal';
import PromoVideo from './components/PromoVideo';
import VideoSection from './components/VideoSection';
import Gallery from './components/Gallery';
import VirtualTour from './components/VirtualTour';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import SkeletonCard from './components/SkeletonCard';
import AdminPage from './pages/AdminPage';

import { apartments as allApartments } from './data';
import { Apartment } from './types';

interface HomePageProps {
  onNavigateToAdmin: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigateToAdmin }) => {
  const [filteredApartments, setFilteredApartments] = useState<Apartment[]>([]);
  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial fetch
  useEffect(() => {
    const timer = setTimeout(() => {
        setFilteredApartments(allApartments);
        setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (filters: { location: string; type: string; budget: number }) => {
    setIsLoading(true);
    setTimeout(() => { // Simulate filtering delay
      const results = allApartments.filter(apartment => {
        const locationMatch = filters.location === 'all' || apartment.location === filters.location;
        const typeMatch = filters.type === 'all' || apartment.type === filters.type;
        const budgetMatch = apartment.price <= filters.budget;
        return locationMatch && typeMatch && budgetMatch;
      });
      setFilteredApartments(results);
      setIsLoading(false);
    }, 800);
  };

  const handleSelectApartment = (apartment: Apartment) => {
    setSelectedApartment(apartment);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedApartment(null);
    document.body.style.overflow = 'auto';
  };
  
   useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    // We observe after the initial loading is done
    if (!isLoading) {
      document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
      });
    }
    
    return () => observer.disconnect();
  }, [isLoading]);

    return (
        <div className="bg-gray-50 font-sans text-slate-700">
        <Navbar />
        <main>
            <Hero />
            <SearchBar onSearch={handleSearch} />
            
            <section id="appartements" className="py-20 animate-on-scroll">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-heading font-bold text-center text-slate-800 mb-4">Nos Biens Disponibles</h2>
                <p className="text-lg text-center text-gray-500 mb-12">Des propriétés d'exception qui n'attendent que vous</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {isLoading ? (
                    Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
                ) : (
                    filteredApartments.map(apartment => (
                    <ApartmentCard key={apartment.id} apartment={apartment} onSelect={handleSelectApartment} />
                    ))
                )}
                </div>

                {!isLoading && filteredApartments.length === 0 && (
                <p className="text-center text-gray-500 mt-16">Aucun bien ne correspond à vos critères de recherche.</p>
                )}
            </div>
            </section>
            
            <PromoVideo />
            <VideoSection />
            <Gallery />
            <VirtualTour />
            <Testimonials />
            <Contact />
            <MapSection />
        </main>
        <Footer onNavigateToAdmin={onNavigateToAdmin} />
        
        {selectedApartment && <ApartmentModal apartment={selectedApartment} onClose={handleCloseModal} />}
        </div>
    );
};


function App() {
    const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');

    if (currentPage === 'admin') {
        return <AdminPage onNavigateToHome={() => setCurrentPage('home')} />;
    }
    
    return <HomePage onNavigateToAdmin={() => setCurrentPage('admin')} />;
}

export default App;
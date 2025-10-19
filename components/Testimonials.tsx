import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "Une équipe de professionnels à l'écoute, qui nous a accompagnés du début à la fin. La qualité de la construction est irréprochable. Nous sommes ravis de notre nouvel appartement.",
    name: "Famille B.",
    location: "Résidence El Yasmine, Hydra",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote: "Le souci du détail et la qualité des finitions sont ce qui distingue M2R. Un investissement que nous ne regrettons absolument pas. Le service après-vente est également très réactif.",
    name: "Amine K.",
    location: "Les Jardins d'Eden, Cheraga",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    quote: "Un rêve devenu réalité. Vivre dans ce penthouse est une expérience unique. Merci à toute l'équipe pour leur professionnalisme et leur disponibilité.",
    name: "Leila H.",
    location: "Villa sur le Toit, Ben Aknoun",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % testimonials.length);
        }, 7000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="testimonials" className="py-20 bg-amber-50 animate-on-scroll">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-heading font-bold text-center text-slate-800 mb-4">Ce que disent nos clients</h2>
                <p className="text-lg text-center text-gray-500 mb-12">Leur satisfaction est notre plus grande fierté</p>

                <div className="relative max-w-3xl mx-auto h-72">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index} 
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                        >
                            <div className="flex flex-col items-center text-center">
                                <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 rounded-full mb-4 border-4 border-white shadow-lg" />
                                <blockquote className="text-xl text-slate-700 italic mb-6">
                                    “{testimonial.quote}”
                                </blockquote>
                                <div className="font-bold text-slate-900">{testimonial.name}</div>
                                <div className="text-sm text-gray-500">{testimonial.location}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-8 space-x-2">
                    {testimonials.map((_, index) => (
                        <button 
                            key={index} 
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-amber-500' : 'bg-amber-200'}`} 
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

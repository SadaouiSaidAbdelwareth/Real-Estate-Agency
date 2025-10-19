import React from 'react';

const PromoVideo: React.FC = () => {
    return (
        <section id="promo-video" className="py-20 bg-slate-900 text-white animate-on-scroll">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-heading font-bold mb-4">Une Signature Architecturale Unique</h2>
                <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">
                    Plongez au cœur de nos résidences et découvrez l'harmonie parfaite entre design contemporain, confort et matériaux nobles.
                </p>
                <div className="rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
                     <video 
                        className="w-full h-full object-cover"
                        src="https://cdn.coverr.co/videos/coverr-a-modern-house-on-a-sunny-day-5433/1080p.mp4" 
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        </section>
    );
};

export default PromoVideo;

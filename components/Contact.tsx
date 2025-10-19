import React from 'react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                 <h2 className="text-4xl font-heading font-bold text-center text-slate-800 mb-4">Contactez-Nous</h2>
                <p className="text-lg text-center text-gray-500 mb-12">Une question ? Un projet ? Notre équipe est à votre disposition.</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-2xl shadow-lg">
                    {/* Form */}
                    <div className="animate-on-scroll">
                        <h3 className="text-2xl font-bold mb-6">Envoyer un message</h3>
                        <form>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                                    <input type="text" id="name" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500" placeholder="Votre nom" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" id="email" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500" placeholder="Votre email" />
                                </div>
                            </div>
                             <div className="mb-6">
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                                <input type="text" id="subject" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500" placeholder="Sujet de votre message" />
                            </div>
                            <div className="mb-6">
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea id="message" rows={5} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500" placeholder="Écrivez votre message ici..."></textarea>
                            </div>
                            <button type="submit" className="w-full btn-primary font-semibold py-3 rounded-lg">Envoyer le message</button>
                        </form>
                    </div>

                    {/* Info */}
                    <div className="animate-on-scroll">
                        <h3 className="text-2xl font-bold mb-6">Nos Coordonnées</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-amber-100 text-amber-600 p-3 rounded-full">
                                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold">Adresse</h4>
                                    <p className="text-gray-600">123 Rue de la Liberté, Hydra, Alger, Algérie</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <div className="bg-amber-100 text-amber-600 p-3 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold">Téléphone</h4>
                                    <p className="text-gray-600">+213 (0) 21 00 00 00</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <div className="bg-amber-100 text-amber-600 p-3 rounded-full">
                                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold">Email</h4>
                                    <p className="text-gray-600">contact@m2rimmobilier.dz</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

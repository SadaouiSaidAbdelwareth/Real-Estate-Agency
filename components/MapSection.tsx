import React from 'react';

const MapSection: React.FC = () => {
    return (
        <section id="map" className="animate-on-scroll">
            <div className="w-full h-[500px] bg-gray-300">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204586.5861445722!2d2.949310344531238!3d36.75979200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb2f5729952a3%3A0x1d583803a62d3a3a!2sAlgiers!5e0!3m2!1sen!2sdz!4v1684321098765!5m2!1sen!2sdz"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map of Algiers"
                ></iframe>
            </div>
        </section>
    );
};

export default MapSection;

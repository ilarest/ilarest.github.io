import React from 'react';
import { MapPin } from 'lucide-react';

const MapSection = () => {
  return (
    <section className="py-0 relative h-[400px] md:h-[500px]">
      <div className="absolute inset-0 bg-primary/20 z-10 pointer-events-none"></div>
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1576.99!2d75.7001!3d31.2505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5f5e9c489cf3%3A0x4049a5409d53c300!2sLaw%20Gate%20Rd%2C%20Deep%20Nagar%2C%20Jalandhar%2C%20Punjab%20144411!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
        width="100%" 
        height="100%" 
        style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }} 
        allowFullScreen="" 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="Ila Restaurant Location"
      ></iframe>
      
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 bg-primary/90 backdrop-blur-md p-6 border border-white/20 text-center rounded shadow-2xl max-w-xs w-full">
        <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-black">
           <MapPin className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-serif font-bold text-white mb-2">Visit Us</h3>
        <p className="text-gray-300 text-sm">
          Near Ashiana PG, Law Gate,<br/>LPU, Punjab
        </p>
        <a 
          href="https://www.google.com/maps/dir/?api=1&destination=Ila+Restaurant+Cafe+Law+Gate+LPU+Punjab" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block mt-4 text-secondary hover:text-white text-sm uppercase font-bold tracking-wider"
        >
          Get Directions
        </a>
      </div>
    </section>
  );
};

export default MapSection;

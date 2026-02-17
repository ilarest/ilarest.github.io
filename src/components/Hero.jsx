import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-primary z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
          alt="Middle Eastern Cuisine" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <span className="block text-secondary text-lg md:text-xl font-medium tracking-[0.2em] mb-4 animate-fade-in-up">
          EST. 2024
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Flavours of <span className="text-secondary">Tradition</span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light tracking-wide animate-fade-in-up delay-200">
          Experience the authentic taste of Middle Eastern & Kerala Cuisine in the heart of Punjab.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-300">
          <a 
            href="#menu"
            className="px-8 py-4 bg-secondary text-black font-bold uppercase tracking-wider hover:bg-yellow-500 transition-all duration-300 min-w-[180px]"
          >
            View Menu
          </a>
          <a 
            href="tel:+917347090097"
            className="px-8 py-4 border border-white/30 text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-all duration-300 flex items-center gap-2 min-w-[180px] justify-center"
          >
            Order Now
          </a>
          <a 
            href="https://wa.me/917347090097"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#25D366] text-white font-bold uppercase tracking-wider hover:bg-[#128C7E] transition-all duration-300 flex items-center gap-2 min-w-[180px] justify-center border border-transparent"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

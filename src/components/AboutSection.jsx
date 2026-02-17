import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Image Grid */}
                <div className="relative">
                    <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden border border-white/10 relative z-10">
                        <img 
                            src="/images/alfham.png" 
                            alt="Cooking Process" 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-secondary rounded-lg z-0 hidden md:block"></div>
                </div>

                {/* Content */}
                <div>
                     <span className="text-secondary text-lg font-medium tracking-widest uppercase block mb-2">Our Story</span>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                        Flavours of Tradition
                     </h2>
                     <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                        Ila Restaurant & Cafe brings the rich, aromatic heritage of Middle Eastern grills and authentic Kerala spices to Punjab. Our name "Ila" symbolizes nature and freshness, reflecting our commitment to using high-quality ingredients.
                     </p>
                     <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        From the smoky perfection of our Alfaham to the layered complexity of our Biryanis, every dish is a tribute to the culinary traditions we hold dear. Whether you're craving a spicy kick or a comforting meal, we serve it with warmth and hospitality.
                     </p>

                     <div className="grid grid-cols-2 gap-6">
                        <div className="border-l-2 border-secondary pl-6">
                            <h4 className="text-white text-4xl font-serif font-bold mb-1">20+</h4>
                            <span className="text-gray-500 uppercase text-xs tracking-wider">Signature Dishes</span>
                        </div>
                        <div className="border-l-2 border-secondary pl-6">
                            <h4 className="text-white text-4xl font-serif font-bold mb-1">100%</h4>
                            <span className="text-gray-500 uppercase text-xs tracking-wider">Halal Meat</span>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default AboutSection;

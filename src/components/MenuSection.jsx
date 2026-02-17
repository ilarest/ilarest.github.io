import React, { useState } from 'react';
import menuData from '../data/menu.json';
import { Download } from 'lucide-react';

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(menuData.categories[0].id);

  return (
    <section id="menu" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary text-lg font-medium tracking-widest uppercase block mb-2">Discover</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Our Menu</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our curated selection of authentic dishes, prepared with traditional spices and methods.
          </p>
          
          <div className="mt-8 flex flex-col items-center gap-6">
            <a 
              href="/menu.pdf" 
              download="Ila_Menu.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 border border-secondary text-secondary hover:bg-secondary hover:text-black transition-all duration-300 rounded-sm font-medium uppercase tracking-wider text-sm"
            >
              <Download className="w-4 h-4" /> Download Full Menu
            </a>
            
            {/* PDF Embed */}
            <div className="w-full max-w-4xl h-[600px] bg-white/5 rounded-lg overflow-hidden border border-white/10 hidden md:block">
               <iframe 
                 src="/menu.pdf" 
                 className="w-full h-full" 
                 title="Ila Menu PDF"
               ></iframe>
            </div>
            <p className="md:hidden text-gray-500 text-sm">Download the menu to view full details.</p>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuData.categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 text-sm tracking-wider uppercase ${
                activeCategory === category.id
                  ? 'bg-secondary border-secondary text-black font-bold'
                  : 'border-white/20 text-gray-300 hover:border-white hover:text-white bg-transparent'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuData.categories
            .find((c) => c.id === activeCategory)
            ?.items.map((item, index) => (
              <div 
                key={index}
                className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors duration-300 group"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-secondary transition-colors">
                    {item.name}
                  </h3>
                  {item.flavours && (
                    <div className="flex flex-wrap gap-2 mt-2">
                       {item.flavours.map(f => (
                         <span key={f} className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">{f}</span>
                       ))}
                    </div>
                  )}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;

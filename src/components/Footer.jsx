import React from 'react';
import { Instagram, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-serif font-bold text-secondary mb-4">ILA</h2>
            <p className="text-gray-400 mb-6 max-w-xs mx-auto md:mx-0">
              Bringing authentic flavors to your plate with passion and tradition.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a 
                href="https://www.instagram.com/ila.restaurantcafe/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-black transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/917347090097" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex flex-col items-center gap-2">
                <MapPin className="w-5 h-5 text-secondary" />
                <span>Near Ashiana PG, Law Gate,<br/>LPU, Punjab</span>
              </li>
              <li className="flex flex-col items-center gap-2">
                <Phone className="w-5 h-5 text-secondary" />
                <a href="tel:+917347090097" className="hover:text-secondary transition-colors">
                  +91 7347-090-097
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-6">Open Hours</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Mon - Sun</li>
              <li className="text-xl text-white font-serif">11:00 AM - 11:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Ila Restaurant & Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

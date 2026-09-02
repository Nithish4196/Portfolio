import React from 'react';
import { Twitter, Instagram, Youtube, Twitch } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-spartan-dark border-t border-spartan-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-gold rounded-sm flex items-center justify-center font-cinzel font-bold text-spartan-black clip-diagonal">
                S
              </div>
              <span className="font-cinzel font-bold text-lg tracking-widest text-white">SPARTA</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Forging the ultimate weapons for digital warriors. Sparta Gaming delivers uncompromising performance encased in premium, battle-tested designs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-spartan-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-spartan-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-spartan-gold transition-colors"><Youtube size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-spartan-gold transition-colors"><Twitch size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-oswald text-white tracking-[0.1em] uppercase mb-4 text-sm">Products</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Titan 17</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Gladiator 15</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Ares Desktop</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-oswald text-white tracking-[0.1em] uppercase mb-4 text-sm">Technology</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Cooling System</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Display Matrix</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Performance Tuning</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Innovation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-oswald text-white tracking-[0.1em] uppercase mb-4 text-sm">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Downloads</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-spartan-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-spartan-border/30 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-gray-500 uppercase tracking-wider">
            &copy; {new Date().getFullYear()} Sparta Gaming. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-xs text-gray-500 uppercase tracking-wider">
            <a href="#" className="hover:text-spartan-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-spartan-gold transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

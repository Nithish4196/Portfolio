import React from 'react';
import { ArrowRight } from 'lucide-react';

const FeatureGrid = () => {
  return (
    <section id="technology" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Cooling System Column */}
          <div className="border border-spartan-border bg-spartan-dark p-6 clip-badge group hover:border-spartan-gold transition-colors relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-spartan-gold/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <h3 className="font-oswald text-spartan-gold tracking-[0.1em] uppercase text-sm font-bold mb-6 text-center">Advanced Cooling</h3>
            
            <div className="relative h-48 mb-6 flex items-center justify-center">
              <img src="/cooling-system.png" alt="Dual Cooling Fans" className="w-full h-full object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-3xl font-oswald font-bold text-white">2x</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Turbo Fans</p>
              </div>
              <div>
                <p className="text-3xl font-oswald font-bold text-white">6</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Heat Pipes</p>
              </div>
              <div>
                <p className="text-xl font-oswald font-bold text-white">15%</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Lower Temps</p>
              </div>
              <div>
                <p className="text-xl font-oswald font-bold text-white">25%</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Quieter</p>
              </div>
            </div>
            
            <div className="mt-6 text-center border-t border-spartan-border/30 pt-4">
              <a href="#" className="inline-flex items-center space-x-2 text-xs text-spartan-gold uppercase tracking-widest hover:text-white transition-colors">
                <span>Learn More</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Thermal Performance Column */}
          <div className="border border-spartan-border bg-spartan-dark p-6 clip-badge group hover:border-spartan-gold transition-colors">
            <h3 className="font-oswald text-spartan-gold tracking-[0.1em] uppercase text-sm font-bold mb-6 text-center">Thermal Performance</h3>
            
            {/* Circular Gauge Placeholder (CSS based) */}
            <div className="flex justify-center mb-8 mt-4">
              <div className="relative w-40 h-40 rounded-full border-4 border-spartan-border/30 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-spartan-gold border-t-transparent border-r-transparent transform -rotate-45"></div>
                <div className="text-center">
                  <p className="text-4xl font-oswald font-bold text-white text-glow">89%</p>
                  <p className="text-[9px] text-gray-400 uppercase tracking-wider mt-1">Max Cooling<br/>Efficiency</p>
                </div>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] text-gray-300 uppercase tracking-wider mb-1">
                  <span>CPU Temperature</span>
                  <span>68°C</span>
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-spartan-gold w-[68%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-gray-300 uppercase tracking-wider mb-1">
                  <span>GPU Temperature</span>
                  <span>64°C</span>
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-spartan-gold w-[64%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-gray-300 uppercase tracking-wider mb-1">
                  <span>System Noise</span>
                  <span>32 dB</span>
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-spartan-gold w-[40%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Display Specs Column */}
          <div className="border border-spartan-border bg-spartan-dark p-6 clip-badge group hover:border-spartan-gold transition-colors">
            <h3 className="font-oswald text-spartan-gold tracking-[0.1em] uppercase text-sm font-bold mb-6 text-center">Display Excellence</h3>
            
            <div className="relative h-40 mb-6 border border-spartan-border overflow-hidden">
               <img src="/hero-laptop.png" alt="Display Quality" className="w-full h-full object-cover transform scale-150 origin-top group-hover:scale-125 transition-transform duration-700" />
            </div>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-center mt-2">
              <div>
                <p className="text-2xl font-oswald font-bold text-white">17.3"</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">QHD IPS</p>
              </div>
              <div>
                <p className="text-2xl font-oswald font-bold text-white text-glow">240Hz</p>
                <p className="text-[10px] text-spartan-gold uppercase tracking-wider">Refresh Rate</p>
              </div>
              <div>
                <p className="text-2xl font-oswald font-bold text-white">100%</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">DCI-P3</p>
              </div>
              <div>
                <p className="text-2xl font-oswald font-bold text-white">500 nits</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Brightness</p>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
               <div className="border border-green-600/50 bg-green-900/20 px-4 py-2 flex items-center space-x-2">
                  <span className="text-green-500 font-bold text-xs uppercase tracking-widest">NVIDIA G-SYNC</span>
               </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;

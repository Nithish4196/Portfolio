import React from 'react';
import { Keyboard, Wifi, Zap, Battery, Volume2, Shield } from 'lucide-react';

const BadgeRow = () => {
  const badges = [
    { icon: <Keyboard size={24} />, title: "RGB Per-Key", sub: "Keyboard" },
    { icon: <Wifi size={24} />, title: "WiFi 6E", sub: "Low Latency" },
    { icon: <Zap size={24} />, title: "Thunderbolt 4", sub: "High Speed I/O" },
    { icon: <Battery size={24} />, title: "90Wh Battery", sub: "Long Life" },
    { icon: <Volume2 size={24} />, title: "Hi-Res Audio", sub: "3D Spatial" },
    { icon: <Shield size={24} />, title: "MIL-STD-810H", sub: "Durability" },
  ];

  return (
    <section className="py-8 border-y border-spartan-border/30 bg-spartan-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
            <h3 className="font-oswald text-spartan-gold tracking-[0.2em] uppercase text-sm font-bold">Built for Victory</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center p-4 border border-spartan-border/50 hover:border-spartan-gold transition-colors clip-badge group bg-spartan-dark hover:bg-spartan-gold/5 cursor-default">
              <div className="text-gray-400 group-hover:text-spartan-gold transition-colors mb-3">
                {badge.icon}
              </div>
              <p className="text-xs font-bold text-white uppercase tracking-wider text-center">{badge.title}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center mt-1">{badge.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BadgeRow;

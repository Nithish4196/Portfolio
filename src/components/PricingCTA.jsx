import React, { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';

const PricingCTA = () => {
  const [selectedTier, setSelectedTier] = useState(0);

  const tiers = [
    {
      name: "TITAN",
      specs: "64GB RAM / 2TB SSD",
      price: "$3,499.99"
    },
    {
      name: "TITAN OMEGA",
      specs: "64GB RAM / 4TB SSD",
      price: "$3,899.99"
    }
  ];

  const perks = [
    "2 Year Premium Warranty",
    "Free Worldwide Shipping",
    "30-Day Money Back Guarantee",
    "Exclusive Sparta Gear Pack"
  ];

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-spartan-gold/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-spartan-border bg-spartan-dark/80 backdrop-blur-sm p-8 md:p-12 clip-diagonal">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Image */}
            <div className="relative group perspective-1000">
              <div className="absolute inset-0 bg-spartan-gold opacity-0 group-hover:opacity-20 blur-[50px] transition-opacity duration-700"></div>
              <img 
                src="/hero-laptop.png" 
                alt="Sparta Titan 17 Angle" 
                className="relative w-full h-auto object-contain transform -rotate-6 group-hover:rotate-0 transition-transform duration-700 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
              />
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              <div>
                <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-white mb-2">SPARTA TITAN 17</h2>
                <p className="font-oswald text-spartan-gold tracking-[0.2em] uppercase text-sm">Choose Your Weapon</p>
              </div>

              {/* Tiers */}
              <div className="grid grid-cols-2 gap-4">
                {tiers.map((tier, index) => (
                  <button 
                    key={index}
                    onClick={() => setSelectedTier(index)}
                    className={`p-4 text-left border transition-all clip-diagonal ${
                      selectedTier === index 
                        ? 'border-spartan-gold bg-spartan-gold/10 glow-gold' 
                        : 'border-spartan-border/50 hover:border-spartan-gold/80'
                    }`}
                  >
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{tier.specs}</p>
                    <p className={`text-xl font-oswald font-bold tracking-wide ${selectedTier === index ? 'text-spartan-gold text-glow' : 'text-white'}`}>
                      {tier.price}
                    </p>
                  </button>
                ))}
              </div>

              {/* Perks */}
              <div className="space-y-3">
                {perks.map((perk, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full bg-spartan-gold/20 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-spartan-gold" />
                    </div>
                    <span className="text-gray-300 text-sm tracking-wide">{perk}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className="w-full bg-spartan-gold text-spartan-black py-5 font-bold uppercase tracking-widest text-lg hover:bg-spartan-gold-light transition-colors clip-diagonal glow-gold-hover flex items-center justify-center space-x-3 mt-4">
                <span>Add to Cart - {tiers[selectedTier].price}</span>
                <ShoppingCart size={20} />
              </button>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCTA;

import React from 'react';
import { Cpu, Rocket, CircuitBoard, HardDrive, Layout } from 'lucide-react';

const SpecsStrip = () => {
  const specs = [
    {
      icon: <Cpu size={24} className="text-spartan-gold" />,
      title: "INTEL® CORE™",
      value: "i9-14900HX",
      sub: "24 Cores | 32 Threads"
    },
    {
      icon: <Rocket size={24} className="text-spartan-gold" />,
      title: "NVIDIA® GEFORCE",
      value: "RTX™ 4090",
      sub: "16GB GDDR6"
    },
    {
      icon: <CircuitBoard size={24} className="text-spartan-gold" />,
      title: "DDR5 RAM",
      value: "64GB",
      sub: "5600MHz"
    },
    {
      icon: <HardDrive size={24} className="text-spartan-gold" />,
      title: "STORAGE",
      value: "2TB",
      sub: "PCIe 4.0 NVMe SSD"
    },
    {
      icon: <Layout size={24} className="text-spartan-gold" />,
      title: "WINDOWS 11",
      value: "PRO",
      sub: "64-bit"
    }
  ];

  return (
    <section className="py-12 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="border border-spartan-border bg-spartan-black/80 backdrop-blur-md p-6 clip-badge">
          <div className="text-center mb-6">
            <h3 className="font-oswald text-spartan-gold tracking-[0.2em] uppercase text-sm font-bold">Beyond Limits</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {specs.map((spec, index) => (
              <div key={index} className="border border-spartan-border/50 p-4 flex items-center space-x-4 hover:border-spartan-gold transition-colors group">
                <div className="p-2 border border-spartan-border group-hover:bg-spartan-gold/10 transition-colors">
                  {spec.icon}
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{spec.title}</p>
                  <p className="text-lg font-bold text-white font-oswald tracking-wide">{spec.value}</p>
                  <p className="text-[10px] text-spartan-gold/80">{spec.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecsStrip;

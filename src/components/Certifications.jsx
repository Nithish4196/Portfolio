import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';

const Certifications = () => {
  const certs = [
    { name: "AWS Certified Cloud Practitioner" },
    { name: "AWS Certified AI Practitioner" },
    { name: "Full Stack Internship Certificate - LearnLogicify Technology" },
    { name: "Agentforce Specialist Certification - Salesforce" },
    { name: "Modern AI Certification - Cisco" },
    { name: "Generative AI Certification - Google Cloud" }
  ];

  return (
    <section id="certifications" className="py-32 relative bg-brand-dark diagonal-divider-top diagonal-divider-bottom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-cyan uppercase mb-2">Achievements</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Certifications</h3>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, idx) => (
            <div key={idx} className="glass-card p-5 flex items-start space-x-4 hover:border-brand-cyan/50 transition-colors group cursor-default">
               <div className="mt-1">
                 <CheckCircle2 size={18} className="text-brand-cyan group-hover:scale-110 transition-transform" />
               </div>
               <p className="text-sm text-gray-300 font-medium leading-relaxed group-hover:text-white transition-colors">{cert.name}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Certifications;

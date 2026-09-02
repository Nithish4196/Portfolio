import React from 'react';
import { ArrowRight, Code2, Globe, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-24 pb-12 flex items-center overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-brand-cyan/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block border border-brand-border bg-white/5 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <span className="text-brand-cyan text-sm font-semibold tracking-wide">Hello, I'm</span>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="block text-white">NITHISH R</span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[1.6rem] xl:text-3xl text-gray-400 font-medium tracking-tight">
                BE: <span className="text-gradient">Computer Science and Engineering</span>
              </h2>
            </div>
            
            <p className="text-gray-400 max-w-lg text-base md:text-lg leading-relaxed">
              Passionate engineering student at KIT, Coimbatore. Building innovative software solutions and exploring emerging technologies.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-brand-border flex items-center justify-center text-gray-300 hover:text-brand-cyan hover:border-brand-cyan transition-colors">
                <Code2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-brand-border flex items-center justify-center text-gray-300 hover:text-brand-cyan hover:border-brand-cyan transition-colors">
                <Globe size={20} />
              </a>
              <a href="mailto:kit27.cse36@gmail.com" className="w-10 h-10 rounded-full bg-white/5 border border-brand-border flex items-center justify-center text-gray-300 hover:text-brand-cyan hover:border-brand-cyan transition-colors">
                <Mail size={20} />
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <a href="#contact" className="bg-gradient-primary text-white px-8 py-3.5 rounded-full font-bold tracking-wide glow-hover transition-all flex items-center justify-center space-x-2">
                <span>Contact Me</span>
              </a>
              <a href="#projects" className="border border-brand-border bg-white/5 text-white px-8 py-3.5 rounded-full font-semibold tracking-wide hover:bg-white/10 transition-colors flex items-center justify-center space-x-2">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right Content / Illustration */}
          <div className="relative mt-12 lg:mt-0 flex justify-center">
            <div className="flex flex-col items-center justify-center text-center space-y-8">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-brand-darker border-4 border-brand-cyan flex items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(0,242,254,0.3)]">
                 <img src={`${import.meta.env.BASE_URL}profile.png`} alt="Nithish R" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2">
                 <h3 className="text-2xl sm:text-3xl font-bold">Code. Build. <span className="text-brand-cyan">Innovate.</span></h3>
                 <p className="text-base text-gray-400">Transforming ideas into reality</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

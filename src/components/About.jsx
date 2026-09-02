import React from 'react';
import { Code2, Target, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-cyan uppercase mb-2">Discover</h2>
          <h3 className="text-3xl md:text-4xl font-bold">About Me</h3>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I am Nithish, a dedicated and enthusiastic third-year Computer Science and Engineering student at <span className="text-white font-medium">KIT - Kalaignar Karunanidhi Institute of Technology</span>, Coimbatore.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I have a strong interest in software development, problem-solving, and emerging technologies. I am eager to apply my technical knowledge and collaborative skills in real-world projects and continuously enhance my learning through practical experience and innovation.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              <div className="glass-card p-6 border-t-4 border-t-brand-cyan">
                <Code2 className="text-brand-cyan mb-4" size={28} />
                <h4 className="font-bold text-white mb-2">Development</h4>
                <p className="text-sm text-gray-400">Building scalable software solutions</p>
              </div>
              <div className="glass-card p-6 border-t-4 border-t-brand-blue">
                <Target className="text-brand-blue mb-4" size={28} />
                <h4 className="font-bold text-white mb-2">Problem Solving</h4>
                <p className="text-sm text-gray-400">Tackling complex algorithms</p>
              </div>
              <div className="glass-card p-6 border-t-4 border-t-purple-500">
                <Lightbulb className="text-purple-500 mb-4" size={28} />
                <h4 className="font-bold text-white mb-2">Innovation</h4>
                <p className="text-sm text-gray-400">Exploring emerging tech</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="glass-card p-8 rounded-3xl relative z-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/20 blur-[50px]"></div>
              <h4 className="text-xl font-bold mb-6 flex items-center space-x-2">
                <span className="w-8 h-8 rounded bg-brand-cyan/20 text-brand-cyan flex items-center justify-center text-sm font-bold">ED</span>
                <span>Education Journey</span>
              </h4>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-brand-border">
                  <div className="absolute w-3 h-3 bg-brand-cyan rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(201,162,39,0.5)]"></div>
                  <h5 className="font-bold text-white">B.E. Computer Science and Engineering</h5>
                  <p className="text-brand-blue text-sm mt-1">2023 - 2027</p>
                  <p className="text-sm text-gray-400 mt-2">KIT - Kalaignarkarunanidhi Institute of Technology, Coimbatore</p>
                </div>

                <div className="relative pl-6 border-l-2 border-transparent">
                  <div className="absolute w-3 h-3 bg-gray-500 rounded-full -left-[7px] top-1.5"></div>
                  <h5 className="font-bold text-white">Higher Secondary</h5>
                  <p className="text-gray-400 text-sm mt-1">2019 - 2023</p>
                  <p className="text-sm text-gray-500 mt-2">Fatima Matric Hr. Sec. School, Jayankondam</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { Phone, Mail, MapPin, Globe, Download } from 'lucide-react';

const Contact = () => {
   return (
      <section id="contact" className="pt-32 pb-16 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            <div className="glass-card p-8 md:p-12 mb-12 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-[80px]"></div>
               <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">

                  <div>
                     <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
                     <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
                        I'm always open to discussing product design work or partnership opportunities. Feel free to reach out to me.
                     </p>

                     <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                           <div className="w-12 h-12 rounded-full bg-white/5 border border-brand-border flex items-center justify-center text-brand-cyan">
                              <Phone size={20} />
                           </div>
                           <div>
                              <p className="text-sm text-gray-500 uppercase font-semibold tracking-wider">Phone</p>
                              <p className="text-white font-medium">9043673914</p>
                           </div>
                        </div>

                        <div className="flex items-center space-x-4">
                           <div className="w-12 h-12 rounded-full bg-white/5 border border-brand-border flex items-center justify-center text-brand-cyan">
                              <Mail size={20} />
                           </div>
                           <div>
                              <p className="text-sm text-gray-500 uppercase font-semibold tracking-wider">Email</p>
                              <p className="text-white font-medium">kit27.cse36@gmail.com</p>
                           </div>
                        </div>

                        <div className="flex items-center space-x-4">
                           <div className="w-12 h-12 rounded-full bg-white/5 border border-brand-border flex items-center justify-center text-brand-cyan">
                              <MapPin size={20} />
                           </div>
                           <div>
                              <p className="text-sm text-gray-500 uppercase font-semibold tracking-wider">Address</p>
                              <p className="text-white font-medium">Jayankondam, Ariyalur(dt), Tamil Nadu</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="bg-brand-darker/50 p-8 rounded-2xl border border-brand-border text-center">
                     <div className="w-20 h-20 mx-auto bg-brand-cyan/20 text-brand-cyan rounded-full flex items-center justify-center mb-6">
                        <Globe size={36} />
                     </div>
                     <h3 className="text-2xl font-bold mb-2">LinkedIn Profile</h3>
                     <p className="text-gray-400 mb-8 text-sm">Connect with me professionally and check out my latest updates.</p>
                     <a
                        href="https://www.linkedin.com/in/nithish-rakavan"
                        target="_blank" rel="noreferrer"
                        className="inline-block bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3 rounded-full transition-colors border border-brand-border w-full"
                     >
                        View Profile
                     </a>

                     <div className="mt-6 pt-6 border-t border-brand-border">
                        <h4 className="font-bold text-white mb-2">Full Profile</h4>
                        <p className="text-xs text-gray-500 mb-4">Download my complete resume for detailed insights and history.</p>
                        <a
                           href={`${import.meta.env.BASE_URL}Resume_1.pdf`}
                           target="_blank" rel="noreferrer"
                           className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white font-semibold px-8 py-3 rounded-full transition-colors w-full"
                        >
                           <span>Click to Download</span>
                           <Download size={16} />
                        </a>
                     </div>
                  </div>

               </div>
            </div>
         </div>

         {/* Footer minimal */}
         <footer className="border-t border-brand-border bg-brand-darker py-8 text-center relative z-10">
            <p className="text-sm text-gray-500">
               &copy; {new Date().getFullYear()} Nithish web technologies. All Rights Reserved.
            </p>
         </footer>
      </section>
   );
};

export default Contact;

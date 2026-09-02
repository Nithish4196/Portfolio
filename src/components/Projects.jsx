import React from 'react';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "CAREERPILOT",
      description: "A full-stack AI-powered career guidance platform providing personalized career planning, resume scoring, job recommendations, skill tracking, and AI-driven interview preparation.",
      link: "https://careerpilot-ai-nu.vercel.app/",
      image: `${import.meta.env.BASE_URL}careerpilot.png`,
      tags: ["Next.js", "Firebase", "Gemini AI"]
    },
    {
      title: "TASKPILOT",
      description: "A full-stack enterprise task management and team collaboration platform featuring role-based dashboards, structured project delegation, and a multi-tiered submission and review pipeline.",
      link: "https://task-pilot-rosy.vercel.app/",
      image: `${import.meta.env.BASE_URL}taskpilot.png`,
      tags: ["React", "Supabase", "Tailwind CSS"]
    }
  ];

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-cyan uppercase mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Projects & Platforms</h3>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-cyan/10 transition-colors"></div>
              
              <div className="mb-6 w-24 h-24 bg-white/5 rounded-2xl inline-flex items-center justify-center border border-brand-border group-hover:border-brand-cyan/50 transition-colors overflow-hidden">
                 <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>
              
              <h4 className="text-2xl font-bold mb-3 text-white">{project.title}</h4>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                 {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs font-semibold px-3 py-1 bg-brand-darker rounded-full text-brand-cyan border border-brand-border/50">
                       {tag}
                    </span>
                 ))}
              </div>

              <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center space-x-2 text-sm font-bold text-white bg-white/10 px-6 py-3 rounded-full hover:bg-brand-cyan hover:text-brand-darker transition-colors"
              >
                <span>Try Now</span>
                <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;

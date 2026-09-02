import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Python", "Java"],
      color: "from-brand-blue to-brand-cyan"
    },
    {
      title: "Core Fundamentals",
      skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Web Development", "Object Oriented Programming"],
      color: "from-brand-blue to-brand-cyan"
    },
    {
      title: "Technical Skills",
      skills: ["Problem Solving", "Design Thinking", "Critical Thinking"],
      color: "from-brand-blue to-brand-cyan"
    }
  ];

  return (
    <section id="skills" className="py-32 relative bg-brand-dark diagonal-divider-top diagonal-divider-bottom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-cyan uppercase mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Skills & Proficiencies</h3>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
              <h4 className="text-xl font-bold mb-6 text-white">{category.title}</h4>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-4 py-2 rounded-full bg-white/5 border border-brand-border text-sm text-gray-300 group-hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className={`mt-8 h-1 w-full rounded-full bg-gradient-to-r ${category.color} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
            </div>
          ))}
        </div>

        {/* Coding Profiles */}
        <div className="mt-16 text-center">
           <h4 className="text-xl font-bold mb-6">Coding Profiles</h4>
           <div className="flex justify-center space-x-6">
              <a href="https://leetcode.com/u/Nithish22122005/" target="_blank" rel="noreferrer" className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white/5 border border-brand-border hover:bg-white/10 hover:border-brand-cyan transition-all">
                 <span className="font-semibold text-brand-cyan">LeetCode</span>
              </a>
              <a href="https://www.codechef.com/users/nithish2212" target="_blank" rel="noreferrer" className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white/5 border border-brand-border hover:bg-white/10 hover:border-brand-cyan transition-all">
                 <span className="font-semibold text-white">CodeChef</span>
              </a>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;

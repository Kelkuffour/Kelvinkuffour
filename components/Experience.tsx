import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { ExperienceItem } from '../types';

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: 'Senior Frontend Engineer',
    company: 'TechStream Solutions',
    period: '2021 - Present',
    description: 'Leading the frontend architecture migration to Next.js. Improved Core Web Vitals by 40%. Mentoring junior developers and establishing code quality standards.',
    technologies: ['React', 'Next.js', 'TypeScript', 'GraphQL']
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'Creative Digital Agency',
    period: '2019 - 2021',
    description: 'Developed high-impact marketing sites and web apps for Fortune 500 clients. Implemented headless CMS solutions and complex animations.',
    technologies: ['Vue.js', 'Node.js', 'AWS', 'Contentful']
  },
  {
    id: 3,
    role: 'Software Engineer',
    company: 'StartUp Inc.',
    period: '2017 - 2019',
    description: 'Built and maintained the core product dashboard. Collaborated closely with product/design teams to iterate on features rapidly.',
    technologies: ['React', 'Redux', 'Firebase', 'Sass']
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-dark relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Work Experience</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-slate-800" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full border-4 border-dark z-10 mt-6 shadow-[0_0_0_4px_rgba(99,102,241,0.2)]" />

                <div className="flex-1 md:w-1/2"></div>
                <div className="flex-1 md:w-1/2 pl-8 md:pl-0">
                  <div className={`bg-slate-800/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-all ${
                     index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                    <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <div className="flex items-center text-primary text-xs font-mono bg-primary/10 px-2 py-1 rounded">
                        <Calendar size={12} className="mr-1" />
                        {exp.period}
                      </div>
                    </div>
                    <div className="text-secondary font-medium mb-3 flex items-center">
                      <Briefcase size={14} className="mr-2" />
                      {exp.company}
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="text-xs text-slate-300 bg-slate-700/50 px-2 py-1 rounded-md border border-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
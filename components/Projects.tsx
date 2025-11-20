import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive analytics dashboard for online retailers. Features real-time data visualization using D3.js and inventory management.',
    tags: ['React', 'TypeScript', 'Tailwind', 'D3.js'],
    imageUrl: 'https://picsum.photos/800/600?random=1',
    repoUrl: '#',
    demoUrl: '#'
  },
  {
    id: 2,
    title: 'AI Content Generator',
    description: 'SaaS application that uses generative AI to help marketers create blog posts. Includes a rich text editor and SEO analysis tools.',
    tags: ['Next.js', 'OpenAI API', 'Stripe', 'PostgreSQL'],
    imageUrl: 'https://picsum.photos/800/600?random=2',
    repoUrl: '#',
    demoUrl: '#'
  },
  {
    id: 3,
    title: 'Task Management App',
    description: 'Collaborative project management tool with drag-and-drop interfaces, real-time updates via WebSockets, and team workspaces.',
    tags: ['Vue 3', 'Firebase', 'Pinia', 'Socket.io'],
    imageUrl: 'https://picsum.photos/800/600?random=3',
    repoUrl: '#',
    demoUrl: '#'
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
           <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
              <p className="text-slate-400 max-w-xl">
                A selection of projects that demonstrate my ability to solve complex problems and build user-centric products.
              </p>
           </div>
           <a 
             href="https://github.com/Kelkuffour" 
             target="_blank" 
             rel="noopener noreferrer" 
             className="text-primary hover:text-primary/80 font-medium flex items-center transition-colors"
           >
             View GitHub <Github size={18} className="ml-2"/>
           </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-slate-800 rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                   <div className="p-2 bg-slate-700/50 rounded-lg text-primary">
                      <Folder size={20}/>
                   </div>
                   <div className="flex gap-3">
                      {project.repoUrl && (
                        <a href={project.repoUrl} className="text-slate-400 hover:text-white transition-colors" aria-label="GitHub Repo">
                           <Github size={20} />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a href={project.demoUrl} className="text-slate-400 hover:text-white transition-colors" aria-label="Live Demo">
                           <ExternalLink size={20} />
                        </a>
                      )}
                   </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-slate-300 bg-slate-900 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
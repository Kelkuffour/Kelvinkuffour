import React from 'react';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-400 text-sm flex items-center">
          © {new Date().getFullYear()} Kelvin Kuffour. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a 
            href="https://github.com/Kelkuffour" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-500 hover:text-white transition-colors"
          >
            <span className="sr-only">GitHub</span>
            <Github size={20} />
          </a>
          <a 
            href="https://www.linkedin.com/in/kelvin-kuffour-85b69a22a" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-500 hover:text-white transition-colors"
          >
             <span className="sr-only">LinkedIn</span>
            <Linkedin size={20} />
          </a>
          <a href="#" className="text-slate-500 hover:text-white transition-colors">
             <span className="sr-only">Twitter</span>
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
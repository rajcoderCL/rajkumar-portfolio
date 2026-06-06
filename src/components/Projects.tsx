import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, ExternalLink, Github, Sparkles, SlidersHorizontal, Eye } from 'lucide-react';

interface ProjectsProps {
  isDarkMode: boolean;
}

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  githubUrl: string;
  demoUrl: string;
  category: 'fullstack' | 'frontend';
  svgType: 'travel' | 'pizza' | 'hotel' | 'medical';
  accentColor: string;
}

export default function Projects({ isDarkMode }: ProjectsProps) {
  const [filter, setFilter] = useState<'all' | 'fullstack' | 'frontend'>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const projects: ProjectItem[] = [
    {
      id: 'p1',
      title: 'Hotel website',
      description: 'Developed a fully responsive and visually appealing hotel booking website. Implemented key features like custom room listings, an interactive booking enquiry form, and a dynamic login page layout.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/rajcoderCL',
      demoUrl: '#projects',
      category: 'frontend',
      svgType: 'hotel',
      accentColor: 'from-purple-600 to-indigo-500'
    },
    {
      id: 'p2',
      title: 'Weather website',
      description: 'Developed a modern, responsive weather interface. The HTML, CSS, and React.js implementation provides a user-friendly experience with real-time API integration, weather info boxes, search components, and dynamic status graphics.',
      stack: ['React.js', 'JavaScript', 'CSS', 'HTML', 'Material UI', 'REST API'],
      githubUrl: 'https://github.com/rajcoderCL',
      demoUrl: '#projects',
      category: 'fullstack',
      svgType: 'travel',
      accentColor: 'from-blue-600 to-cyan-500'
    },
    {
      id: 'p3',
      title: 'Secure Login Page',
      description: 'Created a responsive login interface featuring smooth entry transitions, comprehensive form checks, user credential validations, and elegant status indicators for real-time authentication simulation.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/rajcoderCL',
      demoUrl: '#projects',
      category: 'frontend',
      svgType: 'medical',
      accentColor: 'from-pink-650 to-red-500'
    }
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const handleLiveDemoClick = (projectTitle: string) => {
    alert(`Live Demo Simulation: The project "${projectTitle}" frontend and components are fully active in development mode! On a production deployment, this would redirect securely to the hosted live frame.`);
  };

  // Helper render for custom interactive responsive SVGs replacing low-quality images
  const renderProjectSvg = (type: string, isHovered: boolean) => {
    const strokeAnimationClass = isHovered ? 'stroke-dasharray-100 animate-[dash_3s_linear_infinite]' : '';
    
    switch (type) {
      case 'travel': // Weather website representation
        return (
          <svg className="w-full h-44 rounded-xl object-cover bg-gradient-to-br from-blue-950 to-slate-900 border border-slate-800" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="url(#weatherGrad)" opacity="0.3" />
            
            {/* Animated sun or cloud group */}
            <g transform="translate(140, 70)">
              <circle cx="20" cy="20" r="24" fill="#fbbf24" className="animate-pulse" opacity="0.8" />
              <path d="M50 30 Q70 10 90 30 Q110 30 115 45 Q120 60 100 70 H40 Q25 60 35 45 Q35 30 50 30 Z" fill="#64748b" opacity="0.9" />
              <path d="M60 25 Q75 5 95 25 Q115 25 120 40 Q125 55 105 65 H50 Q35 55 45 40 Z" fill="#94a3b8" />
            </g>

            {/* Falling rain drops */}
            <g opacity={isHovered ? 1 : 0.6} transition="all 0.3s">
              <line x1="180" y1="150" x2="175" y2="165" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" className="animate-bounce" />
              <line x1="210" y1="150" x2="205" y2="165" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="240" y1="150" x2="235" y2="165" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" className="animate-bounce" />
            </g>

            <text x="50%" y="180" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace" className="font-semibold select-none">
              WEATHER Real-Time API Online
            </text>
            <defs>
              <linearGradient id="weatherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
          </svg>
        );
      case 'hotel':
        return (
          <svg className="w-full h-44 rounded-xl object-cover bg-gradient-to-br from-purple-950 to-slate-900 border border-slate-800" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="url(#hotelGrad)" opacity="0.25" />
            <path d="M130 140 V70 H270 V140" stroke="#d946ef" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M160 140 V95 H240 V140" stroke="#8b5cf6" strokeWidth="2.5" />
            <rect x="185" y="110" width="30" height="30" fill="#a855f7" opacity="0.5" />
            <path d="M200 110 V140" stroke="#8b5cf6" strokeWidth="1.5" />
            
            {/* Elegant Stars rating decoration */}
            <g transform="translate(170, 42)" className="fill-amber-400">
              <polygon points="10,0 13,7 20,7 15,11 17,18 10,14 3,18 5,11 0,7 7,7" />
              <polygon points="30,2 32,8 38,8 33,11 35,17 30,14 25,17 27,11 22,8 28,8" transform="scale(0.8) translate(15, -2)" />
              <polygon points="-10,2 -8,8 -2,8 -7,11 -5,17 -10,14 -15,17 -13,11 -18,8 -12,8" transform="scale(0.8) translate(25, -2)" />
            </g>
            
            <text x="50%" y="180" textAnchor="middle" fill="#c084fc" fontSize="11" fontFamily="monospace" className="font-semibold select-none">
              HOTEL Room Booking Active
            </text>
            <defs>
              <linearGradient id="hotelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#d946ef" />
              </linearGradient>
            </defs>
          </svg>
        );
      case 'medical': // Custom Login Auth depiction
        return (
          <svg className="w-full h-44 rounded-xl object-cover bg-gradient-to-br from-pink-950 to-slate-900 border border-slate-800" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="url(#loginGrad)" opacity="0.25" />
            
            {/* Draw a security shield & keyhole/lock */}
            <g transform="translate(160, 45)">
              <rect x="15" y="25" width="50" height="40" rx="6" fill="none" stroke="#f43f5e" strokeWidth="3" />
              <path d="M25 25 V15 C25 6 55 6 55 15 V25" fill="none" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
              <circle cx="40" cy="42" r="6" fill="#f43f5e" />
              <path d="M40 48 V55" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Input field representations */}
            <rect x="70" y="115" width="260" height="2" fill="#be185d" opacity="0.4" />
            <circle cx="95" cy="115" r="3" fill="#be185d" />
            <circle cx="115" cy="115" r="3" fill="#be185d" />
            <circle cx="135" cy="115" r="3" fill="#be185d" />
            
            <text x="50%" y="180" textAnchor="middle" fill="#f472b6" fontSize="11" fontFamily="monospace" className="font-semibold select-none">
              LOGIN Security Gateways Verified
            </text>
            <defs>
              <linearGradient id="loginGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#db2777" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="projects"
      className={`py-20 md:py-28 transition-colors duration-300 ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${
              isDarkMode ? 'bg-blue-950/40 text-blue-400 border border-blue-900/40' : 'bg-blue-50 text-blue-650'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Projects</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Portfolio & Prototypes
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4 rounded-full" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`mt-4 text-sm sm:text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}
          >
            Explore real functional applications built with modern tools. Each card displays the targeted design blueprint.
          </motion.p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-lg mx-auto">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'fullstack', label: 'MERN Full Stack' },
            { id: 'frontend', label: 'Frontend & JS' }
          ].map((item) => (
            <button
               id={`projects-filter-${item.id}`}
               key={item.id}
               onClick={() => setFilter(item.id as any)}
               className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider uppercase transition-all duration-350 border cursor-pointer ${
                 filter === item.id
                   ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white border-transparent shadow-[0_4px_20px_-5px_rgba(139,92,246,0.5)]'
                   : isDarkMode
                   ? 'bg-[#050505]/60 text-slate-355 border-slate-800 hover:border-purple-900 hover:bg-slate-900'
                   : 'bg-white text-slate-650 border-slate-200 hover:border-purple-300 hover:bg-slate-50 shadow-sm'
               }`}
             >
              {item.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isHovered = hoveredId === project.id;
              return (
                <motion.div
                  layout
                  id={`project-card-${project.id}`}
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`relative p-5 rounded-3xl border transition-all duration-350 group ${
                    isDarkMode
                      ? 'bento-card hover:border-purple-500/50'
                      : 'bento-card-light hover:border-purple-500/50'
                  }`}
                >
                  
                  {/* SVG Blueprint Device illustration */}
                  <div className="relative mb-5 overflow-hidden rounded-xl">
                    {renderProjectSvg(project.svgType, isHovered)}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleLiveDemoClick(project.title)}
                        className="p-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg cursor-pointer transform hover:scale-105 transition-all"
                        title="Simulate Live Demo"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full bg-slate-850 hover:bg-slate-800 text-white shadow-lg border border-slate-700 cursor-pointer transform hover:scale-105 transition-all"
                        title="View GitHub Repository"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-xl font-extrabold group-hover:text-blue-500 transition-colors duration-200 ${
                        isDarkMode ? 'text-white' : 'text-slate-850'
                      }`}>
                        {project.title}
                      </h3>
                      
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide border ${
                        project.category === 'fullstack'
                          ? 'bg-purple-500/15 text-purple-400 border-purple-500/20'
                          : 'bg-blue-500/15 text-blue-400 border-blue-500/20'
                      }`}>
                        {project.category === 'fullstack' ? 'Full-Stack' : 'Frontend'}
                      </span>
                    </div>

                    <p className={`text-sm leading-relaxed ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-650'
                    }`}>
                      {project.description}
                    </p>

                    {/* Tech stack badge list */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs font-mono px-2 py-0.5 rounded-md ${
                            isDarkMode
                              ? 'bg-slate-950 border border-slate-800 text-slate-450'
                              : 'bg-slate-100 border border-slate-200 text-slate-600'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-200/10 dark:border-slate-800/20">
                      <a
                        id={`project-github-btn-${project.id}`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                          isDarkMode ? 'text-slate-350 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>

                      <button
                        id={`project-demo-btn-${project.id}`}
                        onClick={() => handleLiveDemoClick(project.title)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-400 cursor-pointer`}
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

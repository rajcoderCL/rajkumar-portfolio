import React from 'react';
import { motion } from 'motion/react';
import { User, Rocket, Trophy, HeartHandshake, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  isDarkMode: boolean;
}

export default function About({ isDarkMode }: AboutProps) {
  const highlights = [
    {
      icon: <Rocket className="w-5 h-5 text-purple-500" />,
      title: 'Quick Learner',
      description: 'Easily adapt to advanced web frameworks, state routers, and complex APIs.',
    },
    {
      icon: <Trophy className="w-5 h-5 text-blue-500" />,
      title: 'Full-Stack Developer',
      description: 'Adept at constructing responsive frontends and lightweight server routines.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-emerald-500" />,
      title: 'Dedicated Focus',
      description: 'Hardworking, committed to clean modular variables and delivery standards.',
    },
  ];

  return (
    <section
      id="about"
      className={`py-20 md:py-24 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#050505] text-slate-100' : 'bg-[#f4f6fa] text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${
              isDarkMode ? 'bg-purple-950/40 text-purple-400 border border-purple-900/40' : 'bg-purple-50 text-purple-750'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile Summary</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            About Me
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Bento Grid Construction */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-auto">
          
          {/* Card 1: Core Bio Block (col-span-8) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`col-span-1 md:col-span-8 p-6 sm:p-8 flex flex-col justify-between ${
              isDarkMode ? 'bento-card' : 'bento-card-light'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-mono uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                  Biographical Blueprint
                </span>
                <span className={`text-xs font-semibold ${isDarkMode ? 'glow-text' : 'glow-text-light'}`}>
                  MERN Specialist
                </span>
              </div>
              <h3 className={`text-2xl font-extrabold tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                Designing real-world, high-performance web systems one line of code at a time.
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed ${isDarkMode ? 'text-slate-350' : 'text-slate-650'}`}>
                I am a passionate web developer with robust expertise in frontend design and backend integration. 
                My path with developer engines started with simple layouts, which naturally matured into 
                managing structural state routers, databases, and micro-APIs.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed ${isDarkMode ? 'text-slate-350' : 'text-slate-650'}`}>
                I specialize in creating lightweight hotel booking flows, responsive restaurant sites, e-commerce catalog dashboards, and travel network planners. 
                I focus heavily on writing semantic, dry-principled codebase models that scale effortlessly.
              </p>
            </div>

            {/* Micro Stats nested table row */}
            <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-slate-200/10 dark:border-slate-800/30">
              <div>
                <span className={`text-[10px] uppercase block tracking-wider ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                  Experience
                </span>
                <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                  Internship
                </span>
              </div>
              <div>
                <span className={`text-[10px] uppercase block tracking-wider ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                  Completed
                </span>
                <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                  4+ Apps
                </span>
              </div>
              <div>
                <span className={`text-[10px] uppercase block tracking-wider ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                  Design
                </span>
                <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                  Bento Grid
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Specs & Metadata Checklist Block (col-span-4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className={`col-span-1 md:col-span-4 p-6 flex flex-col justify-between ${
              isDarkMode ? 'bento-card' : 'bento-card-light'
            }`}
          >
            <div className="space-y-4">
              <span className={`text-xs font-mono uppercase tracking-widest ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                Quick Details
              </span>
              <h4 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                Developer Statuses
              </h4>

              {/* Specification table rows */}
              <div className="space-y-3">
                <div className={`p-3 rounded-xl flex items-center justify-between border text-xs ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-805/30' : 'bg-slate-100/50 border-slate-200'
                }`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Location</span>
                  <span className={`font-bold flex items-center gap-1 ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>India</span>
                  </span>
                </div>

                <div className={`p-3 rounded-xl flex items-center justify-between border text-xs ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-805/30' : 'bg-slate-100/50 border-slate-200'
                }`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Availability</span>
                  <span className="font-bold text-emerald-500 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Full-Time / Freelance</span>
                  </span>
                </div>

                <div className={`p-3 rounded-xl flex items-center justify-between border text-xs ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-805/30' : 'bg-slate-100/50 border-slate-200'
                }`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Specialization</span>
                  <span className={`font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-650'}`}>
                    Frontend & MERN
                  </span>
                </div>

                <div className={`p-3 rounded-xl flex items-center justify-between border text-xs ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-805/30' : 'bg-slate-100/50 border-slate-200'
                }`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Preferred Role</span>
                  <span className={`font-bold ${isDarkMode ? 'text-purple-400' : 'text-purple-650'}`}>
                    Web Engineer
                  </span>
                </div>
              </div>
            </div>

            <div className={`mt-6 p-4 rounded-xl text-center border text-xs leading-relaxed ${
              isDarkMode ? 'bg-slate-900/20 border-slate-850 text-slate-450' : 'bg-white border-slate-150 text-slate-600 shadow-sm'
            }`}>
              "Hardworking, quick learner, and focused on clean real-world deployment formats."
            </div>
          </motion.div>

          {/* Card 3: Values & Highlights grid (col-span-12) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className={`col-span-1 md:col-span-12 p-6 sm:p-8 ${
              isDarkMode ? 'bento-card' : 'bento-card-light'
            }`}
          >
            <div className="mb-6">
              <span className={`text-xs font-mono uppercase tracking-widest ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                Operational Philosophy
              </span>
              <h4 className={`text-xl font-extrabold mt-1 ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                My Values & Delivery Standards
              </h4>
            </div>

            {/* 3 Column Grid for Value blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border flex flex-col justify-between ${
                    isDarkMode
                      ? 'bg-slate-900/40 border-slate-850 hover:border-slate-800'
                      : 'bg-white border-slate-150 hover:border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="space-y-3">
                    <div className={`p-2.5 rounded-xl self-start inline-block ${
                      isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-slate-50 border border-slate-150'
                    }`}>
                      {item.icon}
                    </div>
                    <h5 className={`font-bold text-base ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                      {item.title}
                    </h5>
                    <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-slate-200/5 text-[10px] font-mono text-slate-500">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Verified Skill</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Database,
  Layers,
  FileCode,
  Layout,
  Terminal,
  Server,
  Workflow,
  Share2,
  Cpu,
  BookmarkCheck,
  Compass
} from 'lucide-react';

interface SkillsProps {
  isDarkMode: boolean;
}

interface SkillItem {
  name: string;
  level: 'Expert' | 'Intermediate' | 'Basic';
  percentage: number;
  icon: React.ReactNode;
  colorClass: string;
}

export default function Skills({ isDarkMode }: SkillsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'tools'>('all');

  const frontendSkills: SkillItem[] = [
    { name: 'React.js', level: 'Expert', percentage: 90, icon: <Layout className="w-5 h-5 text-blue-400" />, colorClass: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', level: 'Expert', percentage: 88, icon: <FileCode className="w-5 h-5 text-yellow-400" />, colorClass: 'from-yellow-400 to-amber-500' },
    { name: 'Tailwind CSS', level: 'Expert', percentage: 92, icon: <Layers className="w-5 h-5 text-teal-400" />, colorClass: 'from-teal-400 to-emerald-500' },
    { name: 'HTML', level: 'Expert', percentage: 95, icon: <Code2 className="w-5 h-5 text-orange-500" />, colorClass: 'from-orange-500 to-red-500' },
    { name: 'CSS', level: 'Expert', percentage: 92, icon: <Layout className="w-5 h-5 text-blue-500" />, colorClass: 'from-blue-500 to-indigo-500' },
    { name: 'Bootstrap', level: 'Intermediate', percentage: 80, icon: <Layout className="w-5 h-5 text-purple-500" />, colorClass: 'from-purple-550 to-indigo-600' },
  ];

  const backendSkills: SkillItem[] = [
    { name: 'Node.js', level: 'Intermediate', percentage: 82, icon: <Server className="w-5 h-5 text-green-500" />, colorClass: 'from-green-500 to-emerald-600' },
    { name: 'Express.js', level: 'Intermediate', percentage: 85, icon: <Terminal className="w-5 h-5 text-slate-300" />, colorClass: 'from-slate-400 to-zinc-600' },
    { name: 'MongoDB', level: 'Intermediate', percentage: 80, icon: <Database className="w-5 h-5 text-green-600" />, colorClass: 'from-emerald-500 to-teal-600' },
    { name: 'MySQL', level: 'Intermediate', percentage: 85, icon: <Database className="w-5 h-5 text-blue-400" />, colorClass: 'from-blue-400 to-sky-600' },
    { name: 'PHP', level: 'Intermediate', percentage: 75, icon: <Workflow className="w-5 h-5 text-indigo-400" />, colorClass: 'from-indigo-455 to-blue-500' },
  ];

  const toolsSkills: SkillItem[] = [
    { name: 'Git & GitHub', level: 'Intermediate', percentage: 85, icon: <Share2 className="w-5 h-5 text-orange-400" />, colorClass: 'from-orange-550 to-red-650' },
    { name: 'REST API', level: 'Expert', percentage: 90, icon: <Cpu className="w-5 h-5 text-pink-500" />, colorClass: 'from-pink-500 to-purple-500' },
    { name: 'Laravel Basic', level: 'Basic', percentage: 50, icon: <Layers className="w-5 h-5 text-red-500" />, colorClass: 'from-red-500 to-rose-600' },
  ];

  const getFilteredSkills = () => {
    switch (activeTab) {
      case 'frontend':
        return frontendSkills;
      case 'backend':
        return backendSkills;
      case 'tools':
        return toolsSkills;
      default:
        return [...frontendSkills, ...backendSkills, ...toolsSkills];
    }
  };

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'tools', label: 'Tools & APIs' },
  ];

  return (
    <section
      id="skills"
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
              isDarkMode ? 'bg-purple-950/40 text-purple-400 border border-purple-900/40' : 'bg-purple-50 text-purple-650'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>My Skills</span>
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
            Technical Expertise
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`mt-4 text-sm sm:text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}
          >
            A comprehensive overview of full-stack developer skillsets I employ to implement robust systems.
          </motion.p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-2xl mx-auto">
          {categories.map((cat) => (
            <button
               id={`skills-tab-${cat.id}`}
               key={cat.id}
               onClick={() => setActiveTab(cat.id as any)}
               className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider uppercase transition-all duration-350 border cursor-pointer ${
                 activeTab === cat.id
                   ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white border-transparent shadow-[0_4px_20px_-5px_rgba(139,92,246,0.5)]'
                   : isDarkMode
                   ? 'bg-[#050505]/60 text-slate-350 border-slate-800 hover:border-purple-900 hover:bg-slate-900'
                   : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:bg-slate-50 shadow-sm'
               }`}
             >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {getFilteredSkills().map((skill) => (
            <motion.div
              layout
              id={`skill-card-${skill.name.toLowerCase().replace(/\./g, '')}`}
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`p-5 rounded-3xl border transition-all duration-300 group ${
                isDarkMode
                  ? 'bento-card hover:border-purple-500/50'
                  : 'bento-card-light hover:border-purple-500/50 hover:shadow-md'
              }`}
            >
              {/* Card Title & Level */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${
                    isDarkMode ? 'bg-[#050505] border-slate-800/80' : 'bg-white border-slate-150 shadow-sm'
                  }`}>
                    {skill.icon}
                  </div>
                  <h3 className={`font-bold text-base group-hover:text-purple-500 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-slate-850'
                  }`}>
                    {skill.name}
                  </h3>
                </div>

                <span className={isDarkMode ? 'tag' : 'tag-light'}>
                  {skill.level}
                </span>
              </div>

              {/* Progress Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Expertise Level</span>
                  <span className={`font-semibold ${isDarkMode ? 'glow-text' : 'glow-text-light'}`}>{skill.percentage}%</span>
                </div>
                <div className={`h-1.5 w-full rounded-full overflow-hidden ${
                  isDarkMode ? 'bg-slate-900' : 'bg-slate-150'
                }`}>
                  <motion.div
                     initial={{ width: 0 }}
                     whileInView={{ width: `${skill.percentage}%` }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.8, ease: 'easeOut' }}
                     className="h-full rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

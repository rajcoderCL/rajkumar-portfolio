import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Sparkles, Download, FileCheck, CheckCircle2, GraduationCap } from 'lucide-react';

interface ExperienceProps {
  isDarkMode: boolean;
}

export default function Experience({ isDarkMode }: ExperienceProps) {
  const experiences = [
    {
      role: 'Web Developer / Frontend Developer Intern',
      company: 'Bizstreet Media Networks',
      duration: '6 Months',
      location: 'Sector 63, Noida',
      badge: 'Internship',
      details: [
        'Worked on creating pristine, responsive web pages and components using HTML, CSS, JavaScript, and React.js.',
        'Improved existing UI components, diagnosed & fixed frontend bug logs, and optimized client website resources.',
        'Designed intuitive navigation architecture and polished user interface layouts to maximize layout response speeds.'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'UI / UX Design']
    },
    {
      role: 'Industrial Training & Internship',
      company: 'IKIGAI School of AI',
      duration: '18 June - 23 July',
      location: 'India',
      badge: 'Training',
      details: [
        'Engaged in comprehensive developer training focusing on full-stack MERN stack (MongoDB, Express, React, Node.js) architectures.',
        'Designed production-ready database schemas and collaborative API routes alongside developers.',
        'Honed architectural engineering with hands-on labs in Data Structures, Algorithms, and progressive Web Technologies.'
      ],
      tags: ['MERN Stack', 'MongoDB', 'React.js', 'Node.js', 'DSA', 'Web Tech']
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Technology',
      branch: 'Computer Science Engineering',
      institution: 'Babu Banarasi Das University Lucknow',
      specialization: 'Specialization in Computer Science',
      duration: '2021 - 2025'
    },
    {
      degree: 'High School & Intermediate',
      institution: 'Mahatma Gandhi Intermediate College Gorakhpur',
      specialization: 'Specialization in Mathematics',
      duration: '2019 - 2021'
    }
  ];

  const handleDownloadResume = () => {
    alert("Rajkumar Yadav's resume file has been requested! For immediate access/updates, email yadavrajkumar73170@gmail.com.");
  };

  return (
    <section
      id="experience"
      className={`py-20 md:py-24 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#050505] text-slate-100' : 'bg-[#f4f6fa] text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${
              isDarkMode ? 'bg-indigo-950/40 text-indigo-405 border border-indigo-900/40' : 'bg-indigo-50 text-indigo-750'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Timeline</span>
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
            My Experience
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout split: Experience Timeline on left, Resume Section on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Timeline details (Experience) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className={`text-xl font-bold tracking-tight mb-8 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
              Industrial Experience
            </h3>

            <div className="relative pl-6 border-l-2 border-purple-500/20 space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  id={`experience-card-${index}`}
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot Icon */}
                  <div className="absolute -left-[35px] top-1.5 p-1 rounded-full bg-purple-600 border-4 border-slate-950 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300 shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                  </div>

                  {/* Experience Card Frame */}
                  <div className={`p-6 rounded-3xl border transition-all duration-300 ${
                    isDarkMode
                      ? 'bento-card hover:border-purple-500/30'
                      : 'bento-card-light hover:border-purple-500/30'
                  }`}>
                    {/* Card Badging */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={isDarkMode ? 'tag' : 'tag-light'}>
                          {exp.badge}
                        </span>
                        <h4 className={`text-lg font-extrabold inline-block ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                          {exp.role}
                        </h4>
                      </div>
                      
                      <div className={`flex items-center gap-1.5 text-xs font-mono font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Calendar className="w-3.5 h-3.5 text-purple-550" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <div className={`flex items-center gap-1.5 text-sm mb-4 font-semibold ${isDarkMode ? 'text-purple-400' : 'text-purple-650'}`}>
                      <span>{exp.company}</span>
                      <span className="text-slate-400 font-normal">|</span>
                      <div className="flex items-center gap-1 text-xs text-slate-401">
                        <MapPin className="w-3 h-3 text-red-500" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Bullet Accomplishments */}
                    <ul className="space-y-2.5 mb-6">
                      {exp.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex gap-2 text-sm leading-relaxed text-left">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className={isDarkMode ? 'text-slate-350' : 'text-slate-650'}>
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags Deployment */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/10 dark:border-slate-800/30">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className={isDarkMode ? 'tag' : 'tag-light'}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Education Background & Resume Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Education Box */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDarkMode ? 'bento-card' : 'bento-card-light shadow-md shadow-slate-100/30'
            }`}>
              <div className="flex items-center gap-2 mb-6">
                <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-purple-950/40 text-purple-400' : 'bg-purple-50 text-purple-700'}`}>
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className={`text-xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  Education Info
                </h3>
              </div>

              <div className="space-y-6 relative pl-4 border-l-2 border-purple-500/20">
                {education.map((edu, eIdx) => (
                  <div key={eIdx} className="relative">
                    {/* Tiny dot */}
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-purple-500" />
                    
                    <div className="space-y-1">
                      <span className={`text-[10px] font-mono font-bold uppercase ${isDarkMode ? 'text-purple-404' : 'text-purple-700'}`}>
                        {edu.duration}
                      </span>
                      <h4 className={`text-sm font-extrabold ${isDarkMode ? 'text-white font-medium' : 'text-slate-800'}`}>
                        {edu.degree} {edu.branch ? `(${edu.branch})` : ''}
                      </h4>
                      <p className={`text-xs ${isDarkMode ? 'text-slate-350' : 'text-slate-600'}`}>
                        {edu.institution}
                      </p>
                      <p className="text-[11px] font-mono text-slate-401">
                        {edu.specialization}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume CV download block */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDarkMode
                ? 'bento-card'
                : 'bento-card-light shadow-md'
            }`}>
              <div className="text-center space-y-6">
                <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center border ${
                  isDarkMode ? 'bg-slate-900 border-slate-800 text-blue-400 shadow-blue-500/10' : 'bg-white border-blue-100 text-blue-600'
                }`}>
                  <FileCheck className="w-8 h-8 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h3 className={`text-lg font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                    Resume / Curricula Vitae
                  </h3>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    Need an ATS-optimized review document detailing comprehensive parameters? Click below to request.
                  </p>
                </div>

                {/* Resume Downloader Call-To-Action */}
                <button
                  id="resume-download-section-btn"
                  onClick={handleDownloadResume}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-650 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg hover:shadow-purple-500/20 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </button>

                {/* Disclaimer/Note box */}
                <div className={`p-4 rounded-xl text-left border text-[11px] leading-relaxed ${
                  isDarkMode
                    ? 'bg-slate-900/60 border-slate-800/80 text-slate-400'
                    : 'bg-white border-slate-200 text-slate-650'
                }`}>
                  <p className="font-bold mb-1 flex items-center gap-1.5 text-purple-500">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Quick Delivery Notice:</span>
                  </p>
                  <span>
                    My resume is immediately available on request. If you wish to proceed, write directly to <strong className="text-gray-900 dark:text-gray-200">yadavrajkumar73170@gmail.com</strong>.
                  </span>
                </div>

                {/* Quick Info Grid inside Resume Block */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-201/10 dark:border-slate-800/20">
                  <div className="text-left">
                    <div className="text-[9px] uppercase font-bold text-slate-450">Current Status</div>
                    <div className="text-xs font-semibold text-emerald-500">Actively Applying</div>
                  </div>
                  <div className="text-left">
                    <div className="text-[9px] uppercase font-bold text-slate-450">Location Preference</div>
                    <div className="text-xs font-semibold text-blue-500">Remote / India</div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

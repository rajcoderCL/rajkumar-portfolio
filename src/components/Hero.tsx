import { motion } from 'motion/react';
import { Terminal, Download, FileCode2, ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';

interface HeroProps {
  isDarkMode: boolean;
}

export default function Hero({ isDarkMode }: HeroProps) {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 85;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  const handleDownloadResume = () => {
    alert("Rajkumar Yadav's Resume: Professional Resume is generated and ready! For a customized copy, please contact me directly at yadavrajkumar73170@gmail.com.");
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-24 md:pt-28 overflow-hidden transition-colors duration-300 ${
        isDarkMode
          ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950'
          : 'bg-gradient-to-b from-blue-50/50 via-white to-slate-50'
      }`}
    >
      {/* Background Decorative Gradients/Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-80 h-80 md:w-[450px] md:h-[450px] rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[90px] md:blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wide border self-start backdrop-blur-sm shadow-sm"
              style={{
                borderColor: isDarkMode ? '#1e293b' : '#e2e8f0',
                backgroundColor: isDarkMode ? '#0f172a/70' : '#f8fafc',
                color: isDarkMode ? '#38bdf8' : '#2563eb'
              }}
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Available for Freelance & Full-time Roles</span>
            </motion.div>

            <div className="space-y-3">
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`text-base md:text-lg font-medium tracking-wide ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`}
              >
                Hi there, I am
              </motion.h4>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Rajkumar Yadav
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent"
              >
                MERN Stack / Frontend Developer
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`text-base sm:text-lg leading-relaxed max-w-xl ${
                isDarkMode ? 'text-slate-350' : 'text-slate-650'
              }`}
            >
              I design and build lightweight, responsive, and highly interactive user-friendly web applications using the <span className="font-semibold text-blue-500">MERN Stack</span> (MongoDB, Express.js, React, Node.js) and modern frontend tooling.
            </motion.p>

            {/* Call To Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                id="hero-view-projects"
                onClick={() => handleScrollTo('projects')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium shadow-lg hover:shadow-blue-500/20 flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-250 cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-contact-me"
                onClick={() => handleScrollTo('contact')}
                className={`px-6 py-3.5 rounded-xl font-medium border flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-250 cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-800 bg-slate-900/60 text-slate-100 hover:bg-slate-850 hover:border-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Contact Me</span>
              </button>

              <button
                id="hero-download-resume"
                onClick={handleDownloadResume}
                className={`px-6 py-3.5 rounded-xl font-medium border flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-250 cursor-pointer ${
                  isDarkMode
                    ? 'border-blue-900/40 bg-blue-950/20 text-blue-400 hover:bg-blue-950/40 hover:border-blue-800'
                    : 'border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Quick Tech Badges or Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex items-center gap-6 pt-4 border-t border-slate-200/20 dark:border-slate-800/40"
            >
              <span className={`text-xs font-semibold uppercase tracking-wider ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Find me on:
              </span>
              <div className="flex gap-4">
                <a
                  id="hero-social-github"
                  href="https://github.com/rajcoderCL"
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2 rounded-lg transition-colors border ${
                    isDarkMode
                      ? 'border-slate-800 hover:bg-slate-900 hover:text-white text-slate-400'
                      : 'border-slate-200 hover:bg-slate-100 hover:text-slate-900 text-slate-600'
                  }`}
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  id="hero-social-linkedin"
                  href="https://www.linkedin.com/in/rajkumar-yadav-353ab8293"
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2 rounded-lg transition-colors border ${
                    isDarkMode
                      ? 'border-slate-800 hover:bg-slate-900 hover:text-white text-slate-400'
                      : 'border-slate-200 hover:bg-slate-100 hover:text-slate-900 text-slate-600'
                  }`}
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  id="hero-social-email"
                  href="mailto:yadavrajkumar73170@gmail.com"
                  className={`p-2 rounded-lg transition-colors border ${
                    isDarkMode
                      ? 'border-slate-800 hover:bg-slate-900 hover:text-white text-slate-400'
                      : 'border-slate-200 hover:bg-slate-100 hover:text-slate-900 text-slate-600'
                  }`}
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Visual IDE Column */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={`w-full max-w-md h-[420px] overflow-hidden shadow-2xl relative border ${
                isDarkMode ? 'bento-card border-slate-850' : 'bento-card-light border-slate-200 shadow-lg'
              }`}
            >
              {/* IDE Header */}
              <div className={`px-4 py-3 flex items-center justify-between border-b ${
                isDarkMode ? 'bg-[#050505]/95 border-slate-850' : 'bg-slate-100/90 border-slate-200'
              }`}>
                <div className="flex gap-1.5 animate-pulse">
                  <span className="w-3 h-3 rounded-full bg-red-500 block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500 block" />
                  <span className="w-3 h-3 rounded-full bg-green-500 block" />
                </div>
                <div className="flex items-center gap-1.5">
                  <FileCode2 className={`w-3.5 h-3.5 ${isDarkMode ? 'text-purple-400' : 'text-purple-650'}`} />
                  <span className={`text-xs font-mono select-none ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>
                    DeveloperProfile.tsx
                  </span>
                </div>
                <div className="w-10"></div>
              </div>
 
              {/* IDE Content */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-auto h-full bg-[#050505]">
                <div className="text-slate-450 select-none text-[10px]">// 1. The Core Stack Config</div>
                <div>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-400">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-slate-350">name:</span>{' '}
                  <span className="text-yellow-250">"Rajkumar Yadav"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-350">role:</span>{' '}
                  <span className="text-yellow-250">"Full-Stack Web Dev"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-350">location:</span>{' '}
                  <span className="text-yellow-250">"India"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-350">primarySkills:</span> [
                </div>
                <div className="pl-8 text-purple-300">
                  "MongoDB", "Express", "React", "Node"
                </div>
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-slate-350">otherSkills:</span> [
                </div>
                <div className="pl-8 text-purple-300">
                  "PHP", "Laravel", "MySQL", "Tailwind"
                </div>
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-slate-350">motto:</span>{' '}
                  <span className="text-yellow-250">"Clean code & fast UI"</span>
                </div>
                <div>&#125;;</div>
 
                <div className="mt-4 text-slate-450 select-none text-[10px]">// 2. Dynamic Feature Loading</div>
                <div>
                  <span className="text-purple-400">function</span>{' '}
                  <span className="text-cyan-400">buildFuture</span>() &#123;
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">return</span> developer.primarySkills
                </div>
                <div className="pl-8">
                  .map(skill =&gt; <span className="text-emerald-400">`Let's master {'${'}skill{'}'}`</span>);
                </div>
                <div>&#125;</div>
 
                {/* Simulated Floating Badge inside IDE */}
                <div className="absolute bottom-16 right-4 p-3 rounded-xl bg-purple-950/90 border border-purple-800/40 text-purple-200 flex items-center gap-2 shadow-lg backdrop-blur-md">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-mono leading-none">build: success</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

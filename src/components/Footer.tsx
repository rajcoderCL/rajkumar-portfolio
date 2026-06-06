import React from 'react';
import { Mail, Github, Linkedin, ArrowUp, Code } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/rajcoderCL', icon: <Github className="w-5 h-5" /> },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: <Linkedin className="w-5 h-5" /> },
    { name: 'Email', href: 'mailto:yadavrajkumar73170@gmail.com', icon: <Mail className="w-5 h-5" /> },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleQuickLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.slice(1);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer
      id="main-footer"
      className={`relative pt-12 pb-8 border-t transition-colors duration-300 ${
        isDarkMode
          ? 'bg-slate-950 border-slate-900 text-slate-400'
          : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-200/10 dark:border-slate-800/20">
          
          {/* Brand/Logo block */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/15">
                <Code className="w-4 h-4" />
              </div>
              <span className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Rajkumar Yadav
              </span>
            </div>
            <p className="text-xs max-w-xs leading-relaxed">
              MERN Stack Developer specializing in responsive interfaces & cloud persistent web products.
            </p>
          </div>

          {/* Quick Directory link rows */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                id={`footer-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => handleQuickLinkClick(e, link.href)}
                className={`text-xs sm:text-sm font-medium transition-colors hover:text-blue-500`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Connected Social channels */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                id={`footer-social-${social.name.toLowerCase()}`}
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl border transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-850 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 shadow-sm'
                }`}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

        {/* Legal copyrights & Back-To-Top trigger */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-[11px] sm:text-xs">
            &copy; 2026 Rajkumar Yadav. All rights reserved. Built with React & Tailwind.
          </p>

          <button
            id="footer-back-to-top"
            onClick={handleScrollToTop}
            className={`group p-2.5 rounded-xl border transition-all flex items-center gap-2 cursor-pointer text-xs font-semibold ${
              isDarkMode
                ? 'border-slate-850 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-500 hover:text-slate-950 hover:bg-slate-100 shadow-sm'
            }`}
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Code } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDarkMode, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link detection during scrolling
      const scrollPosition = window.scrollY + 150;
      for (const link of navLinks) {
        const id = link.href.slice(1);
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.slice(1);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? isDarkMode
            ? 'bg-slate-950/85 md:backdrop-blur-md border-b border-slate-850 shadow-lg'
            : 'bg-white/85 md:backdrop-blur-md border-b border-slate-200 shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <a
              id="nav-logo"
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className={`flex items-center gap-2 font-bold text-xl tracking-tight transition-colors duration-300 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              <div className="p-1.5 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/20">
                <Code className="w-5 h-5" />
              </div>
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Rajkumar.dev
              </span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-3">
            {navLinks.map((link) => (
              <a
                id={`desktop-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeSection === link.href.slice(1)
                    ? isDarkMode
                      ? 'text-blue-400 bg-slate-900/50 border border-slate-800'
                      : 'text-blue-600 bg-blue-50'
                    : isDarkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-desktop"
              onClick={toggleTheme}
              className={`ml-4 p-2.5 rounded-lg transition-all duration-300 border ${
                isDarkMode
                  ? 'border-slate-800 bg-slate-900 text-yellow-400 hover:bg-slate-850 hover:text-yellow-300'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
              }`}
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            {/* Theme Toggle for Mobile */}
            <button
              id="theme-toggle-mobile"
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 border ${
                isDarkMode
                  ? 'border-slate-850 bg-slate-900 text-yellow-400 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isDarkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Hamburger Button */}
            <button
              id="mobile-menu-hamburger"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDarkMode
                  ? 'text-slate-300 hover:text-white hover:bg-slate-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-drawer"
        className={`md:hidden fixed inset-x-0 top-16 z-40 transition-all duration-300 overflow-hidden ${
          isOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`px-4 pt-2 pb-6 space-y-1 shadow-xl border-b ${
            isDarkMode
              ? 'bg-slate-950 border-slate-900 text-slate-200'
              : 'bg-white border-slate-100 text-slate-800'
          }`}
        >
          {navLinks.map((link) => (
            <a
              id={`mobile-link-${link.name.toLowerCase()}`}
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                activeSection === link.href.slice(1)
                  ? isDarkMode
                    ? 'text-blue-400 bg-slate-900/80 border border-slate-800'
                    : 'text-blue-600 bg-blue-50/80 border border-blue-100'
                  : isDarkMode
                  ? 'text-slate-300 hover:text-white hover:bg-slate-900/50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

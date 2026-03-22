import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Intersection Observer for active section
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-nav h-16 shadow-2xl shadow-black/20' : 'h-20 bg-transparent'
    }`}>
      <div className="container mx-auto h-full px-6 flex items-center justify-between relative text-zinc-100">
        {/* Logo */}
        <a href="#" className="text-xl font-bold tracking-tighter shrink-0 group">
          SHASHWAT<span className="text-accent group-hover:text-purple-400 transition-colors duration-300">.</span>
        </a>

        {/* Desktop Links - Center */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a 
                key={link.name} 
                href={link.href}
                className={`relative text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {link.name}
                {/* Active underline indicator */}
                <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-accent rounded-full transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0'
                }`} />
              </a>
            );
          })}
        </div>

        {/* Connect Button */}
        <div className="hidden md:block">
          <a 
            href="#contact" 
            className="px-6 py-2 bg-white text-black text-xs font-bold rounded-full hover:bg-accent hover:text-white transition-all duration-300 uppercase tracking-tight hover:shadow-lg hover:shadow-accent/20"
          >
            Connect
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white shrink-0"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-zinc-950/95 backdrop-blur-2xl border-t border-white/5 py-8 px-6 shadow-2xl">
          <div className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-6 py-4 bg-white text-black text-center font-bold rounded-full uppercase text-sm hover:bg-accent hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Connect
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavigationBar;

import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand */}
        <div className="text-center md:text-left">
          <a href="#" className="text-lg font-bold tracking-tighter">
            SHASHWAT<span className="text-accent">.</span>
          </a>
          <p className="text-zinc-600 text-sm mt-1">
            © {currentYear} All rights reserved.
          </p>
        </div>

        {/* Center: Built with */}
        <p className="text-zinc-600 text-sm flex items-center gap-1.5">
          Built with <Heart size={14} className="text-red-500 animate-pulse" /> using React & Tailwind
        </p>

        {/* Right: Social */}
        <div className="flex items-center gap-4">
          {[
            { href: "https://github.com/Shashwat-Vijayvergiya", icon: <Github size={18} /> },
            { href: "https://www.linkedin.com/in/shashwat-vijayvergiya/", icon: <Linkedin size={18} /> },
            { href: "mailto:shashwatvijay331@gmail.com", icon: <Mail size={18} /> }
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              target={social.href.startsWith('mailto') ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-accent/30 hover:bg-accent/10 transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

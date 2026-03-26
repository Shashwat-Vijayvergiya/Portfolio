import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const imageY = useTransform(scrollYProgress, [0, 0.5], ["0%", "10%"]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5], [0, 5]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center px-6 pt-20 relative overflow-hidden">
      {/* Floating Ambient Shapes */}
      <motion.div style={{ scale: bgScale }} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/8 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px]" />
      </motion.div>

      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <h1 className="text-[12vw] font-black whitespace-nowrap uppercase tracking-tighter">
          DEVELOPER
        </h1>
      </div>

      {/* Two-Column Layout */}
      <div className="container mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center z-10">
        {/* Left — Text Content */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-bold uppercase tracking-widest animate-pulse-glow">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-4"
            >
              <span className="gradient-text">Shashwat</span>
              <br />
              <span className="text-zinc-500">Vijayvergiya</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-zinc-400 mb-3 font-medium"
            >
              Full-Stack Developer & ML Enthusiast
            </motion.p>

            <motion.p 
              variants={itemVariants}
              className="max-w-lg text-base text-zinc-500 mb-8 leading-relaxed"
            >
              Computer Science undergraduate at LPU building scalable web applications and intelligent systems. 
              Specializing in the <span className="text-zinc-300">MERN stack</span>, 
              <span className="text-zinc-300"> Machine Learning</span>, and 
              <span className="text-zinc-300"> NLP</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4"
            >
              <a 
                href="https://drive.google.com/file/d/1JMp_KEWTciZMHgUhywPyhrkKGe-qezgQ/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group px-8 py-3.5 bg-accent text-white rounded-full font-semibold hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 flex items-center gap-2"
              >
                <Download size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                View CV
              </a>

              <div className="flex items-center gap-3">
                {[
                  { href: "https://github.com/Shashwat-Vijayvergiya", icon: <Github size={20} />, label: "GitHub" },
                  { href: "https://www.linkedin.com/in/shashwat-vijayvergiya/", icon: <Linkedin size={20} />, label: "LinkedIn" },
                  { href: "mailto:shashwatvijay331@gmail.com", icon: <Mail size={20} />, label: "Email" }
                ].map((social) => (
                  <a 
                    key={social.label}
                    href={social.href} 
                    target={social.href.startsWith('mailto') ? undefined : "_blank"} 
                    rel="noopener noreferrer" 
                    className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-accent/50 hover:bg-accent/10 transition-all duration-300"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right — Profile Photo */}
        <motion.div
          style={{ y: imageY, rotate: imageRotate }}
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative group">
            {/* Animated Gradient Ring */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-accent via-purple-500 to-cyan-400 opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500 animate-pulse-glow" />
            
            {/* Decorative Ring */}
            <div className="absolute -inset-3 rounded-full border-2 border-dashed border-accent/20 animate-[spin_20s_linear_infinite]" />
            
            {/* Orbit Dots */}
            <div className="absolute -inset-6 animate-[spin_15s_linear_infinite]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rounded-full" />
            </div>
            <div className="absolute -inset-6 animate-[spin_20s_linear_infinite_reverse]">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-purple-400 rounded-full" />
            </div>
            
            {/* Photo Container */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-zinc-800 shadow-2xl shadow-accent/10 group-hover:border-accent/30 transition-all duration-500">
              <img 
                src="/images/profile.jpg" 
                alt="Shashwat Vijayvergiya"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
            </div>

            {/* Floating Status Badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-zinc-900 border border-accent/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-accent shadow-lg whitespace-nowrap">
              B.Tech CSE • LPU
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

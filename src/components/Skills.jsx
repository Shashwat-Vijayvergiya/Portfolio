import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Code2, Terminal, Database, Github, GitBranch, Layout, Cpu, Coffee,
  SearchCode, FileCode, BarChart3, Network, Braces, Binary, Layers
} from 'lucide-react';

const Skills = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const labelX = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const allSkills = [
    { name: 'C', icon: <span className="font-bold text-2xl">C</span>, isText: true, color: '#60a5fa' },
    { name: 'C++', icon: <span className="font-bold text-2xl">C++</span>, isText: true, color: '#60a5fa' },
    { name: 'Java', icon: <Coffee size={36} />, color: '#ef4444' },
    { name: 'Python', icon: <Cpu size={36} />, color: '#eab308' },
    { name: 'JavaScript', icon: <span className="font-bold text-xl font-mono">JS</span>, isText: true, color: '#f59e0b' },
    { name: 'React.js', icon: <Code2 size={36} />, color: '#60a5fa' },
    { name: 'Node.js', icon: <Terminal size={36} />, color: '#22c55e' },
    { name: 'Express.js', icon: <span className="font-bold text-xl italic font-mono">ex</span>, isText: true, color: '#a1a1aa' },
    { name: 'HTML5', icon: <Layout size={36} />, color: '#f97316' },
    { name: 'CSS3', icon: <span className="font-bold text-xl font-mono">CSS</span>, isText: true, color: '#3b82f6' },
    { name: 'MongoDB', icon: <Database size={36} />, color: '#16a34a' },
    { name: 'NumPy', icon: <Binary size={36} />, color: '#3b82f6' },
    { name: 'Pandas', icon: <BarChart3 size={36} />, color: '#d4d4d8' },
    { name: 'Matplotlib', icon: <BarChart3 size={36} />, color: '#4ade80' },
    { name: 'Scikit-Learn', icon: <Network size={36} />, color: '#fb923c' },
    { name: 'NLTK', icon: <SearchCode size={36} />, color: '#3b82f6' },
    { name: 'Git', icon: <GitBranch size={36} />, color: '#ea580c' },
    { name: 'GitHub', icon: <Github size={36} />, color: '#ffffff' },
    { name: 'Jupyter', icon: <FileCode size={36} />, color: '#f97316' },
    { name: 'VS Code', icon: <Terminal size={36} />, color: '#3b82f6' },
    { name: 'DSA', icon: <Braces size={36} />, color: '#a855f7' },
    { name: 'REST APIs', icon: <Layers size={36} />, color: '#06b6d4' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.03 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.6, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={sectionRef} className="py-28 px-6 container mx-auto relative overflow-hidden">
      {/* Sliding Background Label */}
      <motion.div 
        style={{ x: labelX }}
        className="absolute top-20 left-0 right-0 text-[8vw] font-black uppercase tracking-tighter text-white/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        SKILLS • SKILLS • SKILLS • SKILLS
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 relative z-10"
      >
        <h2 className="text-4xl font-bold mb-4 uppercase tracking-tighter">
          TECHNICAL <span className="gradient-text">Skills</span>
        </h2>
        <p className="text-zinc-500 max-w-xl text-lg">
          A comprehensive view of my proficiencies across languages, frameworks, and specialized AI libraries.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="flex flex-wrap gap-5 justify-start pb-4 relative z-10"
      >
        {allSkills.map((skill, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.08, transition: { duration: 0.2, ease: "easeOut" } }}
            className="w-24 h-24 sm:w-28 sm:h-28 bg-zinc-900 border border-white/5 rounded-2xl flex flex-col items-center justify-center group hover:border-white/20 transition-all duration-300 relative cursor-default"
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 30px ${skill.color}20, 0 0 60px ${skill.color}10`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div className="transform group-hover:scale-110 transition-transform duration-300 text-zinc-400 group-hover:text-white flex items-center justify-center">
              {skill.icon}
            </div>

            {/* Tooltip — positioned above */}
            <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none uppercase tracking-wider z-50 font-bold border border-white/10 whitespace-nowrap shadow-xl">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;

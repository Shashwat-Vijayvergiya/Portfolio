import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

const Projects = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const labelX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const projects = [
    {
      title: 'Policy Summarization System',
      desc: 'Developed an advanced hierarchical extractive summarization system using DeBERTa-v3 to process long policy documents efficiently.',
      tech: ['Python', 'PyTorch', 'Transformers', 'NLP'],
      github: 'https://github.com/Shashwat-Vijayvergiya/Policy-Summarization',
      highlights: [
        'Designed multi-level attention (sentence, paragraph, section)',
        'Integrated claim–evidence classification',
        'Used 11 custom engineered features for better accuracy',
        'Built evaluation pipeline with ROUGE & BERTScore',
        'Worked with large-scale dataset (19K+ documents)'
      ],
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=1000',
      accent: '#a855f7'
    },
    {
      title: 'Blogging Web Application',
      desc: 'Built a full-stack blogging platform enabling users to create, edit, and manage blog content with authentication and dynamic UI.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      github: 'https://github.com/Shashwat-Vijayvergiya/My_Blog',
      highlights: [
        'Implemented JWT-based authentication',
        'Designed RESTful APIs',
        'Built responsive UI with React Hooks',
        'Integrated MongoDB for efficient CRUD operations'
      ],
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000',
      accent: '#3b82f6'
    },
  ];

  return (
    <section ref={sectionRef} className="py-28 px-6 container mx-auto relative overflow-hidden">
      {/* Sliding Background Label */}
      <motion.div 
        style={{ x: labelX }}
        className="absolute top-20 left-0 right-0 text-[8vw] font-black uppercase tracking-tighter text-white/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        PROJECTS • PROJECTS • PROJECTS
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 relative z-10"
      >
        <div>
          <h2 className="text-4xl font-bold mb-4 tracking-tight">
            FEATURED <span className="gradient-text">PROJECTS.</span>
          </h2>
          <p className="text-zinc-500 max-w-xl text-lg">
            Showcasing techniques from software development and artificial intelligence.
          </p>
        </div>
        <div className="text-accent font-bold tracking-tighter text-2xl opacity-20 hidden md:block">
          02 / 04
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 60, rotateY: index % 2 === 0 ? -5 : 5 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="gradient-border group overflow-hidden"
            style={{ perspective: "1000px" }}
          >
            {/* Image Container with parallax zoom */}
            <div className="aspect-video overflow-hidden relative rounded-t-[1.5rem]">
              <motion.img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors border border-white/10"
                >
                  <Github size={24} />
                </a>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-wider border"
                    style={{ 
                      borderColor: `${project.accent}40`,
                      color: project.accent,
                      backgroundColor: `${project.accent}10`
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-zinc-400 mb-8 leading-relaxed text-lg">
                {project.desc}
              </p>
              
              <div className="space-y-3 mb-8">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-zinc-500">
                    <Sparkles size={14} className="text-accent mt-1 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
              
              <a 
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-accent transition-colors group/link"
              >
                View Repository 
                <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

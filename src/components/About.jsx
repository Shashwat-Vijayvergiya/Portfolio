import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Brain, Code, Cpu, Layers } from 'lucide-react';

const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Horizontal slide for section label
  const labelX = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const focusAreas = [
    { 
      title: 'Data Structures & Algorithms', 
      desc: 'Improving problem-solving on LeetCode and GeeksforGeeks.', 
      icon: <Code className="text-blue-500" />
    },
    { 
      title: 'Machine Learning', 
      desc: 'Building and optimizing models for real-world applications.', 
      icon: <Brain className="text-purple-500" />
    },
    { 
      title: 'Natural Language Processing', 
      desc: 'Exploring transformers and text summarization architectures.', 
      icon: <Cpu className="text-green-500" />
    },
    { 
      title: 'MERN Stack Development', 
      desc: 'Developing scalable applications with modern UI/UX.', 
      icon: <Layers className="text-yellow-500" />
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: 15 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={sectionRef} className="py-28 px-6 container mx-auto relative overflow-hidden">
      {/* Sliding Background Label */}
      <motion.div 
        style={{ x: labelX }}
        className="absolute top-16 left-0 right-0 text-[8vw] font-black uppercase tracking-tighter text-white/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        ABOUT ME • ABOUT ME • ABOUT ME
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-start relative z-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-4xl font-bold mb-8 tracking-tight">
            ABOUT <span className="gradient-text">ME.</span>
          </h2>
          <div className="space-y-6 text-zinc-400 text-lg leading-relaxed border-l-2 border-accent/20 pl-6">
            <p>
              I am a <span className="text-white font-medium">Computer Science undergraduate</span> at 
              Lovely Professional University with a strong passion for building scalable web applications 
              and intelligent systems.
            </p>
            <p>
              I specialize in full-stack development using the <span className="text-white font-medium">MERN stack</span> 
              and have a deep interest in <span className="text-white font-medium">Machine Learning</span> and 
              <span className="text-white font-medium"> Natural Language Processing</span>.
            </p>
            <p>
              I enjoy solving complex problems, designing efficient systems, and 
              transforming ideas into real-world applications.
            </p>
          </div>
        </motion.div>

        {/* Right Column — Focus Cards */}
        <div>
          <motion.h3 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold mb-8 text-zinc-400 flex items-center gap-2 uppercase tracking-widest"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Current Focus
          </motion.h3>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {focusAreas.map((area, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                className="glass-card p-6 rounded-2xl group cursor-default"
              >
                <div className="mb-4 bg-zinc-800/50 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-zinc-800 group-hover:scale-110 transition-all duration-300">
                  {area.icon}
                </div>
                <h4 className="font-bold mb-2 text-white group-hover:text-accent transition-colors">{area.title}</h4>
                <p className="text-sm text-zinc-500">{area.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

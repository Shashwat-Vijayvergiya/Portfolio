import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Cloud, Brain, Laptop, Terminal, Code2 } from 'lucide-react';

const Certifications = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const labelX = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  const certifications = [
    {
      title: 'Elite NPTEL Online Certification - Cloud Computing',
      issuer: 'NPTEL (IIT Kharagpur)',
      icon: <Cloud className="text-blue-400" />,
      link: 'https://drive.google.com/file/d/1Bab95opKM9byKm7Vuvz8DMcQJWyMLIFY/view?usp=sharing'
    },
    {
      title: '6-Week Live Internship in Frontend Development with React JS',
      issuer: 'Techvanto Academy',
      icon: <Laptop className="text-orange-400" />,
      link: 'https://drive.google.com/file/d/1wnJciFD7X93VNwR63Tu5yK_3xSfJ7ird/view?usp=sharing'
    },
    {
      title: 'GEN AI NASSCOM Course',
      issuer: 'SFJ & NASSCOM',
      icon: <Brain className="text-purple-400" />,
      link: 'https://drive.google.com/file/d/1znqbX-t6zOKgRv0nUJbYkN2qhLhN5I5B/view?usp=sharing'
    },
    {
      title: 'Mastering in C: Basic to Beyond',
      issuer: 'CSE Pathshala',
      icon: <Terminal className="text-zinc-400" />,
      link: 'https://drive.google.com/file/d/1-yz-GvfBImgxXdrd7tjy00IeHFed9cIm/view?usp=sharing'
    },
    {
      title: '30+ Hours Live Python Industrial Training',
      issuer: 'Code Sprint',
      icon: <Code2 className="text-yellow-400" />,
      link: 'https://drive.google.com/file/d/1fErHaJsWS0URsWTs-A8JE2Iv_akV-r9F/view?usp=sharing'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={sectionRef} className="py-28 px-6 bg-zinc-900/10 relative overflow-hidden">
      {/* Sliding Background Label */}
      <motion.div 
        style={{ x: labelX }}
        className="absolute top-20 left-0 right-0 text-[6vw] font-black uppercase tracking-tighter text-white/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        CERTIFICATIONS • CERTIFICATIONS • CERTIFICATIONS
      </motion.div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
        >
          <div>
            <h2 className="text-4xl font-bold mb-4 tracking-tight">
              PROFESSIONAL <span className="gradient-text">CERTIFICATIONS.</span>
            </h2>
            <p className="text-zinc-500 max-w-xl">
              Validated expertise through industry-recognized programs and platforms.
            </p>
          </div>
          <div className="text-accent font-bold tracking-tighter text-2xl opacity-20 hidden md:block">
            03 / 04
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
              className="glass-card p-8 rounded-3xl flex flex-col items-center text-center group relative overflow-hidden"
            >
              {/* Shine sweep effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </div>

              <div className="mb-6 p-4 bg-zinc-800/50 rounded-2xl group-hover:bg-zinc-700/50 group-hover:scale-110 transition-all duration-300 relative z-10">
                {cert.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 relative z-10 group-hover:text-accent transition-colors">{cert.title}</h3>
              <p className="text-zinc-500 mb-6 text-sm uppercase tracking-widest font-bold relative z-10">
                {cert.issuer}
              </p>
              <a 
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-auto items-center gap-2 text-xs font-bold text-accent hover:text-white transition-colors uppercase tracking-tight relative z-10"
              >
                <Award size={14} /> View Certificate
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;

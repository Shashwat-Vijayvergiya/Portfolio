import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowRight, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [status, setStatus] = useState('');

  const contactCards = [
    {
      label: 'EMAIL',
      value: 'shashwatvijay331@gmail.com',
      icon: <Mail size={20} />,
      link: 'mailto:shashwatvijay331@gmail.com'
    },
    {
      label: 'LINKEDIN',
      value: 'LinkedIn Profile',
      icon: <Linkedin size={20} />,
      link: 'https://www.linkedin.com/in/shashwat-vijayvergiya/'
    },
    {
      label: 'GITHUB',
      value: 'GitHub Repository',
      icon: <Github size={20} />,
      link: 'https://github.com/Shashwat-Vijayvergiya'
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    const WEB3FORMS_ACCESS_KEY = "d2f2e0fb-4a2f-4c6c-9558-3a540118ebab";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: e.target.name.value,
          email: e.target.email.value,
          message: e.target.message.value,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        e.target.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-28 px-6 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Let's build <br />
          <span className="gradient-text">something great</span>
          <span className="text-green-500">.</span>
        </h2>
        <p className="text-zinc-500 text-lg max-w-2xl leading-relaxed">
          Open for collaborations, new opportunities, and discussing creative solutions to complex problems.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left: Contact Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {contactCards.map((card, index) => (
            <motion.a
              key={index}
              variants={itemVariants}
              whileHover={{ x: 8, transition: { duration: 0.2 } }}
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-6 bg-zinc-900 border border-white/5 rounded-3xl group hover:bg-zinc-800/80 hover:border-accent/20 transition-all duration-300"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400 group-hover:text-accent group-hover:bg-accent/10 transition-all duration-300">
                  {card.icon}
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold block mb-1">
                    {card.label}
                  </span>
                  <span className="text-white font-medium">
                    {card.value}
                  </span>
                </div>
              </div>
              <ArrowRight size={20} className="text-zinc-700 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="gradient-border !rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -mr-32 -mt-32 rounded-full" />

          <form className="relative z-10 space-y-8" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold ml-1">NAME</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full bg-zinc-800/50 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-zinc-700 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold ml-1">EMAIL</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full bg-zinc-800/50 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-zinc-700 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold ml-1">MESSAGE</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="How can I help you?"
                className="w-full bg-zinc-800/50 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-zinc-700 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-white text-black font-bold py-5 rounded-2xl hover:bg-accent hover:text-white hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 flex items-center justify-center gap-2 group/btn disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
              {status !== 'submitting' && <Send size={18} className="transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />}
            </button>

            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-500 bg-green-500/10 p-4 rounded-xl text-sm font-medium mt-4 border border-green-500/20">
                <CheckCircle2 size={18} />
                Message sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-4 rounded-xl text-sm font-medium mt-4 border border-red-500/20">
                <AlertCircle size={18} />
                Failed to send message. Please try again or email directly.
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

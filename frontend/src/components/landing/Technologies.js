import React from 'react';
import { motion } from 'framer-motion';

const techStack = [
  { name: 'React', icon: '⚛️', color: 'from-blue-500/10 to-cyan-500/10', border: 'border-blue-500/20' },
  { name: 'Next.js', icon: '▲', color: 'from-white/5 to-white/10', border: 'border-white/10' },
  { name: 'TypeScript', icon: 'TS', color: 'from-blue-600/10 to-blue-400/10', border: 'border-blue-500/20' },
  { name: 'Node.js', icon: '🟢', color: 'from-green-500/10 to-emerald-500/10', border: 'border-green-500/20' },
  { name: 'Python', icon: '🐍', color: 'from-yellow-500/10 to-blue-500/10', border: 'border-yellow-500/20' },
  { name: 'FastAPI', icon: '⚡', color: 'from-teal-500/10 to-green-500/10', border: 'border-teal-500/20' },
  { name: 'MongoDB', icon: '🍃', color: 'from-green-600/10 to-green-400/10', border: 'border-green-500/20' },
  { name: 'PostgreSQL', icon: '🐘', color: 'from-blue-700/10 to-blue-400/10', border: 'border-blue-600/20' },
  { name: 'Docker', icon: '🐳', color: 'from-blue-500/10 to-sky-500/10', border: 'border-blue-400/20' },
  { name: 'TailwindCSS', icon: '🌊', color: 'from-cyan-500/10 to-teal-500/10', border: 'border-cyan-500/20' },
  { name: 'React Native', icon: '📱', color: 'from-blue-400/10 to-indigo-400/10', border: 'border-blue-400/20' },
  { name: 'Git', icon: '🔀', color: 'from-orange-500/10 to-red-500/10', border: 'border-orange-500/20' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function Technologies() {
  return (
    <section className="py-20 bg-[#0d1526] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">Stack técnico</span>
          <h2 className="section-title mt-2 text-white">
            Tecnologías que <span className="gradient-text">domino</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-sm">
            Herramientas y frameworks con los que construyo soluciones robustas y escalables.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"
        >
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={item}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`group flex flex-col items-center gap-2 p-4 rounded-2xl bg-gradient-to-br ${tech.color} border ${tech.border} backdrop-blur-sm cursor-default transition-all duration-300 hover:border-cyan-400/40`}
            >
              <span className="text-2xl">{tech.icon}</span>
              <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors text-center">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

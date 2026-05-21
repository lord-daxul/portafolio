import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 hero-glow" />

      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 dark-mode-glow rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500/5 dark-mode-glow rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <div className="space-y-6">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 accent-dot animate-pulse" />
              <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 accent-text uppercase">
                Desarrollador Full-Stack
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight text-white"
            >
              Hola, Soy{' '}
              <span className="gradient-text">Raúl David</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-base sm:text-lg text-white/60 leading-relaxed max-w-lg"
            >
              Transformo ideas en soluciones digitales funcionales y atractivas. Combino lógica,
              diseño y creatividad para crear aplicaciones web y móviles que realmente marcan la
              diferencia.
            </motion.p>

            <motion.blockquote
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="border-l-2 border-cyan-400 accent-border pl-4 text-white/50 italic text-sm"
            >
              "Siempre aprendiendo, siempre construyendo."
            </motion.blockquote>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-row items-center gap-3"
            >
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{ width: 'fit-content' }}
                className="btn-primary"
              >
                Portafolio <ArrowRight size={16} />
              </a>
              <a href="/cv.pdf" download style={{ width: 'fit-content' }} className="btn-outline">
                <Download size={16} /> Descargar CV
              </a>
            </motion.div>

            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex items-center gap-4 pt-2"
            >
              {[
                { icon: Github, href: 'https://github.com', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all duration-200"
                >
                  <Icon size={20} />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 blur-2xl scale-105" />
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[28rem] rounded-3xl overflow-hidden border border-white/10 glow-cyan">
                <img
                  src="/foto.webp"
                  alt="Raúl David - Full-Stack Developer"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.classList.add('fallback-avatar');
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020]/60 via-transparent to-transparent" />
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 bg-[#0f172a] border border-white/10 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-medium text-white/80">Disponible para proyectos</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -right-4 bg-[#0f172a] border border-cyan-400/20 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-sm"
              >
                <div className="text-xs text-white/60">Proyectos completados</div>
                <div className="text-lg font-bold text-cyan-400">+30</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-cyan-400 opacity-70" />
        </motion.div>
      </div>
    </section>
  );
}

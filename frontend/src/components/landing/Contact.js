import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter, Mail, MapPin, CheckCircle, Loader2 } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const socials = [
  { icon: Github, href: 'https://github.com', label: 'GitHub', color: 'hover:text-white' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter', color: 'hover:text-sky-400' },
  { icon: Mail, href: 'mailto:raul@example.com', label: 'Email', color: 'hover:text-cyan-400' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="py-24 bg-[#0b1020] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">Hablemos</span>
          <h2 className="section-title mt-2 text-white">
            ¿Tienes un <span className="gradient-text">proyecto</span>?
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-sm">
            Estoy disponible para proyectos freelance, colaboraciones y oportunidades laborales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white/60">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                  <Mail size={16} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">Email</div>
                  <div className="text-sm font-medium text-white">raul@example.com</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                  <MapPin size={16} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">Ubicación</div>
                  <div className="text-sm font-medium text-white">Gran Colombia ��</div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs text-white/40 mb-3 uppercase tracking-widest">Sígueme</p>
              <div className="flex items-center gap-2">
                {socials.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`p-2.5 rounded-xl border border-white/10 text-white/40 ${color} hover:border-cyan-400/30 hover:bg-white/5 transition-all duration-200`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-medium text-white">Disponible ahora</span>
              </div>
              <p className="text-xs text-white/40">Tiempo de respuesta promedio: 24 horas</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {status === 'success' ? (
              <div className="card-dark p-10 text-center space-y-4">
                <CheckCircle size={48} className="text-cyan-400 mx-auto" />
                <h3 className="font-display font-semibold text-white text-xl">¡Mensaje enviado!</h3>
                <p className="text-white/50 text-sm">Te responderé a la brevedad posible.</p>
                <button onClick={() => setStatus('idle')} className="btn-primary mx-auto">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card-dark p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-white/50 uppercase tracking-wider">
                      Nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 focus:bg-white/8 transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-white/50 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 focus:bg-white/8 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-medium text-white/50 uppercase tracking-wider">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Cuéntame sobre tu proyecto..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 focus:bg-white/8 transition-all duration-200 resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-xs">Hubo un error al enviar. Intenta de nuevo.</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full justify-center"
                >
                  {status === 'loading' ? (
                    <><Loader2 size={16} className="animate-spin" /> Enviando...</>
                  ) : (
                    <><Send size={16} /> Enviar mensaje</>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

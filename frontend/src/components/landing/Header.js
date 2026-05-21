import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import AuthModal from './AuthModal';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header({ darkMode, toggleDarkMode, token, userName, onLogin, onLogout, onGoDashboard }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-[#0b1020]/90 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/20'
            : 'bg-white/90 backdrop-blur-md border-b border-[#E2E8F0] shadow-xl shadow-gray-200/20'
          : darkMode
            ? 'bg-transparent'
            : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); handleNav('#inicio'); }}
            className="text-xl font-display font-bold tracking-tight"
          >
            <span className={darkMode ? 'text-white' : 'text-[#0F172A]'}>Daxul</span>
            <span className="text-cyan-400">folio</span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className={`px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                  darkMode
                    ? 'text-white/70 hover:text-cyan-400 hover:bg-white/5'
                    : 'text-[#475569] hover:text-[#2563EB] hover:bg-[#F1F5F9]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'text-white/60 hover:text-cyan-400 hover:bg-white/5'
                  : 'text-[#475569] hover:text-[#2563EB] hover:bg-[#F1F5F9]'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {token ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onGoDashboard}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    darkMode
                      ? 'bg-white/10 text-white hover:bg-cyan-500/20 hover:text-cyan-400 border border-white/10 hover:border-cyan-400/30'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#2563EB]/10 hover:text-[#2563EB] border border-[#E2E8F0] hover:border-[#2563EB]/30'
                  }`}
                >
                  <LayoutDashboard size={15} /> Escritorio
                </button>
                <button
                  onClick={onLogout}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    darkMode
                      ? 'text-white/40 hover:text-red-400 hover:bg-red-500/5'
                      : 'text-[#94A3B8] hover:text-red-500 hover:bg-red-50'
                  }`}
                  title="Cerrar sesión"
                >
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#2979FF] text-white hover:bg-[#2979FF]/80 transition-all duration-200 shadow-lg shadow-[#2979FF]/20"
              >
                <LogIn size={15} /> Login
              </button>
            )}

            <button
              className={`md:hidden p-2 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'text-white/60 hover:text-white hover:bg-white/5'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`md:hidden backdrop-blur-md border-t px-4 pb-4 ${
            darkMode
              ? 'bg-[#0b1020]/95 border-white/10'
              : 'bg-white/95 border-[#E2E8F0]'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              className={`block py-3 text-sm font-medium transition-colors border-b ${
                darkMode
                  ? 'text-white/70 hover:text-cyan-400 border-white/5'
                  : 'text-[#475569] hover:text-[#2563EB] border-[#E2E8F0]'
              }`}
            >
              {link.label}
            </a>
          ))}
          {token ? (
            <>
              <button
                onClick={() => { setMenuOpen(false); onGoDashboard(); }}
                className={`flex items-center gap-2 py-3 text-sm font-semibold transition-colors w-full border-b ${
                  darkMode
                    ? 'text-cyan-400 hover:text-cyan-300 border-white/5'
                    : 'text-[#2563EB] hover:text-[#1D4ED8] border-[#E2E8F0]'
                }`}
              >
                <LayoutDashboard size={14} /> Escritorio
              </button>
              <button
                onClick={() => { setMenuOpen(false); onLogout(); }}
                className={`flex items-center gap-2 py-3 text-sm font-medium transition-colors w-full ${
                  darkMode
                    ? 'text-red-400/70 hover:text-red-400'
                    : 'text-red-500/70 hover:text-red-500'
                }`}
              >
                <LogOut size={14} /> Cerrar sesión
              </button>
            </>
          ) : (
            <button
              onClick={() => { setMenuOpen(false); setAuthOpen(true); }}
              className={`flex items-center gap-2 py-3 text-sm font-semibold transition-colors w-full ${
                darkMode
                  ? 'text-cyan-400 hover:text-cyan-300'
                  : 'text-[#2563EB] hover:text-[#1D4ED8]'
              }`}
            >
              <LogIn size={14} /> Login
            </button>
          )}
        </motion.div>
      )}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} onLogin={onLogin} />
    </motion.header>
  );
}

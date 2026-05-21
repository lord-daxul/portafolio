import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, FolderOpen, BookOpen, KeyRound, LogOut, X, Menu } from 'lucide-react';
import ProjectsAdmin from './ProjectsAdmin';
import PostsAdmin from './PostsAdmin';
import ChangePassword from './ChangePassword';

const navItems = [
  { id: 'projects', label: 'Proyectos', icon: FolderOpen },
  { id: 'posts', label: 'Blog Posts', icon: BookOpen },
  { id: 'password', label: 'Contraseña', icon: KeyRound },
];

export default function Dashboard({ token, userName, onLogout }) {
  const [active, setActive] = useState('projects');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const current = navItems.find((n) => n.id === active);

  return (
    <div className="min-h-screen bg-[#0b1020] flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full z-30 w-64 bg-[#0d1526] border-r border-white/5 flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:flex`}
      >
        <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
          <span className="text-lg font-display font-bold">
            <span className="text-white">Daxul</span>
            <span className="text-cyan-400">folio</span>
          </span>
          <button className="md:hidden text-white/40 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="px-4 py-4 border-b border-white/5">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5">
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-sm">
              {userName?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{userName || 'Usuario'}</p>
              <p className="text-xs text-white/40">Administrador</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className="text-xs font-semibold text-white/25 uppercase tracking-widest px-3 mb-3">Panel</p>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActive(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${active === id
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20'
                  : 'text-white/50 hover:text-white hover:bg-white/5'}`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/5">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200"
          >
            <LogOut size={16} /> Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#0b1020]/90 backdrop-blur-md border-b border-white/5 px-4 sm:px-6 py-4 flex items-center gap-4">
          <button
            className="md:hidden p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div>
            <h1 className="text-base font-semibold text-white flex items-center gap-2">
              {current && <current.icon size={16} className="text-cyan-400" />}
              {current?.label}
            </h1>
          </div>
          <a
            href="/"
            className="ml-auto text-xs text-white/40 hover:text-cyan-400 transition-colors flex items-center gap-1"
          >
            ← Ver sitio
          </a>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {active === 'projects' && <ProjectsAdmin token={token} />}
            {active === 'posts' && <PostsAdmin token={token} />}
            {active === 'password' && <ChangePassword token={token} />}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

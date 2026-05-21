import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Loader2 } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: 'Daxulfolio',
    description: 'Portfolio personal moderno construido con React, TailwindCSS y FastAPI.',
    image: null,
    technologies: ['React', 'TailwindCSS', 'FastAPI', 'MongoDB'],
    link: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Plataforma de comercio electrónico con panel de administración y pagos integrados.',
    image: null,
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Docker'],
    link: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Task Manager App',
    description: 'Aplicación de gestión de tareas con colaboración en tiempo real.',
    image: null,
    technologies: ['React Native', 'Node.js', 'Socket.io', 'MongoDB'],
    link: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'API REST Microservices',
    description: 'Arquitectura de microservicios con autenticación JWT y documentación automática.',
    image: null,
    technologies: ['Python', 'FastAPI', 'Docker', 'Redis'],
    link: '#',
    github: '#',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function ProjectCard({ project }) {
  return (
    <motion.div
      variants={card}
      whileHover={{ y: -6 }}
      className="group card-dark overflow-hidden flex flex-col"
    >
      <div className="relative h-48 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl opacity-20">{'</>'}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-display font-semibold text-white group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {(project.technologies || []).map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-1">
          {project.link && project.link !== '#' && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <ExternalLink size={13} /> Ver proyecto
            </a>
          )}
          {project.github && project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              <Github size={13} /> Código
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/projects`)
      .then((r) => r.json())
      .then((data) => setProjects(Array.isArray(data) && data.length ? data : FALLBACK_PROJECTS))
      .catch(() => setProjects(FALLBACK_PROJECTS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-[#0b1020] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">Mi trabajo</span>
          <h2 className="section-title mt-2 text-white">
            Proyectos <span className="gradient-text">destacados</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-sm">
            Una selección de proyectos que demuestran mi experiencia técnica y creatividad.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-cyan-400" size={32} />
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

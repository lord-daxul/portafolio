import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Loader2 } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const FALLBACK_POSTS = [
  {
    id: 1,
    title: 'Construyendo APIs modernas con FastAPI y MongoDB',
    excerpt: 'Una guía práctica para crear APIs REST robustas usando Python, FastAPI y MongoDB como base de datos.',
    image: null,
    date: '2024-01-15',
    slug: 'fastapi-mongodb-guide',
    readTime: '8 min',
  },
  {
    id: 2,
    title: 'React 18: Todo lo que necesitas saber',
    excerpt: 'Exploramos las nuevas características de React 18 incluyendo Concurrent Mode, Suspense y las nuevas hooks.',
    image: null,
    date: '2024-01-08',
    slug: 'react-18-features',
    readTime: '6 min',
  },
  {
    id: 3,
    title: 'Docker para desarrolladores full-stack',
    excerpt: 'Aprende a containerizar tus aplicaciones web completas con Docker y Docker Compose de manera efectiva.',
    image: null,
    date: '2023-12-20',
    slug: 'docker-fullstack',
    readTime: '10 min',
  },
  {
    id: 4,
    title: 'TailwindCSS: El framework que cambió mi flujo de trabajo',
    excerpt: 'Por qué adopté TailwindCSS y cómo transformó la manera en que construyo interfaces de usuario.',
    image: null,
    date: '2023-12-10',
    slug: 'tailwind-workflow',
    readTime: '5 min',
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

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function BlogCard({ post, onOpenPost }) {
  return (
    <motion.article
      variants={card}
      whileHover={{ y: -6 }}
      onClick={() => onOpenPost(post.slug)}
      className="group card-dark overflow-hidden flex flex-col cursor-pointer"
    >
      <div className="relative h-44 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 overflow-hidden">
        {post.image ? (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl opacity-20">✍️</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent opacity-60" />
        {post.readTime && (
          <span className="absolute top-3 right-3 text-xs font-medium px-2.5 py-1 rounded-full bg-[#0b1020]/80 text-white/60 border border-white/10">
            {post.readTime}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-1.5 text-xs text-white/40">
          <Calendar size={12} />
          <span>{formatDate(post.date)}</span>
        </div>

        <h3 className="font-display font-semibold text-white group-hover:text-cyan-400 transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed flex-1 line-clamp-3">{post.excerpt}</p>

        <div className="flex items-center gap-1 text-xs text-cyan-400 group-hover:gap-2 transition-all duration-200 pt-1">
          Leer más <ArrowRight size={13} />
        </div>
      </div>
    </motion.article>
  );
}

export default function BlogSection({ onOpenPost }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then((r) => r.json())
      .then((data) => setPosts(Array.isArray(data) && data.length ? data : FALLBACK_POSTS))
      .catch(() => setPosts(FALLBACK_POSTS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="blog" className="py-24 bg-[#0d1526] relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">Artículos</span>
          <h2 className="section-title mt-2 text-white">
            Últimas <span className="gradient-text">publicaciones</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-sm">
            Comparto lo que aprendo sobre desarrollo, tecnología y buenas prácticas.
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
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} onOpenPost={onOpenPost || (() => {})} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

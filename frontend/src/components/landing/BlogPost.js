import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Loader2 } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('es-ES', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch { return dateStr; }
}

export default function BlogPost({ slug, onBack }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then((r) => r.json())
      .then((data) => {
        const found = data.find((p) => p.slug === slug);
        if (found) setPost(found);
        else setNotFound(true);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-[#0b1020] flex items-center justify-center">
      <Loader2 className="animate-spin text-cyan-400" size={32} />
    </div>
  );

  if (notFound) return (
    <div className="min-h-screen bg-[#0b1020] flex flex-col items-center justify-center gap-4">
      <p className="text-white/50 text-lg">Post no encontrado</p>
      <button onClick={onBack} className="btn-outline flex items-center gap-2">
        <ArrowLeft size={15} /> Volver al blog
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b1020]">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-cyan-400 transition-colors mb-10"
        >
          <ArrowLeft size={15} /> Volver al blog
        </motion.button>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {post.image && (
            <div className="rounded-2xl overflow-hidden border border-white/10 h-64 sm:h-80">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-white/40">
              <span className="flex items-center gap-1.5">
                <Calendar size={12} /> {formatDate(post.date)}
              </span>
              {post.readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock size={12} /> {post.readTime}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
              {post.title}
            </h1>

            <p className="text-base text-white/60 leading-relaxed border-l-2 border-cyan-400 pl-4">
              {post.excerpt}
            </p>
          </div>

          <div className="border-t border-white/5 pt-8">
            <div className="prose-custom space-y-4 text-white/60 leading-relaxed text-base">
              <p>{post.excerpt}</p>
              <p className="text-white/30 text-sm italic">
                El contenido completo de este artículo estará disponible próximamente.
                Puedes editar este post desde el panel de administración para agregar el contenido completo.
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, Loader2, X, Save, Calendar } from 'lucide-react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const EMPTY = { title: '', excerpt: '', image: '', date: new Date().toISOString().split('T')[0], slug: '', readTime: '' };

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0 bg-[#0f172a]">
          <h3 className="font-semibold text-white">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <X size={16} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function PostForm({ initial, onSave, onCancel, loading }) {
  const [form, setForm] = useState(initial);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const autoSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Título</label>
        <input type="text" required value={form.title}
          onChange={(e) => { set('title', e.target.value); if (!form.slug) set('slug', autoSlug(e.target.value)); }}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60 transition-all" />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Resumen</label>
        <textarea rows={3} required value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60 transition-all resize-none" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Fecha</label>
          <input type="date" required value={form.date} onChange={(e) => set('date', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60 transition-all" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Tiempo lectura</label>
          <input type="text" value={form.readTime} onChange={(e) => set('readTime', e.target.value)}
            placeholder="5 min"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 transition-all" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Slug (URL)</label>
        <input type="text" required value={form.slug} onChange={(e) => set('slug', e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60 transition-all" />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">URL Imagen</label>
        <input type="text" value={form.image} onChange={(e) => set('image', e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 transition-all" />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-outline flex-1 justify-center">Cancelar</button>
        <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
          {loading ? <><Loader2 size={14} className="animate-spin" /> Guardando...</> : <><Save size={14} /> Guardar</>}
        </button>
      </div>
    </form>
  );
}

export default function PostsAdmin({ token }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch(`${API}/posts`);
    const data = await r.json();
    setPosts(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (form) => {
    setSaving(true);
    const body = { ...form, image: form.image || null };
    if (modal.id) {
      await fetch(`${API}/posts/${modal.id}`, { method: 'PUT', headers, body: JSON.stringify(body) });
    } else {
      await fetch(`${API}/posts`, { method: 'POST', headers, body: JSON.stringify(body) });
    }
    setSaving(false);
    setModal(null);
    load();
  };

  const handleDelete = async () => {
    await fetch(`${API}/posts/${deleteId}`, { method: 'DELETE', headers });
    setDeleteId(null);
    load();
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-cyan-400" size={28} /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/40">{posts.length} publicaciones</p>
        <button onClick={() => setModal({ id: null, form: { ...EMPTY } })} className="btn-primary">
          <Plus size={15} /> Nuevo post
        </button>
      </div>

      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="card-dark p-4 flex items-start gap-4">
            <div className="flex-1 min-w-0 space-y-1">
              <h4 className="font-semibold text-white text-sm leading-tight">{p.title}</h4>
              <p className="text-xs text-white/40 line-clamp-2">{p.excerpt}</p>
              <div className="flex items-center gap-3 pt-0.5">
                <span className="flex items-center gap-1 text-xs text-white/30">
                  <Calendar size={11} /> {p.date}
                </span>
                {p.readTime && <span className="text-xs text-white/30">{p.readTime}</span>}
              </div>
            </div>
            <div className="flex gap-1 shrink-0">
              <button onClick={() => setModal({ id: p.id, form: { ...p, image: p.image || '' } })}
                className="p-1.5 rounded-lg text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all">
                <Pencil size={13} />
              </button>
              <button onClick={() => setDeleteId(p.id)}
                className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title={modal.id ? 'Editar post' : 'Nuevo post'} onClose={() => setModal(null)}>
          <PostForm initial={modal.form} onSave={handleSave} onCancel={() => setModal(null)} loading={saving} />
        </Modal>
      )}

      {deleteId && (
        <Modal title="Confirmar eliminación" onClose={() => setDeleteId(null)}>
          <p className="text-sm text-white/60 mb-6">¿Seguro que quieres eliminar este post? Esta acción no se puede deshacer.</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="btn-outline flex-1 justify-center">Cancelar</button>
            <button onClick={handleDelete} className="flex-1 justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-red-500 text-white hover:bg-red-400 transition-all">
              <Trash2 size={14} /> Eliminar
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

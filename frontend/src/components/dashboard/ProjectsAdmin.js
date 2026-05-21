import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, Loader2, X, Save } from 'lucide-react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const EMPTY = { title: '', description: '', image: '', technologies: '', link: '', github: '' };

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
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

function ProjectForm({ initial, onSave, onCancel, loading }) {
  const [form, setForm] = useState(initial);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="space-y-4">
      {[
        { key: 'title', label: 'Título', type: 'text', required: true },
        { key: 'image', label: 'URL Imagen', type: 'url', required: false },
        { key: 'link', label: 'URL del proyecto', type: 'text', required: false },
        { key: 'github', label: 'URL GitHub', type: 'text', required: false },
      ].map(({ key, label, type, required }) => (
        <div key={key} className="space-y-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">{label}</label>
          <input type={type} required={required} value={form[key]} onChange={(e) => set(key, e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 transition-all" />
        </div>
      ))}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Descripción</label>
        <textarea rows={3} required value={form.description} onChange={(e) => set('description', e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 transition-all resize-none" />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Tecnologías <span className="normal-case text-white/30">(separadas por coma)</span></label>
        <input type="text" value={form.technologies} onChange={(e) => set('technologies', e.target.value)}
          placeholder="React, Node.js, MongoDB"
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

export default function ProjectsAdmin({ token }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch(`${API}/projects`);
    const data = await r.json();
    setProjects(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (form) => {
    setSaving(true);
    const techArray = typeof form.technologies === 'string'
      ? form.technologies.split(',').map((t) => t.trim()).filter(Boolean)
      : form.technologies;
    const body = { ...form, technologies: techArray, image: form.image || null };
    if (modal.id) {
      await fetch(`${API}/projects/${modal.id}`, { method: 'PUT', headers, body: JSON.stringify(body) });
    } else {
      await fetch(`${API}/projects`, { method: 'POST', headers, body: JSON.stringify(body) });
    }
    setSaving(false);
    setModal(null);
    load();
  };

  const handleDelete = async () => {
    await fetch(`${API}/projects/${deleteId}`, { method: 'DELETE', headers });
    setDeleteId(null);
    load();
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-cyan-400" size={28} /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/40">{projects.length} proyectos</p>
        <button onClick={() => setModal({ id: null, form: { ...EMPTY } })} className="btn-primary">
          <Plus size={15} /> Nuevo proyecto
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="card-dark p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-semibold text-white text-sm leading-tight">{p.title}</h4>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => setModal({ id: p.id, form: { ...p, technologies: (p.technologies || []).join(', ') } })}
                  className="p-1.5 rounded-lg text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all">
                  <Pencil size={13} />
                </button>
                <button onClick={() => setDeleteId(p.id)}
                  className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <p className="text-xs text-white/40 line-clamp-2">{p.description}</p>
            <div className="flex flex-wrap gap-1">
              {(p.technologies || []).map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title={modal.id ? 'Editar proyecto' : 'Nuevo proyecto'} onClose={() => setModal(null)}>
          <ProjectForm initial={modal.form} onSave={handleSave} onCancel={() => setModal(null)} loading={saving} />
        </Modal>
      )}

      {deleteId && (
        <Modal title="Confirmar eliminación" onClose={() => setDeleteId(null)}>
          <p className="text-sm text-white/60 mb-6">¿Seguro que quieres eliminar este proyecto? Esta acción no se puede deshacer.</p>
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

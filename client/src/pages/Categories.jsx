import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { categoryService } from '../services/categoryService';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import Reveal from '../components/Reveal';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [toast, setToast]           = useState(null);

  // Form state
  const [showForm, setShowForm]     = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [formName, setFormName]     = useState('');
  const [formDesc, setFormDesc]     = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError]   = useState(null);

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting]         = useState(false);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchCategories = () => {
    setLoading(true);
    categoryService.getAll()
      .then((r) => setCategories(r.data.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const openAdd = () => {
    setEditTarget(null);
    setFormName('');
    setFormDesc('');
    setFormError(null);
    setShowForm(true);
  };

  const openEdit = (cat) => {
    setEditTarget(cat);
    setFormName(cat.name);
    setFormDesc(cat.description || '');
    setFormError(null);
    setShowForm(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formName.trim()) { setFormError('Category name is required.'); return; }
    setFormLoading(true);
    setFormError(null);
    try {
      if (editTarget) {
        await categoryService.update(editTarget.id, { name: formName.trim(), description: formDesc.trim() || null });
        showToast('Category updated successfully.');
      } else {
        await categoryService.create({ name: formName.trim(), description: formDesc.trim() || null });
        showToast('Category created successfully.');
      }
      setShowForm(false);
      fetchCategories();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await categoryService.remove(deleteTarget.id);
      showToast('Category deleted.');
      setDeleteTarget(null);
      fetchCategories();
    } catch (e) {
      showToast(e.message, 'error');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-5 py-3 rounded border text-sm font-medium shadow-warm-md ${
            toast.type === 'error'
              ? 'bg-chili-50 border-chili-400 text-chili-400'
              : 'bg-leaf-50 border-leaf text-leaf'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle size={15} /> : <CheckCircle size={15} />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-brown">Categories</h1>
          <p className="text-brown-700 mt-1">Manage recipe categories</p>
        </div>
        <button onClick={openAdd} className="btn-primary self-start sm:self-auto">
          <Plus size={17} />
          New Category
        </button>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="bg-soft-white border border-cream-300 rounded-md p-5 mb-8 border-l-2 border-l-chili shadow-warm">
          <h2 className="font-semibold text-brown mb-4">
            {editTarget ? `Edit "${editTarget.name}"` : 'New Category'}
          </h2>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label className="label">Name <span className="text-chili-400">*</span></label>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Category name"
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Description</label>
              <textarea
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Optional description…"
                rows={2}
                className="input-field resize-none"
              />
            </div>
            {formError && (
              <p className="text-chili-400 text-sm flex items-center gap-1">
                <AlertCircle size={13} />{formError}
              </p>
            )}
            <div className="flex gap-3 justify-end">
              <button type="button" onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
              <button type="submit" disabled={formLoading} className="btn-primary">
                {formLoading ? 'Saving…' : editTarget ? 'Save Changes' : 'Create Category'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      {loading ? (
        <Loading message="Loading categories…" count={3} />
      ) : error ? (
        <div className="bg-chili-50 border border-chili-400 rounded-md p-4">
          <p className="text-chili-400 text-sm">{error}</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="py-16 text-brown-700">
          <p className="font-semibold text-brown mb-1">No categories yet.</p>
          <p className="text-sm">Create one using the button above.</p>
        </div>
      ) : (
        <div className="space-y-3 content-fade-in">
          {categories.map((cat, idx) => (
            <Reveal key={cat.id} delay={(idx % 4) * 50}>
              <div
                className="bg-soft-white border border-cream-300 rounded-md p-4 flex items-center gap-4 hover:border-chili transition-colors shadow-warm"
              >
                <span className="w-2 h-2 rounded-full bg-chili flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-brown">{cat.name}</h3>
                    <span className="badge bg-orange text-brown text-xs">
                      {cat.recipe_count} recipe{cat.recipe_count !== 1 ? 's' : ''}
                    </span>
                  </div>
                  {cat.description && (
                    <p className="text-brown-700 text-sm truncate">{cat.description}</p>
                  )}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => openEdit(cat)} className="btn-ghost p-2 text-sm" aria-label="Edit">
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(cat)}
                    className="p-2 rounded text-brown-700 hover:text-chili-400 hover:bg-chili-50 transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Category"
        message={`Delete "${deleteTarget?.name}"? This can only be done if no recipes use this category.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleting}
      />
    </div>
  );
}

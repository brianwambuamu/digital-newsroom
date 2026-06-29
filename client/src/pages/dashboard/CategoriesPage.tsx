import { useEffect, useState } from 'react';
import { getCategories, createCategory, deleteCategory } from '../../api';
import type { Category } from '../../types';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setError('');
    setSubmitting(true);
    try {
      const cat = await createCategory(newName.trim());
      setCategories(prev => [...prev, cat].sort((a, b) => a.name.localeCompare(b.name)));
      setNewName('');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'Could not add category.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (cat: Category) => {
    if (!confirm(`Delete category "${cat.name}"? Articles in this category will become uncategorised.`)) return;
    await deleteCategory(cat.id);
    setCategories(prev => prev.filter(c => c.id !== cat.id));
  };

  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Categories</h1>
        <p className="text-gray-500 text-sm mt-1">Manage the news categories available to reporters</p>
      </div>

      {/* Add form */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-6">
        <input
          type="text"
          className="input-field flex-1"
          placeholder="New category name…"
          value={newName}
          onChange={e => setNewName(e.target.value)}
        />
        <button type="submit" disabled={submitting} className="btn-primary whitespace-nowrap">
          {submitting ? 'Adding…' : '+ Add'}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded px-4 py-3 mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading…</div>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center text-gray-400">No categories yet.</div>
        ) : (
          categories.map(cat => (
            <div key={cat.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
              <div>
                <p className="font-medium text-gray-900">{cat.name}</p>
                <p className="text-xs text-gray-400">/{cat.slug}</p>
              </div>
              <button
                onClick={() => handleDelete(cat)}
                className="text-xs text-red-400 hover:text-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <p className="text-xs text-gray-400 mt-4">
        {categories.length} categories · These appear in the site navigation and reporter upload form.
      </p>
    </div>
  );
}

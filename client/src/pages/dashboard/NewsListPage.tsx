import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getNews, getMyNews, deleteNews, toggleBreaking } from '../../api';
import type { NewsArticle } from '../../types';

export default function NewsListPage() {
  const { user } = useAuth();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    const p = user?.role === 'admin'
      ? getNews({ limit: 100 }).then(r => r.articles)
      : getMyNews();
    p.then(setArticles).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this article permanently?')) return;
    await deleteNews(id);
    setArticles(prev => prev.filter(a => a.id !== id));
  };

  const handleBreaking = async (a: NewsArticle) => {
    await toggleBreaking(a.id, !a.is_breaking);
    setArticles(prev => prev.map(x => x.id === a.id ? { ...x, is_breaking: !a.is_breaking } : x));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-gray-900">Articles</h1>
          <p className="text-gray-500 text-sm">{articles.length} article{articles.length !== 1 ? 's' : ''}</p>
        </div>
          <Link to="/dashboard/news/create" className="bg-gray-900 text-white hover:bg-gray-800 text-sm font-medium px-4 py-2 rounded-lg transition-colors inline-flex items-center justify-center">+ New Article</Link> 
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading…</div>
        ) : articles.length === 0 ? (
          <div className="p-16 text-center text-gray-400">
            <p className="text-4xl mb-3">📭</p>
            <p>No articles yet.</p>
            <Link to="/dashboard/news/create" className="text-brand hover:underline text-sm mt-2 inline-block">Create your first article →</Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Title</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Author</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Breaking</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Media</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {articles.map(a => (
                <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900 line-clamp-2">{a.title}</p>
                      <p className="text-xs text-gray-400">{new Date(a.created_at).toLocaleDateString()}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-600">{a.category_name || '—'}</td>
                  <td className="px-4 py-3 hidden sm:table-cell text-gray-600">{a.author_name || '—'}</td>
                  <td className="px-4 py-3 text-center">
                    {user?.role === 'admin' ? (
                      <button
                        onClick={() => handleBreaking(a)}
                        title={a.is_breaking ? 'Remove breaking tag' : 'Mark as breaking'}
                        className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${
                          a.is_breaking ? 'bg-brand text-white' : 'bg-gray-100 text-gray-500 hover:bg-red-100 hover:text-red-600'
                        }`}
                      >
                        {a.is_breaking ? '🚨 ON' : 'OFF'}
                      </button>
                    ) : (
                      a.is_breaking ? <span className="badge-breaking">Yes</span> : <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-gray-500 capitalize">{a.media_type === 'none' ? '—' : a.media_type}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <Link to={`/article/${a.id}`} target="_blank" className="text-gray-400 hover:text-blue-500 text-xs">View</Link>
                      <Link to={`/dashboard/news/edit/${a.id}`} className="text-gray-400 hover:text-brand text-xs">Edit</Link>
                      <button onClick={() => handleDelete(a.id)} className="text-gray-400 hover:text-red-500 text-xs">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

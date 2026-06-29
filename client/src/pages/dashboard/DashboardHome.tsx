import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getNews, getMyNews } from '../../api';
import type { NewsArticle } from '../../types';

export default function DashboardHome() {
  const { user } = useAuth();
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    const load = user?.role === 'admin' ? getNews({ limit: 5 }).then(r => r.articles) : getMyNews().then(a => a.slice(0, 5));
    load.then(setArticles).catch(() => {});
  }, [user]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening in your newsroom</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-xs text-gray-500 font-medium uppercase">Role</p>
          <p className="text-xl font-bold text-gray-900 capitalize mt-1">{user?.role}</p>
        </div>
        <Link to="/dashboard/news/create" className="bg-indigo-600 text-white rounded-xl p-6 hover:bg-gray-900 transition-colors">
          <p className="text-xs font-medium uppercase opacity-75">Quick Action</p>
          <p className="text-xl font-bold mt-1">+ New Article</p>
        </Link>
        <Link to="/dashboard/news" className="bg-white rounded-xl border border-gray-200 p-6 hover:border-gray-900 transition-colors">
          <p className="text-xs text-gray-500 font-medium uppercase">Articles</p>
          <p className="text-xl font-bold text-gray-900 mt-1">{articles.length}+</p>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Recent Articles</h2>
          <Link to="/dashboard/news" className="text-sm text-indigo-600 hover:underline">View all →</Link>
        </div>
        {articles.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">No articles yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {articles.map(a => (
              <div key={a.id} className="py-3 flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-900 truncate">{a.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {a.is_breaking && <span className="badge-breaking text-[10px] py-0">Breaking</span>}
                    {a.category_name && <span className="text-xs text-gray-500">{a.category_name}</span>}
                    <span className="text-xs text-gray-400">{new Date(a.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <Link to={`/dashboard/news/edit/${a.id}`} className="text-xs text-gray-400 hover:text-gray-900 flex-shrink-0">Edit</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

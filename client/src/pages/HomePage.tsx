import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import BreakingTicker from '../components/BreakingTicker';
import NewsCard from '../components/NewsCard';
import { getNews } from '../api';
import type { NewsArticle } from '../types';

export default function HomePage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNews({ limit: 20 })
      .then(r => setArticles(r.articles))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const featured = articles[0];
  const secondary = articles.slice(1, 5);
  const rest = articles.slice(5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <BreakingTicker />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded h-48" />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-6xl mb-4">📰</p>
            <p className="text-xl font-serif">No articles published yet.</p>
          </div>
        ) : (
          <>
            {/* Hero grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {featured && (
                <div className="lg:col-span-2">
                  <NewsCard article={featured} featured />
                </div>
              )}
              <div className="space-y-4">
                {secondary.map(a => <NewsCard key={a.id} article={a} />)}
              </div>
            </div>

            {/* Divider */}
            {rest.length > 0 && (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <span className="h-0.5 flex-1 bg-gray-200" />
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">More Stories</span>
                  <span className="h-0.5 flex-1 bg-gray-200" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {rest.map(a => <NewsCard key={a.id} article={a} />)}
                </div>
              </>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-gray-200 mt-12 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Digital Newsroom · All rights reserved
      </footer>
    </div>
  );
}

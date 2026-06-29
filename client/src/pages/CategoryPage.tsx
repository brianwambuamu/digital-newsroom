import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import NewsCard from '../components/NewsCard';
import { getNews } from '../api';
import type { NewsArticle } from '../types';
import Footer from '../components/Footer';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getNews({ category: slug, limit: 30 })
      .then(r => setArticles(r.articles))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [slug]);

  const title = slug?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) ?? '';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <nav className="text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-brand">Home</Link> / {title}
          </nav>
          <h1 className="font-serif text-3xl font-bold text-gray-900">{title}</h1>
          <div className="h-1 w-16 bg-brand mt-2" />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-200 rounded h-40" />)}
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-3">📭</p>
            <p className="text-lg">No articles in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(a => <NewsCard key={a.id} article={a} />)}
          </div>
        )}
      </main>
      <Footer />
    </div>
    
  );
}

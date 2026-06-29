import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getNewsArticle } from '../api';
import type { NewsArticle } from '../types';

export default function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getNewsArticle(id)
      .then(setArticle)
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-12 animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3" />
          <div className="h-10 bg-gray-200 rounded" />
          <div className="h-64 bg-gray-200 rounded" />
          <div className="space-y-3">{[...Array(6)].map((_, i) => <div key={i} className="h-4 bg-gray-200 rounded" />)}</div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <p className="text-5xl mb-4">😕</p>
          <h2 className="font-serif text-2xl mb-2">Article not found</h2>
          <Link to="/" className="text-brand hover:underline">← Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-500 mb-4 flex items-center gap-1">
          <Link to="/" className="hover:text-brand">Home</Link>
          {article.category_name && (
            <>
              <span>/</span>
              <Link to={`/category/${article.category_slug}`} className="hover:text-brand">
                {article.category_name}
              </Link>
            </>
          )}
        </nav>

        {/* Category & Breaking badge */}
        <div className="flex flex-wrap gap-2 mb-3">
          {article.is_breaking && <span className="badge-breaking">Breaking News</span>}
          {article.category_name && (
            <span className="text-brand text-sm font-semibold uppercase">{article.category_name}</span>
          )}
        </div>

        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
          {article.title}
        </h1>

        {article.summary && (
          <p className="text-lg text-gray-600 mb-4 border-l-4 border-brand pl-4 italic">
            {article.summary}
          </p>
        )}

        <div className="flex items-center gap-3 text-sm text-gray-500 mb-6 pb-6 border-b">
          {article.author_name && <span className="font-medium text-gray-700">By {article.author_name}</span>}
          <span>·</span>
          <span>{new Date(article.created_at).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        {/* Media */}
        {article.image_url && (
          <figure className="mb-6">
            <img src={article.image_url} alt={article.title} className="w-full rounded-lg" />
          </figure>
        )}

        {article.video_url && (
          <div className="mb-6">
            <video controls className="w-full rounded-lg bg-black" src={article.video_url}>
              Your browser does not support video playback.
            </video>
          </div>
        )}

        {article.audio_url && (
          <div className="mb-6 bg-gray-50 p-4 rounded-lg border">
            <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <span>🎙</span> Audio Report
            </p>
            <audio controls className="w-full" src={article.audio_url}>
              Your browser does not support audio playback.
            </audio>
          </div>
        )}

        {/* Article body */}
        <div
          className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
          style={{ whiteSpace: 'pre-wrap' }}
        >
          {article.content}
        </div>
      </main>

      <footer className="border-t border-gray-200 mt-12 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Digital Newsroom
      </footer>
    </div>
  );
}

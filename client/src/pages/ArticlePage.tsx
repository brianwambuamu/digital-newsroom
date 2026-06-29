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
        <div className="max-w-2xl mx-auto px-4 py-12 animate-pulse space-y-5">
          {/* Breadcrumb */}
          <div className="h-3 bg-slate-100 rounded w-1/4" />
          {/* Category tag */}
          <div className="h-4 bg-slate-100 rounded w-16" />
          {/* Title */}
          <div className="space-y-2">
            <div className="h-9 bg-slate-100 rounded w-full" />
            <div className="h-9 bg-slate-100 rounded w-4/5" />
          </div>
          {/* Summary */}
          <div className="h-5 bg-slate-100 rounded w-full" />
          {/* Byline */}
          <div className="flex gap-3">
            <div className="h-3 bg-slate-100 rounded w-24" />
            <div className="h-3 bg-slate-100 rounded w-32" />
          </div>
          {/* Hero image placeholder */}
          <div className="aspect-video bg-slate-100 rounded-2xl" />
          {/* Body */}
          <div className="space-y-3 pt-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`h-4 bg-slate-100 rounded ${i % 4 === 3 ? 'w-3/4' : 'w-full'}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 mb-2">Article not found</h2>
          <p className="text-slate-500 text-sm mb-6">This article may have been removed or the link is incorrect.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors underline underline-offset-2"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-slate-700 transition-colors">Home</Link>
          {article.category_name && (
            <>
              <svg className="w-3 h-3 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
              <Link
                to={`/category/${article.category_slug}`}
                className="hover:text-slate-700 transition-colors"
              >
                {article.category_name}
              </Link>
            </>
          )}
        </nav>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {article.is_breaking && (
            <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[11px] font-bold px-2 py-1 rounded uppercase tracking-wide shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" />
              Breaking News
            </span>
          )}
          {article.category_name && (
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">
              {article.category_name}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight mb-4">
          {article.title}
        </h1>

        {/* Summary / lede */}
        {article.summary && (
          <p className="text-lg text-slate-600 leading-relaxed mb-5 border-l-4 border-red-500 pl-4 font-serif italic">
            {article.summary}
          </p>
        )}

        {/* Byline */}
        <div className="flex items-center gap-3 text-sm text-slate-500 mb-8 pb-8 border-b border-slate-100">
          {article.author_name && (
            <span className="font-semibold text-slate-700">By {article.author_name}</span>
          )}
          {article.author_name && <span className="text-slate-300">·</span>}
          <time dateTime={article.created_at}>
            {new Date(article.created_at).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>

        {/* Hero image */}
        {article.image_url && (
          <figure className="mb-8 -mx-4 sm:mx-0">
            <img
              src={article.image_url}
              alt={article.title}
              className="w-full sm:rounded-2xl object-cover"
            />
          </figure>
        )}

        {/* Video */}
        {article.video_url && (
          <div className="mb-8 rounded-2xl overflow-hidden bg-slate-900 aspect-video">
            <video
              controls
              className="w-full h-full"
              src={article.video_url}
            >
              Your browser does not support video playback.
            </video>
          </div>
        )}

        {/* Audio */}
        {article.audio_url && (
          <div className="mb-8 bg-slate-50 border border-slate-100 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-4 h-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              <p className="text-sm font-semibold text-slate-700">Audio Report</p>
            </div>
            <audio controls className="w-full" src={article.audio_url}>
              Your browser does not support audio playback.
            </audio>
          </div>
        )}

        {/* Body */}
        <div
          className="prose prose-slate prose-lg max-w-none leading-relaxed text-slate-800"
          style={{ whiteSpace: 'pre-wrap' }}
        >
          {article.content}
        </div>

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-slate-100">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Home
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 mt-4 py-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} BBN 254 · All rights reserved
      </footer>
    </div>
  );
}

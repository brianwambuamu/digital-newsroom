import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BreakingTicker from '../components/BreakingTicker';
import NewsCard from '../components/NewsCard';
import Footer from '../components/Footer';
import { getNews } from '../api';
import type { NewsArticle } from '../types';

export default function HomePage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNews({ limit: 20 })
      .then((r) => setArticles(r.articles))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const featured = articles[0];
  const secondary = articles.slice(1, 5);
  const rest = articles.slice(5);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <BreakingTicker />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          /* Skeleton loader grid */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
            {/* Featured skeleton */}
            <div className="lg:col-span-2 space-y-3">
              <div className="aspect-video bg-slate-200 rounded-2xl" />
              <div className="h-4 bg-slate-200 rounded w-1/4" />
              <div className="h-7 bg-slate-200 rounded w-full" />
              <div className="h-7 bg-slate-200 rounded w-4/5" />
              <div className="h-4 bg-slate-200 rounded w-1/3" />
            </div>
            {/* Secondary skeletons */}
            <div className="space-y-5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-24 h-16 bg-slate-200 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-3 bg-slate-200 rounded w-full" />
                    <div className="h-3 bg-slate-200 rounded w-3/4" />
                    <div className="h-2.5 bg-slate-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : articles.length === 0 ? (
          <div className="py-32 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
              </svg>
            </div>
            <h2 className="font-serif text-xl text-slate-800 font-bold mb-1">No stories yet</h2>
            <p className="text-slate-400 text-sm">Articles published by reporters will appear here.</p>
          </div>
        ) : (
          <>
            {/* ── Hero grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
              {featured && (
                <div className="lg:col-span-2">
                  <NewsCard article={featured} featured />
                </div>
              )}
              <aside className="space-y-5 divide-y divide-slate-100">
                {secondary.map((a) => (
                  <div key={a.id} className="pt-5 first:pt-0">
                    <NewsCard article={a} />
                  </div>
                ))}
              </aside>
            </div>

            {/* ── More stories ── */}
            {rest.length > 0 && (
              <>
                {/* Section heading */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative shrink-0">
                    <h2 className="text-xl font-serif font-black text-slate-900 tracking-tight">
                      More Stories
                    </h2>
                    <span className="absolute -bottom-1.5 left-0 w-10 h-0.5 bg-red-600 rounded-full" />
                  </div>
                  <span className="h-px flex-grow bg-gradient-to-r from-slate-200 to-transparent" />
                </div>

                {/* Card grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {rest.map((a) => (
                    <Link
                      key={a.id}
                      to={`/article/${a.id}`}
                      className="group flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                    >
                      {/* Thumbnail */}
                      {a.image_url ? (
                        <div className="w-full h-44 overflow-hidden bg-slate-50 relative">
                          <img
                            src={a.image_url}
                            alt={a.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-44 bg-slate-100 flex items-center justify-center">
                          <svg className="w-8 h-8 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                          </svg>
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-4 flex flex-col flex-1">
                        <span className="text-[10px] font-extrabold tracking-widest text-red-600 uppercase mb-2">
                          {a.category_name || 'General'}
                        </span>
                        <h3 className="font-serif font-bold text-sm text-slate-900 leading-snug group-hover:text-red-600 transition-colors duration-150 line-clamp-3 flex-1">
                          {a.title}
                        </h3>

                        <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-400">
                          <time dateTime={a.created_at}>
                            {a.published_at
                              ? new Date(a.published_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                })
                              : 'Recently'}
                          </time>
                          <span className="text-red-500 font-bold flex items-center gap-0.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                            Read
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

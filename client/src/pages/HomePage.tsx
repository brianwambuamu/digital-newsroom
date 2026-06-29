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

            {/* Upgraded Fancy More Stories Divider */}
            {rest.length > 0 && (
              <>
                <div className="flex items-baseline gap-4 mb-8 mt-12">
                  <div className="relative pb-2">
                    <h2 className="text-xl font-serif font-black text-gray-900 tracking-tight sm:text-2xl">
                      More Stories
                    </h2>
                    <span className="absolute bottom-0 left-0 w-12 h-1 bg-red-600 rounded-full" />
                  </div>
                  <span className="h-[1px] flex-grow bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />
                </div>

                {/* Grid Layout using custom stylish display cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {rest.map((a) => (
                    <Link 
                      key={a.id} 
                      to={`/news/${a.id}`} 
                      className="group flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.08)]"
                    >
                      {a.image_url ? (
                        <div className="w-full h-44 overflow-hidden bg-gray-50 relative">
                          <img 
                            src={a.image_url} 
                            alt={a.title} 
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ) : (
                        <div className="w-full h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-gray-300">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                          </svg>
                        </div>
                      )}

                      <div className="p-4 flex flex-col flex-1 justify-between">
                        <div>
                          <span className="inline-block text-[10px] font-extrabold tracking-widest text-red-600 uppercase mb-2">
                            {a.category_name || "General"}
                          </span>
                          <h3 className="font-sans font-bold text-sm text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2 duration-200">
                            {a.title}
                          </h3>
                          {a.summary && (
                            <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed font-normal">
                              {a.summary}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                          <span>{a.published_at ? new Date(a.published_at).toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : "Recently"}</span>
                          <span className="text-red-500 font-bold opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 flex items-center gap-0.5">
                            Read <span className="text-xs">&rarr;</span>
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
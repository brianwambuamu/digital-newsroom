import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBreakingNews } from '../api';
import type { NewsArticle } from '../types';

export default function BreakingTicker() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    getBreakingNews().then(setArticles).catch(() => {});
  }, []);

  if (!articles.length) return null;

  // ~8s per item, minimum 15s
  const animationDuration = `${Math.max(articles.length * 8, 15)}s`;

  return (
    <div className="w-full flex items-stretch bg-white border-b border-slate-100 overflow-hidden">
      {/* Label */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-red-600 shrink-0 select-none">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        <span className="text-white text-[11px] font-black uppercase tracking-widest whitespace-nowrap">
          Breaking
        </span>
      </div>

      {/* Ticker track */}
      <div className="relative flex-1 overflow-hidden flex items-center">
        {/* Left fade */}
        <div className="absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          style={{ animationDuration }}
          className="flex whitespace-nowrap animate-ticker gap-12 text-sm font-semibold text-slate-800"
        >
          {/* Track 1 */}
          <div className="flex gap-12 shrink-0 items-center">
            {articles.map((article) => (
              <Link
                key={`t1-${article.id}`}
                to={`/article/${article.id}`}
                className="hover:text-red-600 transition-colors flex items-center gap-2.5"
              >
                <span className="text-slate-200 select-none">●</span>
                <span>{article.title}</span>
              </Link>
            ))}
          </div>

          {/* Track 2 — seamless loop */}
          <div className="flex gap-12 shrink-0 items-center" aria-hidden="true">
            {articles.map((article) => (
              <Link
                key={`t2-${article.id}`}
                to={`/article/${article.id}`}
                className="hover:text-red-600 transition-colors flex items-center gap-2.5"
              >
                <span className="text-slate-200 select-none">●</span>
                <span>{article.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

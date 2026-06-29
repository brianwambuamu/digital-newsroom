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

  // 💡 DYNAMIC SPEED CALCULATION: 
  // Allocates roughly 8 seconds per article item so the second track catches up seamlessly.
  const animationDuration = `${Math.max(articles.length * 8, 15)}s`;

  return (
    <div className="relative w-full font-sans overflow-hidden my-2 rounded-xl border border-white/20 shadow-lg bg-white/10 backdrop-blur-md flex items-center">
      
      {/* Glassmorphism styled Static Label Tag */}
      <span className="z-10 flex-shrink-0 px-4 py-2 bg-red-600/80 backdrop-blur-sm text-white font-black text-xs uppercase tracking-widest rounded-l-xl shadow-md border-r border-white/10 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
        Breaking
      </span>

      {/* Moving Marquee Runway Track Container */}
      <div className="relative w-full overflow-hidden py-2 flex items-center select-none">
        {/* 💡 INLINE STYLE PROPERTY: Injected our calculated animation duration variable dynamically */}
        <div 
          style={{ animationDuration: animationDuration }}
          className="flex whitespace-nowrap animate-marquee gap-12 text-sm font-semibold text-gray-900 group"
        >
          
          {/* First loop track */}
          <div className="flex gap-12 shrink-0 items-center">
            {articles.map((article) => (
              <Link 
                key={`track1-${article.id}`} 
                to={`/news/${article.id}`} 
                className="hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span>•</span>
                <span>{article.title}</span>
              </Link>
            ))}
          </div>

          {/* Second mirror track loop to ensure a seamless infinite wrapping scroll effect */}
          <div className="flex gap-12 shrink-0 items-center aria-hidden" aria-hidden="true">
            {articles.map((article) => (
              <Link 
                key={`track2-${article.id}`} 
                to={`/news/${article.id}`} 
                className="hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span>•</span>
                <span>{article.title}</span>
              </Link>
            ))}
          </div>

        </div>
      </div>

      {/* Inline Keyframe Animation Inject workspace */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          /* 💡 Changed from 25s to a baseline fallback value; override handles real-time speed */
          animation: marquee var(--speed, 20s) linear infinite;
        }
        /* Pause scroll on hover state effect for clean UX reading accessibility */
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
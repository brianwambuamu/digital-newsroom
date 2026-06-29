import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBreakingNews } from '../api';
import type { NewsArticle } from '../types';

export default function BreakingTicker() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    getBreakingNews().then(setArticles).catch(() => {});
  }, []);

  useEffect(() => {
    if (articles.length < 2) return;
    const t = setInterval(() => setIdx(i => (i + 1) % articles.length), 4000);
    return () => clearInterval(t);
  }, [articles]);

  if (!articles.length) return null;

  return (
    <div className="bg-brand text-white flex items-center overflow-hidden">
      <span className="flex-shrink-0 px-3 py-2 bg-red-800 font-bold text-xs uppercase tracking-widest">
        Breaking
      </span>
      <div className="px-4 py-2 text-sm font-medium truncate flex-1">
        <Link to={`/article/${articles[idx].id}`} className="hover:underline">
          {articles[idx].title}
        </Link>
      </div>
      {articles.length > 1 && (
        <div className="flex-shrink-0 pr-3 flex gap-1">
          {articles.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${i === idx ? 'bg-white' : 'bg-white/40'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

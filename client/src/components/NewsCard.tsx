import { Link } from 'react-router-dom';
import type { NewsArticle } from '../types';

interface Props {
  article: NewsArticle;
  featured?: boolean;
}

function timeAgo(dateStr: string): string {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function MediaBadge({ type }: { type: string }) {
  if (type === 'video')
    return (
      <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
        <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
        </svg>
        Video
      </span>
    );
  if (type === 'audio')
    return (
      <span className="inline-flex items-center gap-1 bg-violet-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
        Audio
      </span>
    );
  return null;
}

export default function NewsCard({ article, featured = false }: Props) {
  return (
    <Link
      to={`/article/${article.id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 rounded-xl"
    >
      <article className={`${featured ? 'flex flex-col gap-3' : 'flex gap-3'}`}>
        {/* Thumbnail */}
        {(article.image_url || article.media_type !== 'none') && (
          <div
            className={`${
              featured ? 'w-full aspect-video' : 'w-28 h-20 flex-shrink-0'
            } bg-slate-100 rounded-xl overflow-hidden relative`}
          >
            {article.image_url ? (
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-100">
                {article.media_type === 'video' ? (
                  <svg className="w-7 h-7 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                )}
              </div>
            )}

            {/* Breaking badge overlay */}
            {article.is_breaking && (
              <div className="absolute top-2 left-2">
                <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide shadow-sm">
                  <span className="w-1 h-1 rounded-full bg-white animate-pulse inline-block" />
                  Breaking
                </span>
              </div>
            )}
          </div>
        )}

        {/* Text content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            {article.is_breaking && !article.image_url && (
              <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                <span className="w-1 h-1 rounded-full bg-white animate-pulse inline-block" />
                Breaking
              </span>
            )}
            {article.category_name && (
              <span className="text-red-600 text-[11px] font-bold uppercase tracking-wide">
                {article.category_name}
              </span>
            )}
            <MediaBadge type={article.media_type} />
          </div>

          <h3
            className={`font-serif font-bold text-slate-900 group-hover:text-red-600 transition-colors duration-150 line-clamp-3 leading-snug ${
              featured ? 'text-xl sm:text-2xl' : 'text-sm'
            }`}
          >
            {article.title}
          </h3>

          {featured && article.summary && (
            <p className="text-slate-500 text-sm mt-2 line-clamp-2 leading-relaxed">
              {article.summary}
            </p>
          )}

          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-400">
            {article.author_name && (
              <span className="font-medium text-slate-500">{article.author_name}</span>
            )}
            {article.author_name && <span>·</span>}
            <time dateTime={article.created_at}>{timeAgo(article.created_at)}</time>
          </div>
        </div>
      </article>
    </Link>
  );
}

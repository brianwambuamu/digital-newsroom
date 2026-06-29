import { Link } from 'react-router-dom';
import type { NewsArticle } from '../types';

interface Props {
  article: NewsArticle;
  featured?: boolean;
}

function timeAgo(dateStr: string) {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function MediaBadge({ type }: { type: string }) {
  if (type === 'video') return <span className="bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded">▶ Video</span>;
  if (type === 'audio') return <span className="bg-purple-600 text-white text-xs px-1.5 py-0.5 rounded">🎙 Audio</span>;
  return null;
}

export default function NewsCard({ article, featured = false }: Props) {
  return (
    <Link to={`/article/${article.id}`} className="group block">
      <article className={`${featured ? 'flex flex-col gap-3' : 'flex gap-3'}`}>
        {/* Thumbnail */}
        {article.image_url || article.media_type !== 'none' ? (
          <div className={`${featured ? 'w-full aspect-video' : 'w-28 h-20 flex-shrink-0'} bg-gray-100 rounded overflow-hidden relative`}>
            {article.image_url ? (
              <img src={article.image_url} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                {article.media_type === 'video' ? <span className="text-3xl">🎬</span> : <span className="text-3xl">🎙</span>}
              </div>
            )}
            {article.is_breaking && (
              <div className="absolute top-2 left-2">
                <span className="badge-breaking">Breaking</span>
              </div>
            )}
          </div>
        ) : null}

        {/* Text */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            {article.is_breaking && !article.image_url && <span className="badge-breaking">Breaking</span>}
            {article.category_name && (
              <span className="text-brand text-xs font-semibold uppercase">{article.category_name}</span>
            )}
            <MediaBadge type={article.media_type} />
          </div>
          <h3 className={`font-serif font-bold text-gray-900 group-hover:text-brand transition-colors line-clamp-3 ${featured ? 'text-xl' : 'text-sm'}`}>
            {article.title}
          </h3>
          {featured && article.summary && (
            <p className="text-gray-600 text-sm mt-1 line-clamp-2">{article.summary}</p>
          )}
          <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-400">
            {article.author_name && <span>{article.author_name}</span>}
            <span>·</span>
            <span>{timeAgo(article.created_at)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getNewsArticle } from '../api'; // Adjust the relative path if needed (e.g., '../../api')
import type { NewsArticle } from '../types';

export default function SingleNewsDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    getNewsArticle(id)
      .then((data) => {
        setArticle(data);
      })
      .catch((err) => {
        console.error('Error fetching article:', err);
        setError('Could not find the requested article.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8 text-center text-gray-500 font-medium">Loading article content...</div>;
  if (error || !article) return <div className="p-8 text-center text-red-500 font-medium">{error || 'Article not found'}</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 font-sans">
      <Link to="/" className="text-indigo-600 hover:underline text-sm mb-6 inline-block font-medium">
        &larr; Back to News
      </Link>

      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">{article.title}</h1>
        <div className="flex gap-4 text-xs text-gray-400 font-medium">
          {article.category_name && <span className="text-indigo-600 uppercase tracking-wider">{article.category_name}</span>}
          {article.author_name && <span>• By {article.author_name}</span>}
          {article.published_at && <span>• {new Date(article.published_at).toLocaleDateString()}</span>}
        </div>
      </header>

      {/* Media Attachments */}
      {article.image_url && article.media_type === 'image' && (
        <img src={article.image_url} alt={article.title} className="w-full max-h-[450px] object-cover rounded-xl mb-6 shadow-sm bg-gray-50" />
      )}
      {article.video_url && article.media_type === 'video' && (
        <video src={article.video_url} controls className="w-full rounded-xl mb-6 shadow-sm" />
      )}
      {article.audio_url && article.media_type === 'audio' && (
        <audio src={article.audio_url} controls className="w-full mb-6" />
      )}

      {/* Main Story Content */}
      <article className="text-gray-800 leading-relaxed text-base whitespace-pre-line bg-white p-2 rounded-lg">
        {article.content}
      </article>
    </div>
  );
}
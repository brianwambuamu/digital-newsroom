import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import NewsForm from '../../components/NewsForm';
import { getNewsArticle } from '../../api';
import type { NewsArticle } from '../../types';

export default function EditNewsPage() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getNewsArticle(id).then(setArticle).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-8 text-gray-400">Loading…</div>;
  if (!article) return <div className="p-8 text-red-500">Article not found.</div>;

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Edit Article</h1>
        <p className="text-gray-500 text-sm mt-1 truncate">{article.title}</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <NewsForm existing={article} />
      </div>
    </div>
  );
}

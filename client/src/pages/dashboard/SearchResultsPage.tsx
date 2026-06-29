import { useSearchParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { searchNews } from '../../api'; 
import type { NewsArticle } from '../../types';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || ''; 

  const [results, setResults] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    
    searchNews(query)
      .then((data: any) => {
        if (data && Array.isArray(data.articles)) {
          setResults(data.articles);
        } else if (Array.isArray(data)) {
          setResults(data);
        } else {
          setResults([]);
        }
      })
      .catch((err) => {
        console.error('Search error:', err);
        setResults([]);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [query]); 

  if (loading) return <div className="p-8 text-center text-gray-500 font-medium">Searching archives...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <h1 className="text-xl font-bold mb-4">
        Search Results for: <span className="text-indigo-600">"{query}"</span>
      </h1>

      {results.length === 0 ? (
        <p className="text-gray-500 bg-gray-50 p-4 border border-gray-200 rounded-lg">
          No articles match your search criteria.
        </p>
      ) : (
        <div className="space-y-4">
          {results.map((article) => (
            /* 💡 FIXED: Clicking this card redirects the browser instantly to your unique news details page view */
            <Link 
              key={article.id} 
              to={`/news/${article.id}`} 
              className="block p-5 bg-white rounded-lg border border-gray-200 shadow-sm hover:border-indigo-500 hover:shadow-md transition-all group active:scale-[0.995]"
            >
              <div className="flex flex-col gap-2">
                {/* Meta details header line */}
                <div className="flex gap-3 text-xs text-gray-400 font-medium">
                  {article.category_name && <span className="text-indigo-600 uppercase tracking-wider">{article.category_name}</span>}
                  {article.author_name && <span>• By {article.author_name}</span>}
                </div>

                {/* Article Title */}
                <h2 className="font-semibold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {article.title}
                </h2>
                
                {/* Summary snippet */}
                {article.summary && (
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{article.summary}</p>
                )}
                
                {/* Interactive visual button flag */}
                <div className="mt-2 text-xs font-semibold text-indigo-500 group-hover:underline flex items-center gap-1">
                  Open and read article <span>&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
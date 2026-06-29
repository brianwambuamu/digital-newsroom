import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useState, useEffect, FormEvent } from 'react';
import { getCategories } from '../api';
import type { Category } from '../types';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // 💡 FIXED: Removed .slice(0, 10) to pull down all available categories
    getCategories().then(cats => setCategories(cats)).catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMenuOpen(false); 
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 font-sans">
      {/* Top bar */}
      <div className="bg-brand text-white text-xs py-1 px-4 flex justify-between items-center">
        <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/dashboard" className="hover:underline">Dashboard</Link>
              <button 
                onClick={handleLogout} 
                className="hover:underline transition transform active:scale-95"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:underline">Staff Login</Link>
          )}
        </div>
      </div>

      {/* Main Bar */}
      <div className="px-4 py-3 flex items-center justify-between gap-4">
        
        {/* Left Side: Logo */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src="/bnn.jpeg" alt="BBN Logo" className="h-16 w-auto object-contain transition transform active:scale-95" /><h1 className="font-bold text-2xl"><span className="text-blue-600">BBN</span> <span className="text-red-600 text-2.5xl">254</span></h1>
          </Link>
        </div>

        {/* Middle Side: Search Bar & Live Button Row */}
        <div className="flex-[3] max-w-sm sm:max-w-md md:max-w-lg w-full flex items-center gap-2.5">
          
          {/* Unified Centered Search Input Layout */}
          <form onSubmit={handleSearchSubmit} className="flex items-center relative w-full">
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-3 pr-10 py-1.5 text-xs sm:text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
            />
            <button 
              type="submit" 
              className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand p-1.5 rounded-md transition transform active:scale-95 active:bg-red-50"
              aria-label="Search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </form>

          {/* Animated Live Stream Broadcast Button */}
          <Link 
            to="/breaking" 
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-600 text-white rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:bg-red-700 hover:scale-105 active:scale-95 shadow-sm relative group shrink-0"
          >
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full animate-ping opacity-75" />
            <span className="w-2 h-2 bg-white rounded-full relative" />
            <span className="hidden sm:inline">Live</span>
          </Link>
        </div>

        {/* Right Side: Hamburger Control Area */}
        <div className="flex-1 flex justify-end">
          <button 
            className="md:hidden p-2 text-gray-600 transition transform active:scale-90" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : 'mb-1'}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 mb-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>
      </div>

      {/* Navigation Layout / Mobile Tray */}
      <nav className={`border-t border-gray-100 ${menuOpen ? 'block' : 'hidden md:block'}`}>
        <div className="px-4 py-1.5 flex flex-col md:flex-row md:items-center justify-between gap-3 overflow-hidden">
          
          {/* 💡 FIXED: Stylish Horizontal Scrollbar Row for all Categories */}
          <div className="flex items-center overflow-x-auto whitespace-nowrap scrollbar-none py-0.5 w-full flex-wrap md:flex-nowrap gap-1 select-none mask-image">
            <Link 
              to="/" 
              className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-brand hover:bg-red-50 rounded transition duration-200 active:scale-95 shrink-0 inline-block"
            >
              Home
            </Link>
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-brand hover:bg-red-50 rounded transition duration-200 active:scale-95 shrink-0 inline-block"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          
        </div>
      </nav>

      {/* 💡 OPTIONAL STYLING: CSS Injection to clean up scrollbar lines while navigating */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </header>
  );
}
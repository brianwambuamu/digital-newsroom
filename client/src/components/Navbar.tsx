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
      <div className="bg-brand text-white text-[11px] sm:text-xs py-1 px-4 flex justify-between items-center">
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
            <Link 
              to="/login" 
              className="hover:text-gray-200 transition-colors p-1 flex items-center justify-center rounded-full hover:bg-white/10"
              title="Staff Login"
              aria-label="Staff Login"
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" 
                />
              </svg>
            </Link>
          )}
        </div>
      </div>

      {/* Main Bar */}
      <div className="px-4 py-3 flex items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        
        {/* Left Side: Logo */}
        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2">
            <img src="/bnn.jpeg" alt="BBN Logo" className="h-10 sm:h-14 md:h-16 w-auto object-contain transition transform active:scale-95" />
            <h1 className="font-extrabold text-xl sm:text-2xl tracking-tight">
              <span className="text-blue-600">BBN</span> <span className="text-red-600">254</span>
            </h1>
          </Link>
        </div>

        {/* DESKTOP ONLY SEARCH & LIVE FLOW */}
        <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center gap-3">
          <form onSubmit={handleSearchSubmit} className="flex items-center relative w-full">
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-3 pr-10 py-1.5 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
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
        </div>

        {/* Right Side Control Panel */}
        <div className="flex items-center gap-3">
          {/* Animated Live Stream Broadcast Button */}
          <Link 
            to="/breaking" 
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-600 text-white rounded-lg text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:bg-red-700 hover:scale-105 active:scale-95 shadow-sm relative group shrink-0"
          >
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full animate-ping opacity-75" />
            <span className="w-2 h-2 bg-white rounded-full relative" />
            <span>Live</span>
          </Link>

          {/* Hamburger Menu Toggle Button */}
          <button 
            className="md:hidden p-2 text-gray-600 transition transform active:scale-90" 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : 'mb-1'}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 mb-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>
      </div>

      {/* Navigation Layout / Mobile Menu Tray */}
      <nav className={`border-t border-gray-100 ${menuOpen ? 'block bg-white shadow-inner pb-4' : 'hidden md:block'}`}>
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* MOBILE-ONLY INTERACTIVE SEARCH INPUT BAR */}
          {menuOpen && (
            <form onSubmit={handleSearchSubmit} className="flex md:hidden items-center relative w-full mb-2">
              <input
                type="text"
                placeholder="Search breaking news stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 p-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>
            </form>
          )}

          {/* Stylish Horizontal Scrollbar Row for Categories */}
          <div className={`flex items-center overflow-x-auto whitespace-nowrap scrollbar-none py-0.5 w-full gap-1 select-none ${menuOpen ? 'flex-wrap sm:flex-nowrap' : 'flex-nowrap'}`}>
            <Link 
              to="/" 
              className="px-3 py-1.5 text-sm font-semibold text-gray-700 hover:text-red-600 hover:bg-red-50 rounded transition duration-200 shrink-0"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="px-3 py-1.5 text-sm font-semibold text-gray-700 hover:text-red-600 hover:bg-red-50 rounded transition duration-200 shrink-0"
                onClick={() => setMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>
          
        </div>
      </nav>

      {/* Clean Scrollbar Stripping Styles */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </header>
  );
}
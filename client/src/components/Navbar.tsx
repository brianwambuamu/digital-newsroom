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
    getCategories().then(setCategories).catch(() => {});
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
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-slate-900 text-white text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <time className="text-slate-400 tabular-nums">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <div className="flex gap-4 items-center">
            {user ? (
              <>
                <Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                title="Staff Login"
                aria-label="Staff Login"
                className="text-slate-400 hover:text-white transition-colors p-0.5 rounded"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <img
            src="/bnn.jpeg"
            alt="BBN 254"
            className="h-10 sm:h-12 w-auto object-contain"
          />
          <h1 className="font-extrabold text-xl sm:text-2xl tracking-tight leading-none">
            <span className="text-blue-600">BBN</span>
            <span className="text-red-600">254</span>
          </h1>
        </Link>

        {/* Desktop search */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center relative flex-1 max-w-md"
        >
          <input
            type="search"
            placeholder="Search stories…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-900/10 transition-all placeholder:text-slate-300"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1.5 rounded-md transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Live breaking button */}
          <Link
            to="/breaking"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[11px] font-bold tracking-wider uppercase transition-all duration-200 shadow-sm relative"
          >
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-60" />
            <span className="w-1.5 h-1.5 bg-white rounded-full relative" />
            <span className="ml-0.5">Live</span>
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Category nav + mobile menu */}
      <nav
        className={`border-t border-slate-100 ${menuOpen ? 'block pb-4' : 'hidden md:block'}`}
        aria-label="Category navigation"
      >
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-col md:flex-row md:items-center gap-2">

          {/* Mobile search */}
          {menuOpen && (
            <form onSubmit={handleSearchSubmit} className="flex md:hidden items-center relative w-full mb-1">
              <input
                type="search"
                placeholder="Search stories…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-900/10 transition-all placeholder:text-slate-300"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 p-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          )}

          {/* Category links */}
          <div className={`flex items-center overflow-x-auto whitespace-nowrap py-0.5 gap-0.5 select-none scrollbar-none ${menuOpen ? 'flex-wrap' : 'flex-nowrap'}`}>
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-1.5 text-sm font-semibold text-slate-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-150 shrink-0"
            >
              Home
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-1.5 text-sm font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-150 shrink-0"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </header>
  );
}

import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useState } from 'react';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: '📊', exact: true },
  { to: '/dashboard/news', label: 'Articles', icon: '📰' },
  // { to: '/dashboard/news/create', label: 'New Article', icon: '✏️' },
  { to: '/dashboard/reporters', label: 'Reporters', icon: '👥', adminOnly: true },
  { to: '/dashboard/categories', label: 'Categories', icon: '🏷️', adminOnly: true },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="flex h-screen bg-[#ebf1f5] overflow-hidden antialiased text-gray-900">
      
      {/* --- SIDEBAR NAVIGATION (Light Mode Matching Reference) --- */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 flex flex-col flex-shrink-0
        transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:sticky md:top-0 md:h-screen
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-gray-100 shrink-0">
          <img 
            src="/bnn.jpeg" 
            alt="BBN 254 Logo" 
            className="w-16 h-17 object-contain rounded shadow-sm shrink-0"
          />
          <span ><Link to="/" className="font-bold text-gray-800 tracking-wider text-sm truncate">BBN 254</Link></span>
                        

        </div>

        {/* Navigation Items Links */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <nav className="space-y-1">
            {navItems.map(item => {
              if (item.adminOnly && user?.role !== 'admin') return null;
              const active = isActive(item.to, item.exact);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsSidebarOpen(false)} // Closes menu on mobile view selection
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active 
                      ? 'bg-[#1a252f] text-white font-semibold' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Logo Graphic Branding to match your layout requirements */}
           <div className="border-t border-gray-100 px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">
                {user?.name ?? 'Reporter'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {user?.email ?? ''}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Backdrop dark blur overlay for mobile sidebar display */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)} 
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
        />
      )}

      {/* Main Container View Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header Controls Navbar */}
        <header className="bg-white border-b border-gray-200 h-16 px-4 md:px-8 flex items-center justify-between flex-shrink-0 relative z-30">
          <div className="flex items-center gap-3">
            {/* Hamburger button for mobile devices */}
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg md:hidden focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-gray-800">{user?.name ?? 'Reporter'} Page</h1>
          </div>
          
          {/* User Profile Block & Toggle Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-full transition focus:outline-none"
            >
              {/* Profile Avatar Initials Badge */}
              <div className="w-8 h-8 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center text-xs font-bold border border-gray-300 shrink-0">
                {user?.name ? user.name.substring(0, 2).toUpperCase() : 'SA'}
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-700">{user?.name || 'Super Admin'}</span>
              <svg className="h-4 w-4 text-gray-500 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Action Popup Floating Box */}
            {isDropdownOpen && (
              <>
                {/* Backdrop click catch layer */}
                <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)}></div>
                
                <div className="absolute right-0 top-12 z-20 w-44 rounded-lg bg-white shadow-lg border border-gray-200 py-1 origin-top-right">
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-medium flex items-center gap-2 transition-colors"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span>Sign out</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        {/* Inner Content Component Render Wrapper */}
        <main className="flex-1 overflow-auto p-4 md:p-8">
          {/* Dashboard Contextual Breadcrumbs */}
          
          <Outlet />
        </main>
      </div>
    </div>
  );
}
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: '📊', exact: true },
  { to: '/dashboard/news', label: 'Articles', icon: '📰' },
  { to: '/dashboard/news/create', label: 'New Article', icon: '✏️' },
  { to: '/dashboard/reporters', label: 'Reporters', icon: '👥', adminOnly: true },
  { to: '/dashboard/categories', label: 'Categories', icon: '🏷️', adminOnly: true },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-white flex flex-col flex-shrink-0">
        <Link to="/" className="flex items-center gap-2 px-4 py-4 border-b border-gray-700">
          <div className="w-7 h-7 bg-brand rounded flex items-center justify-center">
            <span className="text-white font-bold text-xs">D</span>
          </div>
          <span className="font-serif font-bold">Digital<span className="text-brand">.</span></span>
        </Link>

        <div className="px-3 py-3">
          <p className="text-xs text-gray-500 uppercase font-semibold px-2 mb-2">Menu</p>
          <nav className="space-y-0.5">
            {navItems.map(item => {
              if (item.adminOnly && user?.role !== 'admin') return null;
              const active = isActive(item.to, item.exact);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded text-sm transition-colors ${
                    active ? 'bg-brand text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto px-4 py-4 border-t border-gray-700">
          <p className="text-xs text-gray-400 mb-0.5">{user?.name}</p>
          <p className="text-xs text-gray-500 capitalize mb-3">{user?.role}</p>
          <button onClick={handleLogout} className="text-xs text-gray-500 hover:text-red-400 transition-colors">
            Sign out →
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

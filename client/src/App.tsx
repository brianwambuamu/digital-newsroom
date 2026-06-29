import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';

// Public pages (Digital app)
import HomePage from './pages/HomePage';
import ArticlePage from './pages/ArticlePage';
import CategoryPage from './pages/CategoryPage';

// Auth
import LoginPage from './pages/LoginPage';

// Dashboard (news-app)
import DashboardLayout from './pages/dashboard/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import NewsListPage from './pages/dashboard/NewsListPage';
import CreateNewsPage from './pages/dashboard/CreateNewsPage';
import EditNewsPage from './pages/dashboard/EditNewsPage';
import SingleNewsDetailsPage from './pages/SingleNewsDetailsPage';
import ReportersPage from './pages/dashboard/ReportersPage';
import CategoriesPage from './pages/dashboard/CategoriesPage';
import ProfilePage from './pages/dashboard/ProfilePage';

//search
import SearchResultsPage from './pages/dashboard/SearchResultsPage';

function PrivateRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Digital front-end */}
          <Route path="/" element={<HomePage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/news/:id" element={<SingleNewsDetailsPage />} />
          {/* Protected Dashboard */}
          <Route
            path="/dashboard"
            element={<PrivateRoute><DashboardLayout /></PrivateRoute>}
          >
            <Route index element={<DashboardHome />} />
            <Route path="news" element={<NewsListPage />} />
            <Route path="news/create" element={<CreateNewsPage />} />
            <Route path="news/edit/:id" element={<EditNewsPage />} />
            <Route path="reporters" element={<PrivateRoute adminOnly><ReportersPage /></PrivateRoute>} />
            <Route path="categories" element={<PrivateRoute adminOnly><CategoriesPage /></PrivateRoute>} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

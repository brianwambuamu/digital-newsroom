import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
// Make sure to install lucide-react if you haven't: npm install lucide-react
import { User, Lock } from 'lucide-react'; 

export default function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#eef2f5] flex items-center justify-center p-4 selection:bg-[#e49e53]/30">
      <div className="w-full max-w-[420px] bg-white rounded-3xl shadow-xl shadow-slate-300/60 p-8 sm:p-12 flex flex-col items-center">
        
        {/* Logo Section */}
        <div className="mb-4">
          <img 
            src="/bnn.jpeg" // Ensure your logo image is placed in the public directory as logo.png
            alt="BNN 254 News" 
            className="w-24 h-24 object-contain rounded-full shadow-sm"
          />
        </div>

        {/* Header Title */}
        <h1 className="text-3xl font-semibold text-[#1e2d3d] mb-8 tracking-wide">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm rounded-xl px-4 py-2.5 text-center">
              {error}
            </div>
          )}

          {/* Email Input */}
          <div className="relative w-full">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl outline-none focus:border-[#e49e53] text-gray-700 placeholder-gray-400 transition-colors pr-12 text-base"
              required
              autoFocus
            />
            <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>

          {/* Password Input */}
          <div className="relative w-full">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl outline-none focus:border-[#e49e53] text-gray-700 placeholder-gray-400 transition-colors pr-12 text-base"
              required
            />
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>

          {/* Controls: Show Password & Forgot Password */}
          <div className="flex items-center justify-between w-full text-sm mt-1 px-1">
            <label className="flex items-center gap-2 text-gray-500 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                className="w-4 h-4 rounded border-gray-300 text-[#e49e53] focus:ring-[#e49e53] cursor-pointer"
              />
              <span>Show Password</span>
            </label>
            
            <a 
              href="#forgot-password" 
              className="text-blue-600 font-medium hover:underline transition-all"
            >
              Forgot Password
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-[#e49e53] hover:bg-[#d38d42] active:scale-[0.99] text-white font-medium py-4 rounded-xl shadow-md transition-all disabled:opacity-70 disabled:pointer-events-none text-lg"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        
      </div>
    </div>
  );
}
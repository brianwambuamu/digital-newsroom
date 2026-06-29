import { useState, FormEvent } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { changePassword } from '../../api';

export default function ProfilePage() {
  const { user } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (next.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (next !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await changePassword(current, next);
      setSuccess('Password updated successfully.');
      setCurrent('');
      setNext('');
      setConfirm('');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl">
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your account settings</p>
      </div>

      {/* Account info */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center text-lg font-bold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.name}</p>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <span className="inline-flex mt-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 capitalize">
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Change password */}
        <div className="w-full lg:w-2/3 bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Change Password</h2>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded px-3 py-2 mb-4">
              {success}
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded px-3 py-2 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input
                type="password"
                className="input-field"
                value={current}
                onChange={e => setCurrent(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input
                type="password"
                className="input-field"
                value={next}
                onChange={e => setNext(e.target.value)}
                required
                minLength={8}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                className="input-field"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary bg-indigo-600 hover:bg-indigo-700 w-full text-white font-semibold py-2 px-4 rounded-lg transition-colors">
              {loading ? 'Updating…' : 'Update Password'}
            </button>
          </form>
        </div>

        <div className="w-full lg:w-1/3 bg-white rounded-2xl p-6 shadow-sm border border-gray-200/60 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">Need a hand?</h2>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              Choose a strong, unique password to keep your reporter account protected.
            </p>
          </div>

          <div className="bg-[#F8FAFC] rounded-xl p-5 border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 tracking-wide mb-3">Best practices</h3>
            <ul className="text-sm text-gray-600 space-y-3 list-disc pl-4 leading-relaxed">
              <li>Use at least 8 characters, mixing letters, numbers, and symbols.</li>
              <li>Avoid reusing passwords from other accounts.</li>
              <li>Never share your password with anyone.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// User profile management
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';

export default function UserProfilePage() {
  const { user, logout } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    // TODO: Call API to update user profile
    // await axios.put('/api/users/profile', { name, email }, { headers: { Authorization: `Bearer ${token}` }});
    setMessage('✅ Profile updated successfully');
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">My Profile</h1>
      
      {message && <div className="mb-4 p-3 bg-green-500/10 border border-green-500 text-green-400 rounded">{message}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4 bg-surface border border-border rounded-2xl p-6">
        <div>
          <label className="block text-sm text-muted mb-1">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none" readOnly />
          <p className="text-xs text-muted mt-1">Email cannot be changed</p>
        </div>
        <button type="submit" disabled={loading} className="px-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition disabled:opacity-50">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
      
      <div className="mt-8 pt-6 border-t border-border">
        <button onClick={logout} className="text-red-400 hover:text-red-300 transition">Sign Out</button>
      </div>
    </div>
  );
}
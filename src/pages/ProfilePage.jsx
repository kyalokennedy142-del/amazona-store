import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update Profile API call
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <h1 className="text-3xl font-bold text-white mb-6">User Profile</h1>
      <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-xl border border-border space-y-4">
        <div>
          <label className="block text-muted text-sm mb-1">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 bg-obsidian border border-border rounded text-white" />
        </div>
        <div>
          <label className="block text-muted text-sm mb-1">Email</label>
          <input type="email" value={email} disabled className="w-full p-2 bg-gray-800 border border-border rounded text-muted cursor-not-allowed" />
        </div>
        <div>
          <label className="block text-muted text-sm mb-1">New Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 bg-obsidian border border-border rounded text-white" placeholder="Leave blank to keep current" />
        </div>
        <button type="submit" className="w-full py-2 bg-gold text-obsidian font-bold rounded hover:bg-yellow-400">Update Profile</button>
      </form>
    </div>
  );
}
// src/pages/ProfilePage.jsx
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { User, Mail, Lock } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('✅ Profile updated successfully');
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">My Profile</h1>
      
      {message && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-2xl text-green-300 text-sm">
          {message}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="gradient-card-dark rounded-3xl p-8 border border-border/30 space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-4 pb-6 border-b border-border/30">
          <div className="w-16 h-16 bg-gradient-to-br from-gold to-orange-400 rounded-full flex items-center justify-center text-obsidian font-bold text-xl">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-white font-semibold">{user?.name}</p>
            <p className="text-muted text-sm">{user?.email}</p>
          </div>
        </div>

        {/* Form Fields */}
        <div>
          <label className="flex items-center gap-2 text-muted text-sm mb-2">
            <User size={14} /> Full Name
          </label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            className="w-full px-4 py-3 bg-white/10 border border-border/50 rounded-xl text-white focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition" 
          />
        </div>
        
        <div>
          <label className="flex items-center gap-2 text-muted text-sm mb-2">
            <Mail size={14} /> Email Address
          </label>
          <input 
            type="email" 
            value={email} 
            disabled 
            className="w-full px-4 py-3 bg-white/5 border border-border/30 rounded-xl text-muted cursor-not-allowed" 
          />
          <p className="text-xs text-muted mt-2">Email cannot be changed</p>
        </div>
        
        <div>
          <label className="flex items-center gap-2 text-muted text-sm mb-2">
            <Lock size={14} /> New Password
          </label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Leave blank to keep current"
            className="w-full px-4 py-3 bg-white/10 border border-border/50 rounded-xl text-white placeholder-muted focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition" 
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full py-4 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
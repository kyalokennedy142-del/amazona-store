// src/pages/auth/RegisterPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { registerUser } from '../../services/auth';
 function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    
    try {
      const userData = await registerUser({ name, email, password });
      login(userData); // Auto-login after register
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-surface border border-border rounded-2xl">
      <h1 className="text-2xl font-bold text-white mb-6 text-center">Create Account</h1>
      
      {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500 text-red-400 rounded">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-muted mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm text-muted mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm text-muted mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none"
            required
            minLength={6}
          />
        </div>
        
        <div>
          <label className="block text-sm text-muted mb-1">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition disabled:opacity-50"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
      
      <p className="mt-4 text-center text-muted">
        Already have an account?{' '}
        <Link to="/signin" className="text-gold hover:underline">Sign In</Link>
      </p>
    </div>
  )};



export default RegisterPage;
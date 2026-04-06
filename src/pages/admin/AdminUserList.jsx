// src/pages/admin/AdminUserList.jsx
import { useState, useEffect } from 'react';
import { fetchAdminUsers, updateUserRole, deleteUser } from '../../services/adminService';
import { Trash2, Shield, ShieldOff } from 'lucide-react';

export default function AdminUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadUsers(); }, []);

  const loadUsers = async () => {
    try {
      const data = await fetchAdminUsers();
      setUsers(data);
    } catch { alert('Failed to load users'); }
    finally { setLoading(false); }
  };

  const toggleAdmin = async (id, currentStatus) => {
    try {
      await updateUserRole(id, !currentStatus);
      loadUsers();
    } catch { alert('Failed to update role'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user permanently?')) return;
    try {
      await deleteUser(id);
      loadUsers();
    } catch { alert('Failed to delete user'); }
  };

  if (loading) return <div className="text-gold text-center py-8">Loading users...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Users Management</h1>
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-obsidian text-muted">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">NAME</th>
                <th className="p-4">EMAIL</th>
                <th className="p-4">ROLE</th>
                <th className="p-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-border/30 transition">
                  <td className="p-4 text-muted text-xs truncate max-w-[100px]">{u._id}</td>
                  <td className="p-4 text-white font-medium">{u.name}</td>
                  <td className="p-4 text-muted">{u.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${u.isAdmin ? 'bg-gold/20 text-gold' : 'bg-border text-muted'}`}>
                      {u.isAdmin ? 'Admin' : 'Customer'}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => toggleAdmin(u._id, u.isAdmin)} className="p-2 text-blue-400 hover:bg-blue-500/10 rounded transition" title={u.isAdmin ? 'Remove Admin' : 'Make Admin'}>
                      {u.isAdmin ? <ShieldOff size={16} /> : <Shield size={16} />}
                    </button>
                    <button onClick={() => handleDelete(u._id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded transition" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
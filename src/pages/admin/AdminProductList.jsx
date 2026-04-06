// src/pages/admin/AdminProductList.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAdminProducts, deleteProduct, createProduct } from '../../services/adminService';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function AdminProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchAdminProducts();
      setProducts(data);
    } catch (err) { console.error('Failed to load products:', err); }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    if (!confirm('Create a blank product to edit?')) return;
    try {
      await createProduct();
      loadProducts();
    } catch (err) { alert(err.response?.data?.message || 'Failed to create'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product permanently?')) return;
    try {
      await deleteProduct(id);
      loadProducts();
    } catch (err) { alert(err.response?.data?.message || 'Failed to delete'); }
  };

  if (loading) return <div className="text-gold text-center py-8">Loading products...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Products</h1>
        <button onClick={handleCreate} className="flex items-center gap-2 px-4 py-2 bg-gold text-obsidian rounded-lg hover:bg-gold-light transition font-medium">
          <Plus size={18} /> Create Product
        </button>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-obsidian text-muted">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">NAME</th>
                <th className="p-4">PRICE</th>
                <th className="p-4">CATEGORY</th>
                <th className="p-4">STOCK</th>
                <th className="p-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map(p => (
                <tr key={p._id} className="hover:bg-border/30 transition">
                  <td className="p-4 text-muted text-xs truncate max-w-[120px]">{p._id}</td>
                  <td className="p-4 text-white font-medium">{p.name}</td>
                  <td className="p-4 text-gold">${p.price}</td>
                  <td className="p-4 text-muted">{p.category}</td>
                  <td className="p-4 text-muted">{p.countInStock}</td>
                  <td className="p-4 flex gap-2">
                    <Link to={`/admin/products/${p._id}/edit`} className="p-2 text-blue-400 hover:bg-blue-500/10 rounded transition" title="Edit">
                      <Edit size={16} />
                    </Link>
                    <button onClick={() => handleDelete(p._id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded transition" title="Delete">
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
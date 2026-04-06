// src/pages/admin/AdminProductEdit.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchAdminProduct, updateProduct } from '../../services/adminService';

export default function AdminProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchAdminProduct(id);
        setProduct(data);
      } catch {
        alert('Product not found');
        navigate('/admin/products');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProduct(id, product);
      alert('✅ Product updated successfully');
      navigate('/admin/products');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: name === 'price' || name === 'countInStock' ? Number(value) : value }));
  };

  if (loading || !product) return <div className="text-gold text-center py-8">Loading product details...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-6">Edit Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-surface border border-border rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted mb-1">Name</label>
            <input name="name" value={product.name} onChange={handleChange} className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Slug</label>
            <input name="slug" value={product.slug} onChange={handleChange} className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Price ($)</label>
            <input type="number" step="0.01" name="price" value={product.price} onChange={handleChange} className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Category</label>
            <input name="category" value={product.category} onChange={handleChange} className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Count in Stock</label>
            <input type="number" name="countInStock" value={product.countInStock} onChange={handleChange} className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Image URL</label>
            <input name="image" value={product.image} onChange={handleChange} className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
          </div>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Description</label>
          <textarea name="description" value={product.description} onChange={handleChange} rows="4" className="w-full px-3 py-2 bg-obsidian border border-border rounded text-white focus:ring-2 focus:ring-gold focus:outline-none" required />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="px-6 py-2 bg-gold text-obsidian font-semibold rounded hover:bg-gold-light transition disabled:opacity-50">
            {saving ? 'Saving...' : '💾 Save Changes'}
          </button>
          <button type="button" onClick={() => navigate('/admin/products')} className="px-6 py-2 bg-border text-white rounded hover:bg-muted transition">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
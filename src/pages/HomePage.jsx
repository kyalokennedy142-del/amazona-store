// src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/products';
import ProductCard from '../components/product/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Is backend running?');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  if (loading) return <div className="p-8 text-center text-gold">Loading products...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="bg-obsidian rounded-2xl p-8 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Welcome to Amazona</h1>
        <p className="text-muted">Discover premium tech & lifestyle.</p>
      </section>

      {/* Products Grid */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
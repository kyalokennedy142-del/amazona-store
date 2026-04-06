// src/pages/ProductPage.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../services/products'; // Removed fetchProductById
import { useCartStore } from '../store/cartStore';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCartStore();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        // Fetch all and find by slug (simple for now)
        const products = await fetchProducts();
        const found = products.find(p => p.slug === slug);
        setProduct(found);
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity });
      navigate('/cart');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading product...</div>;
  if (!product) return (
    <div className="p-8 text-center">
      <h2 className="text-2xl text-red-500">Product not found</h2>
      <Link to="/" className="text-gold hover:underline mt-4 inline-block">← Back to Shop</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-gold mb-6">
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 bg-surface border border-border rounded-2xl p-6">
        <div className="aspect-square bg-border rounded-xl overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-white">{product.name}</h1>
          
          <div className="flex items-center gap-2 text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
            ))}
            <span className="text-muted text-sm">({product.numReviews} reviews)</span>
          </div>

          <div className="text-4xl font-bold text-gold">${product.price.toFixed(2)}</div>
          <p className="text-muted leading-relaxed">{product.description}</p>

          <div className={`text-sm font-medium ${product.countInStock > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {product.countInStock > 0 ? '✅ In Stock' : '❌ Out of Stock'}
          </div>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-4">
              <label className="text-white">Quantity:</label>
              <select 
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="bg-obsidian border border-border rounded-lg px-3 py-2 text-white"
              >
                {[...Array(Math.min(product.countInStock, 10))].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-semibold transition ${
              product.countInStock > 0 ? 'bg-gold text-obsidian hover:bg-gold-light' : 'bg-border text-muted cursor-not-allowed'
            }`}
          >
            <ShoppingCart size={20} />
            {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}
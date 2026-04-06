// src/pages/ProductPage.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../services/products';
import { useCartStore } from '../store/cartStore';
import { ArrowLeft, ShoppingCart, Star, Heart, Share2 } from 'lucide-react';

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

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center text-gold">Loading product...</div>;
  if (!product) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 gradient-bg-dark rounded-3xl border border-border/30">
      <h2 className="text-2xl text-red-400 mb-4">Product not found</h2>
      <Link to="/" className="text-gold hover:underline">← Back to Shop</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-gold mb-8 transition">
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="gradient-card-dark rounded-3xl p-6 md:p-8 border border-border/30">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative group">
            <div className="aspect-square bg-linear-to-br from-border/50 to-border/20 rounded-2xl overflow-hidden border border-border/30">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            {/* Quick Actions */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-3 bg-white/10 backdrop-blur rounded-full hover:bg-white/20 transition">
                <Heart size={18} className="text-white" />
              </button>
              <button className="p-3 bg-white/10 backdrop-blur rounded-full hover:bg-white/20 transition">
                <Share2 size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <span className="text-gold text-sm font-medium uppercase tracking-wider">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-white mt-2">{product.name}</h1>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "#ffd700" : "none"} className={i < Math.floor(product.rating) ? 'text-gold' : 'text-border'} />
                ))}
              </div>
              <span className="text-muted text-sm">({product.numReviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-gold">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-muted line-through text-lg">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-muted leading-relaxed">{product.description}</p>

            {/* Stock Status */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
              product.countInStock > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {product.countInStock > 0 ? '✅ In Stock' : '❌ Out of Stock'}
              {product.countInStock <= 10 && product.countInStock > 0 && (
                <span className="text-xs opacity-80">Only {product.countInStock} left!</span>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            {product.countInStock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-white font-medium">Quantity:</label>
                  <select 
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="bg-white/10 border border-border/50 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-gold outline-none"
                  >
                    {[...Array(Math.min(product.countInStock, 10))].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20"
                >
                  <ShoppingCart size={20} />
                  Add to Cart • ${(product.price * quantity).toFixed(2)}
                </button>
              </div>
            )}

            {/* Meta Info */}
            <div className="pt-6 border-t border-border/30 text-sm text-muted space-y-2">
              <p>🚚 Free shipping on orders over $100</p>
              <p>🔄 30-day return policy</p>
              <p>🔒 Secure payment via PayPal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
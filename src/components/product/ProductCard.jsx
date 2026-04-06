// src/components/product/ProductCard.jsx
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link 
      to={`/product/${product.slug}`}
      className="block bg-surface border border-border rounded-xl overflow-hidden hover:border-gold transition group"
    >
      <div className="aspect-square bg-border overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x500?text=Product+Image&font=roboto&bg=1a1a2e&fg=ffd700';
          }}
        />
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-medium text-white line-clamp-2">{product.name}</h3>
        <div className="text-gold text-sm">⭐ {product.rating} ({product.numReviews})</div>
        <div className="text-xl font-bold text-gold">${product.price.toFixed(2)}</div>
      </div>
    </Link>
  );
}
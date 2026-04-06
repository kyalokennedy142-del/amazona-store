import { useState, useEffect } from 'react';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import { useProductStore } from '../store/productStore'; // Assuming you have a product store or fetch directly

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  
  // Mock fetch or hook
  useEffect(() => {
    // Replace with actual fetch logic
    // fetch('/api/products').then(...)
  }, []);

  const filteredProducts = products.filter(p => 
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0">
          <ProductFilter 
            searchQuery={searchQuery} setSearchQuery={setSearchQuery}
            category={category} setCategory={setCategory}
            categories={['Electronics', 'Fashion', 'Home']} // Dynamic later
          />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white mb-6">Shop All Products</h1>
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  );
}
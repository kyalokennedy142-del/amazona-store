// src/services/products.js
import axios from 'axios';
import { getCachedData, setCachedData } from '../utils/cache';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'development' ? 'http://localhost:5000/api' : 'https://amazona-backend-syuo.onrender.com/api'),
});

// Fetch all products
export const fetchProducts = async () => {
  const cacheKey = 'all-products';
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  const { data } = await api.get('/products');
  setCachedData(cacheKey, data);
  return data;
};

// Fetch limited products for homepage (faster loading)
export const fetchFeaturedProducts = async (limit = 8) => {
  const cacheKey = `featured-products-${limit}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  const { data } = await api.get(`/products?limit=${limit}`);
  setCachedData(cacheKey, data);
  return data;
};

// Fetch single product by ID
export const fetchProductById = async (id) => {
  const cacheKey = `product-${id}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  const { data } = await api.get(`/products/${id}`);
  setCachedData(cacheKey, data);
  return data;
};

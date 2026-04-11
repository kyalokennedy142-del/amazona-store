// src/services/products.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'development' ? 'http://localhost:5000/api' : 'https://amazona-backend-syuo.onrender.com/api'),
});

// Fetch all products
export const fetchProducts = async () => {
  const { data } = await api.get('/products');
  return data;
};

// Fetch single product by ID
export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

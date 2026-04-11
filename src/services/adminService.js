// src/services/adminService.js
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'development' ? 'http://localhost:5000/api' : 'https://amazona-backend-syuo.onrender.com/api') });

// Attach JWT automatically
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchAdminProducts = async () => {
  const { data } = await api.get('/admin/products');
  return data;
};

export const fetchAdminProduct = async (id) => {
  const { data } = await api.get(`/admin/products/${id}`);
  return data;
};

export const updateProduct = async (id, productData) => {
  const { data } = await api.put(`/admin/products/${id}`, productData);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/admin/products/${id}`);
  return data;
};

export const createProduct = async () => {
  const { data } = await api.post('/admin/products', {
    name: 'New Product',
    price: 0,
    category: 'General',
    countInStock: 0,
  });
  return data;
};
// ... existing code ...

// USERS
export const fetchAdminUsers = async () => {
  const { data } = await api.get('/admin/users');
  return data;
};

export const updateUserRole = async (id, isAdmin) => {
  const { data } = await api.put(`/admin/users/${id}`, { isAdmin });
  return data;
};

export const deleteUser = async (id) => {
  const { data } = await api.delete(`/admin/users/${id}`);
  return data;
};

// ORDERS
export const fetchAdminOrders = async () => {
  const { data } = await api.get('/admin/orders');
  return data;
};

export const markOrderDelivered = async (id) => {
  const { data } = await api.put(`/admin/orders/${id}/deliver`);
  return data;
};
// Fetch real dashboard stats
export const fetchDashboardStats = async () => {
  const { data } = await api.get('/admin/stats');
  return data;
};
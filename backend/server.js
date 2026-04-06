// backend/server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

// Route imports
import productRoutes from './src/routes/productRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';
import adminProductRoutes from './src/routes/adminProductRoutes.js';
import adminUserRoutes from './src/routes/adminUserRoutes.js';
import adminOrderRoutes from './src/routes/adminOrderRoutes.js';
import adminDashboardRoutes from './src/routes/adminDashboardRoutes.js'; // ← CRITICAL
import paymentRoutes from './src/routes/paymentRoutes.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// Allow GitHub Pages + Render + localhost
app.use(cors({
  origin: [
    'https://kyalokennedy142-del.github.io', // ✅ GitHub Pages production
    'http://localhost:5174', // ✅ Your dev server port
    'http://localhost:4173', // ✅ Vite preview port
    'http://127.0.0.1:4173', // ✅ Alternative preview URL
    'http://localhost:5000', // ✅ Backend self-reference
    'https://amazona-backend-syuo.onrender.com', // ✅ Render production
  ],
  credentials: true, // Allow cookies and auth headers
}));

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};
connectDB();

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'online', message: '🛒 Amazona API Ready', port: PORT });
});// In backend/server.js, before app.listen():
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Amazona backend is running',
    timestamp: new Date().toISOString()
  });
});

// ─────────────────────────────────────
// ROUTE MOUNTS (Order matters!)
// ─────────────────────────────────────
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Admin routes
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/admin/users', adminUserRoutes);
app.use('/api/admin/orders', adminOrderRoutes);
app.use('/api/admin/stats', adminDashboardRoutes); // ← THIS IS THE FIX

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🗺️ Available admin routes:`);
  console.log(`   GET /api/admin/stats`);
  console.log(`   GET /api/admin/products`);
  console.log(`   GET /api/admin/users`);
  console.log(`   GET /api/admin/orders`);
});
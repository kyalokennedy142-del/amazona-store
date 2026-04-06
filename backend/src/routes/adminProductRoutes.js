// backend/src/routes/adminProductRoutes.js
import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import Product from '../models/Product.js';

const router = express.Router();

// GET all products (admin)
router.get('/', protect, admin, async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create product (admin)
router.post('/', protect, admin, async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name || 'New Product',
      slug: req.body.slug || `new-product-${Date.now()}`,
      description: req.body.description || '',
      price: req.body.price || 0,
      image: req.body.image || 'https://via.placeholder.com/500',
      category: req.body.category || 'General',
      countInStock: req.body.countInStock || 0,
    });
    const created = await product.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update product (admin)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    product.name = req.body.name ?? product.name;
    product.slug = req.body.slug ?? product.slug;
    product.description = req.body.description ?? product.description;
    product.price = req.body.price ?? product.price;
    product.image = req.body.image ?? product.image;
    product.category = req.body.category ?? product.category;
    product.countInStock = req.body.countInStock ?? product.countInStock;

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE product (admin)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
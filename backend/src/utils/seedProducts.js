// backend/src/utils/seedProducts.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

// Load environment variables so we can read MONGODB_URI
dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    slug: 'wireless-bluetooth-headphones',
    description: 'Premium noise-canceling headphones with 30-hour battery life.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    countInStock: 25,
    rating: 4.5,
    numReviews: 128
  },
  {
    name: 'Smart Fitness Watch',
    slug: 'smart-fitness-watch',
    description: 'Track your health metrics, receive notifications, and stay connected.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    countInStock: 15,
    rating: 4.7,
    numReviews: 94
  },
  {
    name: 'Organic Cotton T-Shirt',
    slug: 'organic-cotton-t-shirt',
    description: 'Soft, breathable, and sustainably sourced cotton tee.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Clothing',
    countInStock: 50,
    rating: 4.3,
    numReviews: 215
  },
  {
    name: 'Stainless Steel Water Bottle',
    slug: 'stainless-steel-water-bottle',
    description: 'Insulated bottle keeps drinks cold for 24 hours.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    category: 'Home',
    countInStock: 40,
    rating: 4.8,
    numReviews: 167
  },
  {
    name: 'Mechanical Gaming Keyboard',
    slug: 'mechanical-gaming-keyboard',
    description: 'RGB backlit, tactile switches, programmable keys.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1587829741301-d4f66a4c1c7d?w=500',
    category: 'Electronics',
    countInStock: 12,
    rating: 4.6,
    numReviews: 83
  },
  {
    name: 'Yoga Mat Premium',
    slug: 'yoga-mat-premium',
    description: 'Non-slip, eco-friendly mat with extra cushioning.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    category: 'Sports',
    countInStock: 30,
    rating: 4.4,
    numReviews: 142
  }
];

const seedProducts = async () => {
  try {
    // 1️⃣ CONNECT TO MONGODB FIRST
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB for seeding...');

    // 2️⃣ CLEAR EXISTING DATA
    await Product.deleteMany({});
    console.log('🗑️ Cleared old products');

    // 3️⃣ INSERT NEW DATA
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${inserted.length} products`);

    // 4️⃣ DISCONNECT CLEANLY
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);

  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();
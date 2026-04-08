/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = 'daraz-clone-secret-key';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock Databases
  const users: any[] = [];
  const products = [
    // ... existing products
    {
      id: 'p1',
      name: 'Wireless Noise Cancelling Headphones',
      description: 'Premium sound quality with active noise cancellation.',
      price: 199.99,
      originalPrice: 249.99,
      discount: 20,
      rating: 4.8,
      reviewCount: 1250,
      images: ['https://picsum.photos/seed/headphones/400/400'],
      category: 'Electronics',
      stock: 50,
      isFlashSale: true,
      sellerId: 's1',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'p2',
      name: 'Smart Watch Series 7',
      description: 'Stay connected and track your fitness with ease.',
      price: 349.00,
      rating: 4.6,
      reviewCount: 890,
      images: ['https://picsum.photos/seed/watch/400/400'],
      category: 'Electronics',
      stock: 30,
      sellerId: 's2',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'p3',
      name: 'Cotton Casual T-Shirt',
      description: 'Comfortable and stylish for everyday wear.',
      price: 19.99,
      originalPrice: 29.99,
      discount: 33,
      rating: 4.2,
      reviewCount: 450,
      images: ['https://picsum.photos/seed/tshirt/400/400'],
      category: 'Fashion',
      stock: 100,
      isFlashSale: true,
      sellerId: 's1',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'p4',
      name: 'Ergonomic Office Chair',
      description: 'Supportive design for long working hours.',
      price: 159.99,
      rating: 4.5,
      reviewCount: 670,
      images: ['https://picsum.photos/seed/chair/400/400'],
      category: 'Home & Living',
      stock: 15,
      sellerId: 's3',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'p5',
      name: 'Organic Face Serum',
      description: 'Natural ingredients for glowing skin.',
      price: 24.50,
      originalPrice: 35.00,
      discount: 30,
      rating: 4.9,
      reviewCount: 2100,
      images: ['https://picsum.photos/seed/serum/400/400'],
      category: 'Health & Beauty',
      stock: 200,
      isFlashSale: true,
      sellerId: 's4',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'p6',
      name: 'Stainless Steel Water Bottle',
      description: 'Eco-friendly and keeps drinks cold for 24 hours.',
      price: 14.99,
      rating: 4.7,
      reviewCount: 150,
      images: ['https://picsum.photos/seed/bottle/400/400'],
      category: 'Sports & Outdoor',
      stock: 75,
      sellerId: 's2',
      createdAt: new Date().toISOString(),
    },
  ];

  // API Routes
  app.get('/api/products', (req, res) => {
    res.json(products);
  });

  app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  });

  app.get('/api/categories', (req, res) => {
    const categories = [
      { id: '1', name: 'Electronics', icon: 'Laptop', slug: 'electronics' },
      { id: '2', name: 'Fashion', icon: 'Shirt', slug: 'fashion' },
      { id: '3', name: 'Home & Living', icon: 'Home', slug: 'home-living' },
      { id: '4', name: 'Health & Beauty', icon: 'Sparkles', slug: 'health-beauty' },
      { id: '5', name: 'Sports & Outdoor', icon: 'Trophy', slug: 'sports-outdoor' },
      { id: '6', name: 'Groceries', icon: 'ShoppingBasket', slug: 'groceries' },
      { id: '7', name: 'Toys & Games', icon: 'Gamepad2', slug: 'toys-games' },
      { id: '8', name: 'Automotive', icon: 'Car', slug: 'automotive' },
    ];
    res.json(categories);
  });

  // Auth Routes
  app.post('/api/auth/signup', async (req, res) => {
    const { email, password, name } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { id: Date.now().toString(), email, password: hashedPassword, name, role: 'customer' };
    users.push(user);
    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

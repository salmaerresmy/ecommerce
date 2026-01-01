// server.js - Backend Express.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Base de données simulée
let products = [
  { id: 1, name: 'Laptop Pro', price: 1299, category: 'Électronique', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', stock: 10 },
  { id: 2, name: 'Smartphone X', price: 899, category: 'Électronique', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', stock: 15 },
  { id: 3, name: 'Casque Audio', price: 199, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 20 },
  { id: 4, name: 'Montre Connectée', price: 299, category: 'Accessoires', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 12 },
  { id: 5, name: 'Tablette Pro', price: 699, category: 'Électronique', image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400', stock: 8 },
  { id: 6, name: 'Appareil Photo', price: 1499, category: 'Photo', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400', stock: 5 }
];

let orders = [];
let users = [];

// Routes Produits
app.get('/api/products', (req, res) => {
  const { category, search } = req.query;
  let filtered = [...products];
  
  if (category) filtered = filtered.filter(p => p.category === category);
  if (search) filtered = filtered.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  
  res.json(filtered);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Produit non trouvé' });
  res.json(product);
});

// Routes Commandes
app.post('/api/orders', (req, res) => {
  const { items, total, customer } = req.body;
  
  // Vérifier le stock
  for (let item of items) {
    const product = products.find(p => p.id === item.id);
    if (!product || product.stock < item.quantity) {
      return res.status(400).json({ error: 'Stock insuffisant' });
    }
  }
  
  // Mettre à jour le stock
  items.forEach(item => {
    const product = products.find(p => p.id === item.id);
    product.stock -= item.quantity;
  });
  
  const order = {
    id: orders.length + 1,
    items,
    total,
    customer,
    status: 'En traitement',
    date: new Date().toISOString()
  };
  
  orders.push(order);
  res.status(201).json(order);
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Catégories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
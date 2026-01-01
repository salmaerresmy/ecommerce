import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, X, Check, Trash2, Plus, Minus, Heart, Moon, Sun, BarChart3, Users, DollarSign, Package, TrendingUp, Filter, ShoppingBag, Star, Activity, PieChart, Calendar } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

const API_URL = 'http://localhost:3001/api';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [categories, setCategories] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [notification, setNotification] = useState(null);
  const [orders, setOrders] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: ''
  });

  const salesData = [
    { month: 'Jan', sales: 4000, orders: 24, customers: 18 },
    { month: 'Fév', sales: 3000, orders: 18, customers: 15 },
    { month: 'Mar', sales: 5000, orders: 32, customers: 28 },
    { month: 'Avr', sales: 7000, orders: 45, customers: 35 },
    { month: 'Mai', sales: 6000, orders: 38, customers: 30 },
    { month: 'Juin', sales: 8000, orders: 52, customers: 42 }
  ];

  const topProducts = [
    { name: 'Laptop Pro', sales: 45, revenue: 58455 },
    { name: 'Smartphone X', sales: 38, revenue: 34162 },
    { name: 'Casque Audio', sales: 52, revenue: 10348 },
    { name: 'Montre Connectée', sales: 28, revenue: 8372 },
    { name: 'Tablette Pro', sales: 22, revenue: 15378 }
  ];

  const COLORS = ['#8B5CF6', '#EC4899', '#06B6D4', '#10B981', '#F59E0B'];

  const loadProducts = async () => {
    try {
      let url = `${API_URL}/products?`;
      if (selectedCategory !== 'all') url += `category=${selectedCategory}&`;
      if (searchTerm) url += `search=${searchTerm}`;
      
      const response = await fetch(url);
      const data = await response.json();
      setProducts(data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      const mockProducts = [
        { id: 1, name: 'Laptop Pro', price: 1299, category: 'Électronique', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', stock: 10, rating: 4.5, sales: 45 },
        { id: 2, name: 'Smartphone X', price: 899, category: 'Électronique', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', stock: 15, rating: 4.8, sales: 38 },
        { id: 3, name: 'Casque Audio', price: 199, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 20, rating: 4.3, sales: 52 },
        { id: 4, name: 'Montre Connectée', price: 299, category: 'Accessoires', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 12, rating: 4.6, sales: 28 },
        { id: 5, name: 'Tablette Pro', price: 699, category: 'Électronique', image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400', stock: 8, rating: 4.4, sales: 22 },
        { id: 6, name: 'Appareil Photo', price: 1499, category: 'Photo', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400', stock: 5, rating: 4.9, sales: 15 }
      ];
      setProducts(mockProducts);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/categories`);
      const data = await response.json();
      setCategories(['all', ...data]);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setCategories(['all', 'Électronique', 'Audio', 'Accessoires', 'Photo']);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await loadProducts();
      await loadCategories();
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, searchTerm]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showNotification(`${product.name} ajouté au panier! 🛒`);
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
      showNotification(`${product.name} retiré des favoris`, 'info');
    } else {
      setWishlist([...wishlist, product]);
      showNotification(`${product.name} ajouté aux favoris! ❤️`);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.id !== productId));
    showNotification('Produit retiré des favoris', 'info');
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCheckout = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.address) {
      showNotification('Veuillez remplir tous les champs', 'error');
      return;
    }
    
    const order = {
      id: Date.now(),
      items: cart,
      total: getCartTotal(),
      customer: customerInfo,
      date: new Date().toISOString()
    };
    
    setOrders([...orders, order]);
    setOrderConfirmed(true);
    showNotification('Commande confirmée! 🎉');
    
    setTimeout(() => {
      setCart([]);
      setShowCheckout(false);
      setShowCart(false);
      setOrderConfirmed(false);
      setCustomerInfo({ name: '', email: '', address: '' });
    }, 3000);
  };

  const filteredProducts = products.filter(p => 
    p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  const stats = {
    totalSales: orders.reduce((sum, order) => sum + order.total, 0) + 127500,
    totalOrders: orders.length + 185,
    totalCustomers: new Set(orders.map(o => o.customer.email)).size + 142,
    avgOrder: (orders.reduce((sum, order) => sum + order.total, 0) + 127500) / (orders.length + 185),
    todaySales: 5420,
    growthRate: 23.5,
    activeProducts: products.length
  };

  const categoryData = categories.filter(c => c !== 'all').map((cat, i) => ({
    name: cat,
    value: Math.floor(Math.random() * 50) + 20,
    fill: COLORS[i % COLORS.length]
  }));

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl ${
          notification.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
          notification.type === 'error' ? 'bg-gradient-to-r from-red-500 to-pink-600' :
          'bg-gradient-to-r from-blue-500 to-purple-600'
        } text-white font-bold`}>
          {notification.message}
        </div>
      )}

      <header className={`${darkMode ? 'bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900' : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600'} shadow-lg sticky top-0 z-40`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl md:text-3xl font-bold text-white animate-pulse whitespace-nowrap">🛒 TechStore </h1>
            
            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-purple-500 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all">
                {darkMode ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-white" />}
              </button>
              
              <button 
                onClick={() => setShowAdminDashboard(!showAdminDashboard)} 
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all text-white font-semibold"
              >
                <Activity className="w-5 h-5" />
                Dashboard
              </button>

              <button onClick={() => setShowCart(!showCart)} className="relative p-3 bg-white text-purple-600 hover:bg-purple-50 rounded-full transition-all duration-300 hover:scale-110 shadow-lg">
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center animate-bounce font-bold">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>

              <button onClick={() => setShowWishlist(!showWishlist)} className="relative p-3 bg-white text-pink-600 hover:bg-pink-50 rounded-full transition-all duration-300 hover:scale-110 shadow-lg">
                <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-current' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {showAdminDashboard && (
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b shadow-lg p-6`}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <Activity className="w-8 h-8 text-purple-600" /> Tableau de Bord Admin
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{new Date().toLocaleDateString('fr-FR')}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-10 h-10" />
                  <TrendingUp className="w-6 h-6" />
                </div>
                <p className="text-sm opacity-90 mb-1">Ventes Totales</p>
                <p className="text-4xl font-bold mb-2">{stats.totalSales.toFixed(0)}€</p>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+{stats.growthRate}% ce mois</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-2">
                  <ShoppingBag className="w-10 h-10" />
                  <Activity className="w-6 h-6" />
                </div>
                <p className="text-sm opacity-90 mb-1">Total Commandes</p>
                <p className="text-4xl font-bold mb-2">{stats.totalOrders}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span>Aujourd'hui: {stats.todaySales}€</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-10 h-10" />
                  <Star className="w-6 h-6" />
                </div>
                <p className="text-sm opacity-90 mb-1">Clients</p>
                <p className="text-4xl font-bold mb-2">{stats.totalCustomers}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span>Clients actifs</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-2">
                  <Package className="w-10 h-10" />
                  <BarChart3 className="w-6 h-6" />
                </div>
                <p className="text-sm opacity-90 mb-1">Panier Moyen</p>
                <p className="text-4xl font-bold mb-2">{stats.avgOrder.toFixed(0)}€</p>
                <div className="flex items-center gap-2 text-sm">
                  <span>Produits actifs: {stats.activeProducts}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-xl shadow-lg`}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  Évolution des Ventes Mensuelles
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#E5E7EB'} />
                    <XAxis dataKey="month" stroke={darkMode ? '#9CA3AF' : '#6B7280'} />
                    <YAxis stroke={darkMode ? '#9CA3AF' : '#6B7280'} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: darkMode ? '#1F2937' : '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Area type="monotone" dataKey="sales" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-xl shadow-lg`}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Commandes et Clients
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#E5E7EB'} />
                    <XAxis dataKey="month" stroke={darkMode ? '#9CA3AF' : '#6B7280'} />
                    <YAxis stroke={darkMode ? '#9CA3AF' : '#6B7280'} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: darkMode ? '#1F2937' : '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="orders" fill="#06B6D4" name="Commandes" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="customers" fill="#EC4899" name="Clients" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className={`lg:col-span-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-xl shadow-lg`}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Produits les Plus Vendus
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={`${darkMode ? 'bg-gray-800' : 'bg-purple-50'}`}>
                        <th className="p-3 font-bold text-left">Produit</th>
                        <th className="p-3 font-bold text-left">Ventes</th>
                        <th className="p-3 font-bold text-left">Revenus</th>
                        <th className="p-3 font-bold text-left">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topProducts.map((product, index) => (
                        <tr key={index} className={`border-b ${darkMode ? 'border-gray-600' : 'border-gray-200'} hover:bg-purple-50/50 transition-colors`}>
                          <td className="p-3 font-semibold">{product.name}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className="font-bold">{product.sales}</span>
                              <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                                <div 
                                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                                  style={{ width: `${(product.sales / 60) * 100}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="p-3 font-bold text-green-600">{product.revenue}€</td>
                          <td className="p-3">
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                              Actif
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-xl shadow-lg`}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-purple-500" />
                  Distribution par Catégories
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RechartsPie>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPie>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {categoryData.map((cat, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span>{cat.name}</span>
                      </div>
                      <span className="font-bold">{cat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`${darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-purple-50 to-pink-50'} border-b shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex gap-2 overflow-x-auto flex-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 transform hover:scale-105 font-semibold ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : `${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-purple-700'} shadow-md hover:bg-purple-100`
                  }`}
                >
                  {cat === 'all' ? '✨ Tous' : cat}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-white'} shadow-md hover:shadow-lg transition-all flex items-center gap-2 font-semibold`}
            >
              <Filter className="w-4 h-4" /> Filtres
            </button>
          </div>

          {showFilters && (
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-4 rounded-xl shadow-lg`}>
              <div className="flex items-center gap-4">
                <label className="font-semibold">Prix: {priceRange[0]}€ - {priceRange[1]}€</label>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="flex-1"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-purple-400`}
            >
              <div className="relative overflow-hidden group">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white transition-all shadow-lg"
                >
                  <Heart className={`w-5 h-5 ${wishlist.find(item => item.id === product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-600'}`} />
                </button>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                <p className="text-purple-600 text-sm mb-2 font-semibold">📦 {product.category}</p>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(product.rating || 4) ? 'text-yellow-400' : 'text-gray-300'}>⭐</span>
                  ))}
                  <span className="text-sm ml-2">{product.rating || 4}/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {product.price}€
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`px-5 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 font-semibold ${
                      product.stock === 0
                        ? 'bg-gray-300 cursor-not-allowed text-gray-600'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg'
                    }`}
                  >
                    {product.stock === 0 ? '❌ Rupture' : '🛒 Ajouter'}
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? 'bg-green-500' : 'bg-orange-500'} animate-pulse`}></div>
                  <p className="text-xs text-gray-600 font-medium">
                    {product.stock > 5 ? '✅ En stock' : '⚠️ Stock limité'} ({product.stock})
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Liste des Favoris */}
      {showWishlist && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm" onClick={() => setShowWishlist(false)} />
          <div className={`absolute right-0 top-0 h-full w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-b from-pink-50 to-white'} shadow-2xl`}>
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-5 border-b-2 border-pink-200 bg-gradient-to-r from-pink-600 to-purple-600">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">❤️ Mes Favoris</h2>
                <button onClick={() => setShowWishlist(false)} className="p-2 hover:bg-white/20 rounded-full transition-all">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {wishlist.length === 0 ? (
                  <div className="text-center mt-16">
                    <div className="text-6xl mb-4">❤️</div>
                    <p className="text-gray-500 text-lg">Aucun favori</p>
                    <p className="text-gray-400 text-sm mt-2">Ajoutez des produits à vos favoris!</p>
                  </div>
                ) : (
                  wishlist.map((item) => (
                    <div 
                      key={item.id}
                      className={`flex gap-4 mb-4 p-4 ${darkMode ? 'bg-gray-700' : 'bg-white'} rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-2 border-pink-100`}
                    >
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg shadow-md" />
                      <div className="flex-1">
                        <h3 className="font-bold">{item.name}</h3>
                        <p className="text-pink-600 font-bold text-lg mb-2">{item.price}€</p>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < Math.floor(item.rating || 4) ? 'text-yellow-400 text-sm' : 'text-gray-300 text-sm'}>⭐</span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              addToCart(item);
                              removeFromWishlist(item.id);
                            }} 
                            className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-md text-sm font-semibold"
                          >
                            🛒 Ajouter au panier
                          </button>
                          <button 
                            onClick={() => removeFromWishlist(item.id)} 
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {wishlist.length > 0 && (
                <div className={`border-t-2 border-pink-200 p-5 ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-pink-50 to-purple-50'}`}>
                  <button
                    onClick={() => {
                      wishlist.forEach(item => addToCart(item));
                      setWishlist([]);
                      setShowWishlist(false);
                      showNotification('Tous les favoris ajoutés au panier! 🎉');
                    }}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-4 rounded-xl hover:from-purple-600 hover:to-pink-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    ✨ Tout ajouter au panier
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Panier */}
      {showCart && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm" onClick={() => setShowCart(false)} />
          <div className={`absolute right-0 top-0 h-full w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-b from-purple-50 to-white'} shadow-2xl`}>
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-5 border-b-2 border-purple-200 bg-gradient-to-r from-purple-600 to-pink-600">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">🛒 Mon Panier</h2>
                <button onClick={() => setShowCart(false)} className="p-2 hover:bg-white/20 rounded-full transition-all">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="text-center mt-16">
                    <div className="text-6xl mb-4">🛒</div>
                    <p className="text-gray-500 text-lg">Votre panier est vide</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div 
                      key={item.id}
                      className={`flex gap-4 mb-4 p-4 ${darkMode ? 'bg-gray-700' : 'bg-white'} rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-2 border-purple-100`}
                    >
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg shadow-md" />
                      <div className="flex-1">
                        <h3 className="font-bold">{item.name}</h3>
                        <p className="text-purple-600 font-bold text-lg">{item.price}€</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-md">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-1 bg-purple-100 rounded-lg font-bold text-purple-700">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-md">
                            <Plus className="w-4 h-4" />
                          </button>
                          <button onClick={() => removeFromCart(item.id)} className="ml-auto p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className={`border-t-2 border-purple-200 p-5 ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-purple-50 to-pink-50'}`}>
                  <div className="flex justify-between mb-4 text-2xl font-bold">
                    <span>Total:</span>
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{getCartTotal().toFixed(2)}€</span>
                  </div>
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    ✅ Valider la commande
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Checkout */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm" onClick={() => setShowCheckout(false)} />
          <div className={`relative ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 max-w-md w-full shadow-2xl`}>
            {orderConfirmed ? (
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce shadow-lg">
                  <Check className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Commande confirmée! 🎉
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-lg`}>Merci pour votre achat</p>
              </div>
            ) : (
              <div>
                <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  🎯 Finaliser la commande
                </h2>
                <div>
                  <div className="mb-5">
                    <label className="block text-sm font-bold mb-2">👤 Nom complet</label>
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      className={`w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 ${darkMode ? 'bg-gray-700 text-white' : 'bg-white'}`}
                      placeholder="Votre nom"
                    />
                  </div>
                  <div className="mb-5">
                    <label className="block text-sm font-bold mb-2">📧 Email</label>
                    <input
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                      className={`w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 ${darkMode ? 'bg-gray-700 text-white' : 'bg-white'}`}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="mb-5">
                    <label className="block text-sm font-bold mb-2">🏠 Adresse</label>
                    <textarea
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      className={`w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 ${darkMode ? 'bg-gray-700 text-white' : 'bg-white'}`}
                      rows="3"
                      placeholder="Adresse complète"
                    />
                  </div>
                  <div className="flex justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl mb-5">
                    <span className="text-lg font-bold">Total:</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {getCartTotal().toFixed(2)}€
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    🎉 Confirmer la commande
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
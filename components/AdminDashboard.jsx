import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, User, LogOut, Package, Folder, BookOpen, ShoppingBag, 
  Plus, Edit, Trash2, Upload, DollarSign, Check, X, Eye, ChevronDown, RefreshCw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('aurelle_admin_token') || '');
  const [username, setUsername] = useState(localStorage.getItem('aurelle_admin_username') || '');
  
  // Login Form State
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState('overview');

  // Database Data States
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [journal, setJournal] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Edit / Add States
  const [editProduct, setEditProduct] = useState(null);
  const [editCollection, setEditCollection] = useState(null);
  const [editArticle, setEditArticle] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // View Order Modal State
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Stats
  const [stats, setStats] = useState({
    revenue: 0,
    ordersCount: 0,
    productsCount: 0,
    articlesCount: 0
  });

  // Verify token on load
  useEffect(() => {
    if (token) {
      verifyToken();
    }
  }, [token]);

  // Load dashboard data when authenticated
  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token, activeTab]);

  const verifyToken = async () => {
    try {
      const res = await fetch('/api/auth/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        handleLogout();
      }
    } catch (e) {
      handleLogout();
    }
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const [prodRes, colRes, jourRes, ordRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/collections'),
        fetch('/api/journal'),
        fetch('/api/orders', { headers })
      ]);

      const prods = await prodRes.json();
      const cols = await colRes.json();
      const jour = await jourRes.json();
      const ords = await ordRes.json();

      setProducts(prods);
      setCollections(cols);
      setJournal(jour);
      setOrders(ords);

      // Compute stats
      const totalRevenue = ords
        .filter(o => o.status !== 'Cancelled')
        .reduce((sum, order) => {
          const val = parseFloat(order.total.replace(/[^0-9.]/g, '')) || 0;
          return sum + val;
        }, 0);

      setStats({
        revenue: totalRevenue,
        ordersCount: ords.length,
        productsCount: prods.length,
        articlesCount: jour.length
      });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('aurelle_admin_token', data.token);
        localStorage.setItem('aurelle_admin_username', data.username);
        setToken(data.token);
        setUsername(data.username);
      } else {
        setLoginError(data.message || 'Invalid username or password');
      }
    } catch (err) {
      setLoginError('Server connection error. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('aurelle_admin_token');
    localStorage.removeItem('aurelle_admin_username');
    setToken('');
    setUsername('');
    navigate('/admin');
  };

  // Image upload handler
  const handleImageUpload = async (e, type, setter) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (res.ok) {
        const data = await res.json();
        setter(prev => ({ ...prev, image: data.url }));
      } else {
        alert('Upload failed.');
      }
    } catch (err) {
      console.error('Upload error:', err);
      alert('Error uploading file.');
    } finally {
      setIsUploading(false);
    }
  };

  // CRUD: Products
  const saveProduct = async (e) => {
    e.preventDefault();
    const isNew = !editProduct._id;
    const url = isNew ? '/api/products' : `/api/products/${editProduct._id}`;
    const method = isNew ? 'POST' : 'PUT';

    // Format price if needed (e.g. "4200" -> "$4,200")
    let priceStr = editProduct.price;
    if (!priceStr.startsWith('$')) {
      const parsed = parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
      priceStr = '$' + parsed.toLocaleString();
    }

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...editProduct, price: priceStr })
      });

      if (res.ok) {
        setEditProduct(null);
        fetchDashboardData();
      } else {
        alert('Error saving product');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  // CRUD: Collections
  const saveCollection = async (e) => {
    e.preventDefault();
    const isNew = !editCollection._id;
    const url = isNew ? '/api/collections' : `/api/collections/${editCollection._id}`;
    const method = isNew ? 'POST' : 'PUT';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editCollection)
      });

      if (res.ok) {
        setEditCollection(null);
        fetchDashboardData();
      } else {
        alert('Error saving collection');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteCollection = async (id) => {
    if (!confirm('Are you sure you want to delete this collection?')) return;
    try {
      const res = await fetch(`/api/collections/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  // CRUD: Articles
  const saveArticle = async (e) => {
    e.preventDefault();
    const isNew = !editArticle._id;
    const url = isNew ? '/api/journal' : `/api/journal/${editArticle._id}`;
    const method = isNew ? 'POST' : 'PUT';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editArticle)
      });

      if (res.ok) {
        setEditArticle(null);
        fetchDashboardData();
      } else {
        alert('Error saving article');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteArticle = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      const res = await fetch(`/api/journal/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  // Orders Status Update
  const updateOrderStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchDashboardData();
        // Update expanded modal too
        if (selectedOrder && selectedOrder._id === id) {
          setSelectedOrder(prev => ({ ...prev, status }));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) {
    return (
      <section className="min-h-screen bg-luxury-charcoal flex items-center justify-center p-6 relative overflow-hidden">
        <div className="grain-overlay" />
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-luxury-gold/5 rounded-full filter blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-luxury-gold/3 rounded-full filter blur-[100px]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md w-full glass border border-luxury-white/5 p-12 relative z-10 flex flex-col items-center"
        >
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-serif text-luxury-white uppercase tracking-wider mb-2">Aurelle</h1>
            <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold block">Administrative Console</span>
          </div>

          <form onSubmit={handleLogin} className="w-full space-y-6">
            {loginError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
                {loginError}
              </div>
            )}
            
            <div className="space-y-1">
              <label className="block text-[9px] uppercase tracking-widest text-luxury-gray">Username</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-3.5 text-luxury-gray" />
                <input 
                  type="text"
                  required
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  className="w-full bg-luxury-black border border-luxury-white/10 pl-12 pr-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors"
                  placeholder="admin"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[9px] uppercase tracking-widest text-luxury-gray">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-3.5 text-luxury-gray" />
                <input 
                  type="password"
                  required
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="w-full bg-luxury-black border border-luxury-white/10 pl-12 pr-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-luxury-gold text-luxury-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white hover:text-luxury-charcoal transition-all duration-300 disabled:opacity-50"
            >
              {isLoggingIn ? 'Verifying Identity...' : 'Access Showroom'}
            </button>
          </form>

          <button
            onClick={() => navigate('/')}
            className="mt-8 text-[10px] uppercase tracking-widest text-luxury-gray hover:text-luxury-gold transition-colors"
          >
            Return to Storefront
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-luxury-charcoal text-luxury-white relative overflow-hidden flex flex-col">
      <div className="grain-overlay" />
      
      {/* Header */}
      <header className="border-b border-luxury-white/5 bg-luxury-black/30 backdrop-blur-md px-8 py-5 flex justify-between items-center z-20">
        <div className="flex items-baseline space-x-4">
          <h1 className="text-2xl font-serif text-luxury-white tracking-wider">AURELLE</h1>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-mono">Dashboard</span>
        </div>
        <div className="flex items-center space-x-6">
          <span className="text-xs text-luxury-gray uppercase tracking-wider">Session: <strong className="text-luxury-white">{username}</strong></span>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-xs uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Work Area */}
      <div className="flex-1 flex z-10">
        {/* Sidebar Nav */}
        <aside className="w-64 border-r border-luxury-white/5 bg-luxury-black/10 flex flex-col p-6 space-y-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'overview' ? 'bg-luxury-gold text-luxury-charcoal' : 'text-luxury-gray hover:text-luxury-white hover:bg-luxury-white/5'}`}
          >
            <Package size={16} />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'products' ? 'bg-luxury-gold text-luxury-charcoal' : 'text-luxury-gray hover:text-luxury-white hover:bg-luxury-white/5'}`}
          >
            <Package size={16} />
            <span>Products</span>
          </button>
          <button
            onClick={() => setActiveTab('collections')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'collections' ? 'bg-luxury-gold text-luxury-charcoal' : 'text-luxury-gray hover:text-luxury-white hover:bg-luxury-white/5'}`}
          >
            <Folder size={16} />
            <span>Collections</span>
          </button>
          <button
            onClick={() => setActiveTab('journal')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'journal' ? 'bg-luxury-gold text-luxury-charcoal' : 'text-luxury-gray hover:text-luxury-white hover:bg-luxury-white/5'}`}
          >
            <BookOpen size={16} />
            <span>Journal</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'orders' ? 'bg-luxury-gold text-luxury-charcoal' : 'text-luxury-gray hover:text-luxury-white hover:bg-luxury-white/5'}`}
          >
            <ShoppingBag size={16} />
            <span>Orders</span>
          </button>

          <div className="flex-1 flex flex-col justify-end">
            <button 
              onClick={() => navigate('/')}
              className="w-full text-center border border-luxury-gold/30 hover:border-luxury-gold text-luxury-gold py-3 text-[10px] uppercase tracking-widest transition-all"
            >
              Storefront View
            </button>
          </div>
        </aside>

        {/* Console Content */}
        <main className="flex-1 p-10 overflow-y-auto max-w-7xl">
          {loading && (
            <div className="flex items-center space-x-3 text-luxury-gold text-xs mb-8">
              <RefreshCw className="animate-spin" size={16} />
              <span>Updating console index...</span>
            </div>
          )}

          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-serif mb-2">Showroom Overview</h2>
                <p className="text-luxury-gray text-xs uppercase tracking-widest">Performance metrics & database statistics</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="glass border border-luxury-white/5 p-8 space-y-4">
                  <span className="text-[10px] uppercase tracking-widest text-luxury-gray">Total Revenue</span>
                  <p className="text-3xl font-serif text-luxury-gold">${stats.revenue.toLocaleString()}</p>
                </div>
                <div className="glass border border-luxury-white/5 p-8 space-y-4">
                  <span className="text-[10px] uppercase tracking-widest text-luxury-gray">Orders Received</span>
                  <p className="text-3xl font-serif text-luxury-white">{stats.ordersCount}</p>
                </div>
                <div className="glass border border-luxury-white/5 p-8 space-y-4">
                  <span className="text-[10px] uppercase tracking-widest text-luxury-gray">Active Catalog</span>
                  <p className="text-3xl font-serif text-luxury-white">{stats.productsCount} Objects</p>
                </div>
                <div className="glass border border-luxury-white/5 p-8 space-y-4">
                  <span className="text-[10px] uppercase tracking-widest text-luxury-gray">Journal Articles</span>
                  <p className="text-3xl font-serif text-luxury-white">{stats.articlesCount} Editorials</p>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="glass border border-luxury-white/5 p-8 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-luxury-white/5">
                  <h3 className="text-lg uppercase tracking-widest font-serif">Recent Shipments</h3>
                  <button 
                    onClick={() => setActiveTab('orders')}
                    className="text-[10px] uppercase tracking-widest text-luxury-gold border-b border-luxury-gold pb-1"
                  >
                    View All Orders
                  </button>
                </div>
                {orders.length === 0 ? (
                  <p className="text-luxury-gray text-xs">No orders placed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-luxury-gray">
                      <thead>
                        <tr className="border-b border-luxury-white/5 text-luxury-white uppercase tracking-wider text-[10px]">
                          <th className="pb-3 font-semibold">Order ID</th>
                          <th className="pb-3 font-semibold">Customer</th>
                          <th className="pb-3 font-semibold">Date</th>
                          <th className="pb-3 font-semibold">Amount</th>
                          <th className="pb-3 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-luxury-white/5">
                        {orders.slice(0, 5).map(o => (
                          <tr key={o._id} className="hover:bg-luxury-white/5 transition-colors">
                            <td className="py-4 font-mono font-bold text-luxury-white">{o._id}</td>
                            <td className="py-4 text-luxury-white">{o.customerName}</td>
                            <td className="py-4">{new Date(o.createdAt).toLocaleDateString()}</td>
                            <td className="py-4 text-luxury-gold">{o.total}</td>
                            <td className="py-4">
                              <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-bold ${
                                o.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                                o.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400' :
                                o.status === 'Cancelled' ? 'bg-red-500/10 text-red-400' :
                                'bg-yellow-500/10 text-yellow-400'
                              }`}>
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PRODUCTS CRUD PANEL */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-serif mb-2">Furniture Catalog</h2>
                  <p className="text-luxury-gray text-xs uppercase tracking-widest">Manage store products & collections</p>
                </div>
                <button 
                  onClick={() => setEditProduct({ name: '', price: '', material: '', image: '', description: '', collectionId: '', stock: 10 })}
                  className="bg-luxury-gold text-luxury-charcoal px-5 py-3 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white transition-colors flex items-center space-x-2"
                >
                  <Plus size={14} />
                  <span>Add Product</span>
                </button>
              </div>

              {/* Product Form Modal (or inline drawer) */}
              <AnimatePresence>
                {editProduct && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-luxury-charcoal/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                  >
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="bg-luxury-black border border-luxury-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-10 space-y-8"
                    >
                      <div className="flex justify-between items-center pb-4 border-b border-luxury-white/5">
                        <h3 className="text-xl font-serif text-luxury-white">
                          {editProduct._id ? 'Edit Masterpiece' : 'Introduce New Object'}
                        </h3>
                        <button onClick={() => setEditProduct(null)} className="text-luxury-gray hover:text-luxury-white">
                          <X size={20} />
                        </button>
                      </div>

                      <form onSubmit={saveProduct} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Product Name</label>
                            <input 
                              type="text"
                              required
                              value={editProduct.name}
                              onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Price (e.g. $4,200 or 4200)</label>
                            <input 
                              type="text"
                              required
                              value={editProduct.price}
                              onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Material / Composition</label>
                            <input 
                              type="text"
                              required
                              value={editProduct.material}
                              onChange={(e) => setEditProduct({ ...editProduct, material: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                              placeholder="Carrara Marble / Solid Walnut"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Collection Category</label>
                            <select
                              value={editProduct.collectionId || ''}
                              onChange={(e) => setEditProduct({ ...editProduct, collectionId: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-3 text-xs focus:outline-none focus:border-luxury-gold text-luxury-white uppercase tracking-wider font-semibold"
                            >
                              <option value="">No Collection</option>
                              {collections.map(c => (
                                <option key={c._id} value={c._id}>{c.title}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Product Description</label>
                          <textarea 
                            value={editProduct.description}
                            onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                            rows="3"
                            className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Image Source (URL or Upload)</label>
                            <input 
                              type="text"
                              required
                              value={editProduct.image}
                              onChange={(e) => setEditProduct({ ...editProduct, image: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold mb-2 text-luxury-gray"
                              placeholder="https://images.unsplash.com/..."
                            />
                            
                            <div className="flex items-center space-x-3">
                              <label className="flex items-center space-x-2 bg-luxury-white/5 hover:bg-luxury-white/10 px-4 py-2 text-xs cursor-pointer border border-luxury-white/10 uppercase tracking-widest font-semibold transition-all">
                                <Upload size={14} className="text-luxury-gold" />
                                <span>Upload Image</span>
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={(e) => handleImageUpload(e, 'product', setEditProduct)}
                                />
                              </label>
                              {isUploading && <span className="text-[10px] text-luxury-gold font-bold">Uploading file...</span>}
                            </div>
                          </div>
                          <div className="border border-luxury-white/5 flex items-center justify-center bg-luxury-charcoal/30 overflow-hidden relative min-h-[150px]">
                            {editProduct.image ? (
                              <img src={editProduct.image} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-luxury-gray text-[10px] uppercase tracking-widest">Image Preview</span>
                            )}
                          </div>
                        </div>

                        <div className="flex justify-end space-x-4 pt-4 border-t border-luxury-white/5">
                          <button 
                            type="button" 
                            onClick={() => setEditProduct(null)}
                            className="px-6 py-3 border border-luxury-white/10 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white/5"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit"
                            className="px-6 py-3 bg-luxury-gold text-luxury-charcoal text-xs uppercase tracking-widest font-bold hover:bg-luxury-white"
                          >
                            Save Design
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Products Table */}
              <div className="glass border border-luxury-white/5 p-8">
                <table className="w-full text-left text-xs text-luxury-gray">
                  <thead>
                    <tr className="border-b border-luxury-white/5 text-luxury-white uppercase tracking-wider text-[10px]">
                      <th className="pb-4 font-semibold w-16">Preview</th>
                      <th className="pb-4 font-semibold">Name</th>
                      <th className="pb-4 font-semibold">Collection</th>
                      <th className="pb-4 font-semibold">Material</th>
                      <th className="pb-4 font-semibold">Price</th>
                      <th className="pb-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-luxury-white/5">
                    {products.map(p => (
                      <tr key={p._id} className="hover:bg-luxury-white/5 transition-colors">
                        <td className="py-4">
                          <img src={p.image} alt={p.name} className="w-12 h-14 object-cover border border-luxury-white/5" />
                        </td>
                        <td className="py-4 font-serif text-sm text-luxury-white font-bold">{p.name}</td>
                        <td className="py-4 text-luxury-gold uppercase tracking-wider font-semibold text-[10px]">
                          {p.collectionId ? p.collectionId.title : 'No Collection'}
                        </td>
                        <td className="py-4">{p.material}</td>
                        <td className="py-4 text-luxury-white font-mono">{p.price}</td>
                        <td className="py-4 text-right">
                          <div className="flex justify-end space-x-3">
                            <button 
                              onClick={() => setEditProduct(p)}
                              className="p-2 bg-luxury-white/5 border border-luxury-white/10 hover:border-luxury-gold hover:text-luxury-gold text-luxury-white transition-colors"
                            >
                              <Edit size={12} />
                            </button>
                            <button 
                              onClick={() => deleteProduct(p._id)}
                              className="p-2 bg-luxury-white/5 border border-luxury-white/10 hover:border-red-400 hover:text-red-400 text-luxury-white transition-colors"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* COLLECTIONS CRUD PANEL */}
          {activeTab === 'collections' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-serif mb-2">Showroom Collections</h2>
                  <p className="text-luxury-gray text-xs uppercase tracking-widest">Manage galleries and layout grids</p>
                </div>
                <button 
                  onClick={() => setEditCollection({ title: '', category: '', image: '', span: 'col-span-2 md:col-span-1', delay: 0.1 })}
                  className="bg-luxury-gold text-luxury-charcoal px-5 py-3 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white transition-colors flex items-center space-x-2"
                >
                  <Plus size={14} />
                  <span>Add Collection</span>
                </button>
              </div>

              {/* Collection Edit Modal */}
              <AnimatePresence>
                {editCollection && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-luxury-charcoal/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                  >
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="bg-luxury-black border border-luxury-white/10 w-full max-w-xl p-10 space-y-8"
                    >
                      <div className="flex justify-between items-center pb-4 border-b border-luxury-white/5">
                        <h3 className="text-xl font-serif text-luxury-white">
                          {editCollection._id ? 'Edit Collection' : 'Create Collection Archive'}
                        </h3>
                        <button onClick={() => setEditCollection(null)} className="text-luxury-gray hover:text-luxury-white">
                          <X size={20} />
                        </button>
                      </div>

                      <form onSubmit={saveCollection} className="space-y-6">
                        <div>
                          <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Collection Title</label>
                          <input 
                            type="text"
                            required
                            value={editCollection.title}
                            onChange={(e) => setEditCollection({ ...editCollection, title: e.target.value })}
                            className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                            placeholder="e.g. Living Room, Outdoor, Bedrooms"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Subtitle / Category Description</label>
                          <input 
                            type="text"
                            required
                            value={editCollection.category}
                            onChange={(e) => setEditCollection({ ...editCollection, category: e.target.value })}
                            className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                            placeholder="e.g. Architecture of Comfort"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Grid Span Class</label>
                            <input 
                              type="text"
                              value={editCollection.span}
                              onChange={(e) => setEditCollection({ ...editCollection, span: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-xs focus:outline-none focus:border-luxury-gold font-mono"
                              placeholder="col-span-2 md:col-span-1"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Load Animation Delay (s)</label>
                            <input 
                              type="number"
                              step="0.1"
                              value={editCollection.delay}
                              onChange={(e) => setEditCollection({ ...editCollection, delay: parseFloat(e.target.value) })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-xs focus:outline-none focus:border-luxury-gold font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Image Source (URL or Upload)</label>
                            <input 
                              type="text"
                              required
                              value={editCollection.image}
                              onChange={(e) => setEditCollection({ ...editCollection, image: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold mb-2 text-luxury-gray"
                            />
                            
                            <div className="flex items-center space-x-3">
                              <label className="flex items-center space-x-2 bg-luxury-white/5 hover:bg-luxury-white/10 px-4 py-2 text-xs cursor-pointer border border-luxury-white/10 uppercase tracking-widest font-semibold transition-all">
                                <Upload size={14} className="text-luxury-gold" />
                                <span>Upload file</span>
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={(e) => handleImageUpload(e, 'collection', setEditCollection)}
                                />
                              </label>
                              {isUploading && <span className="text-[10px] text-luxury-gold font-bold">Uploading file...</span>}
                            </div>
                          </div>
                          <div className="border border-luxury-white/5 flex items-center justify-center bg-luxury-charcoal/30 overflow-hidden relative min-h-[120px]">
                            {editCollection.image ? (
                              <img src={editCollection.image} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-luxury-gray text-[10px] uppercase tracking-widest">No Image</span>
                            )}
                          </div>
                        </div>

                        <div className="flex justify-end space-x-4 pt-4 border-t border-luxury-white/5">
                          <button 
                            type="button" 
                            onClick={() => setEditCollection(null)}
                            className="px-6 py-3 border border-luxury-white/10 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white/5"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit"
                            className="px-6 py-3 bg-luxury-gold text-luxury-charcoal text-xs uppercase tracking-widest font-bold hover:bg-luxury-white"
                          >
                            Confirm Collection
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Collections Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {collections.map(c => (
                  <div key={c._id} className="glass border border-luxury-white/5 p-6 flex space-x-6 relative">
                    <img src={c.image} alt={c.title} className="w-24 h-28 object-cover border border-luxury-white/5" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] uppercase tracking-[0.3em] text-luxury-gold block mb-1">{c.category}</span>
                        <h4 className="text-xl font-serif text-luxury-white font-bold">{c.title}</h4>
                        <div className="text-[10px] text-luxury-gray font-mono space-y-0.5 mt-2">
                          <p>GRID: {c.span}</p>
                          <p>DELAY: {c.delay}s</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-4 pt-4">
                        <button 
                          onClick={() => setEditCollection(c)}
                          className="flex items-center space-x-1.5 text-xs text-luxury-gold font-bold uppercase tracking-wider hover:text-luxury-white transition-colors"
                        >
                          <Edit size={10} />
                          <span>Edit</span>
                        </button>
                        <button 
                          onClick={() => deleteCollection(c._id)}
                          className="flex items-center space-x-1.5 text-xs text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider font-bold"
                        >
                          <Trash2 size={10} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* JOURNAL CRUD PANEL */}
          {activeTab === 'journal' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-serif mb-2">Design Journal</h2>
                  <p className="text-luxury-gray text-xs uppercase tracking-widest">Write editorial design articles</p>
                </div>
                <button 
                  onClick={() => setEditArticle({ title: '', date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }), image: '', content: '' })}
                  className="bg-luxury-gold text-luxury-charcoal px-5 py-3 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white transition-colors flex items-center space-x-2"
                >
                  <Plus size={14} />
                  <span>Create Entry</span>
                </button>
              </div>

              {/* Journal Edit Modal */}
              <AnimatePresence>
                {editArticle && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-luxury-charcoal/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                  >
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="bg-luxury-black border border-luxury-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-10 space-y-8"
                    >
                      <div className="flex justify-between items-center pb-4 border-b border-luxury-white/5">
                        <h3 className="text-xl font-serif text-luxury-white">
                          {editArticle._id ? 'Edit Editorial' : 'Draft Editorial Article'}
                        </h3>
                        <button onClick={() => setEditArticle(null)} className="text-luxury-gray hover:text-luxury-white">
                          <X size={20} />
                        </button>
                      </div>

                      <form onSubmit={saveArticle} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Article Title</label>
                            <input 
                              type="text"
                              required
                              value={editArticle.title}
                              onChange={(e) => setEditArticle({ ...editArticle, title: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Publish Date</label>
                            <input 
                              type="text"
                              required
                              value={editArticle.date}
                              onChange={(e) => setEditArticle({ ...editArticle, date: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold font-mono"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Article Content</label>
                          <textarea 
                            required
                            value={editArticle.content}
                            onChange={(e) => setEditArticle({ ...editArticle, content: e.target.value })}
                            rows="6"
                            className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold leading-relaxed"
                            placeholder="Write your editorial design ideas here..."
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-luxury-gray mb-2">Cover Image (URL or Upload)</label>
                            <input 
                              type="text"
                              required
                              value={editArticle.image}
                              onChange={(e) => setEditArticle({ ...editArticle, image: e.target.value })}
                              className="w-full bg-luxury-charcoal border border-luxury-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold mb-2 text-luxury-gray"
                            />
                            
                            <div className="flex items-center space-x-3">
                              <label className="flex items-center space-x-2 bg-luxury-white/5 hover:bg-luxury-white/10 px-4 py-2 text-xs cursor-pointer border border-luxury-white/10 uppercase tracking-widest font-semibold transition-all">
                                <Upload size={14} className="text-luxury-gold" />
                                <span>Upload Image</span>
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={(e) => handleImageUpload(e, 'journal', setEditArticle)}
                                />
                              </label>
                              {isUploading && <span className="text-[10px] text-luxury-gold font-bold">Uploading file...</span>}
                            </div>
                          </div>
                          <div className="border border-luxury-white/5 flex items-center justify-center bg-luxury-charcoal/30 overflow-hidden relative min-h-[140px]">
                            {editArticle.image ? (
                              <img src={editArticle.image} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-luxury-gray text-[10px] uppercase tracking-widest">Editorial Preview</span>
                            )}
                          </div>
                        </div>

                        <div className="flex justify-end space-x-4 pt-4 border-t border-luxury-white/5">
                          <button 
                            type="button" 
                            onClick={() => setEditArticle(null)}
                            className="px-6 py-3 border border-luxury-white/10 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white/5"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit"
                            className="px-6 py-3 bg-luxury-gold text-luxury-charcoal text-xs uppercase tracking-widest font-bold hover:bg-luxury-white"
                          >
                            Publish Article
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Journal Table */}
              <div className="glass border border-luxury-white/5 p-8">
                <table className="w-full text-left text-xs text-luxury-gray">
                  <thead>
                    <tr className="border-b border-luxury-white/5 text-luxury-white uppercase tracking-wider text-[10px]">
                      <th className="pb-4 font-semibold w-24">Cover</th>
                      <th className="pb-4 font-semibold">Title</th>
                      <th className="pb-4 font-semibold">Publish Date</th>
                      <th className="pb-4 font-semibold">Content Snippet</th>
                      <th className="pb-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-luxury-white/5">
                    {journal.map(art => (
                      <tr key={art._id} className="hover:bg-luxury-white/5 transition-colors">
                        <td className="py-4">
                          <img src={art.image} alt={art.title} className="w-20 h-12 object-cover border border-luxury-white/5" />
                        </td>
                        <td className="py-4 font-serif text-sm text-luxury-white font-bold max-w-xs">{art.title}</td>
                        <td className="py-4 font-mono">{art.date}</td>
                        <td className="py-4 max-w-sm truncate">{art.content}</td>
                        <td className="py-4 text-right">
                          <div className="flex justify-end space-x-3">
                            <button 
                              onClick={() => setEditArticle(art)}
                              className="p-2 bg-luxury-white/5 border border-luxury-white/10 hover:border-luxury-gold hover:text-luxury-gold text-luxury-white transition-colors"
                            >
                              <Edit size={12} />
                            </button>
                            <button 
                              onClick={() => deleteArticle(art._id)}
                              className="p-2 bg-luxury-white/5 border border-luxury-white/10 hover:border-red-400 hover:text-red-400 text-luxury-white transition-colors"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS LIST PANEL */}
          {activeTab === 'orders' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif mb-2">Showroom Orders</h2>
                <p className="text-luxury-gray text-xs uppercase tracking-widest">Process client purchases and status states</p>
              </div>

              {/* Orders Table */}
              <div className="glass border border-luxury-white/5 p-8">
                <table className="w-full text-left text-xs text-luxury-gray animate-fadeIn">
                  <thead>
                    <tr className="border-b border-luxury-white/5 text-luxury-white uppercase tracking-wider text-[10px]">
                      <th className="pb-4 font-semibold">Order ID</th>
                      <th className="pb-4 font-semibold">Client</th>
                      <th className="pb-4 font-semibold">Email</th>
                      <th className="pb-4 font-semibold">Total Amount</th>
                      <th className="pb-4 font-semibold">Status</th>
                      <th className="pb-4 font-semibold">Status Action</th>
                      <th className="pb-4 font-semibold text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-luxury-white/5">
                    {orders.map(o => (
                      <tr key={o._id} className="hover:bg-luxury-white/5 transition-colors">
                        <td className="py-4 font-mono font-bold text-luxury-white">{o._id}</td>
                        <td className="py-4 text-luxury-white">{o.customerName}</td>
                        <td className="py-4 font-mono">{o.customerEmail}</td>
                        <td className="py-4 text-luxury-gold font-bold">{o.total}</td>
                        <td className="py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-bold ${
                            o.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                            o.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400' :
                            o.status === 'Cancelled' ? 'bg-red-500/10 text-red-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex space-x-2">
                            {o.status === 'Pending' && (
                              <button 
                                onClick={() => updateOrderStatus(o._id, 'Shipped')}
                                className="text-[10px] uppercase font-bold tracking-wider text-blue-400 hover:text-blue-300 transition-colors"
                              >
                                Mark Shipped
                              </button>
                            )}
                            {o.status === 'Shipped' && (
                              <button 
                                onClick={() => updateOrderStatus(o._id, 'Completed')}
                                className="text-[10px] uppercase font-bold tracking-wider text-green-400 hover:text-green-300 transition-colors"
                              >
                                Mark Completed
                              </button>
                            )}
                            {o.status !== 'Completed' && o.status !== 'Cancelled' && (
                              <button 
                                onClick={() => updateOrderStatus(o._id, 'Cancelled')}
                                className="text-[10px] uppercase font-bold tracking-wider text-red-400/70 hover:text-red-400 transition-colors"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => setSelectedOrder(o)}
                            className="p-2 bg-luxury-white/5 border border-luxury-white/10 hover:border-luxury-gold hover:text-luxury-gold text-luxury-white transition-colors"
                          >
                            <Eye size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Order Detail Modal */}
              <AnimatePresence>
                {selectedOrder && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-luxury-charcoal/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                  >
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="bg-luxury-black border border-luxury-white/10 w-full max-w-xl p-10 space-y-8"
                    >
                      <div className="flex justify-between items-center pb-4 border-b border-luxury-white/5">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-mono block">Order Receipt</span>
                          <h3 className="text-xl font-serif text-luxury-white font-bold">{selectedOrder._id}</h3>
                        </div>
                        <button onClick={() => setSelectedOrder(null)} className="text-luxury-gray hover:text-luxury-white">
                          <X size={20} />
                        </button>
                      </div>

                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="text-luxury-gray uppercase tracking-widest block text-[9px] mb-1">Customer Details</span>
                            <p className="text-luxury-white font-bold">{selectedOrder.customerName}</p>
                            <p className="text-luxury-gray mt-0.5">{selectedOrder.customerEmail}</p>
                          </div>
                          <div>
                            <span className="text-luxury-gray uppercase tracking-widest block text-[9px] mb-1">Shipping Destination</span>
                            <p className="text-luxury-white leading-relaxed">{selectedOrder.customerAddress}</p>
                          </div>
                        </div>

                        <div className="border-t border-b border-luxury-white/5 py-4 space-y-3">
                          <span className="text-luxury-gray uppercase tracking-widest block text-[9px]">Purchased Items</span>
                          
                          <div className="divide-y divide-luxury-white/5 max-h-[200px] overflow-y-auto pr-2 space-y-3">
                            {selectedOrder.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-xs pt-3 first:pt-0">
                                <div>
                                  <p className="text-luxury-white font-bold">{item.name}</p>
                                  <span className="text-luxury-gray text-[10px]">QTY: {item.quantity} × {item.price}</span>
                                </div>
                                <span className="text-luxury-white font-mono">{item.price}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between items-baseline">
                          <span className="text-xs uppercase tracking-widest text-luxury-gray">Total Order Value</span>
                          <span className="text-xl font-serif text-luxury-gold font-bold">{selectedOrder.total}</span>
                        </div>

                        <div className="flex justify-between items-center bg-luxury-charcoal/40 p-4 border border-luxury-white/5 text-xs">
                          <span className="text-luxury-gray uppercase tracking-widest text-[9px]">Current Logistics Status</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-bold ${
                            selectedOrder.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                            selectedOrder.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400' :
                            selectedOrder.status === 'Cancelled' ? 'bg-red-500/10 text-red-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {selectedOrder.status}
                          </span>
                        </div>

                        <div className="flex justify-end space-x-3 pt-4">
                          {selectedOrder.status === 'Pending' && (
                            <button 
                              onClick={() => updateOrderStatus(selectedOrder._id, 'Shipped')}
                              className="px-4 py-2.5 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] font-bold uppercase tracking-wider transition-colors"
                            >
                              Dispatch Order
                            </button>
                          )}
                          {selectedOrder.status === 'Shipped' && (
                            <button 
                              onClick={() => updateOrderStatus(selectedOrder._id, 'Completed')}
                              className="px-4 py-2.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] font-bold uppercase tracking-wider transition-colors"
                            >
                              Complete Order
                            </button>
                          )}
                          <button 
                            onClick={() => setSelectedOrder(null)}
                            className="px-4 py-2.5 border border-luxury-white/10 text-[10px] uppercase tracking-wider font-bold hover:bg-luxury-white/5"
                          >
                            Close Receipt
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>
    </section>
  );
};

export default AdminDashboard;

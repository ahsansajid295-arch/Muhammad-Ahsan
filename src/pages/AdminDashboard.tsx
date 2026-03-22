import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, Package, Tag, Settings, LogOut, Search, Bell, TrendingUp, DollarSign, ShoppingCart, Plus, Image as ImageIcon, Loader2, Trash2, X, ChevronRight } from 'lucide-react';
import { Product } from '../store/cart';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  const [newProduct, setNewProduct] = useState({
    title: '',
    brand: '',
    price: '',
    originalPrice: '',
    category: 'Mobiles',
    condition: 'New',
    image: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerateImage = async () => {
    if (!newProduct.title) {
      setErrorMsg("Please enter a product title first to generate an accurate image.");
      return;
    }
    
    setIsGeneratingImage(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName: newProduct.title })
      });
      
      const data = await res.json();
      if (data.imageUrl) {
        setNewProduct(prev => ({ ...prev, image: data.imageUrl }));
      } else {
        setErrorMsg(data.error || "Failed to generate image");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("An error occurred while generating the image.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const productData = {
      ...newProduct,
      price: Number(newProduct.price),
      originalPrice: Number(newProduct.originalPrice) || Number(newProduct.price),
      discount: newProduct.originalPrice && Number(newProduct.originalPrice) > Number(newProduct.price) 
        ? Math.round((1 - Number(newProduct.price) / Number(newProduct.originalPrice)) * 100) 
        : 0,
      rating: 5.0,
      reviews: 0,
      delivery: "Tomorrow, 24 Mar",
      stock: "In Stock",
      vendorId: "v1",
      image: newProduct.image || `https://picsum.photos/seed/${encodeURIComponent(newProduct.title)}/400/400`
    };

    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });

    setIsAddingProduct(false);
    setNewProduct({ title: '', brand: '', price: '', originalPrice: '', category: 'Mobiles', condition: 'New', image: '' });
    fetchProducts();
  };

  const handleDeleteProduct = async (id: string) => {
    // In a real app, use a custom modal instead of window.confirm
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'products', icon: Package, label: 'Products' },
    { id: 'orders', icon: ShoppingBag, label: 'Orders' },
    { id: 'customers', icon: Users, label: 'Customers' },
    { id: 'offers', icon: Tag, label: 'Offers & Coupons' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-950 text-slate-400 flex flex-col hidden md:flex border-r border-slate-800 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-0 w-full h-64 bg-violet-600/10 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="p-8 border-b border-slate-800/50 relative z-10">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-3xl font-black tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-blue-400 transition-all">
              EXSHOPI<span className="text-violet-500">.</span>
            </span>
            <span className="text-[10px] bg-violet-500/20 text-violet-400 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider border border-violet-500/20 ml-2">Admin</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-6 space-y-2 relative z-10 custom-scrollbar overflow-y-auto">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-4 px-4">Menu</div>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm group ${
                activeTab === item.id 
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20' 
                  : 'hover:bg-slate-900 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-500 group-hover:text-violet-400 transition-colors'} />
                {item.label}
              </div>
              {activeTab === item.id && <ChevronRight size={16} className="text-violet-300" />}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800/50 relative z-10">
          <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl hover:bg-rose-500/10 hover:text-rose-400 text-slate-400 transition-colors font-bold text-sm">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="glass border-b border-slate-200/50 h-20 flex items-center justify-between px-8 shrink-0 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black text-slate-900 capitalize tracking-tight">{activeTab}</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block group">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-12 pr-4 py-3 bg-slate-100/50 border border-slate-200 focus:bg-white focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 rounded-2xl text-sm font-medium transition-all outline-none w-72"
              />
            </div>
            
            <button className="relative p-2.5 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-all">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>
            
            <div className="flex items-center gap-4 pl-6 border-l border-slate-200 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-white flex items-center justify-center font-black shadow-md shadow-violet-500/20 group-hover:scale-105 transition-transform">
                A
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-bold text-slate-900 leading-none group-hover:text-violet-600 transition-colors">Admin User</p>
                <p className="text-xs font-medium text-slate-500 mt-1">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 custom-scrollbar">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 max-w-7xl mx-auto">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass p-6 rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] hover:shadow-[0_8px_30px_rgba(139,92,246,0.1)] transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                      <DollarSign size={28} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                      <TrendingUp size={14} /> +12.5%
                    </span>
                  </div>
                  <h3 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Total Revenue</h3>
                  <p className="text-3xl font-black text-slate-900 tracking-tight">AED 124,500</p>
                </div>
                
                <div className="glass p-6 rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] hover:shadow-[0_8px_30px_rgba(139,92,246,0.1)] transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                      <ShoppingCart size={28} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                      <TrendingUp size={14} /> +8.2%
                    </span>
                  </div>
                  <h3 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Total Orders</h3>
                  <p className="text-3xl font-black text-slate-900 tracking-tight">1,245</p>
                </div>

                <div className="glass p-6 rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] hover:shadow-[0_8px_30px_rgba(139,92,246,0.1)] transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100">
                      <Users size={28} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                      <TrendingUp size={14} /> +15.3%
                    </span>
                  </div>
                  <h3 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Active Customers</h3>
                  <p className="text-3xl font-black text-slate-900 tracking-tight">8,432</p>
                </div>

                <div className="glass p-6 rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] hover:shadow-[0_8px_30px_rgba(139,92,246,0.1)] transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                      <Package size={28} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1.5 rounded-lg border border-rose-200">
                      <TrendingUp size={14} className="rotate-180" /> -2.4%
                    </span>
                  </div>
                  <h3 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Total Products</h3>
                  <p className="text-3xl font-black text-slate-900 tracking-tight">{products.length}</p>
                </div>
              </div>

              {/* Recent Orders Table */}
              <div className="glass rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] overflow-hidden">
                <div className="p-8 border-b border-slate-200/50 flex items-center justify-between bg-white/30 backdrop-blur-md">
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">Recent Orders</h2>
                  <button className="text-sm font-bold text-violet-600 hover:text-violet-700 bg-violet-50 px-4 py-2 rounded-xl transition-colors">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-white/30 backdrop-blur-md text-slate-500 font-bold uppercase tracking-wider text-xs border-b border-slate-200/50">
                      <tr>
                        <th className="px-8 py-5">Order ID</th>
                        <th className="px-8 py-5">Customer</th>
                        <th className="px-8 py-5">Date</th>
                        <th className="px-8 py-5">Amount</th>
                        <th className="px-8 py-5">Status</th>
                        <th className="px-8 py-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/50">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <tr key={i} className="hover:bg-white/50 transition-colors group">
                          <td className="px-8 py-5 font-black text-slate-900">#EXS-{1000 + i}</td>
                          <td className="px-8 py-5 font-medium text-slate-700">John Doe</td>
                          <td className="px-8 py-5 text-slate-500 font-medium">Mar 22, 2026</td>
                          <td className="px-8 py-5 font-black text-slate-900">AED {Math.floor(Math.random() * 5000)}</td>
                          <td className="px-8 py-5">
                            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Processing
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <button className="text-violet-600 hover:text-violet-800 font-bold opacity-0 group-hover:opacity-100 transition-opacity">View Details</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Product Management</h2>
                <button 
                  onClick={() => setIsAddingProduct(true)}
                  className="bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white px-6 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:-translate-y-0.5"
                >
                  <Plus size={20} /> Add New Product
                </button>
              </div>

              {isAddingProduct && (
                <div className="glass p-8 md:p-10 rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.15)] relative overflow-hidden">
                  {/* Decorative gradient */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                  <button 
                    onClick={() => setIsAddingProduct(false)}
                    className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors z-10"
                  >
                    <X size={20} />
                  </button>
                  <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tight relative z-10">Add New Product</h3>
                  
                  {errorMsg && (
                    <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-sm font-bold relative z-10 flex items-center gap-2">
                      <X size={16} className="shrink-0" /> {errorMsg}
                    </div>
                  )}

                  <form onSubmit={handleSaveProduct} className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Product Title</label>
                        <input 
                          type="text" 
                          required 
                          value={newProduct.title}
                          onChange={e => setNewProduct({...newProduct, title: e.target.value})}
                          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" 
                          placeholder="e.g. Apple iPhone 15 Pro Max" 
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Brand</label>
                          <input 
                            type="text" 
                            required 
                            value={newProduct.brand}
                            onChange={e => setNewProduct({...newProduct, brand: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" 
                            placeholder="e.g. Apple" 
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Category</label>
                          <select 
                            value={newProduct.category}
                            onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900 appearance-none"
                          >
                            <option value="Mobiles">Mobiles</option>
                            <option value="Laptops">Laptops</option>
                            <option value="Gaming">Gaming</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Home Appliances">Home Appliances</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Price (AED)</label>
                          <input 
                            type="number" 
                            required 
                            value={newProduct.price}
                            onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" 
                            placeholder="0.00" 
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Original Price (Optional)</label>
                          <input 
                            type="number" 
                            value={newProduct.originalPrice}
                            onChange={e => setNewProduct({...newProduct, originalPrice: e.target.value})}
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" 
                            placeholder="0.00" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Product Image</label>
                      
                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-slate-50/50 min-h-[240px] relative overflow-hidden group hover:border-violet-400 hover:bg-violet-50/30 transition-colors">
                        {newProduct.image ? (
                          <img src={newProduct.image} alt="Preview" className="absolute inset-0 w-full h-full object-contain p-4 bg-white" />
                        ) : (
                          <>
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              <ImageIcon size={32} className="text-slate-400 group-hover:text-violet-500 transition-colors" />
                            </div>
                            <p className="text-sm font-bold text-slate-700 mb-2">Generate an ultra-realistic 8K product image using AI.</p>
                            <p className="text-xs font-medium text-slate-500">Uses Gemini 2.5 Flash</p>
                          </>
                        )}
                      </div>

                      <button 
                        type="button"
                        onClick={handleGenerateImage}
                        disabled={isGeneratingImage}
                        className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 disabled:from-slate-300 disabled:to-slate-400 text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 hover:shadow-violet-600/30"
                      >
                        {isGeneratingImage ? (
                          <><Loader2 size={20} className="animate-spin" /> Generating 8K Image...</>
                        ) : (
                          <><ImageIcon size={20} /> ✨ Generate AI Image</>
                        )}
                      </button>
                    </div>

                    <div className="lg:col-span-12 pt-8 border-t border-slate-100 flex justify-end gap-4">
                      <button 
                        type="button"
                        onClick={() => setIsAddingProduct(false)}
                        className="px-8 py-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="bg-slate-900 hover:bg-violet-600 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-slate-900/20 hover:shadow-violet-600/30 hover:-translate-y-0.5"
                      >
                        Save Product
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="glass rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-white/30 backdrop-blur-md text-slate-500 font-bold uppercase tracking-wider text-xs border-b border-slate-200/50">
                      <tr>
                        <th className="px-8 py-5">Product</th>
                        <th className="px-8 py-5">Category</th>
                        <th className="px-8 py-5">Price</th>
                        <th className="px-8 py-5">Stock</th>
                        <th className="px-8 py-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/50">
                      {products.map((product) => (
                        <tr key={product.id} className="hover:bg-white/50 transition-colors group">
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-5">
                              <div className="w-14 h-14 rounded-xl bg-white/50 backdrop-blur-sm border border-slate-100 p-2 shrink-0 group-hover:bg-white group-hover:shadow-sm transition-all">
                                <img src={product.image} alt={product.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform drop-shadow-sm" />
                              </div>
                              <div>
                                <p className="font-bold text-slate-900 line-clamp-1 max-w-xs text-base group-hover:text-violet-600 transition-colors">{product.title}</p>
                                <p className="text-xs font-medium text-slate-500 mt-1">{product.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-medium text-slate-600">{product.category}</td>
                          <td className="px-8 py-5 font-black text-slate-900 text-base">AED {product.price}</td>
                          <td className="px-8 py-5">
                            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {product.stock}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <button 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-slate-400 hover:text-rose-600 p-2.5 rounded-xl hover:bg-rose-50 transition-colors"
                            >
                              <Trash2 size={20} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {products.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-8 py-12 text-center text-slate-500 font-medium">
                            <div className="w-16 h-16 bg-white/50 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                              <Package size={24} className="text-slate-400" />
                            </div>
                            No products found. Add a product to get started.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'products' && (
            <div className="glass rounded-[2rem] shadow-[0_8px_30px_rgba(139,92,246,0.05)] p-16 text-center max-w-3xl mx-auto mt-12 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <div className="w-24 h-24 bg-white/50 backdrop-blur-sm rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-violet-600 shadow-sm border border-slate-100 relative z-10">
                <Settings size={40} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-4 capitalize tracking-tight relative z-10">{activeTab} Management</h2>
              <p className="text-slate-500 font-medium leading-relaxed text-lg relative z-10">This section is currently under development. It will include full CRUD operations, filtering, and reporting capabilities for {activeTab}.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, Star, ShoppingCart, CheckCircle2, Heart, SlidersHorizontal, Sparkles, Store } from 'lucide-react';
import { useCartStore, Product } from '../store/cart';

export function ProductListing() {
  const { category } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [category]);

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="text-sm text-slate-500 mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-violet-600 transition-colors">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="capitalize text-slate-900 font-bold">{category}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="glass p-6 rounded-2xl sticky top-24">
              <div className="flex items-center gap-2 font-black text-lg mb-6 text-slate-900 tracking-tight">
                <Filter size={20} className="text-violet-600" /> Dynamic Filters
              </div>

              {/* Brand Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider flex items-center justify-between">
                  Brand <ChevronDown size={16} className="text-slate-400" />
                </h3>
                <div className="space-y-3">
                  {['Apple', 'Samsung', 'Sony', 'Dyson'].map((brand) => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 group-hover:border-violet-500 transition-colors flex items-center justify-center">
                        <input type="checkbox" className="opacity-0 absolute" />
                      </div>
                      <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider flex items-center justify-between">
                  Price (AED) <ChevronDown size={16} className="text-slate-400" />
                </h3>
                <div className="space-y-4">
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-blue-500 w-2/3 rounded-full"></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <input type="number" placeholder="Min" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-violet-500" />
                    <span className="text-slate-400">-</span>
                    <input type="number" placeholder="Max" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-violet-500" />
                  </div>
                </div>
              </div>
              
              {/* Condition Filter */}
              <div>
                <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider flex items-center justify-between">
                  Condition <ChevronDown size={16} className="text-slate-400" />
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 rounded border border-slate-300 group-hover:border-violet-500 transition-colors flex items-center justify-center">
                      <input type="checkbox" className="opacity-0 absolute" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">New</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 rounded border border-slate-300 group-hover:border-violet-500 transition-colors flex items-center justify-center">
                      <input type="checkbox" className="opacity-0 absolute" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Refurbished</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
              <h1 className="text-3xl font-black capitalize text-slate-900">{category}</h1>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-500">Sort by:</span>
                <button className="flex items-center gap-2 bg-gradient-to-r from-violet-50 to-cyan-50 border border-violet-200 px-4 py-2 rounded-xl text-sm font-bold text-violet-700 hover:bg-violet-100 transition-colors shadow-sm">
                  <Sparkles size={16} className="text-violet-500" /> AI Recommended
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="glass rounded-2xl overflow-hidden hover:shadow-[0_8px_30px_rgba(139,92,246,0.15)] hover:border-violet-300 transition-all duration-500 group flex flex-col relative transform hover:-translate-y-1">
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    {product.discount > 0 && (
                      <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white text-xs font-black px-3 py-1.5 rounded-lg shadow-sm">
                        {product.discount}% OFF
                      </div>
                    )}
                    <div className="bg-white/90 backdrop-blur text-slate-900 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm border border-slate-100 flex items-center gap-1">
                      <Sparkles size={10} className="text-violet-600" /> AI Pick
                    </div>
                  </div>

                  {/* Wishlist Button */}
                  <button className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 backdrop-blur rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 shadow-sm border border-slate-100 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                    <Heart size={18} />
                  </button>

                  <Link to={`/product/${product.id}`} className="relative aspect-[4/3] p-8 flex items-center justify-center bg-slate-50/50 group-hover:bg-violet-50/30 transition-colors overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img src={product.image} alt={product.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-xl relative z-10" />
                  </Link>
                  
                  <div className="p-6 flex flex-col flex-1 bg-white/50 backdrop-blur-sm">
                    {/* Vendor Info */}
                    <div className="flex items-center justify-between mb-3">
                      <Link to={`/vendor/${product.brand.toLowerCase().replace(/\s+/g, '-')}`} className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 hover:text-violet-600 uppercase tracking-wider bg-slate-100/80 hover:bg-violet-50 px-2 py-1 rounded-md transition-colors">
                        <Store size={12} className="text-violet-500" />
                        <span>{product.brand} Store</span>
                        <CheckCircle2 size={12} className="text-blue-500 ml-0.5" />
                      </Link>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                        <Star size={10} className="fill-amber-500 text-amber-500" /> 4.9
                      </div>
                    </div>

                    <Link to={`/product/${product.id}`} className="font-bold text-lg text-slate-900 line-clamp-2 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-cyan-600 transition-all duration-300 leading-tight">
                      {product.title}
                    </Link>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100/50">
                      <div className="flex items-end justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-black text-slate-900 tracking-tight">AED {product.price}</span>
                          </div>
                          {product.originalPrice > product.price && (
                            <span className="text-sm font-medium text-slate-400 line-through">AED {product.originalPrice}</span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50/80 px-2 py-1 rounded-md border border-emerald-100/50">Free Delivery</span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          addItem(product);
                        }}
                        className="w-full bg-slate-900 hover:bg-gradient-to-r hover:from-violet-600 hover:to-cyan-600 text-white py-3.5 rounded-xl font-bold transition-all duration-500 flex items-center justify-center gap-2 shadow-md shadow-slate-900/10 hover:shadow-violet-500/25 group/btn"
                      >
                        <ShoppingCart size={18} className="group-hover/btn:scale-110 transition-transform" /> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

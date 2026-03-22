import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, Share2, Info, CheckCircle2, Sparkles, Store } from 'lucide-react';
import { useCartStore, Product } from '../store/cart';

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p: Product) => p.id === id);
        if (found) setProduct(found);
      });
  }, [id]);

  if (!product) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
        <div className="text-slate-500 font-medium">Loading product details...</div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="text-sm text-slate-500 mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-violet-600 transition-colors">Home</Link>
          <span className="text-slate-300">/</span>
          <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-violet-600 transition-colors capitalize">{product.category}</Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-bold line-clamp-1 inline-block align-bottom max-w-xs">{product.title}</span>
        </div>

        <div className="glass rounded-[2rem] p-6 lg:p-10 shadow-sm border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Image Gallery */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="aspect-square bg-slate-50/50 rounded-3xl flex items-center justify-center p-8 relative border border-slate-100 group overflow-hidden">
                {/* Background Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {product.discount > 0 && (
                  <div className="absolute top-6 left-6 bg-gradient-to-r from-rose-500 to-orange-500 text-white text-sm font-black px-4 py-2 rounded-xl z-10 shadow-sm">
                    {product.discount}% OFF
                  </div>
                )}
                <div className="absolute top-6 right-6 flex flex-col gap-3 z-10">
                  <button className="w-12 h-12 bg-white/90 backdrop-blur rounded-full shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all hover:scale-110">
                    <Heart size={22} />
                  </button>
                  <button className="w-12 h-12 bg-white/90 backdrop-blur rounded-full shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-violet-600 hover:bg-violet-50 transition-all hover:scale-110">
                    <Share2 size={22} />
                  </button>
                </div>
                <img src={product.image} alt={product.title} className="w-full h-full object-contain relative z-0 group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <button key={i} className={`aspect-square rounded-2xl bg-slate-50/50 border-2 flex items-center justify-center p-3 transition-all ${i === 1 ? 'border-violet-500 bg-violet-50/30' : 'border-transparent hover:border-slate-200 hover:bg-slate-100'}`}>
                    <img src={product.image} alt="" className="w-full h-full object-contain drop-shadow-md" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Link to={`/vendor/${product.brand.toLowerCase().replace(/\s+/g, '-')}`} className="text-violet-600 font-black uppercase tracking-widest text-xs bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">
                  <Store size={14} /> {product.brand}
                </Link>
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-slate-100 px-2 py-1.5 rounded-lg">
                  <CheckCircle2 size={12} className="text-blue-500" /> Verified
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-violet-600 uppercase tracking-wider bg-violet-50 px-2 py-1.5 rounded-lg border border-violet-100">
                  <Sparkles size={12} /> AI Recommended
                </div>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight mb-6 tracking-tight">
                {product.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-slate-100">
                <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-lg">
                  <Star size={18} className="fill-amber-500 text-amber-500" />
                  <span className="font-black text-amber-700">{product.rating}</span>
                </div>
                <span className="text-sm font-medium text-slate-500 underline decoration-slate-200 underline-offset-4 cursor-pointer hover:text-violet-600 transition-colors">{product.reviews} Ratings</span>
                <span className="text-slate-300">|</span>
                <span className="text-sm text-slate-500">Condition: <span className="font-bold text-slate-900 bg-slate-100 px-2 py-1 rounded-md ml-1">{product.condition}</span></span>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-4 mb-2">
                  <span className="text-5xl font-black text-slate-900 tracking-tighter">AED {product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xl font-medium text-slate-400 line-through mb-1.5">AED {product.originalPrice}</span>
                  )}
                </div>
                <p className="text-sm font-medium text-slate-500">Inclusive of VAT</p>
              </div>

              {/* Variant Selectors */}
              <div className="space-y-6 mb-10">
                {/* Color */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Color: <span className="text-slate-500 font-medium capitalize">Natural Titanium</span></h3>
                  <div className="flex items-center gap-3">
                    <button className="w-12 h-12 rounded-full border-2 border-violet-500 p-1 transition-all">
                      <div className="w-full h-full rounded-full bg-[#B5B6B1]"></div>
                    </button>
                    <button className="w-12 h-12 rounded-full border-2 border-transparent hover:border-slate-300 p-1 transition-all">
                      <div className="w-full h-full rounded-full bg-[#4A4B4D]"></div>
                    </button>
                    <button className="w-12 h-12 rounded-full border-2 border-transparent hover:border-slate-300 p-1 transition-all">
                      <div className="w-full h-full rounded-full bg-[#F2F1ED]"></div>
                    </button>
                    <button className="w-12 h-12 rounded-full border-2 border-transparent hover:border-slate-300 p-1 transition-all">
                      <div className="w-full h-full rounded-full bg-[#2E3641]"></div>
                    </button>
                  </div>
                </div>

                {/* Storage */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Storage</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <button className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 text-slate-600 font-bold transition-all">
                      256GB
                    </button>
                    <button className="px-6 py-3 rounded-xl border-2 border-violet-500 bg-violet-50/30 text-violet-700 font-bold transition-all shadow-sm">
                      512GB
                    </button>
                    <button className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 text-slate-600 font-bold transition-all">
                      1TB
                    </button>
                  </div>
                </div>

                {/* RAM */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">RAM</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <button className="px-6 py-3 rounded-xl border-2 border-violet-500 bg-violet-50/30 text-violet-700 font-bold transition-all shadow-sm">
                      8GB
                    </button>
                    <button className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 text-slate-600 font-bold transition-all">
                      16GB
                    </button>
                  </div>
                </div>

                {/* Condition */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Condition</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <button className="px-6 py-3 rounded-xl border-2 border-violet-500 bg-violet-50/30 text-violet-700 font-bold transition-all shadow-sm flex items-center gap-2">
                      <Sparkles size={16} /> New
                    </button>
                    <button className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 text-slate-600 font-bold transition-all flex items-center gap-2">
                      <RotateCcw size={16} /> Refurbished
                    </button>
                    <button className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 text-slate-600 font-bold transition-all flex items-center gap-2">
                      <CheckCircle2 size={16} /> Used
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-5 mb-10">
                <h3 className="font-black text-lg text-slate-900">Key Features</h3>
                <ul className="space-y-3 text-sm font-medium text-slate-600">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0"></div>
                    <span>256GB Storage Capacity</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0"></div>
                    <span>A17 Pro chip with 6-core GPU</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0"></div>
                    <span>48MP Main camera system</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0"></div>
                    <span>Titanium design with Ceramic Shield front</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0"></div>
                    <span>FaceTime enabled for Middle East</span>
                  </li>
                </ul>
              </div>

              <div className="mt-auto flex items-center gap-5 p-5 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100"><ShieldCheck size={28} className="text-violet-600" /></div>
                <div>
                  <p className="font-bold text-slate-900">1 Year Warranty</p>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">Provided by EXSHOPI</p>
                </div>
              </div>
            </div>

            {/* Buy Box */}
            <div className="lg:col-span-3">
              <div className="glass-dark border border-white/10 rounded-[2rem] p-8 sticky top-24 shadow-[0_8px_30px_rgba(6,182,212,0.15)] neon-border">
                <div className="mb-8 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <div className="flex items-center gap-2 text-emerald-400 font-black mb-2">
                    <Truck size={20} />
                    <span>Free Delivery</span>
                  </div>
                  <p className="text-sm font-medium text-slate-300 leading-relaxed">
                    Order within <span className="font-bold text-white bg-white/10 px-1.5 py-0.5 rounded shadow-sm">5 hrs 30 mins</span> to get it by <span className="font-bold text-white">{product.delivery}</span>
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-slate-300">Quantity</span>
                    <span className="text-[10px] font-black text-emerald-400 uppercase tracking-wider bg-emerald-500/20 px-2.5 py-1 rounded-lg">In Stock: {product.stock}</span>
                  </div>
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl overflow-hidden p-1">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-xl shadow-sm hover:bg-white/20 text-white transition-colors text-xl font-medium"
                    >-</button>
                    <div className="flex-1 h-12 flex items-center justify-center font-black text-lg text-white">
                      {quantity}
                    </div>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-xl shadow-sm hover:bg-white/20 text-white transition-colors text-xl font-medium"
                    >+</button>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <button 
                    onClick={() => {
                      for(let i=0; i<quantity; i++) addItem(product);
                    }}
                    className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" /> Add to Cart
                  </button>
                  <Link 
                    to="/checkout"
                    onClick={() => {
                      for(let i=0; i<quantity; i++) addItem(product);
                    }}
                    className="w-full bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center text-center shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
                  >
                    Buy Now
                  </Link>
                </div>

                <div className="space-y-5 pt-8 border-t border-white/10">
                  <div className="flex items-start gap-4 text-sm">
                    <RotateCcw size={20} className="text-slate-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300 font-medium leading-relaxed">Enjoy hassle free returns with this offer. <a href="#" className="text-cyan-400 font-bold hover:underline">Learn more</a></span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <ShieldCheck size={20} className="text-slate-400 shrink-0" />
                    <span className="text-slate-300 font-medium">Secure transaction</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <Info size={20} className="text-slate-400 shrink-0" />
                    <span className="text-slate-300 font-medium">Sold by <Link to={`/vendor/${product.brand.toLowerCase().replace(/\s+/g, '-')}`} className="font-black text-white bg-white/10 hover:bg-white/20 px-2 py-1 rounded-md ml-1 transition-colors">{product.brand} Direct</Link></span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Product Details Tabs (Description, Specifications, Reviews) */}
          <div className="mt-16 pt-16 border-t border-slate-100">
            <div className="flex items-center gap-8 border-b border-slate-200 mb-8 overflow-x-auto custom-scrollbar pb-px">
              <button className="text-lg font-black text-violet-600 border-b-2 border-violet-600 pb-4 whitespace-nowrap">Overview</button>
              <button className="text-lg font-bold text-slate-500 hover:text-slate-900 pb-4 whitespace-nowrap transition-colors">Specifications</button>
              <button className="text-lg font-bold text-slate-500 hover:text-slate-900 pb-4 whitespace-nowrap transition-colors">Reviews (128)</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 space-y-12">
                {/* Description */}
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">Product Description</h3>
                  <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                    <p className="mb-4">
                      Experience the ultimate in smartphone technology with the {product.title}. Forged in titanium, it features a stunning display, the revolutionary A17 Pro chip, and a customizable Action button.
                    </p>
                    <p>
                      The 48MP Main camera captures super-high-resolution photos with incredible detail and color. And with the new 5x Telephoto camera, you can get sharper close-ups from farther away.
                    </p>
                  </div>
                </div>

                {/* Specifications Table */}
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">Specifications</h3>
                  <div className="border border-slate-200 rounded-2xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <tbody className="divide-y divide-slate-100">
                        <tr className="bg-slate-50/50">
                          <th className="px-6 py-4 font-bold text-slate-700 w-1/3">Brand</th>
                          <td className="px-6 py-4 text-slate-600">{product.brand}</td>
                        </tr>
                        <tr>
                          <th className="px-6 py-4 font-bold text-slate-700 w-1/3">Model Name</th>
                          <td className="px-6 py-4 text-slate-600">{product.title}</td>
                        </tr>
                        <tr className="bg-slate-50/50">
                          <th className="px-6 py-4 font-bold text-slate-700 w-1/3">Operating System</th>
                          <td className="px-6 py-4 text-slate-600">iOS 17</td>
                        </tr>
                        <tr>
                          <th className="px-6 py-4 font-bold text-slate-700 w-1/3">Cellular Technology</th>
                          <td className="px-6 py-4 text-slate-600">5G</td>
                        </tr>
                        <tr className="bg-slate-50/50">
                          <th className="px-6 py-4 font-bold text-slate-700 w-1/3">Memory Storage Capacity</th>
                          <td className="px-6 py-4 text-slate-600">512 GB</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Reviews */}
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">Customer Reviews</h3>
                  <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center min-w-[200px]">
                      <div className="text-5xl font-black text-slate-900 mb-2">{product.rating}</div>
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} size={20} className={star <= Math.floor(product.rating) ? "fill-amber-500 text-amber-500" : "text-slate-300"} />
                        ))}
                      </div>
                      <div className="text-sm font-medium text-slate-500">Based on {product.reviews} reviews</div>
                    </div>
                    <div className="flex-1 w-full space-y-3">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="flex items-center gap-4">
                          <div className="flex items-center gap-1 w-12 text-sm font-bold text-slate-700">
                            {rating} <Star size={14} className="fill-slate-400 text-slate-400" />
                          </div>
                          <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-amber-500 rounded-full" 
                              style={{ width: `${rating === 5 ? 75 : rating === 4 ? 15 : rating === 3 ? 5 : 2}%` }}
                            ></div>
                          </div>
                          <div className="w-10 text-right text-sm font-medium text-slate-500">
                            {rating === 5 ? '75%' : rating === 4 ? '15%' : rating === 3 ? '5%' : '2%'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Individual Review */}
                  <div className="space-y-6">
                    <div className="border-b border-slate-100 pb-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold">
                            JD
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">John Doe</p>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star key={star} size={12} className="fill-amber-500 text-amber-500" />
                                ))}
                              </div>
                              <span className="text-xs font-medium text-slate-400">2 days ago</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                          <CheckCircle2 size={12} /> Verified Purchase
                        </div>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-2">Absolutely amazing device!</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        The titanium build makes it noticeably lighter than the previous pro models. The battery life is fantastic and the new camera system is out of this world. Highly recommend upgrading if you're coming from an iPhone 13 or older.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-4 hidden lg:block">
                {/* Empty space for layout balance, or could put related products here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

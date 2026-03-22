import { Link } from 'react-router-dom';
import { ShoppingCart, Search, User, Heart, MapPin, Menu, ChevronDown, Package, Zap, Globe } from 'lucide-react';
import { useCartStore } from '../store/cart';
import { useLanguageStore } from '../store/language';

export function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems());
  const { lang, toggleLang } = useLanguageStore();

  const t = {
    en: {
      deliverTo: 'Deliver to',
      sameDay: 'Same-Day Delivery Available',
      trackOrder: 'Track Order',
      support: 'Help & Support',
      searchPlaceholder: 'Search products, brands, and categories...',
      all: 'All',
      search: 'Search',
      signIn: 'Sign In',
      account: 'Account',
      cart: 'Cart',
      categories: 'Categories',
      deals: 'Today\'s Deals',
      newArrivals: 'New Arrivals',
      bestsellers: 'Bestsellers',
      brands: 'Top Brands'
    },
    ar: {
      deliverTo: 'التوصيل إلى',
      sameDay: 'توصيل في نفس اليوم متاح',
      trackOrder: 'تتبع الطلب',
      support: 'المساعدة والدعم',
      searchPlaceholder: 'ابحث عن المنتجات والعلامات التجارية والفئات...',
      all: 'الكل',
      search: 'بحث',
      signIn: 'تسجيل الدخول',
      account: 'الحساب',
      cart: 'عربة التسوق',
      categories: 'الفئات',
      deals: 'عروض اليوم',
      newArrivals: 'وصل حديثاً',
      bestsellers: 'الأكثر مبيعاً',
      brands: 'أفضل العلامات التجارية'
    }
  };

  const currentT = t[lang];

  return (
    <header className="w-full glass sticky top-0 z-50 border-b border-white/50 shadow-sm transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-slate-900/95 backdrop-blur-md text-slate-300 text-xs py-2 px-4 hidden md:flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="relative group/location cursor-pointer">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin size={14} className="text-violet-400" />
              {currentT.deliverTo} <span className="font-semibold text-white">Dubai</span>
              <ChevronDown size={12} className="opacity-50" />
            </span>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover/location:opacity-100 group-hover/location:visible transition-all z-50 overflow-hidden">
              {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map(city => (
                <div key={city} className="px-4 py-2 text-sm text-slate-700 hover:bg-violet-50 hover:text-violet-700 cursor-pointer transition-colors">
                  {city}
                </div>
              ))}
            </div>
          </div>
          <span className="w-px h-3 bg-slate-700"></span>
          <span className="flex items-center gap-1.5 text-violet-300">
            <Zap size={14} className="fill-violet-400 text-violet-400" />
            {currentT.sameDay}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/track-order" className="hover:text-white transition-colors">{currentT.trackOrder}</Link>
          <span className="w-px h-3 bg-slate-700"></span>
          <Link to="/support" className="hover:text-white transition-colors">{currentT.support}</Link>
          <span className="w-px h-3 bg-slate-700"></span>
          <button onClick={toggleLang} className="flex items-center gap-1.5 hover:text-white transition-colors font-medium">
            <Globe size={14} className="text-violet-400" />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="bg-gradient-to-br from-violet-600 to-blue-600 text-white p-2 rounded-xl shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-all duration-300">
              <Package size={24} strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">
              EXSHOPI<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">.</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-3xl relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400 group-focus-within:text-violet-500 transition-colors" />
            </div>
            <div className="absolute inset-y-0 left-12 flex items-center">
              <button className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900 font-medium bg-white/50 hover:bg-white px-2 py-1 rounded-md transition-colors border-r border-slate-200 backdrop-blur-sm">
                {currentT.all} <ChevronDown size={14} />
              </button>
            </div>
            <input
              type="text"
              placeholder={currentT.searchPlaceholder}
              className="w-full pl-[110px] pr-32 py-3 bg-white/50 border border-slate-200 focus:bg-white focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 rounded-2xl text-sm transition-all outline-none shadow-inner backdrop-blur-sm"
            />
            <button className="absolute inset-y-1.5 right-1.5 bg-slate-900 hover:bg-gradient-to-r hover:from-violet-600 hover:to-blue-600 text-white px-6 rounded-xl text-sm font-semibold transition-all duration-300 shadow-md">
              {currentT.search}
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-6 shrink-0">
            <Link to="/account" className="hidden md:flex items-center gap-3 text-slate-600 hover:text-violet-600 transition-colors group">
              <div className="p-2.5 bg-white/50 border border-slate-200 group-hover:border-violet-200 group-hover:bg-violet-50/50 rounded-full transition-colors backdrop-blur-sm shadow-sm">
                <User size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-none mb-0.5">{currentT.signIn}</span>
                <span className="text-sm font-bold text-slate-900 leading-tight">{currentT.account}</span>
              </div>
            </Link>

            <Link to="/wishlist" className="hidden md:flex items-center gap-2 text-slate-600 hover:text-rose-500 transition-colors group">
              <div className="p-2.5 bg-white/50 border border-slate-200 group-hover:border-rose-200 group-hover:bg-rose-50/50 rounded-full relative transition-colors backdrop-blur-sm shadow-sm">
                <Heart size={20} />
              </div>
            </Link>

            <Link to="/cart" className="flex items-center gap-3 text-slate-600 hover:text-blue-600 transition-colors group relative">
              <div className="p-2.5 bg-white/50 border border-slate-200 group-hover:border-blue-200 group-hover:bg-blue-50/50 rounded-full relative transition-colors backdrop-blur-sm shadow-sm">
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-violet-600 to-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm shadow-violet-500/30 border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </div>
              <div className="hidden md:flex flex-col">
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-none mb-0.5">{currentT.cart}</span>
                <span className="text-sm font-bold text-slate-900 leading-tight">AED 0.00</span>
              </div>
            </Link>

            <button className="md:hidden p-2 text-slate-700">
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="mt-4 md:hidden relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search EXSHOPI..."
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
          />
        </div>
      </div>

      {/* Categories Bar */}
      <div className="border-t border-white/40 hidden md:block bg-white/30 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-8 text-sm font-medium text-slate-600 overflow-x-auto py-3">
            <li>
              <button className="flex items-center gap-2 text-slate-900 font-bold hover:text-violet-600 transition-colors">
                <Menu size={18} /> {currentT.categories}
              </button>
            </li>
            <li><Link to="/category/offers" className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500 font-bold hover:opacity-80 transition-opacity">🔥 {currentT.deals}</Link></li>
            <li><Link to="/category/electronics" className="hover:text-violet-600 transition-colors">Electronics</Link></li>
            <li><Link to="/category/mobiles" className="hover:text-violet-600 transition-colors">Mobiles</Link></li>
            <li><Link to="/category/laptops" className="hover:text-violet-600 transition-colors">Laptops</Link></li>
            <li><Link to="/category/fashion" className="hover:text-violet-600 transition-colors">Fashion</Link></li>
            <li><Link to="/category/home" className="hover:text-violet-600 transition-colors">Home & Kitchen</Link></li>
            <li><Link to="/category/beauty" className="hover:text-violet-600 transition-colors">Beauty</Link></li>
            <li><Link to="/category/gaming" className="hover:text-violet-600 transition-colors">Gaming</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
}

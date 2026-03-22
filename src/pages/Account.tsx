import { Link } from 'react-router-dom';
import { User, MapPin, ShoppingBag, Heart, Bell, LogOut, Package, Shield, Settings } from 'lucide-react';

export function Account() {
  const menuItems = [
    { id: 'profile', icon: User, label: 'Profile Information', active: true },
    { id: 'orders', icon: ShoppingBag, label: 'My Orders', active: false },
    { id: 'addresses', icon: MapPin, label: 'Saved Addresses', active: false },
    { id: 'wishlist', icon: Heart, label: 'Wishlist', active: false },
    { id: 'track', icon: Package, label: 'Track Order', active: false },
    { id: 'notifications', icon: Bell, label: 'Notifications', active: false },
    { id: 'security', icon: Shield, label: 'Security Settings', active: false },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Account</h1>
          <Settings size={20} className="text-slate-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="glass p-6 rounded-2xl sticky top-24">
              <div className="flex items-center gap-4 pb-6 border-b border-slate-200/50 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-blue-500 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg shadow-violet-500/20">
                  JD
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg leading-tight">John Doe</p>
                  <p className="text-sm font-medium text-slate-500">john.doe@example.com</p>
                </div>
              </div>

              <nav className="space-y-1.5">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-sm font-bold ${
                      item.active 
                        ? 'bg-violet-50 text-violet-700' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <item.icon size={18} className={item.active ? 'text-violet-600' : 'text-slate-400'} />
                    {item.label}
                  </button>
                ))}
                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-rose-50 text-rose-600 transition-colors text-sm font-bold">
                    <LogOut size={18} />
                    Sign Out
                  </button>
                </div>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-8 lg:col-span-9">
            <div className="glass p-8 md:p-12 rounded-[2rem] relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

              <div className="max-w-xl relative z-10">
                <div className="w-20 h-20 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-violet-100">
                  <User size={32} />
                </div>
                <h2 className="text-2xl font-black mb-3 text-slate-900 tracking-tight">Profile Information</h2>
                <p className="text-slate-500 mb-10 font-medium leading-relaxed">Manage your personal information, security settings, and communication preferences.</p>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">First Name</label>
                      <input type="text" defaultValue="John" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" defaultValue="john.doe@example.com" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Mobile Number</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 text-slate-600 font-bold text-sm">
                        +971
                      </span>
                      <input type="tel" defaultValue="50 123 4567" className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-r-xl focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all text-sm font-medium text-slate-900" />
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-100">
                    <button className="bg-slate-900 hover:bg-violet-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-slate-900/20 hover:shadow-violet-600/30 hover:-translate-y-0.5">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

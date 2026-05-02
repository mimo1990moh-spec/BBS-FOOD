import React from 'react';
import { ShoppingCart, Facebook, Instagram, Twitter, Youtube, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Logo and About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">B</div>
              <span className="text-2xl font-black tracking-tighter uppercase text-white">
                BBS <span className="text-red-600">Food</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-8 font-medium">
              High-quality fast food crafted with passion and premium ingredients. Serving the best cravings in town since 2012.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all text-slate-400">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold">
              {['Home', 'Menu', 'About Us', 'Contact', 'Track Order'].map((item, idx) => (
                <li key={idx}>
                  <a href={`#${item.toLowerCase().split(' ')[0]}`} className="hover:text-red-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Exclusive Offers</h4>
            <p className="text-sm mb-8 font-medium">Join our VIP list to receive weekly deals and new menu alerts straight to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-red-600 text-white font-medium"
              />
              <button 
                type="submit"
                className="bg-red-600 text-white px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-900/20"
              >
                Join Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
          <p>© {currentYear} BBS FOOD ENTERPRISE • ALL RIGHTS RESERVED</p>
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><MapPin size={12} className="text-red-500" /> Tipaza, DZ</span>
            <span className="flex items-center gap-2 font-black text-slate-400">Privacy & Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

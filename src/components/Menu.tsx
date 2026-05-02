import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star, Flame } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '../constants';

export default function MenuSection() {
  const [filter, setFilter] = useState<MenuItem['category'] | 'All'>('All');
  
  const categories: (MenuItem['category'] | 'All')[] = ['All', 'Burgers', 'Pizza', 'Sides', 'Drinks', 'Desserts'];

  const filteredItems = filter === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-6 tracking-tight"
          >
            Our Handcrafted <span className="text-red-600">Menu</span>
          </motion.h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Discover the perfect blend of local fresh ingredients and traditional recipes prepared daily in our kitchen.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-xl font-bold transition-all text-sm uppercase tracking-widest ${
                filter === cat 
                  ? 'bg-red-600 text-white shadow-xl shadow-red-200' 
                  : 'bg-white text-slate-600 hover:border-stone-300 border-2 border-stone-100 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-[2rem] overflow-hidden border border-stone-200 hover:border-red-200 hover:shadow-2xl hover:shadow-red-500/5 transition-all group"
              >
                <div className="relative h-72 overflow-hidden bg-stone-100">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {item.isBestSeller && (
                    <div className="absolute top-6 left-6 bg-amber-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                      Bestseller
                    </div>
                  )}
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-xl text-lg font-black text-slate-800 shadow-lg italic tracking-tighter">
                    {item.price}
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">{item.name}</h3>
                    <div className="flex items-center text-amber-500 gap-1 bg-stone-50 px-2 py-1 rounded-lg">
                      <Star size={14} fill="currentColor" />
                      <span className="text-slate-800 text-xs font-black">4.9</span>
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium line-clamp-2">
                    {item.description}
                  </p>
                  <button className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg shadow-slate-100 group-hover:shadow-red-100 transition-all duration-300">
                    <ShoppingCart size={18} />
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 text-center">
          <button className="border-2 border-red-600 text-red-600 px-8 py-3 rounded-full font-bold hover:bg-red-600 hover:text-white transition-all">
            View Full PDF Menu
          </button>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Clock, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col md:flex-row bg-stone-50 overflow-hidden">
      {/* Left Content Side */}
      <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center relative z-10 pt-32 md:pt-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full mb-8 uppercase tracking-wider">
            <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
            Open Now • Tipaza Local Favorite
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-8 text-slate-800 tracking-tight">
            Fresh, Fast & <br />
            <span className="text-red-600">Delicious</span> Meals.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-12 leading-relaxed max-w-lg">
            Savor the best local flavors crafted with premium ingredients. Ready for pickup or delivered straight to your door in under 30 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="px-10 py-5 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
              View Full Menu
            </button>
            <button className="px-10 py-5 border-2 border-stone-200 bg-white text-slate-800 rounded-xl font-bold text-lg hover:border-red-600 transition-all">
              Track Order
            </button>
          </div>

          <div className="flex items-center gap-12">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-slate-800 tracking-tighter italic">4.9/5</span>
              <span className="text-xs uppercase tracking-widest font-bold text-slate-500">Rating</span>
            </div>
            <div className="w-px h-10 bg-stone-200"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-black text-slate-800 tracking-tighter italic">2.4k+</span>
              <span className="text-xs uppercase tracking-widest font-bold text-slate-500">Reviews</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Image/Visual Side */}
      <div className="w-full md:w-1/2 bg-red-600 relative overflow-hidden flex items-center justify-center p-8 md:p-12 min-h-[500px]">
        {/* Abstract shapes from design */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="w-[800px] h-[800px] border-[100px] border-white rounded-full"></div>
        </div>
        <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 w-full max-w-md aspect-square"
        >
          <div className="w-full h-full bg-white rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col p-8 transform hover:rotate-0 transition-transform duration-500">
            <div className="w-full flex-1 rounded-2xl overflow-hidden mb-8 border border-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" 
                alt="Signature Burger"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">BBS Signature</h3>
                <span className="text-2xl font-black text-red-600 italic tracking-tighter">$12.99</span>
              </div>
              <div className="h-0.5 w-full bg-stone-100 rounded"></div>
              <div className="flex gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-red-50 text-red-600 px-2 py-0.5 rounded">Bestseller</span>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-stone-100 text-slate-500 px-2 py-0.5 rounded">Organic</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating badge */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-16 right-16 md:right-32 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 border border-white z-20"
        >
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">★</div>
          <div>
            <p className="text-xs font-black text-slate-800 uppercase tracking-wider">Top Rated</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">In Tipaza Region</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

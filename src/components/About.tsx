import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Happy Guests', value: '50k+', icon: <Users /> },
    { label: 'Years Active', value: '12', icon: <Award /> },
    { label: 'Top Recipes', value: '25', icon: <Heart /> },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop" 
                alt="Chef cooking"
                className="w-full h-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Info Card */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-red-600 text-white p-10 rounded-[2.5rem] shadow-2xl hidden md:block max-w-[320px] border-8 border-white">
              <p className="text-3xl font-black mb-3 tracking-tighter uppercase italic">Authentic Taste</p>
              <p className="text-red-50 text-sm font-medium leading-relaxed">We take pride in our traditional cooking methods passed down through local Tipaza generations.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-slate-500 text-[10px] font-black rounded-full mb-6 uppercase tracking-widest border border-stone-200">
              Our Story
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-8 tracking-tight leading-[1.1]">
              Crafting <span className="text-red-600">Legendary</span> <br />
              Food Experiences
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">
              At BBS Food, we believe that great food is the soul of every community. What started as a small Tipaza kitchen has grown into a regional icon, but our handcrafted approach remains unchanged.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                'Fresh Daily Sourcing',
                'No Artificial Additives',
                'Signature House Sauces',
                'Community-First Service'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-800 font-bold text-sm uppercase tracking-wide">
                  <div className="w-6 h-6 rounded-lg bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-6 border-t border-stone-100 pt-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-3xl font-black text-slate-800 tracking-tighter italic">{stat.value}</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

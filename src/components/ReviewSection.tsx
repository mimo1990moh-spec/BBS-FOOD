import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

export default function ReviewSection() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex p-4 bg-red-600 rounded-2xl mb-8 shadow-xl shadow-red-900/40"
          >
            <Star size={32} fill="white" />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Hear From Our <span className="text-red-500 italic">Fast Foodies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Don't just take our word for it. Here is what our community across Tipaza has to say about their BBS experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] relative group hover:bg-white/10 transition-all shadow-2xl"
            >
              <Quote className="absolute top-10 right-10 text-white/5 group-hover:text-red-500/20 transition-colors" size={64} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className={i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-700"} 
                  />
                ))}
              </div>
              <p className="text-slate-200 mb-10 italic relative z-10 leading-relaxed text-xl font-medium tracking-tight">
                "{review.comment}"
              </p>
              <div className="flex items-center gap-5">
                <img 
                  src={review.avatar} 
                  alt={review.name}
                  className="w-14 h-14 rounded-full border-2 border-red-600 p-1 ring-4 ring-white/5"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-black text-white text-lg tracking-tight">{review.name}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Verified Foodie</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

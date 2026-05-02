import React from 'react';
import { zap, leaf, Heart } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    { 
      icon: <span className="text-amber-600 text-2xl">⚡</span>, 
      bg: 'bg-amber-50', 
      title: 'Fast Delivery', 
      desc: 'Under 30 mins or it\'s free' 
    },
    { 
      icon: <span className="text-green-600 text-2xl">🌿</span>, 
      bg: 'bg-green-50', 
      title: 'Fresh Ingredients', 
      desc: 'Sourced from local farms' 
    },
    { 
      icon: <span className="text-red-600 text-2xl">❤️</span>, 
      bg: 'bg-red-50', 
      title: 'Best in Class', 
      desc: 'Highest-rated in Tipaza' 
    },
  ];

  return (
    <section className="bg-white border-y border-stone-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 md:gap-0 items-center justify-between">
          {benefits.map((benefit, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-6 group">
                <div className={`w-16 h-16 ${benefit.bg} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                  {benefit.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">{benefit.title}</h4>
                  <p className="text-sm text-slate-500 font-medium">{benefit.desc}</p>
                </div>
              </div>
              {idx < benefits.length - 1 && (
                <div className="hidden md:block w-px h-12 bg-stone-100"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

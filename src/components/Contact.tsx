import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="p-12 lg:p-20 bg-slate-900 text-white">
              <h2 className="text-4xl lg:text-5xl font-black mb-8 tracking-tighter">Let's <span className="text-red-500 italic">Connect</span></h2>
              <p className="text-slate-400 mb-12 text-lg font-medium leading-relaxed">
                Have a question, feedback, or a large catering event? Our team in Flavor Town is ready to help.
              </p>

              <div className="space-y-10">
                {[
                  { icon: <MapPin />, label: 'Find Us', value: '123 Foodie Ave, Tipaza, DZ' },
                  { icon: <Phone />, label: 'Call Us', value: '+213 (0) 555-BBSF' },
                  { icon: <Mail />, label: 'Email', value: 'hello@bbsfood.dz' },
                  { icon: <Clock />, label: 'Service Hours', value: 'Daily: 11:00 AM - 11:00 PM' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-red-500">
                      {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-xl font-bold tracking-tight">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-12 lg:p-20 bg-white">
              <form className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 mb-3 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Samir Ben"
                      className="w-full px-5 py-4 rounded-2xl border-2 border-stone-100 focus:outline-none focus:border-red-600 transition-all bg-stone-50 font-bold placeholder:text-stone-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 mb-3 uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="samir@example.com"
                      className="w-full px-5 py-4 rounded-2xl border-2 border-stone-100 focus:outline-none focus:border-red-600 transition-all bg-stone-50 font-bold placeholder:text-stone-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 mb-3 uppercase tracking-widest">Inquiry Type</label>
                  <select className="w-full px-5 py-4 rounded-2xl border-2 border-stone-100 focus:outline-none focus:border-red-600 transition-all bg-stone-50 font-bold appearance-none">
                    <option>Table Reservation</option>
                    <option>Catering Inquiry</option>
                    <option>Feedback & Suggestions</option>
                    <option>Order Support</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 mb-3 uppercase tracking-widest">Your Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us everything..."
                    className="w-full px-5 py-4 rounded-2xl border-2 border-stone-100 focus:outline-none focus:border-red-600 transition-all bg-stone-50 font-bold placeholder:text-stone-300 resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-slate-100"
                >
                  Confirm & Send
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

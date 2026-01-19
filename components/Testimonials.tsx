
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Trusted by 85,000+ Users</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Real feedback from workers and buyers around the world who are changing their lives through micro-tasks.
        </p>
      </div>

      <div className="flex overflow-x-auto space-x-8 pb-12 no-scrollbar snap-x snap-mandatory">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="min-w-[300px] md:min-w-[450px] snap-center"
          >
            <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-50 relative h-full flex flex-col justify-between">
              <div className="absolute top-10 right-10 text-slate-100">
                <Quote className="w-16 h-16" />
              </div>
              
              <div>
                <div className="flex items-center space-x-1 text-amber-400 mb-6">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                <p className="text-xl text-slate-700 italic leading-relaxed mb-10 relative z-10">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-16 h-16 rounded-full border-4 border-indigo-50 p-1 object-cover"
                />
                <div>
                  <h4 className="font-black text-slate-900">{t.name}</h4>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;

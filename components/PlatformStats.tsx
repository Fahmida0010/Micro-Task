
import React from 'react';
import { motion } from 'framer-motion';
import { PLATFORM_STATS } from '../constants';

const PlatformStats: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {PLATFORM_STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center space-y-4"
          >
            <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
              {stat.icon}
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-black mb-1">{stat.value}</p>
              <p className="text-indigo-200 font-medium uppercase tracking-widest text-xs md:text-sm">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-20 p-1 bg-white/5 rounded-3xl overflow-hidden backdrop-blur-sm">
        <div className="bg-indigo-800/50 p-8 md:p-12 rounded-[1.4rem] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-3xl font-bold mb-4">Ready to start earning?</h3>
            <p className="text-indigo-100 text-lg">Join our community of digital workers and start making money in your free time today. No experience required.</p>
          </div>
          <button className="whitespace-nowrap bg-white text-indigo-900 px-10 py-5 rounded-full font-black text-lg hover:bg-indigo-50 transition-all transform hover:scale-105 shadow-xl">
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlatformStats;

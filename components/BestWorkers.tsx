
import React from 'react';
import { motion } from 'framer-motion';
import { TOP_WORKERS } from '../constants';
import { Trophy, Coins, CheckCircle2 } from 'lucide-react';

const BestWorkers: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-sm font-bold mb-4"
        >
          <Trophy className="w-4 h-4" />
          <span>Leaderboard</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold text-slate-900 mb-4"
        >
          Meet Our Best Workers
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 max-w-2xl mx-auto"
        >
          The most dedicated contributors on our platform. High precision and efficiency earned them these rewards.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {TOP_WORKERS.map((worker, index) => (
          <motion.div
            key={worker.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group"
          >
            {/* Rank Badge */}
            <div className={`absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg
              ${index === 0 ? 'bg-amber-100 text-amber-600' : 
                index === 1 ? 'bg-slate-100 text-slate-600' : 
                index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-slate-50 text-slate-400'}`}>
              #{index + 1}
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src={worker.avatar}
                  alt={worker.name}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 border-4 border-white w-6 h-6 rounded-full" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-1">
                  <span>{worker.name}</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                </h3>
                <div className="flex items-center space-x-2 text-indigo-600 mt-1">
                  <Coins className="w-4 h-4" />
                  <span className="font-bold">{worker.coins.toLocaleString()} Coins</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-50">
              <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Tasks</p>
                <p className="text-lg font-bold text-slate-700">{worker.tasksCompleted}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Rating</p>
                <p className="text-lg font-bold text-slate-700">4.9/5</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Level</p>
                <p className="text-lg font-bold text-slate-700">Pro</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BestWorkers;


import React from 'react';
import { motion } from 'framer-motion';
import { FEATURED_TASKS } from '../constants';
import { Clock, Tag, ArrowRight } from 'lucide-react';

const AvailableTasks: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Available Tasks</h2>
          <p className="text-lg text-slate-600 max-w-xl">
            Sample the variety of work available right now. New tasks added every minute!
          </p>
        </div>
        <button className="mt-6 md:mt-0 text-indigo-600 font-bold flex items-center space-x-2 hover:underline">
          <span>View all 1,452 tasks</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FEATURED_TASKS.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="bg-white border border-slate-100 p-6 rounded-3xl shadow-lg shadow-slate-100/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                  ${task.category === 'Testing' ? 'bg-blue-100 text-blue-600' : 
                    task.category === 'Data Entry' ? 'bg-orange-100 text-orange-600' :
                    task.category === 'Review' ? 'bg-purple-100 text-purple-600' : 'bg-pink-100 text-pink-600'}`}>
                  {task.category}
                </span>
                <div className="flex items-center space-x-1 text-slate-400 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{task.timeEstimate}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 leading-tight">
                {task.title}
              </h3>
            </div>
            
            <div className="w-full sm:w-auto flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-8">
              <div className="text-center sm:text-right">
                <p className="text-xs text-slate-400 font-bold uppercase">Reward</p>
                <p className="text-2xl font-black text-indigo-600">{task.reward} <span className="text-sm font-bold">Coins</span></p>
              </div>
              <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-600 transition-colors">
                Apply
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AvailableTasks;

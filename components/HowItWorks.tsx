
import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search, CheckCircle, Wallet } from 'lucide-react';

const steps = [
  {
    icon: <UserPlus className="w-8 h-8" />,
    title: 'Create Account',
    desc: 'Sign up for free and set up your profile to browse available opportunities.',
    color: 'bg-blue-500'
  },
  {
    icon: <Search className="w-8 h-8" />,
    title: 'Find Tasks',
    desc: 'Filter through thousands of micro-tasks based on your skills and time.',
    color: 'bg-indigo-500'
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: 'Complete Work',
    desc: 'Follow the instructions, finish the task, and submit for verification.',
    color: 'bg-purple-500'
  },
  {
    icon: <Wallet className="w-8 h-8" />,
    title: 'Get Paid',
    desc: 'Once approved, coins are credited to your wallet. Withdraw anytime.',
    color: 'bg-emerald-500'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">How It Works</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Start your earning journey in four simple steps. No complex resumes needed.
        </p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className={`mx-auto w-20 h-20 rounded-2xl ${step.color} text-white flex items-center justify-center shadow-lg mb-6 transform transition-transform hover:scale-110`}>
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

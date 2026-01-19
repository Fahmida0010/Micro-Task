
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Image as ImageIcon, Briefcase, UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';

interface RegisterProps {
  onRegisterSuccess: (coins: number, userData: any) => void;
  onSwitchToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    photoUrl: '',
    password: '',
    role: 'worker' as 'worker' | 'buyer'
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (!formData.photoUrl) newErrors.photoUrl = 'Photo URL is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Successful Registration - Data is now in MongoDB
      localStorage.setItem('secret-access-token', data.token);
      localStorage.setItem('user-data', JSON.stringify(data.user));
      localStorage.setItem('user-coins', data.user.coins.toString());
      onRegisterSuccess(data.user.coins, data.user);

    } catch (err: any) {
      console.error("Connection failed:", err);
      // STRICT: No more simulation. Display clear error if server is unreachable.
      setServerError(err.message === 'Failed to fetch' 
        ? 'Backend Server is unreachable! Make sure "node index.js" is running on http://localhost:5000' 
        : err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-slate-50 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
        <div className="bg-indigo-600 p-8 text-center text-white">
          <h2 className="text-3xl font-black mb-2">Create Account</h2>
          <p className="text-indigo-100 font-medium">Data will be saved to Micro-Task MongoDB</p>
        </div>

        <div className="p-8 md:p-10">
          {serverError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center space-x-3 text-red-600 text-sm font-bold animate-pulse">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase ml-1">Full Name</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Alex Johnson" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase ml-1">Email</label>
                <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="alex@work.com" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 transition-all" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-400 uppercase ml-1">Photo URL</label>
              <input type="text" value={formData.photoUrl} onChange={(e) => setFormData({...formData, photoUrl: e.target.value})} placeholder="https://picsum.photos/100" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 transition-all" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase ml-1">Password</label>
                <input type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} placeholder="••••••••" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase ml-1">Role</label>
                <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value as any})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold">
                  <option value="worker">Worker</option>
                  <option value="buyer">Buyer</option>
                </select>
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl disabled:opacity-70 flex items-center justify-center space-x-2">
              {isLoading ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><UserPlus className="w-5 h-5" /> <span>Register Now</span></>}
            </button>
          </form>
          <div className="mt-8 text-center">
            <button onClick={onSwitchToLogin} className="text-indigo-600 font-black hover:underline">Already have an account? Login</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;

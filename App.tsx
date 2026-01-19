
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BestWorkers from './components/BestWorkers';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import PlatformStats from './components/PlatformStats';
import AvailableTasks from './components/AvailableTasks';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Register from './components/Register';
import { motion } from 'framer-motion';
import { Users, Zap, Smartphone, ArrowRight, ShieldCheck, Gift } from 'lucide-react';

export type ViewState = 'home' | 'dashboard' | 'login' | 'register';

interface UserData {
  name: string;
  role: 'worker' | 'buyer' | 'admin';
  coins: number;
  photoUrl: string;
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    
    const token = localStorage.getItem('secret-access-token');
    const storedUser = localStorage.getItem('user-data');
    
    if (token && storedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(storedUser));
      if (window.location.hash !== '#home' && currentView === 'home') {
        // Auto-navigate to dashboard if user is logged in and on landing page
      }
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthSuccess = (coins: number, userData?: any) => {
    setIsLoggedIn(true);
    const newUser: UserData = {
      name: userData?.name || 'Alex Johnson',
      role: userData?.role || 'worker',
      coins: coins,
      photoUrl: userData?.photoUrl || 'https://picsum.photos/100?random=42'
    };
    setUser(newUser);
    localStorage.setItem('user-data', JSON.stringify(newUser));
    localStorage.setItem('user-coins', coins.toString());
    setCurrentView('dashboard');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.clear();
    setUser(null);
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const showMainFooter = currentView !== 'dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 overflow-x-hidden">
      {currentView !== 'dashboard' && (
        <Navbar 
          isScrolled={scrolled} 
          isLoggedIn={isLoggedIn} 
          onLogout={handleLogout}
          currentView={currentView}
          onNavigate={navigateTo}
          coins={user?.coins || 0}
        />
      )}
      
      <main className="flex-grow">
        {currentView === 'home' && (
          <div className="animate-in fade-in duration-700">
            <section id="home">
              <Hero onStart={() => isLoggedIn ? navigateTo('dashboard') : navigateTo('register')} />
            </section>

            {/* Extra Section 1: Live Trust Ticker */}
            <div className="bg-indigo-900 py-4 overflow-hidden border-y border-white/10">
              <div className="flex space-x-12 animate-infinite-scroll whitespace-nowrap">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="flex items-center space-x-3 text-white/70 text-sm font-bold">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>User ***{i}29 earned 50 coins</span>
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Verified Payment</span>
                  </div>
                ))}
              </div>
            </div>

            <section id="how-it-works" className="py-24 bg-white">
              <HowItWorks />
            </section>

            {/* Extra Section 2: Referral Rewards */}
            <section className="py-24 bg-indigo-600 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                <div className="lg:w-2/3 text-center lg:text-left">
                  <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6">
                    <Gift className="w-4 h-4" />
                    <span>Affiliate Program</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                    Invite Friends & Earn <span className="text-amber-300">5% Commission</span> for Life!
                  </h2>
                  <p className="text-xl text-indigo-100 mb-10 max-w-2xl">
                    Every time your referral completes a task, you get a slice of the reward. Building passive income has never been this simple.
                  </p>
                  <button className="bg-white text-indigo-600 hover:bg-indigo-50 px-10 py-4 rounded-full font-black text-lg transition-all shadow-2xl">
                    Generate My Referral Link
                  </button>
                </div>
                <div className="lg:w-1/3">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[3rem] shadow-2xl">
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-white"><Users /></div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-indigo-200">Active Referrals</p>
                        <p className="text-2xl font-black text-white">1,242</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-3 w-full bg-white/10 rounded-full"><div className="h-full w-2/3 bg-amber-400 rounded-full"></div></div>
                      <p className="text-sm text-indigo-100 font-medium">Monthly Goal Reached: 67%</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="best-workers" className="py-24 bg-slate-50">
              <BestWorkers />
            </section>

            {/* Extra Section 3: Mobile Experience */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                  <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1974" 
                      className="rounded-[3rem] shadow-2xl border-8 border-slate-50"
                      alt="App Interface" 
                    />
                  </motion.div>
                </div>
                <div className="lg:w-1/2 space-y-8">
                  <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold">
                    <Smartphone className="w-4 h-4" />
                    <span>Mobile Ready</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">Work on the Go</h2>
                  <p className="text-xl text-slate-600 leading-relaxed">
                    Download our mobile app to get instant notifications for high-paying tasks and track your earnings anywhere in the world.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-32 h-12 bg-slate-900 rounded-xl"></div>
                    <div className="w-32 h-12 bg-slate-900 rounded-xl"></div>
                  </div>
                </div>
              </div>
            </section>

            <section id="tasks" className="py-24 bg-white">
              <AvailableTasks />
            </section>
            <section id="stats" className="py-24 bg-indigo-900 text-white">
              <PlatformStats />
            </section>
            <section id="testimonials" className="py-24 bg-slate-50 overflow-hidden">
              <Testimonials />
            </section>
          </div>
        )}

        {currentView === 'login' && (
          <Login 
            onLoginSuccess={(coins) => handleAuthSuccess(coins)} 
            onSwitchToRegister={() => navigateTo('register')} 
          />
        )}

        {currentView === 'register' && (
          <Register 
            onRegisterSuccess={(coins, data) => handleAuthSuccess(coins, data)} 
            onSwitchToLogin={() => navigateTo('login')} 
          />
        )}

        {currentView === 'dashboard' && isLoggedIn && user && (
          <Dashboard user={user} />
        )}
      </main>

      {showMainFooter && <Footer />}
    </div>
  );
};

export default App;

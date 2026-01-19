
import React, { useState } from 'react';
import { Menu, X, Coins, UserCircle, LayoutDashboard, LogOut, Github, ChevronDown, UserPlus, LogIn } from 'lucide-react';
import { ViewState } from '../App';

interface NavbarProps {
  isScrolled: boolean;
  isLoggedIn: boolean;
  onLogout: () => void;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  user: any;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, isLoggedIn, onLogout, currentView, onNavigate, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const CLIENT_REPO_URL = "https://github.com/your-username/MicroTask-client";

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsOpen(false);
  };

  const isLightBackground = isScrolled || isOpen || currentView === 'dashboard' || currentView === 'login' || currentView === 'register';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isLightBackground ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex items-center space-x-2 focus:outline-none group">
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isLightBackground ? 'text-indigo-900' : 'text-white'}`}>
              MicroTask<span className="text-indigo-500">Pro</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href={CLIENT_REPO_URL} target="_blank" rel="noopener noreferrer" className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all font-semibold ${isLightBackground ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}>
              <Github className="w-4 h-4" />
              <span className="text-sm">Join as Developer</span>
            </a>

            {!isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => handleNav('login')}
                  className={`px-4 py-2 text-sm font-bold transition-colors flex items-center space-x-2 ${isLightBackground ? 'text-indigo-600 hover:bg-indigo-50' : 'text-white hover:bg-white/10'} rounded-xl`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
                <button 
                  onClick={() => handleNav('register')}
                  className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 text-sm font-bold flex items-center space-x-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-6">
                <button onClick={() => handleNav('dashboard')} className={`flex items-center space-x-2 text-sm font-bold transition-colors ${currentView === 'dashboard' ? 'text-indigo-600' : (isLightBackground ? 'text-slate-700' : 'text-white')}`}>
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>
                
                <div className="flex items-center space-x-2 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                  <Coins className="w-4 h-4 text-indigo-600" />
                  <span className="text-indigo-700 font-bold text-sm">{(user?.coins || 0).toLocaleString()} Coins</span>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center space-x-2 group focus:outline-none"
                  >
                    <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border-2 border-indigo-500">
                      <img src={user?.photoUrl || "https://picsum.photos/100?random=42"} alt="User" className="w-full h-full object-cover" />
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showProfileMenu ? 'rotate-180' : ''} ${isLightBackground ? 'text-slate-600' : 'text-white'}`} />
                  </button>
                  
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-in fade-in zoom-in-95 duration-200">
                      <div className="px-4 py-2 border-b border-slate-50 mb-1">
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Signed in as</p>
                        <p className="text-sm font-bold text-slate-700 truncate">{user?.name || 'User'}</p>
                      </div>
                      <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600 flex items-center space-x-2">
                        <UserCircle className="w-4 h-4" />
                        <span>Profile Settings</span>
                      </button>
                      <button 
                        onClick={() => { onLogout(); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center space-x-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${isLightBackground ? 'text-indigo-900' : 'text-white'} focus:outline-none`}
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 h-screen overflow-y-auto animate-in slide-in-from-top-full duration-300">
          <div className="px-4 pt-4 pb-20 space-y-3">
             <a href={CLIENT_REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 px-4 py-4 text-base font-bold text-slate-700 bg-slate-50 rounded-xl">
              <Github className="w-5 h-5" />
              <span>Join as Developer</span>
            </a>

            {!isLoggedIn ? (
              <div className="grid grid-cols-2 gap-3 pt-4">
                <button onClick={() => handleNav('login')} className="py-4 font-bold text-indigo-600 bg-indigo-50 rounded-xl flex items-center justify-center space-x-2">
                   <LogIn className="w-5 h-5" />
                   <span>Login</span>
                </button>
                <button onClick={() => handleNav('register')} className="py-4 font-bold text-white bg-indigo-600 rounded-xl shadow-lg flex items-center justify-center space-x-2">
                   <UserPlus className="w-5 h-5" />
                   <span>Register</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3 pt-4">
                <button onClick={() => handleNav('dashboard')} className="w-full flex items-center space-x-3 px-4 py-4 text-base font-bold text-indigo-600 bg-indigo-50 rounded-xl">
                  <LayoutDashboard className="w-5 h-5" />
                  <span>My Dashboard</span>
                </button>
                <div className="flex items-center justify-between px-4 py-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center space-x-3">
                     <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-indigo-500">
                      <img src={user?.photoUrl || "https://picsum.photos/100?random=42"} alt="User" className="w-full h-full object-cover" />
                    </div>
                    <span className="font-bold text-slate-700">{user?.name}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-indigo-600 font-black">
                    <Coins className="w-4 h-4" />
                    <span>{(user?.coins || 0).toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={() => { onLogout(); setIsOpen(false); }} className="w-full flex items-center space-x-3 px-4 py-4 text-base font-bold text-red-600 hover:bg-red-50 rounded-xl">
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

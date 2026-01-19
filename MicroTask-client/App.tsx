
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

export type ViewState = 'home' | 'dashboard' | 'login' | 'register';

interface UserData {
  name: string;
  role: 'worker' | 'buyer' | 'admin';
  coins: number;
  photoUrl: string;
  email: string;
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    
    // Attempt re-auth from local storage
    const token = localStorage.getItem('secret-access-token');
    const storedUser = localStorage.getItem('user-data');
    
    if (token && storedUser) {
      setIsLoggedIn(true);
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (window.location.hash !== '#home' && currentView === 'home') {
        setCurrentView('dashboard');
      }
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthSuccess = (coins: number, userData: any) => {
    setIsLoggedIn(true);
    // Use the actual data from server/form
    const newUser: UserData = {
      name: userData.name,
      role: userData.role,
      coins: coins,
      photoUrl: userData.photoUrl || 'https://picsum.photos/100?random=42',
      email: userData.email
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
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-slate-50">
      {currentView !== 'dashboard' && (
        <Navbar 
          isScrolled={scrolled} 
          isLoggedIn={isLoggedIn} 
          onLogout={handleLogout}
          currentView={currentView}
          onNavigate={navigateTo}
          user={user}
        />
      )}
      
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <section id="home">
              <Hero onStart={() => isLoggedIn ? navigateTo('dashboard') : navigateTo('register')} />
            </section>
            <section id="how-it-works" className="py-20 bg-white">
              <HowItWorks />
            </section>
            <section id="best-workers" className="py-20 bg-slate-50">
              <BestWorkers />
            </section>
            <section id="tasks" className="py-20 bg-white">
              <AvailableTasks />
            </section>
            <section id="stats" className="py-20 bg-indigo-900 text-white">
              <PlatformStats />
            </section>
            <section id="testimonials" className="py-20 bg-slate-50 overflow-hidden">
              <Testimonials />
            </section>
          </>
        )}

        {currentView === 'login' && (
          <Login 
            onLoginSuccess={handleAuthSuccess} 
            onSwitchToRegister={() => navigateTo('register')} 
          />
        )}

        {currentView === 'register' && (
          <Register 
            onRegisterSuccess={handleAuthSuccess} 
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

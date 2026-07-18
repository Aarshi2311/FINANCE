import React from 'react';
import { useApp, AppRoute } from '../context/AppContext';
import { Home, Send, Wallet, BookOpen, Gift, Settings, Shield } from 'lucide-react';

export const Navigation: React.FC = () => {
  const { currentRoute, navigateTo, isLoggedIn, t, speakText } = useApp();

  if (!isLoggedIn) return null;

  const menuItems: { route: AppRoute; label: string; icon: React.ReactNode }[] = [
    { route: 'dashboard', label: t.dashboard, icon: <Home size={22} /> },
    { route: 'transfer', label: t.transfer, icon: <Send size={22} /> },
    { route: 'savings', label: t.savings, icon: <Wallet size={22} /> },
    { route: 'schemes', label: t.schemes, icon: <Shield size={22} /> },
    { route: 'learning', label: t.learn, icon: <BookOpen size={22} /> },
    { route: 'rewards', label: t.rewards, icon: <Gift size={22} /> },
    { route: 'settings', label: t.settings, icon: <Settings size={22} /> },
  ];

  const handleHover = (label: string) => {
    speakText(label);
  };

  return (
    <>
      {/* Mobile Bottom Navigation Bar - Optimized for Thumb Reachability */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-brand-obsidian/80 warm:bg-brand-warm-dark/95 backdrop-blur-xl border-t border-brand-slate/10 dark:border-white/5 md:hidden px-2 py-2 safe-bottom shadow-lg shadow-black/10">
        <div className="flex items-center justify-around gap-1 max-w-md mx-auto">
          {menuItems.map(item => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => navigateTo(item.route)}
                onMouseEnter={() => handleHover(item.label)}
                className={`tap-target flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all flex-1 min-w-[50px] ${
                  isActive
                    ? 'text-brand-emerald bg-brand-emerald/10 font-extrabold'
                    : 'text-brand-slate/70 dark:text-white/60 hover:text-brand-emerald dark:hover:text-brand-mint'
                }`}
              >
                <div className={`transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}>
                  {item.icon}
                </div>
                <span className="text-[10px] tracking-tight mt-1 truncate max-w-full text-center">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Left Sidebar Navigation */}
      <nav className="hidden md:flex flex-col w-64 bg-white/50 dark:bg-brand-obsidian/50 warm:bg-brand-warm-dark/50 backdrop-blur-xl border-r border-brand-slate/10 dark:border-white/5 min-h-[calc(100vh-65px)] p-4 gap-2">
        <div className="text-[11px] font-bold text-brand-slate/40 dark:text-white/30 uppercase tracking-widest px-3 mb-2">
          Menu
        </div>
        <div className="flex flex-col gap-1.5">
          {menuItems.map(item => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => navigateTo(item.route)}
                onMouseEnter={() => handleHover(item.label)}
                className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-2xl text-sm font-bold transition-all tap-target text-left ${
                  isActive
                    ? 'bg-brand-emerald text-white shadow-lg shadow-brand-emerald/15 scale-[1.02]'
                    : 'text-brand-slate dark:text-white/80 hover:bg-brand-slate/5 dark:hover:bg-white/5 hover:translate-x-1'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-brand-emerald dark:text-brand-mint'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        
        {/* Footer info in Sidebar */}
        <div className="mt-auto px-4 py-2 border-t border-brand-slate/5 dark:border-white/5 pt-4 text-[10px] text-brand-slate/40 dark:text-white/30">
          <div>Samriddhi Platform v1.2</div>
          <div>Secure Rural Financial Node</div>
        </div>
      </nav>
    </>
  );
};

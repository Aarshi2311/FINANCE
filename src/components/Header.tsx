import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Wifi, WifiOff, Volume2, Settings, LogOut, Accessibility, Sun, Moon, Compass } from 'lucide-react';
import { Language } from '../data/translations';

interface HeaderProps {
  onToggleAccessibility: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleAccessibility }) => {
  const {
    language,
    setLanguage,
    offlineMode,
    setOfflineMode,
    isLoggedIn,
    logout,
    theme,
    setTheme,
    userBalance,
    navigateTo,
    t,
    speakText,
  } = useApp();

  const [timeStr, setTimeStr] = useState<string>('');

  // Live Digital Clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTimeStr(
        date.toLocaleTimeString(language === 'en' ? 'en-IN' : 'hi-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  // Narrate hover (a11y feedback)
  const handleHover = (text: string) => {
    speakText(text);
  };

  const languagesList: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'mr', name: 'मराठी' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 glass transition-all border-b border-white/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Clock */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div
            onClick={() => navigateTo('landing')}
            onMouseEnter={() => handleHover(t.brandName)}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-emerald flex items-center justify-center shadow-lg shadow-brand-emerald/20 transition-all duration-300 group-hover:scale-105 group-hover:rotate-6">
              <span className="text-2xl text-white">🌱</span>
            </div>
            <div>
              <span className="font-sora font-extrabold text-2xl tracking-tight bg-gradient-to-r from-brand-forest via-brand-emerald to-brand-gold bg-clip-text text-transparent dark:from-white dark:via-brand-mint dark:to-brand-yellow">
                {t.brandName}
              </span>
              <div className="text-[10px] font-bold tracking-widest text-brand-emerald/70 uppercase">
                Rural Inclusion
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            {/* Clock for mobile */}
            <div className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-slate/5 dark:bg-white/5 text-brand-slate dark:text-white/70">
              {timeStr}
            </div>

            {/* Offline badge for mobile */}
            <button
              onClick={() => setOfflineMode(!offlineMode)}
              onMouseEnter={() => handleHover(offlineMode ? "Offline" : "Online")}
              className={`p-2 rounded-xl transition-all ${
                offlineMode
                  ? 'bg-red-500/10 text-red-600 dark:text-red-400 animate-pulse'
                  : 'bg-brand-emerald/10 text-brand-emerald'
              }`}
            >
              {offlineMode ? <WifiOff size={18} /> : <Wifi size={18} />}
            </button>
          </div>
        </div>

        {/* Real-time details (Clock, Connection, Lang, Theme, A11y, Logout) */}
        <div className="flex items-center flex-wrap md:flex-nowrap justify-between md:justify-end w-full md:w-auto gap-3">
          {/* Clock for desktop */}
          <div className="hidden md:block px-4 py-1.5 rounded-xl text-sm font-semibold bg-brand-slate/5 dark:bg-white/5 text-brand-slate dark:text-white/70">
            {timeStr}
          </div>

          {/* Connection state toggler */}
          <button
            onClick={() => setOfflineMode(!offlineMode)}
            onMouseEnter={() => handleHover(offlineMode ? t.offlineMode : "Internet connected")}
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              offlineMode
                ? 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20 animate-pulse'
                : 'bg-emerald-500/10 text-brand-emerald border-emerald-500/20'
            }`}
          >
            {offlineMode ? (
              <>
                <WifiOff size={14} />
                <span>OFFLINE</span>
              </>
            ) : (
              <>
                <Wifi size={14} />
                <span>ONLINE</span>
              </>
            )}
          </button>

          {/* Direct One-Click Language switching buttons */}
          <div className="flex items-center bg-brand-slate/5 dark:bg-white/5 p-1 rounded-xl border border-brand-slate/10 dark:border-white/10">
            {languagesList.map(lang => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                onMouseEnter={() => handleHover(lang.name)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  language === lang.code
                    ? 'bg-brand-emerald text-white shadow-sm'
                    : 'text-brand-slate hover:bg-brand-slate/10 dark:text-white/70 dark:hover:bg-white/10'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>

          {/* Theme switcher & Accessibility tools trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'warm' : 'light')}
              onMouseEnter={() => handleHover("Change theme")}
              className="p-2 rounded-xl bg-brand-slate/5 hover:bg-brand-slate/10 dark:bg-white/5 dark:hover:bg-white/10 text-brand-slate dark:text-white transition-all"
            >
              {theme === 'light' ? <Sun size={18} /> : theme === 'dark' ? <Moon size={18} /> : <Compass size={18} className="text-brand-yellow" />}
            </button>

            <button
              onClick={onToggleAccessibility}
              onMouseEnter={() => handleHover(t.accessibilityMode)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-gold/10 hover:bg-brand-gold/20 text-brand-gold-dark dark:text-brand-gold transition-all border border-brand-gold/20"
            >
              <Accessibility size={18} />
              <span className="text-xs font-bold hidden sm:inline">{t.accessibilityMode}</span>
            </button>

            {isLoggedIn && (
              <button
                onClick={logout}
                onMouseEnter={() => handleHover(t.logout)}
                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 transition-all border border-red-500/10"
                title={t.logout}
              >
                <LogOut size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

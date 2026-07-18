import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, TranslationDict, translations } from '../data/translations';

export type TextSize = 'normal' | 'large' | 'extra';
export type ThemeMode = 'light' | 'dark' | 'warm';
export type AppRoute =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'transfer'
  | 'savings'
  | 'schemes'
  | 'learning'
  | 'rewards'
  | 'settings';

export interface Transaction {
  id: string;
  type: 'in' | 'out';
  amount: number;
  recipient: string;
  date: string;
  timestamp: number;
  offline: boolean;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
}

export interface Investment {
  type: string;
  amount: number;
  date: string;
}

export interface AppState {
  language: Language;
  textSize: TextSize;
  theme: ThemeMode;
  voiceEnabled: boolean;
  offlineMode: boolean;
  isLoggedIn: boolean;
  userPhone: string;
  userBalance: number;
  transactions: Transaction[];
  goals: SavingsGoal[];
  investments: Investment[];
  rewardCoins: number;
  badges: string[];
  currentRoute: AppRoute;
  t: TranslationDict;
}

interface AppContextProps extends AppState {
  setLanguage: (lang: Language) => void;
  setTextSize: (size: TextSize) => void;
  setTheme: (theme: ThemeMode) => void;
  setVoiceEnabled: (enabled: boolean) => void;
  setOfflineMode: (offline: boolean) => void;
  login: (phone: string) => void;
  logout: () => void;
  sendMoney: (phone: string, amount: number, recipient: string) => boolean;
  addSavingsGoal: (name: string, target: number) => void;
  addSavingsAmount: (goalId: string, amount: number) => boolean;
  investMoney: (amount: number, type: string) => boolean;
  addRewardCoins: (amount: number) => void;
  unlockBadge: (badgeId: string) => void;
  navigateTo: (route: AppRoute) => void;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Localization state
  const [language, setLanguageState] = useState<Language>('en');

  // Accessibility & System States
  const [textSize, setTextSizeState] = useState<TextSize>('normal');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [voiceEnabled, setVoiceEnabledState] = useState<boolean>(true);
  const [offlineMode, setOfflineModeState] = useState<boolean>(false);

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userPhone, setUserPhone] = useState<string>('');

  // Financial Wallet States
  const [userBalance, setUserBalance] = useState<number>(12450);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'tx-1',
      type: 'in',
      amount: 6000,
      recipient: 'PM-KISAN Direct Benefit',
      date: '2026-07-01',
      timestamp: Date.now() - 1000 * 60 * 60 * 24 * 17,
      offline: false,
    },
    {
      id: 'tx-2',
      type: 'out',
      amount: 1200,
      recipient: 'Kisan Seeds Depot',
      date: '2026-07-05',
      timestamp: Date.now() - 1000 * 60 * 60 * 24 * 13,
      offline: false,
    },
    {
      id: 'tx-3',
      type: 'out',
      amount: 350,
      recipient: 'Ramu Groceries',
      date: '2026-07-10',
      timestamp: Date.now() - 1000 * 60 * 60 * 24 * 8,
      offline: false,
    },
  ]);

  // Savings and investment states
  const [goals, setGoals] = useState<SavingsGoal[]>([
    { id: 'goal-tractor', name: 'New Tractor Fund', target: 50000, current: 8000 },
    { id: 'goal-seeds', name: 'Winter Seeds', target: 5000, current: 2500 },
  ]);
  const [investments, setInvestments] = useState<Investment[]>([]);

  // Gamification States
  const [rewardCoins, setRewardCoins] = useState<number>(150);
  const [badges, setBadges] = useState<string[]>(['first_saver']);

  // Custom Router State (hash synchronization)
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('landing');

  // Multi-language active dictionary
  const t = translations[language];

  // Text scaling accessibility trick:
  // Dynamically set root HTML font size. All child classes using 'rem' scale automatically.
  useEffect(() => {
    const root = document.documentElement;
    if (textSize === 'normal') {
      root.style.fontSize = '16px';
    } else if (textSize === 'large') {
      root.style.fontSize = '20px'; // 25% larger
    } else if (textSize === 'extra') {
      root.style.fontSize = '24px'; // 50% larger
    }
  }, [textSize]);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as AppRoute;
      const validRoutes: AppRoute[] = [
        'landing',
        'auth',
        'dashboard',
        'transfer',
        'savings',
        'schemes',
        'learning',
        'rewards',
        'settings',
      ];
      if (validRoutes.includes(hash)) {
        // Enforce route protection
        if (!isLoggedIn && hash !== 'landing' && hash !== 'auth') {
          window.location.hash = 'landing';
          setCurrentRoute('landing');
        } else {
          setCurrentRoute(hash);
        }
      } else {
        window.location.hash = isLoggedIn ? 'dashboard' : 'landing';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isLoggedIn]);

  // Voice narration helpers using browser Web Speech API
  const speakText = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // Stop current speech

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose appropriate voice/locale based on language
    const langLocales: Record<Language, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      mr: 'mr-IN'
    };
    
    utterance.lang = langLocales[language];
    
    // Find matching locale voice if available
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(langLocales[language]));
    if (voice) {
      utterance.voice = voice;
    }
    
    // Adjust rate for rural/elderly users (slightly slower speech is easier to process)
    utterance.rate = 0.85; 
    
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  // State controls wrapping functions
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    stopSpeaking();
  };

  const setTextSize = (size: TextSize) => {
    setTextSizeState(size);
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
  };

  const setVoiceEnabled = (val: boolean) => {
    setVoiceEnabledState(val);
    if (!val) stopSpeaking();
  };

  // Sync offline payments when going online
  const setOfflineMode = (offline: boolean) => {
    setOfflineModeState(offline);
    if (!offline) {
      // Sync any offline transfers
      setTransactions(prev =>
        prev.map(tx => (tx.offline ? { ...tx, offline: false } : tx))
      );
    }
  };

  const login = (phone: string) => {
    setIsLoggedIn(true);
    setUserPhone(phone);
    window.location.hash = 'dashboard';
    setCurrentRoute('dashboard');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserPhone('');
    stopSpeaking();
    window.location.hash = 'landing';
    setCurrentRoute('landing');
  };

  const navigateTo = (route: AppRoute) => {
    if (!isLoggedIn && route !== 'landing' && route !== 'auth') {
      window.location.hash = 'landing';
    } else {
      window.location.hash = route;
    }
  };

  // Transaction Handler
  const sendMoney = (phone: string, amount: number, recipientName: string): boolean => {
    if (userBalance < amount) return false;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'out',
      amount,
      recipient: recipientName || phone,
      date: new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      offline: offlineMode,
    };

    setTransactions(prev => [newTx, ...prev]);
    setUserBalance(prev => prev - amount);
    
    // Reward points for using digital transaction
    setRewardCoins(prev => prev + Math.floor(amount * 0.05));
    
    return true;
  };

  // Savings Handler
  const addSavingsGoal = (name: string, target: number) => {
    const newGoal: SavingsGoal = {
      id: `goal-${Date.now()}`,
      name,
      target,
      current: 0,
    };
    setGoals(prev => [...prev, newGoal]);
    setRewardCoins(prev => prev + 20); // Bonus coins for planting goal
  };

  const addSavingsAmount = (goalId: string, amount: number): boolean => {
    if (userBalance < amount) return false;

    setGoals(prev =>
      prev.map(goal => {
        if (goal.id === goalId) {
          const newCurrent = Math.min(goal.target, goal.current + amount);
          return { ...goal, current: newCurrent };
        }
        return goal;
      })
    );

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'out',
      amount,
      recipient: `Savings: ${goals.find(g => g.id === goalId)?.name}`,
      date: new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      offline: offlineMode,
    };

    setTransactions(prev => [newTx, ...prev]);
    setUserBalance(prev => prev - amount);
    setRewardCoins(prev => prev + Math.floor(amount * 0.1)); // Grow bonus!
    
    return true;
  };

  // Micro Investments Handler
  const investMoney = (amount: number, type: string): boolean => {
    if (userBalance < amount) return false;

    const newInvest: Investment = {
      type,
      amount,
      date: new Date().toISOString().split('T')[0],
    };

    setInvestments(prev => [newInvest, ...prev]);
    setUserBalance(prev => prev - amount);

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'out',
      amount,
      recipient: `Investment: ${type}`,
      date: new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      offline: offlineMode,
    };

    setTransactions(prev => [newTx, ...prev]);
    setRewardCoins(prev => prev + Math.floor(amount * 0.1)); // High bonus

    return true;
  };

  const addRewardCoins = (amount: number) => {
    setRewardCoins(prev => prev + amount);
  };

  const unlockBadge = (badgeId: string) => {
    if (!badges.includes(badgeId)) {
      setBadges(prev => [...prev, badgeId]);
      setRewardCoins(prev => prev + 50); // Bonus for unlocking badges!
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        textSize,
        theme,
        voiceEnabled,
        offlineMode,
        isLoggedIn,
        userPhone,
        userBalance,
        transactions,
        goals,
        investments,
        rewardCoins,
        badges,
        currentRoute,
        t,
        setLanguage,
        setTextSize,
        setTheme,
        setVoiceEnabled,
        setOfflineMode,
        login,
        logout,
        sendMoney,
        addSavingsGoal,
        addSavingsAmount,
        investMoney,
        addRewardCoins,
        unlockBadge,
        navigateTo,
        speakText,
        stopSpeaking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

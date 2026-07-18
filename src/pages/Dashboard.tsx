import React, { useState, useEffect } from 'react';
import { useApp, Transaction } from '../context/AppContext';
import { motion } from 'framer-motion';
import { ShieldAlert, Award, ChevronRight } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const {
    t,
    userBalance,
    transactions,
    rewardCoins,
    badges,
    navigateTo,
    speakText,
  } = useApp();

  const [counter, setCounter] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  // Animated Count-Up for Balance
  useEffect(() => {
    let start = 0;
    const end = userBalance;
    if (start === end) return;

    const duration = 1.2;
    const stepTime = Math.abs(Math.floor(duration * 1000 / (end / 100)));
    const timer = setInterval(() => {
      start += Math.ceil(end / 40);
      if (start >= end) {
        clearInterval(timer);
        setCounter(end);
      } else {
        setCounter(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [userBalance]);

  // Rotate Safety Tips
  useEffect(() => {
    const tipTimer = setInterval(() => {
      setTipIndex(prev => (prev + 1) % t.securityTips.length);
    }, 8000);
    return () => clearInterval(tipTimer);
  }, [t.securityTips.length]);

  const handleSpotlight = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleHover = (text: string) => {
    speakText(text);
  };

  // Visual icons for different transactions (Rural style symbols)
  const getTxIcon = (tx: Transaction) => {
    if (tx.recipient.toLowerCase().includes('pm-kisan')) {
      return <span className="text-xl">🌾</span>;
    }
    if (tx.recipient.toLowerCase().includes('seed') || tx.recipient.toLowerCase().includes('fertilizer')) {
      return <span className="text-xl">🌱</span>;
    }
    if (tx.recipient.toLowerCase().includes('savings')) {
      return <span className="text-xl">💰</span>;
    }
    return tx.type === 'in' ? <span className="text-xl font-bold">📈</span> : <span className="text-xl font-bold">📉</span>;
  };

  const healthPercent = 78;

  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left">
      
      {/* Welcome banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2
            className="font-sora font-extrabold text-2xl md:text-3xl text-brand-forest dark:text-white"
            onMouseEnter={() => handleHover(t.welcomeUser)}
          >
            {t.welcomeUser}
          </h2>
          <p className="text-xs text-brand-slate/60 dark:text-white/40 font-bold uppercase tracking-wider mt-0.5">
            Active Node Account: 9876••••2026
          </p>
        </div>

        {/* Mini stats badges */}
        <div className="flex items-center gap-2">
          <div
            onClick={() => navigateTo('rewards')}
            onMouseEnter={() => handleHover(`You have ${rewardCoins} savings coins.`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold-dark dark:text-brand-gold text-xs font-extrabold cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <span>🪙</span>
            <span>{rewardCoins} Coins</span>
          </div>

          <div
            onClick={() => navigateTo('rewards')}
            onMouseEnter={() => handleHover(`You unlocked ${badges.length} badges.`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-xs font-extrabold cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <Award size={14} />
            <span>{badges.length} Badges</span>
          </div>
        </div>
      </div>

      {/* Primary Balance Widget */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Wallet Balance Card with Spotlight Hover */}
        <div
          onMouseMove={handleSpotlight}
          onMouseEnter={() => handleHover(`${t.totalBalance} is ₹${userBalance}`)}
          className="md:col-span-8 glass p-6 md:p-8 rounded-[32px] border border-white/40 dark:border-white/5 relative overflow-hidden bg-gradient-to-br from-brand-forest via-brand-forest to-brand-emerald text-white shadow-xl flex flex-col justify-between min-h-[220px] spotlight-card glow-border"
        >
          {/* Gold blur background */}
          <div className="absolute right-0 top-0 w-44 h-44 rounded-full bg-brand-gold/25 blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between relative z-10">
            <div>
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-brand-emerald">
                {t.totalBalance}
              </span>
              <h3 className="font-sora font-extrabold text-4xl sm:text-5xl mt-1 tracking-tight">
                ₹{counter.toLocaleString('en-IN')}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 text-2xl">
              🏦
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-8 border-t border-white/10 pt-4 text-xs font-bold text-white/70 relative z-10">
            <div>Verified Branch: RAMNAGAR NODE</div>
            <div className="flex gap-4">
              <button
                onClick={() => navigateTo('transfer')}
                className="px-4 py-2.5 rounded-xl bg-white text-brand-forest hover:scale-[1.02] transition-transform shadow-md cursor-pointer"
              >
                {t.transfer}
              </button>
              <button
                onClick={() => navigateTo('savings')}
                className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-all cursor-pointer"
              >
                {t.savings}
              </button>
            </div>
          </div>
        </div>

        {/* Circular Financial Health Indicator with Spotlight Hover */}
        <div
          onMouseMove={handleSpotlight}
          onMouseEnter={() => handleHover(`${t.healthScore} is ${healthPercent}%: ${t.healthScoreDesc}`)}
          className="md:col-span-4 glass p-6 rounded-[32px] border border-brand-slate/10 dark:border-white/5 flex flex-col items-center justify-center gap-4 text-center shadow-sm spotlight-card"
        >
          <span className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40 relative z-10">
            {t.healthScore}
          </span>

          {/* SVG Progress Circle */}
          <div className="relative w-28 h-28 flex items-center justify-center relative z-10">
            <svg className="w-full h-full rotate-[-90deg]">
              <circle
                cx="56"
                cy="56"
                r="46"
                strokeWidth="10"
                className="stroke-brand-slate/10 dark:stroke-white/5 fill-transparent"
              />
              <motion.circle
                cx="56"
                cy="56"
                r="46"
                strokeWidth="10"
                strokeDasharray={2 * Math.PI * 46}
                initial={{ strokeDashoffset: 2 * Math.PI * 46 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 46 * (1 - healthPercent / 100) }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="stroke-brand-emerald fill-transparent"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-sora font-extrabold text-2xl text-brand-forest dark:text-white">
              {healthPercent}%
            </span>
          </div>

          <p className="text-xs font-bold text-brand-slate/70 dark:text-white/60 px-4 leading-relaxed font-jakarta relative z-10">
            {t.healthScoreDesc}
          </p>
        </div>
      </div>

      {/* Safety Advisor Panel */}
      <div
        onMouseEnter={() => handleHover(`${t.securityTipTitle}: ${t.securityTips[tipIndex]}`)}
        className="glass p-4 rounded-2xl border border-brand-gold/25 bg-brand-gold/5 flex gap-4 items-start shadow-sm"
      >
        <div className="p-2.5 rounded-xl bg-brand-gold/15 text-brand-gold shrink-0">
          <ShieldAlert size={22} />
        </div>
        <div className="flex-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-gold-dark dark:text-brand-gold">
            {t.securityTipTitle}
          </span>
          <p className="text-xs font-bold text-brand-slate/80 dark:text-white/80 leading-relaxed mt-0.5">
            {t.securityTips[tipIndex]}
          </p>
        </div>
      </div>

      {/* Passbook / Transactions Row */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-brand-slate/10 dark:border-white/5 pb-2">
          <span className="font-sora font-extrabold text-sm uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
            {t.recentTransactions}
          </span>
          <button
            onClick={() => navigateTo('transfer')}
            className="flex items-center gap-0.5 text-xs font-extrabold text-brand-emerald hover:underline cursor-pointer"
          >
            <span>{t.viewAllPassbook}</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {transactions.map(tx => (
            <div
              key={tx.id}
              onMouseEnter={() =>
                handleHover(
                  `${tx.type === 'in' ? 'Money in' : 'Money out'} of ₹${tx.amount} to ${tx.recipient}`
                )
              }
              className="glass p-4 rounded-2xl border border-brand-slate/5 dark:border-white/5 hover:border-brand-emerald/20 transition-all flex items-center justify-between shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    tx.type === 'in'
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600'
                      : 'bg-brand-slate/5 border-brand-slate/10 text-brand-slate/50'
                  }`}
                >
                  {getTxIcon(tx)}
                </div>
                <div>
                  <div className="font-extrabold text-sm text-brand-forest dark:text-white">
                    {tx.recipient}
                  </div>
                  <div className="text-[10px] text-brand-slate/50 dark:text-white/35 font-bold uppercase tracking-wider">
                    {tx.date} • {tx.offline ? 'Offline Sync Pending' : 'Instant Sync Complete'}
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="text-right">
                <span
                  className={`font-sora font-extrabold text-sm ${
                    tx.type === 'in' ? 'text-brand-emerald' : 'text-brand-slate dark:text-white/90'
                  }`}
                >
                  {tx.type === 'in' ? '+' : '-'} ₹{tx.amount.toLocaleString('en-IN')}
                </span>
                {tx.offline && (
                  <div className="text-[8px] font-extrabold text-red-500 uppercase tracking-widest">
                    Queued
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;

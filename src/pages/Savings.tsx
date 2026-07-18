import React, { useState } from 'react';
import { useApp, SavingsGoal } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Plus, Sparkles, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Savings: React.FC = () => {
  const {
    t,
    goals,
    investments,
    userBalance,
    addSavingsGoal,
    addSavingsAmount,
    investMoney,
    speakText,
  } = useApp();

  const [activeGoalId, setActiveGoalId] = useState<string | null>(null);
  const [saveAmount, setSaveAmount] = useState('');
  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Micro investments states
  const [investAmount, setInvestAmount] = useState('');
  const [investType, setInvestType] = useState<'gold' | 'bonds'>('gold');

  const handlePourMoney = (goalId: string) => {
    setActiveGoalId(goalId);
    setSaveAmount('500'); // default shortcut value
    speakText("Pouring money to grow crop savings");
  };

  const submitPourMoney = () => {
    if (!activeGoalId) return;
    const amt = parseFloat(saveAmount);
    if (isNaN(amt) || amt <= 0) {
      setErrorMsg(t.invalidAmount);
      speakText(t.invalidAmount);
      return;
    }
    if (userBalance < amt) {
      setErrorMsg(t.insufficientFunds);
      speakText(t.insufficientFunds);
      return;
    }

    const success = addSavingsAmount(activeGoalId, amt);
    if (success) {
      setErrorMsg('');
      setActiveGoalId(null);
      
      // Confetti splash for saving milestone
      confetti({
        particleCount: 80,
        spread: 50,
        colors: ['#059669', '#10b981', '#f59e0b'],
      });
      speakText("Savings crop plant watered! Money added successfully.");
    }
  };

  const submitCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(newGoalTarget);
    if (!newGoalName.trim()) {
      setErrorMsg("Please enter a name for your savings crop.");
      return;
    }
    if (isNaN(target) || target <= 0) {
      setErrorMsg(t.invalidAmount);
      return;
    }

    addSavingsGoal(newGoalName, target);
    setNewGoalName('');
    setNewGoalTarget('');
    setShowGoalModal(false);
    setErrorMsg('');
    speakText("New savings plant planted successfully.");
  };

  const handleInvest = () => {
    const amt = parseFloat(investAmount);
    const minAmt = investType === 'gold' ? 10 : 100;
    if (isNaN(amt) || amt < minAmt) {
      setErrorMsg(`Minimum investment is ₹${minAmt}.`);
      speakText(`Minimum investment is ₹${minAmt}.`);
      return;
    }
    if (userBalance < amt) {
      setErrorMsg(t.insufficientFunds);
      speakText(t.insufficientFunds);
      return;
    }

    const label = investType === 'gold' ? 'Digital Gold' : 'Govt Crop Bonds';
    const success = investMoney(amt, label);
    if (success) {
      setErrorMsg('');
      setInvestAmount('');
      confetti({
        particleCount: 50,
        colors: ['#f59e0b', '#d97706'],
      });
      const txt = t.investSuccess.replace('{amount}', amt.toString()).replace('{type}', label);
      speakText(txt);
    }
  };

  const handleHover = (text: string) => {
    speakText(text);
  };

  // Grow crop illustrations depending on progress percent
  const getPlantGraphic = (percent: number) => {
    if (percent < 20) return '🌱'; // seed
    if (percent < 50) return '🌿'; // sprout
    if (percent < 80) return '🎋'; // growing shrub
    return '🌾'; // golden harvest
  };

  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="font-sora font-extrabold text-2xl text-brand-forest dark:text-white"
            onMouseEnter={() => handleHover(t.savingsTitle)}
          >
            {t.savingsTitle}
          </h2>
          <p className="text-xs text-brand-slate/60 dark:text-white/40 font-bold mt-0.5">
            {t.savingsSubtitle}
          </p>
        </div>

        <button
          onClick={() => setShowGoalModal(true)}
          onMouseEnter={() => handleHover(t.createGoal)}
          className="tap-target px-4 py-2.5 rounded-2xl bg-brand-emerald text-white text-xs font-bold shadow-lg shadow-brand-emerald/10 hover:scale-[1.02] transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus size={16} />
          <span>{t.createGoal}</span>
        </button>
      </div>

      {/* Target Goal list with Agricultural Grow icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {goals.map(goal => {
          const percent = Math.min(100, Math.floor((goal.current / goal.target) * 100));
          return (
            <div
              key={goal.id}
              className="glass p-6 rounded-[28px] border border-brand-slate/10 dark:border-white/5 flex flex-col justify-between shadow-sm relative overflow-hidden group"
            >
              {/* Light glow */}
              <div className="absolute right-0 top-0 w-24 h-24 rounded-full bg-brand-emerald/5 blur-xl group-hover:bg-brand-emerald/10 transition-colors" />

              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-extrabold text-brand-emerald bg-brand-emerald/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {percent === 100 ? 'Ready to Harvest' : 'Growing'}
                  </span>
                  <h3 className="font-sora font-extrabold text-base text-brand-forest dark:text-white mt-1.5">
                    {goal.name}
                  </h3>
                </div>
                {/* Large growing crop icon */}
                <div
                  onMouseEnter={() => handleHover(`Your savings crop plant is representing ${percent}% progress.`)}
                  className="w-14 h-14 rounded-2xl bg-brand-slate/5 dark:bg-white/5 border border-brand-slate/10 dark:border-white/5 flex items-center justify-center text-3xl transition-transform duration-300 group-hover:scale-110"
                >
                  {getPlantGraphic(percent)}
                </div>
              </div>

              {/* Progress Slider */}
              <div className="flex flex-col gap-1.5 mt-8">
                <div className="flex justify-between text-xs font-bold text-brand-slate/60 dark:text-white/50">
                  <span>₹{goal.current.toLocaleString('en-IN')} saved</span>
                  <span>Target: ₹{goal.target.toLocaleString('en-IN')}</span>
                </div>
                {/* Bar */}
                <div className="w-full h-3 rounded-full bg-brand-slate/10 dark:bg-white/5 border border-brand-slate/5 overflow-hidden relative">
                  <div
                    style={{ width: `${percent}%` }}
                    className="h-full bg-gradient-to-r from-brand-emerald to-brand-mint rounded-full transition-all duration-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-brand-slate/5 dark:border-white/5">
                <span className="text-xs font-extrabold text-brand-emerald font-sora">
                  {percent}% Completed
                </span>
                <button
                  onClick={() => handlePourMoney(goal.id)}
                  className="px-4 py-2 rounded-xl bg-brand-forest text-white text-xs font-bold hover:scale-[1.02] transition-transform shadow cursor-pointer"
                >
                  {t.addSavings}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Micro Investments Segment */}
      <div className="border-t border-brand-slate/10 dark:border-white/5 pt-8 mt-4">
        <h3 className="font-sora font-extrabold text-base text-brand-forest dark:text-white mb-2">
          {t.microInvestments}
        </h3>
        <p className="text-xs text-brand-slate/60 dark:text-white/40 mb-6">
          Invest small amounts to keep your wealth safe from inflation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Form Widget */}
          <div className="md:col-span-8 glass p-6 rounded-[28px] border border-brand-slate/10 dark:border-white/5 flex flex-col gap-4 shadow-sm">
            {/* Options Tabs */}
            <div className="grid grid-cols-2 bg-brand-slate/5 dark:bg-white/5 p-1 rounded-xl border border-brand-slate/10 dark:border-white/5">
              <button
                onClick={() => setInvestType('gold')}
                onMouseEnter={() => handleHover(t.investGold)}
                className={`py-3.5 rounded-lg text-xs font-bold transition-all ${
                  investType === 'gold'
                    ? 'bg-brand-emerald text-white shadow-sm'
                    : 'text-brand-slate hover:bg-brand-slate/10 dark:text-white/70'
                }`}
              >
                🪙 {t.investGold}
              </button>
              <button
                onClick={() => setInvestType('bonds')}
                onMouseEnter={() => handleHover(t.investBonds)}
                className={`py-3.5 rounded-lg text-xs font-bold transition-all ${
                  investType === 'bonds'
                    ? 'bg-brand-emerald text-white shadow-sm'
                    : 'text-brand-slate hover:bg-brand-slate/10 dark:text-white/70'
                }`}
              >
                📜 {t.investBonds}
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                Amount to Invest (₹)
              </label>
              <div className="w-full px-4 py-3 rounded-2xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center gap-3">
                <span className="text-sm font-extrabold text-brand-slate/50">₹</span>
                <input
                  type="number"
                  value={investAmount}
                  onChange={e => setInvestAmount(e.target.value)}
                  placeholder={investType === 'gold' ? "Min ₹10" : "Min ₹100"}
                  className="bg-transparent text-sm font-extrabold tracking-wider w-full focus:outline-none text-brand-forest dark:text-white font-mono"
                />
              </div>
            </div>

            <button
              onClick={handleInvest}
              className="w-full py-3 rounded-2xl bg-brand-emerald text-white text-xs font-bold hover:shadow-lg hover:scale-[1.01] transition-all cursor-pointer"
            >
              {t.investAction}
            </button>
          </div>

          {/* User Active Portfolio */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
              Active Investments
            </span>
            {investments.length === 0 ? (
              <div className="glass p-6 rounded-2xl border border-dashed border-brand-slate/20 text-center text-xs font-bold text-brand-slate/40 dark:text-white/30">
                No active investments. Buy digital gold starting at ₹10 to build security.
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {investments.map((inv, idx) => (
                  <div key={idx} className="glass p-3 rounded-xl border border-brand-slate/5 dark:border-white/5 flex items-center justify-between text-xs font-bold">
                    <div>
                      <div className="text-brand-forest dark:text-white">{inv.type}</div>
                      <div className="text-[10px] text-brand-slate/40 uppercase mt-0.5">{inv.date}</div>
                    </div>
                    <span className="text-brand-emerald font-sora">₹{inv.amount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Goal Add Modal */}
      <AnimatePresence>
        {activeGoalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveGoalId(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm glass rounded-3xl p-6 shadow-2xl overflow-hidden border border-white/20 text-center flex flex-col gap-4"
            >
              <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                {t.addSavings}
              </h3>
              
              <div className="w-full px-4 py-3 rounded-2xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center gap-3">
                <span className="text-sm font-extrabold text-brand-slate/50">₹</span>
                <input
                  type="number"
                  value={saveAmount}
                  onChange={e => setSaveAmount(e.target.value)}
                  placeholder="Enter amount to add"
                  className="bg-transparent text-sm font-extrabold tracking-wider w-full focus:outline-none text-brand-forest dark:text-white font-mono text-center"
                />
              </div>

              {errorMsg && <div className="text-xs text-red-500 font-bold">{errorMsg}</div>}

              <div className="flex gap-2">
                <button
                  onClick={submitPourMoney}
                  className="flex-1 py-3 rounded-2xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] cursor-pointer"
                >
                  Water Crop (Add)
                </button>
                <button
                  onClick={() => setActiveGoalId(null)}
                  className="flex-1 py-3 rounded-2xl bg-brand-slate/5 text-brand-slate text-xs font-bold"
                >
                  {t.cancel}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Goal creation modal */}
      <AnimatePresence>
        {showGoalModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGoalModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm glass rounded-3xl p-6 shadow-2xl overflow-hidden border border-white/20 text-center"
            >
              <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white mb-4 text-left border-b border-brand-slate/10 pb-3">
                {t.createGoal}
              </h3>

              <form onSubmit={submitCreateGoal} className="flex flex-col gap-4 text-left">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-slate/50">
                    Goal / Plant Name
                  </label>
                  <input
                    type="text"
                    value={newGoalName}
                    onChange={e => setNewGoalName(e.target.value)}
                    placeholder="e.g. Kids School, New Tractor"
                    className="px-4 py-3 rounded-xl border border-brand-slate/15 bg-white/50 focus:outline-none text-xs font-bold text-brand-forest"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-slate/50">
                    Target Goal Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={newGoalTarget}
                    onChange={e => setNewGoalTarget(e.target.value)}
                    placeholder="e.g. 50000"
                    className="px-4 py-3 rounded-xl border border-brand-slate/15 bg-white/50 focus:outline-none text-xs font-bold text-brand-forest font-mono"
                  />
                </div>

                {errorMsg && <div className="text-xs text-red-500 font-bold">{errorMsg}</div>}

                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-2xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] cursor-pointer"
                  >
                    Plant Seed
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGoalModal(false)}
                    className="flex-1 py-3 rounded-2xl bg-brand-slate/5 text-brand-slate text-xs font-bold"
                  >
                    {t.cancel}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

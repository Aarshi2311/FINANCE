import React, { useState } from 'react';
import { useApp, TextSize, ThemeMode } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Settings, Shield, Users, PhoneCall, Volume2, Globe, Text, Info } from 'lucide-react';

export const ProfileSettings: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    textSize,
    setTextSize,
    theme,
    setTheme,
    voiceEnabled,
    setVoiceEnabled,
    speakText,
  } = useApp();

  const [familyMode, setFamilyMode] = useState(false);

  const handleTextSizeChange = (size: TextSize) => {
    setTextSize(size);
    speakText(`Text size scaled to ${size}`);
  };

  const handleThemeChange = (mode: ThemeMode) => {
    setTheme(mode);
    speakText(`Theme mode set to ${mode}`);
  };

  const handleFamilyModeToggle = () => {
    const nextState = !familyMode;
    setFamilyMode(nextState);
    if (nextState) {
      speakText("Family account mode enabled. Shared account controls are now active.");
    } else {
      speakText("Family mode disabled.");
    }
  };

  const handleDialHelp = (number: string, label: string) => {
    speakText(`Calling secure helpline for ${label} at ${number}`);
    alert(`[Call Simulator] Dialing toll-free hotline: ${number} (${label})`);
  };

  const handleHover = (text: string) => {
    speakText(text);
  };

  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left max-w-4xl mx-auto">
      
      {/* Title */}
      <div>
        <h2
          className="font-sora font-extrabold text-2xl text-brand-forest dark:text-white"
          onMouseEnter={() => handleHover(t.settings)}
        >
          {t.settings}
        </h2>
        <p className="text-xs text-brand-slate/60 dark:text-white/40 font-bold mt-0.5">
          Configure security, accessibility, and emergency support hotlines.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: General Profile Settings */}
        <div className="md:col-span-8 glass p-6 md:p-8 rounded-[32px] border border-brand-slate/10 dark:border-white/5 flex flex-col gap-6 shadow-sm">
          
          {/* Family Account Mode Toggle */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
              Cooperative Accounts
            </label>
            <button
              onClick={handleFamilyModeToggle}
              onMouseEnter={() => handleHover("Toggle family account mode")}
              className={`flex items-center justify-between w-full p-4 rounded-2xl border transition-all text-left ${
                familyMode
                  ? 'bg-brand-emerald/10 border-brand-emerald text-brand-forest dark:text-brand-mint'
                  : 'bg-brand-slate/5 border-brand-slate/10 text-brand-slate dark:text-white/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-slate/5 dark:bg-white/5 flex items-center justify-center text-brand-emerald">
                  <Users size={20} />
                </div>
                <div>
                  <div className="font-extrabold text-sm">Family Account Mode</div>
                  <div className="text-xs text-brand-slate/60 dark:text-white/50 leading-relaxed">
                    Simplifies screens and shows descriptive subtitles for elders
                  </div>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full p-0.5 transition-colors ${familyMode ? 'bg-brand-emerald' : 'bg-brand-slate/20'}`}>
                <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${familyMode ? 'translate-x-6' : ''}`} />
              </div>
            </button>
          </div>

          {/* Quick Language Selector */}
          <div className="flex flex-col gap-3 border-t border-brand-slate/5 dark:border-white/5 pt-6">
            <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
              {t.languageSelect}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'Hindi (हिंदी)' },
                { code: 'ta', label: 'Tamil (தமிழ்)' },
                { code: 'mr', label: 'Marathi (मराठी)' },
              ].map(langItem => (
                <button
                  key={langItem.code}
                  onClick={() => setLanguage(langItem.code as any)}
                  onMouseEnter={() => handleHover(langItem.label)}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                    language === langItem.code
                      ? 'bg-brand-emerald text-white border-brand-emerald'
                      : 'bg-brand-slate/5 border-brand-slate/10 text-brand-slate hover:bg-brand-slate/10 dark:text-white/70'
                  }`}
                >
                  {langItem.label}
                </button>
              ))}
            </div>
          </div>

          {/* Root font size scale selector */}
          <div className="flex flex-col gap-3 border-t border-brand-slate/5 dark:border-white/5 pt-6">
            <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
              Text Scaling Size
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { size: 'normal', label: 'Normal' },
                { size: 'large', label: 'Large' },
                { size: 'extra', label: 'Huge' },
              ].map(szItem => (
                <button
                  key={szItem.size}
                  onClick={() => handleTextSizeChange(szItem.size as TextSize)}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                    textSize === szItem.size
                      ? 'bg-brand-emerald text-white border-brand-emerald'
                      : 'bg-brand-slate/5 border-brand-slate/10 text-brand-slate hover:bg-brand-slate/10'
                  }`}
                >
                  {szItem.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Emergency Support Hotlines (Highly critical for rural context) */}
        <div className="md:col-span-4 flex flex-col gap-4 text-left">
          <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
            Emergency Help (24x7 Support)
          </span>

          <div className="glass p-6 rounded-[28px] border border-brand-slate/10 dark:border-white/5 flex flex-col gap-4 shadow-sm h-full justify-between">
            <div className="flex flex-col gap-3">
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-2xl flex gap-2 items-start text-[11px] font-bold leading-relaxed mb-2">
                <Info size={16} className="shrink-0 mt-0.5" />
                <span>Call support if you suspect fraud or if money was sent to the wrong person. Help is free.</span>
              </div>

              {[
                { name: 'National Fraud Helpline', num: '1930', icon: '🚨' },
                { name: 'Banking Ombudsman Service', num: '14448', icon: '⚖️' },
                { name: 'Samriddhi Village Coordinator', num: '1800-419-2026', icon: '📞' },
              ].map(hl => (
                <button
                  key={hl.num}
                  onClick={() => handleDialHelp(hl.num, hl.name)}
                  onMouseEnter={() => handleHover(`Call ${hl.name} at number ${hl.num}`)}
                  className="w-full p-3 rounded-xl border border-brand-slate/10 hover:border-brand-emerald/30 transition-all flex items-center justify-between text-left bg-white/30 hover:bg-brand-slate/5 font-bold"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{hl.icon}</span>
                    <div>
                      <div className="text-xs text-brand-forest dark:text-white">{hl.name}</div>
                      <div className="text-[10px] text-brand-slate/50 font-mono mt-0.5">{hl.num}</div>
                    </div>
                  </div>
                  <PhoneCall size={14} className="text-brand-emerald" />
                </button>
              ))}
            </div>

            <div className="text-[9px] font-extrabold uppercase text-brand-slate/40 tracking-wider border-t border-brand-slate/5 pt-4">
              Secure Helpline Terminal
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { ShieldCheck, Shield, Mic, ArrowRight, Star, Globe, Layers, Award, Zap, BookOpen } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { login, navigateTo, theme, t, speakText } = useApp();

  // Mouse tilt parameters for the 3D-like Debit Card
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Scale down angles to look sleek
    setRotateX(-y / 10);
    setRotateY(x / 10);

    // Also update spotlight css coordinates
    handleSpotlight(e);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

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

  const stepsList = [
    { num: "1", title: "Tap to Register", desc: "Use your village mobile phone number. No lengthy paperwork." },
    { num: "2", title: "Choose Language", desc: "Read and hear everything in English, Hindi, Tamil, or Marathi." },
    { num: "3", title: "Grow & Learn", desc: "Track crops, apply for loans, and play quizzes to win rewards." }
  ];

  const handleQuickDemo = () => {
    speakText("Initiating quick demo node access. Welcome Ramesh Ji.");
    login("9876543210");
  };

  // Color mappings for themes to ensure high contrast
  const titleColor = theme === 'dark' ? 'text-white' : theme === 'warm' ? 'text-brand-yellow' : 'text-brand-forest';
  const descColor = theme === 'dark' ? 'text-white/70' : theme === 'warm' ? 'text-brand-yellow/80' : 'text-brand-slate/85';

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start pb-20 relative overflow-hidden gradient-bg">
      {/* Decorative Glowing Gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-brand-emerald/10 blur-[150px] pointer-events-none animate-float-slow" />
      <div className="absolute bottom-10 right-0 w-[600px] h-[600px] rounded-full bg-brand-gold/5 blur-[180px] pointer-events-none animate-float-slow animation-delay-2000" />
      <div className="absolute top-[40%] right-10 w-44 h-44 rounded-full border border-brand-mint/30 blur-lg pointer-events-none animate-spin-slow" />

      {/* Hero Container */}
      <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Text & CTA */}
        <div className="md:col-span-7 flex flex-col items-start gap-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald font-bold text-xs shadow-sm shadow-brand-emerald/5"
          >
            <ShieldCheck size={14} className="animate-pulse" />
            <span>Govt-Verified Safe Banking Portal</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`font-sora font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight ${titleColor}`}
            onMouseEnter={() => handleHover(t.heroTitle)}
          >
            {t.heroTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-base sm:text-lg max-w-xl leading-relaxed font-jakarta ${descColor}`}
            onMouseEnter={() => handleHover(t.heroSubtitle)}
          >
            {t.heroSubtitle}
          </motion.p>

          {/* Dynamic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleQuickDemo}
              onMouseEnter={() => handleHover("Demo Quick Start. Skip login and see the dashboard immediately.")}
              className="tap-target px-8 py-4 rounded-2xl bg-brand-gold text-brand-forest text-base font-extrabold shadow-lg shadow-brand-gold/20 hover:-translate-y-0.5 hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-brand-gold-dark/20"
            >
              <Zap size={18} className="fill-brand-forest" />
              <span>Demo Quick Start</span>
            </button>

            <button
              onClick={() => navigateTo('auth')}
              onMouseEnter={() => handleHover(t.heroCta)}
              className="tap-target px-6 py-4 rounded-2xl bg-brand-forest dark:bg-white text-white dark:text-brand-forest text-sm font-bold shadow-md hover:-translate-y-0.5 hover:scale-[1.03] transition-transform flex items-center justify-center gap-2 cursor-pointer border border-brand-forest/10 dark:border-white/10"
            >
              <span>{t.heroCta}</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`flex flex-col sm:flex-row items-center gap-3 mt-4 text-xs font-bold ${descColor}`}
          >
            <div className="flex items-center gap-2 rounded-full border border-brand-emerald/20 bg-brand-emerald/10 px-3 py-2 shadow-sm">
              <Star size={16} className="text-brand-gold fill-brand-gold" />
              <span>{t.trustedBy}</span>
            </div>
            <div className="rounded-full border border-brand-slate/10 bg-white/10 px-3 py-2 text-brand-slate font-bold">
              {t.heroSupportTag}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            {[
              { icon: <Zap size={16} />, label: 'Fast payments' },
              { icon: <BookOpen size={16} />, label: 'Learn & earn' },
              { icon: <Shield size={16} />, label: 'Safe & local' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="glass px-4 py-3 rounded-2xl border border-brand-slate/10 dark:border-white/10 flex items-center gap-3 text-sm font-bold text-brand-slate dark:text-white/80"
              >
                <div className="w-9 h-9 rounded-2xl bg-brand-emerald/10 text-brand-emerald flex items-center justify-center">
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: 3D Interactive Card Showcase with Solid High-Contrast Background */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <div className="absolute inset-0 bg-brand-emerald/10 blur-[100px] rounded-full pointer-events-none" />

          {/* Interactive Card */}
          <motion.div
            style={{
              perspective: 1200,
            }}
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[340px] aspect-[1.586/1]"
          >
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{
                rotateX,
                rotateY,
              }}
              whileHover={{ scale: 1.01 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.6 }}
              className={`w-full h-full rounded-[24px] p-6 flex flex-col justify-between text-left shadow-2xl relative overflow-hidden group select-none cursor-pointer spotlight-card border ${
                theme === 'dark'
                  ? 'from-[#040906] to-[#012012] text-white border-white/15 bg-gradient-to-br'
                  : theme === 'warm'
                  ? 'from-[#121110] to-[#231f1a] text-brand-yellow border-brand-yellow/30 bg-gradient-to-br'
                  : 'from-[#031c11] to-[#004e2d] text-white border-white/20 bg-gradient-to-br'
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,_255,_255,_0.18),_transparent_40%)] pointer-events-none" />
              <div className="flex items-center justify-between z-10 relative">
                <div className="flex flex-col">
                  <span className={`font-sora font-extrabold text-lg tracking-wide ${theme === 'warm' ? 'text-brand-yellow' : 'text-white'}`}>
                    Samriddhi
                  </span>
                  <span className={`text-[8px] font-extrabold tracking-widest uppercase ${theme === 'warm' ? 'text-brand-yellow/80' : 'text-brand-emerald'}`}>
                    Kisan Platinum
                  </span>
                </div>
                <div className="w-10 h-8 rounded-lg bg-brand-gold/20 flex items-center justify-center border border-brand-gold/40 text-xs">
                  🌾
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-8 z-10 relative">
                <span className={`font-mono text-base font-extrabold tracking-wider ${theme === 'warm' ? 'text-brand-yellow/90' : 'text-white/95'}`}>
                  ••••  ••••  ••••  2026
                </span>
                <div className="flex justify-between items-end">
                  <div>
                    <div className={`text-[7px] font-extrabold uppercase tracking-widest ${theme === 'warm' ? 'text-brand-yellow/60' : 'text-white/40'}`}>
                      Card Holder
                    </div>
                    <div className={`text-xs font-bold ${theme === 'warm' ? 'text-brand-yellow' : 'text-white'}`}>
                      RAMESH KUMAR
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-6 rounded-full bg-white/20" />
                    <div className="w-6 h-6 rounded-full bg-brand-gold/80 -ml-3" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <p className="text-[10px] text-brand-slate/40 dark:text-white/30 font-extrabold uppercase mt-6 tracking-widest animate-pulse">
            ← Hover Card to Tilt & Shine →
          </p>
        </div>
      </div>

      {/* Feature Section with Spotlight Cards */}
      <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-brand-slate/10 dark:border-white/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Mic className="text-brand-emerald animate-pulse" size={24} />, title: t.benefit1Title, desc: t.benefit1Desc },
            { icon: <Globe className="text-brand-gold" size={24} />, title: t.benefit2Title, desc: t.benefit2Desc },
            { icon: <Award className="text-brand-emerald" size={24} />, title: t.benefit3Title, desc: t.benefit3Desc },
            { icon: <Layers className="text-brand-slate/60 dark:text-white/60" size={24} />, title: t.benefit4Title, desc: t.benefit4Desc }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              onMouseMove={handleSpotlight}
              onMouseEnter={() => handleHover(`${item.title}: ${item.desc}`)}
              className="glass p-6 rounded-3xl border border-brand-slate/10 dark:border-white/5 text-left flex flex-col gap-4 shadow-sm spotlight-card"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-slate/5 dark:bg-white/5 flex items-center justify-center relative z-10 border border-brand-slate/5 dark:border-white/5">
                {item.icon}
              </div>
              <div className="relative z-10">
                <h3 className={`font-sora font-extrabold text-base mb-1 ${theme === 'dark' ? 'text-white' : theme === 'warm' ? 'text-brand-yellow' : 'text-brand-forest'}`}>
                  {item.title}
                </h3>
                <p className={`text-xs leading-relaxed font-jakarta ${theme === 'dark' ? 'text-white/60' : theme === 'warm' ? 'text-brand-yellow/70' : 'text-brand-slate/75'}`}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How it Works Section with Spotlight Timelines */}
      <div id="how-it-works" className="w-full max-w-4xl mx-auto px-6 py-12 md:py-16 text-center">
        <h2 className={`font-sora font-extrabold text-2xl sm:text-3xl mb-2 ${theme === 'dark' ? 'text-white' : theme === 'warm' ? 'text-brand-yellow' : 'text-brand-forest'}`}>
          Simple Onboarding Process
        </h2>
        <p className={`text-sm mb-10 max-w-md mx-auto ${theme === 'dark' ? 'text-white/50' : theme === 'warm' ? 'text-brand-yellow/60' : 'text-brand-slate/60'}`}>
          Start your financial independence journey in three simple clicks.
        </p>

        <div className="relative flex flex-col md:flex-row items-stretch justify-between gap-8">
          <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-brand-emerald/10 hidden md:block -translate-y-1/2" />

          {stepsList.map((step, idx) => (
            <div
              key={idx}
              onMouseMove={handleSpotlight}
              className="glass p-6 rounded-2xl flex-1 flex flex-col items-center gap-4 text-center border border-brand-slate/10 dark:border-white/5 shadow-sm relative z-10 spotlight-card"
            >
              <div className="w-12 h-12 rounded-full bg-brand-emerald text-white flex items-center justify-center font-sora font-extrabold text-lg shadow-lg shadow-brand-emerald/10 relative z-10">
                {step.num}
              </div>
              <div className="relative z-10">
                <h4 className={`font-sora font-extrabold text-sm mb-1 ${theme === 'dark' ? 'text-white' : theme === 'warm' ? 'text-brand-yellow' : 'text-brand-forest'}`}>
                  {step.title}
                </h4>
                <p className={`text-xs leading-relaxed font-jakarta ${theme === 'dark' ? 'text-white/50' : theme === 'warm' ? 'text-brand-yellow/60' : 'text-brand-slate/60'}`}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default LandingPage;

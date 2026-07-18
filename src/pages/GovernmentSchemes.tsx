import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { schemesData, Scheme } from '../data/schemes';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, CheckCircle, ChevronRight, HelpCircle, X, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const GovernmentSchemes: React.FC = () => {
  const { language, speakText, t } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  // Voice search simulator states
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);

  // Eligibility wizard states
  const [showEligibility, setShowEligibility] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [eligibleResult, setEligibleResult] = useState<string | null>(null);

  const handleHover = (text: string) => {
    speakText(text);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Filter logic
  const filteredSchemes = schemesData.filter(scheme => {
    const titleText = scheme.title[language].toLowerCase();
    const descText = scheme.description[language].toLowerCase();
    const matchesSearch = titleText.includes(searchQuery.toLowerCase()) || descText.includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', label: t.allCategories },
    { id: 'agri', label: t.categoryAgri },
    { id: 'pension', label: t.categoryPension },
    { id: 'health', label: t.categoryHealth },
  ];

  const handleApply = (schemeName: string) => {
    confetti({
      particleCount: 50,
      spread: 60,
    });
    const txt = `Application submitted successfully for ${schemeName}. An SMS confirmation has been sent to your phone.`;
    speakText(txt);
    alert(txt);
    setSelectedScheme(null);
  };

  // Simulated Voice Commands
  const handleVoiceSearchMock = (phrase: string) => {
    setVoiceSearchActive(false);
    setSearchQuery(phrase);
    speakText(`Searching schemes for ${phrase}`);
  };

  const startEligibilityCheck = () => {
    setShowEligibility(true);
    setStep(1);
    setEligibleResult(null);
    speakText("Starting eligibility checker questionnaire.");
  };

  const handleEligibilityAnswer = (answer: 'yes' | 'no') => {
    if (step === 1) {
      if (answer === 'yes') {
        setEligibleResult(t.eligibleResult);
        speakText(t.eligibleResult);
      } else {
        setStep(2);
        speakText("Are you interested in medical expense protection or elder pensions?");
      }
    } else if (step === 2) {
      if (answer === 'yes') {
        const res = "Congratulations! You are eligible for Ayushman Bharat Health Insurance. Click below to apply.";
        setEligibleResult(res);
        speakText(res);
      } else {
        setEligibleResult(t.notEligibleResult);
        speakText(t.notEligibleResult);
      }
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left max-w-4xl mx-auto">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2
            className="font-sora font-extrabold text-2xl text-brand-forest dark:text-white"
            onMouseEnter={() => handleHover(t.schemesTitle)}
          >
            {t.schemesTitle}
          </h2>
          <p className="text-xs text-brand-slate/60 dark:text-white/40 font-bold mt-0.5">
            {t.schemesSubtitle}
          </p>
        </div>

        <button
          onClick={startEligibilityCheck}
          onMouseEnter={() => handleHover(t.checkEligibility)}
          className="tap-target px-4 py-2.5 rounded-2xl bg-brand-gold/10 border border-brand-gold/20 text-brand-gold-dark dark:text-brand-gold text-xs font-bold shadow-lg shadow-brand-gold/5 hover:scale-[1.02] transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <HelpCircle size={16} />
          <span>{t.checkEligibility}</span>
        </button>
      </div>

      {/* Search Input and Voice Search Toggle */}
      <div className="w-full flex gap-3">
        <div className="flex-1 px-4 py-3 rounded-2xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center gap-3">
          <Search size={18} className="text-brand-slate/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder={t.searchSchemes}
            className="bg-transparent text-xs font-bold w-full focus:outline-none text-brand-forest dark:text-white"
          />
        </div>
        <button
          onClick={() => setVoiceSearchActive(true)}
          className="p-3 rounded-2xl bg-brand-emerald text-white flex items-center justify-center shadow-lg shadow-brand-emerald/10 hover:scale-[1.03] transition-transform"
        >
          <Mic size={18} />
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            onMouseEnter={() => handleHover(cat.label)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat.id
                ? 'bg-brand-forest dark:bg-brand-emerald text-white shadow'
                : 'bg-brand-slate/5 dark:bg-white/5 text-brand-slate hover:bg-brand-slate/10 dark:text-white/70'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
        {filteredSchemes.map(scheme => (
          <div
            key={scheme.id}
            onClick={() => setSelectedScheme(scheme)}
            onMouseEnter={() => handleHover(scheme.title[language])}
            className="glass p-6 rounded-3xl border border-brand-slate/10 dark:border-white/5 hover:border-brand-emerald/20 transition-all flex flex-col justify-between shadow-sm cursor-pointer hover:translate-y-[-2px]"
          >
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-emerald/10 text-brand-emerald">
                {scheme.category === 'agri' ? 'Agriculture' : scheme.category === 'health' ? 'Health Care' : 'Elder Security'}
              </span>
              <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white mt-3">
                {scheme.title[language]}
              </h3>
              <p className="text-xs text-brand-slate/60 dark:text-white/50 leading-relaxed font-jakarta mt-2 line-clamp-3">
                {scheme.description[language]}
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-brand-slate/5 dark:border-white/5">
              <span className="text-[11px] font-extrabold text-brand-emerald">
                Learn Eligibility & Benefits
              </span>
              <ChevronRight size={16} className="text-brand-emerald" />
            </div>
          </div>
        ))}
      </div>

      {/* Details drawer modal */}
      <AnimatePresence>
        {selectedScheme && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedScheme(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg glass rounded-3xl p-6 shadow-2xl border border-white/20 text-left flex flex-col gap-5 overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-start border-b border-brand-slate/10 pb-3">
                <div>
                  <span className="text-[9px] font-extrabold text-brand-emerald bg-brand-emerald/10 px-2 py-0.5 rounded uppercase">
                    {selectedScheme.category}
                  </span>
                  <h3 className="font-sora font-extrabold text-base text-brand-forest dark:text-white mt-1">
                    {selectedScheme.title[language]}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="p-1 rounded bg-brand-slate/5 text-brand-slate"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/40 mb-1">
                  About Scheme
                </h4>
                <p className="text-xs font-bold text-brand-slate/75 leading-relaxed">
                  {selectedScheme.description[language]}
                </p>
              </div>

              {/* Benefits */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/40 mb-2">
                  Key Benefits
                </h4>
                <div className="flex flex-col gap-2">
                  {selectedScheme.benefits[language].map((benefit, i) => (
                    <div key={i} className="flex gap-2 items-start text-xs font-bold text-brand-slate/80">
                      <span className="text-brand-emerald mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eligibility */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/40 mb-1">
                  Eligibility Rules
                </h4>
                <p className="text-xs font-bold text-brand-slate/75 leading-relaxed bg-brand-slate/5 p-3 rounded-xl border border-brand-slate/10">
                  {selectedScheme.eligibility[language]}
                </p>
              </div>

              <div className="flex gap-2 border-t border-brand-slate/5 pt-4">
                <button
                  onClick={() => handleApply(selectedScheme.title[language])}
                  className="flex-1 py-3 rounded-2xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.01] transition-transform cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck size={16} />
                  <span>{t.applyNow}</span>
                </button>
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="px-6 py-3 rounded-2xl bg-brand-slate/5 text-brand-slate text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Voice Search mock modal */}
      <AnimatePresence>
        {voiceSearchActive && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setVoiceSearchActive(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm glass rounded-3xl p-6 shadow-2xl border border-white/20 text-center flex flex-col gap-4"
            >
              <Mic size={36} className="text-brand-emerald mx-auto animate-bounce" />
              <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                Listening for search words...
              </h3>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {['Farmer support', 'Crop Insurance', 'Medical Cover', 'Pension'].map(suggestion => (
                  <button
                    key={suggestion}
                    onClick={() => handleVoiceSearchMock(suggestion)}
                    className="px-3 py-1.5 rounded-xl bg-brand-slate/5 hover:bg-brand-slate/10 text-xs font-bold text-brand-slate/70"
                  >
                    "{suggestion}"
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Eligibility Wizard Modal */}
      <AnimatePresence>
        {showEligibility && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEligibility(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md glass rounded-3xl p-6 shadow-2xl border border-white/20 text-center flex flex-col gap-5"
            >
              <div className="flex justify-between items-center border-b border-brand-slate/10 pb-3 text-left">
                <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                  {t.checkEligibility}
                </h3>
                <button
                  onClick={() => setShowEligibility(false)}
                  className="p-1 rounded bg-brand-slate/5 text-brand-slate"
                >
                  <X size={16} />
                </button>
              </div>

              {!eligibleResult ? (
                <>
                  <div className="bg-brand-slate/5 p-4 rounded-2xl border border-brand-slate/10 text-xs font-bold text-brand-slate/70 leading-relaxed">
                    {step === 1 ? t.eligibilityQuestion : "Are you looking for health cover or pensions?"}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEligibilityAnswer('yes')}
                      className="flex-1 py-3 rounded-xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] cursor-pointer"
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => handleEligibilityAnswer('no')}
                      className="flex-1 py-3 rounded-xl bg-brand-slate/5 text-brand-slate text-xs font-bold"
                    >
                      No
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald rounded-2xl text-xs font-bold leading-relaxed">
                    {eligibleResult}
                  </div>
                  <button
                    onClick={() => setShowEligibility(false)}
                    className="w-full py-3 rounded-xl bg-brand-forest text-white text-xs font-bold hover:scale-[1.02]"
                  >
                    Done
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

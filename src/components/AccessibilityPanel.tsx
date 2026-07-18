import React from 'react';
import { useApp, TextSize, ThemeMode } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Eye, Sparkles, Check } from 'lucide-react';

interface AccessibilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({ isOpen, onClose }) => {
  const {
    textSize,
    setTextSize,
    theme,
    setTheme,
    voiceEnabled,
    setVoiceEnabled,
    speakText,
    t,
  } = useApp();

  const handleTextSizeChange = (size: TextSize) => {
    setTextSize(size);
    const sizeTexts: Record<TextSize, string> = {
      normal: "Text size set to Normal",
      large: "Text size set to Large",
      extra: "Text size set to Extra Large",
    };
    speakText(sizeTexts[size]);
  };

  const handleThemeChange = (mode: ThemeMode) => {
    setTheme(mode);
    const themeTexts: Record<ThemeMode, string> = {
      light: "Light warm theme enabled",
      dark: "Dark emerald theme enabled",
      warm: "High contrast yellow theme enabled",
    };
    speakText(themeTexts[mode]);
  };

  const handleVoiceToggle = () => {
    const nextState = !voiceEnabled;
    setVoiceEnabled(nextState);
    if (nextState) {
      setTimeout(() => speakText("Voice description is now turned on. Hover your finger over any button to hear what it does."), 300);
    }
  };

  const handleHover = (text: string) => {
    speakText(text);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 w-full max-w-md h-full bg-white dark:bg-brand-obsidian warm:bg-brand-warm-dark shadow-2xl p-6 overflow-y-auto border-l border-brand-slate/10 dark:border-white/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-brand-slate/10 dark:border-white/5 mb-6">
              <h2
                className="font-sora font-extrabold text-xl text-brand-forest dark:text-white"
                onMouseEnter={() => handleHover(t.accessibilityMode)}
              >
                {t.accessibilityMode}
              </h2>
              <button
                onClick={onClose}
                onMouseEnter={() => handleHover("Close panel")}
                className="p-2 rounded-xl hover:bg-brand-slate/5 dark:hover:bg-white/5 text-brand-slate/50 dark:text-white/50"
              >
                <X size={20} />
              </button>
            </div>

            {/* Accessibility Settings */}
            <div className="flex flex-col gap-8">
              {/* Voice Assistance Switch */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                  Voice Guide
                </label>
                <button
                  onClick={handleVoiceToggle}
                  onMouseEnter={() => handleHover("Click here to turn voice explanation on or off")}
                  className={`flex items-center justify-between w-full p-4 rounded-2xl border transition-all text-left ${
                    voiceEnabled
                      ? 'bg-brand-emerald/10 border-brand-emerald text-brand-forest dark:text-brand-mint'
                      : 'bg-brand-slate/5 border-brand-slate/10 text-brand-slate dark:text-white/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {voiceEnabled ? (
                      <Volume2 size={24} className="text-brand-emerald" />
                    ) : (
                      <VolumeX size={24} className="text-brand-slate/50 dark:text-white/40" />
                    )}
                    <div>
                      <div className="font-extrabold text-sm">Spoken Narration</div>
                      <div className="text-xs text-brand-slate/60 dark:text-white/50">Reads buttons and text when hovered</div>
                    </div>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-0.5 transition-colors ${voiceEnabled ? 'bg-brand-emerald' : 'bg-brand-slate/20'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${voiceEnabled ? 'translate-x-6' : ''}`} />
                  </div>
                </button>
              </div>

              {/* Text Size Scale */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                  Letter Size
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['normal', 'large', 'extra'] as TextSize[]).map(size => {
                    const isActive = textSize === size;
                    const labels: Record<TextSize, string> = {
                      normal: "Normal (Standard)",
                      large: "Large (Big)",
                      extra: "Extra Large (Huge)",
                    };
                    return (
                      <button
                        key={size}
                        onClick={() => handleTextSizeChange(size)}
                        onMouseEnter={() => handleHover(labels[size])}
                        className={`p-4 rounded-2xl border transition-all text-center flex flex-col items-center gap-2 ${
                          isActive
                            ? 'bg-brand-emerald text-white border-brand-emerald'
                            : 'bg-brand-slate/5 border-brand-slate/10 text-brand-forest dark:text-white/70 hover:bg-brand-slate/10 dark:hover:bg-white/10'
                        }`}
                      >
                        <span
                          className={`font-sora font-extrabold ${
                            size === 'normal' ? 'text-base' : size === 'large' ? 'text-xl' : 'text-3xl'
                          }`}
                        >
                          Aa
                        </span>
                        <span className="text-[11px] font-bold">
                          {size === 'normal' ? 'Normal' : size === 'large' ? 'Large' : 'Huge'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Theme Modes */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                  Contrast & Theme
                </label>
                <div className="flex flex-col gap-2">
                  {([
                    { mode: 'light', label: 'Light (Warm Cream)', desc: 'Friendly, easy reading for daylight', bg: 'bg-[#fdfbf7]', border: 'border-[#062c1d]/20', text: 'text-[#062c1d]' },
                    { mode: 'dark', label: 'Dark (Midnight Blue)', desc: 'Low light with crisp blue contrast', bg: 'bg-[#020c08]', border: 'border-brand-emerald/20', text: 'text-brand-emerald/80' },
                    { mode: 'warm', label: 'High Contrast (Yellow / Black)', desc: 'Maximum visibility for elder vision', bg: 'bg-[#12100e]', border: 'border-yellow-400/20', text: 'text-yellow-400' },
                  ] as { mode: ThemeMode; label: string; desc: string; bg: string; border: string; text: string }[]).map(themeItem => {
                    const isActive = theme === themeItem.mode;
                    return (
                      <button
                        key={themeItem.mode}
                        onClick={() => handleThemeChange(themeItem.mode)}
                        onMouseEnter={() => handleHover(themeItem.label)}
                        className={`flex items-center justify-between p-4 rounded-2xl border transition-all text-left ${
                          isActive
                            ? 'bg-brand-emerald text-white border-brand-emerald shadow-lg shadow-brand-emerald/10'
                            : 'bg-brand-slate/5 border-brand-slate/10 text-brand-slate dark:text-white/70 hover:bg-brand-slate/10 dark:hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${themeItem.bg} ${themeItem.border} border flex items-center justify-center font-bold ${themeItem.text}`}>
                            A
                          </div>
                          <div>
                            <div className="font-extrabold text-sm">{themeItem.label}</div>
                            <div className="text-xs opacity-75">{themeItem.desc}</div>
                          </div>
                        </div>
                        {isActive && <Check size={18} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

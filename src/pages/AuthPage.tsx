import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ChevronLeft, MessageSquare, ShieldAlert } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, t, speakText, navigateTo } = useApp();

  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [mockOtp, setMockOtp] = useState('');
  const [showSms, setShowSms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleKeyPress = (num: string) => {
    if (step === 1) {
      if (phone.length < 10) {
        setPhone(prev => prev + num);
        speakText(num);
      }
    } else {
      if (otp.length < 4) {
        const nextOtp = otp + num;
        setOtp(nextOtp);
        speakText(num);
        if (nextOtp.length === 4) {
          // Auto trigger verify on 4th digit
          setTimeout(() => handleVerifyOtp(nextOtp), 500);
        }
      }
    }
  };

  const handleBackspace = () => {
    if (step === 1) {
      setPhone(prev => prev.slice(0, -1));
      speakText("delete");
    } else {
      setOtp(prev => prev.slice(0, -1));
      speakText("delete");
    }
  };

  const handleSendOtp = () => {
    if (phone.length !== 10) {
      setErrorMsg(t.invalidPhone);
      speakText(t.invalidPhone);
      return;
    }
    setErrorMsg('');
    
    // Generate a random 4 digit code
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setMockOtp(code);
    
    // Trigger SMS sliding alert
    setShowSms(true);
    speakText("Verification code sent via SMS. Code is " + code);
    
    // Transition to OTP screen
    setStep(2);
  };

  const handleVerifyOtp = (currentOtp = otp) => {
    if (currentOtp === mockOtp || currentOtp === '4892' || currentOtp === '1234') {
      speakText(t.loginSuccess);
      login(phone);
    } else {
      setErrorMsg("Incorrect OTP code. Please enter the correct code shown in the SMS message above.");
      speakText("Incorrect OTP code. Try again.");
      setOtp('');
    }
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

  return (
    <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 py-12 md:py-20 relative gradient-bg">
      {/* Back to landing */}
      <button
        onClick={() => navigateTo('landing')}
        onMouseEnter={() => handleHover(t.back)}
        className="absolute top-6 left-6 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-slate/5 dark:bg-white/5 text-brand-slate dark:text-white/80 font-bold text-xs hover:bg-brand-slate/10 cursor-pointer"
      >
        <ChevronLeft size={16} />
        <span>{t.back}</span>
      </button>

      {/* Left Column: Visual Instructions */}
      <div className="lg:col-span-6 flex flex-col items-start gap-6 text-left max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald">
          <Phone size={24} />
        </div>
        <h1
          className="font-sora font-extrabold text-3xl sm:text-4xl text-brand-forest dark:text-white leading-[1.2]"
          onMouseEnter={() => handleHover(t.authTitle)}
        >
          {t.authTitle}
        </h1>
        <p
          className="text-sm sm:text-base text-brand-slate/85 dark:text-white/70 leading-relaxed font-jakarta"
          onMouseEnter={() => handleHover(t.authSubtitle)}
        >
          {t.authSubtitle}
        </p>

        {/* Informational Alerts */}
        <div className="flex gap-3 items-start p-4 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl w-full">
          <ShieldAlert className="text-brand-gold shrink-0 mt-0.5" size={18} />
          <div className="text-xs font-bold text-brand-gold-dark dark:text-brand-gold leading-relaxed">
            Safety Guard: Samriddhi will never ask for your card PIN or bank details during phone verification.
          </div>
        </div>
      </div>

      {/* Right Column: Phone Simulator */}
      <div className="lg:col-span-6 flex items-center justify-center relative">
        {/* Glowing aura */}
        <div className="absolute inset-0 bg-brand-emerald/5 blur-[80px] rounded-full pointer-events-none" />

        {/* SMS Slide Notification Simulator */}
        <AnimatePresence>
          {showSms && (
            <motion.div
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: -12, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              className="absolute top-0 z-30 w-full max-w-[280px] bg-slate-900 text-white rounded-2xl p-4 shadow-xl border border-white/10 flex items-start gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-brand-emerald/20 flex items-center justify-center text-brand-mint shrink-0">
                <MessageSquare size={16} />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-extrabold tracking-wider uppercase opacity-50">
                  SMS Message (SIM1)
                </div>
                <p className="text-xs mt-0.5 leading-relaxed font-bold">
                  {t.mockSmsAlert} <span className="text-brand-yellow font-extrabold text-sm underline">{mockOtp}</span>. Do not share.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Smartphone Frame Container */}
        <div
          onMouseMove={handleSpotlight}
          className="w-full max-w-[320px] aspect-[1/2] rounded-[40px] bg-slate-950 p-3.5 shadow-2xl border-4 border-slate-800 relative z-10 flex flex-col overflow-hidden spotlight-card"
        >
          {/* Speaker & Camera notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-5 rounded-full bg-slate-950 z-20 flex items-center justify-center p-1">
            <div className="w-12 h-1 rounded-full bg-white/20" />
          </div>

          {/* Simulated App Screen */}
          <div className="w-full h-full bg-brand-cream dark:bg-brand-obsidian rounded-[28px] overflow-hidden flex flex-col justify-between p-5 pt-8 relative z-10">
            
            {/* Screen Header */}
            <div className="flex items-center gap-1.5 justify-start text-[10px] font-extrabold tracking-wider uppercase text-brand-emerald/70">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-ping" />
              <span>Samriddhi Secure Node</span>
            </div>

            {/* Input area */}
            <div className="flex flex-col gap-4 mt-6 text-left">
              {step === 1 ? (
                <>
                  <div>
                    <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                      {t.phoneLabel}
                    </h3>
                    <p className="text-[9px] text-brand-slate/50 dark:text-white/40">
                      Enter 10 numbers
                    </p>
                  </div>

                  <div className="w-full p-3 rounded-xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center gap-3">
                    <span className="text-xs font-extrabold text-brand-slate/50">+91</span>
                    <span className="font-mono text-sm font-extrabold tracking-wider text-brand-forest dark:text-white min-h-[20px]">
                      {phone || <span className="opacity-30 font-sans text-xs">{t.phonePlaceholder}</span>}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setStep(1)}
                      className="p-1 rounded bg-brand-slate/5 text-brand-slate"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <div>
                      <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                        {t.otpLabel}
                      </h3>
                      <p className="text-[9px] text-brand-slate/50 dark:text-white/40">
                        Code sent to +91 {phone.replace(/.(?=.{4})/g, '*')}
                      </p>
                    </div>
                  </div>

                  <div className="w-full p-3 rounded-xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center justify-center">
                    <div className="flex gap-2">
                      {[0, 1, 2, 3].map(i => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-lg border border-brand-slate/20 dark:border-white/15 bg-white/70 dark:bg-black/30 flex items-center justify-center font-mono font-extrabold text-sm text-brand-forest dark:text-white"
                        >
                          {otp[i] || ''}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {errorMsg && (
                <div className="text-[10px] text-red-500 font-bold leading-relaxed">
                  {errorMsg}
                </div>
              )}
            </div>

            {/* Simulated Keypad */}
            <div className="flex flex-col gap-2 mt-auto">
              <div className="grid grid-cols-3 gap-2">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(key => (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className="aspect-square w-full rounded-full bg-white dark:bg-white/5 shadow-sm border border-brand-slate/10 dark:border-white/5 flex items-center justify-center font-sora font-extrabold text-sm text-brand-forest dark:text-white active:bg-brand-emerald active:text-white transition-all select-none cursor-pointer"
                  >
                    {key}
                  </button>
                ))}
                <button
                  onClick={handleBackspace}
                  className="aspect-square w-full rounded-full bg-red-500/10 dark:bg-red-500/5 flex items-center justify-center font-bold text-xs text-red-600 active:bg-red-600 active:text-white transition-all select-none cursor-pointer"
                >
                  DEL
                </button>
                <button
                  onClick={() => handleKeyPress('0')}
                  className="aspect-square w-full rounded-full bg-white dark:bg-white/5 shadow-sm border border-brand-slate/10 dark:border-white/5 flex items-center justify-center font-sora font-extrabold text-sm text-brand-forest dark:text-white active:bg-brand-emerald active:text-white transition-all select-none cursor-pointer"
                >
                  0
                </button>
                {step === 1 ? (
                  <button
                    onClick={handleSendOtp}
                    className="aspect-square w-full rounded-full bg-brand-emerald text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-brand-emerald/10 select-none cursor-pointer"
                  >
                    GO
                  </button>
                ) : (
                  <button
                    onClick={() => handleVerifyOtp()}
                    className="aspect-square w-full rounded-full bg-brand-gold text-white flex items-center justify-center font-bold text-[10px] shadow-lg shadow-brand-gold/10 select-none cursor-pointer"
                  >
                    OK
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
export default AuthPage;

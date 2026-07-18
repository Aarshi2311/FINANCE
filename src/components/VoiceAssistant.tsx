import React, { useState, useEffect, useRef } from 'react';
import { useApp, AppRoute } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, X, CornerDownLeft, Sparkles } from 'lucide-react';
import { Language } from '../data/translations';

// Simple types for SpeechRecognition web API (non-standard in generic DOM typing)
interface SpeechRecognitionEvent {
  resultIndex: number;
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

export const VoiceAssistant: React.FC = () => {
  const {
    language,
    setLanguage,
    navigateTo,
    speakText,
    stopSpeaking,
    isLoggedIn,
    t,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [assistantReply, setAssistantReply] = useState('');
  const [supportSpeech, setSupportSpeech] = useState(false);
  
  // Custom manual typing input for sandbox environment compatibility
  const [manualCommand, setManualCommand] = useState('');

  const recognitionRef = useRef<any>(null);

  // Check Web Speech Recognition API support
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSupportSpeech(true);
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;

      // Handle results
      rec.onresult = (event: SpeechRecognitionEvent) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        processCommand(text);
      };

      rec.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        setAssistantReply(t.voiceError);
        speakText(t.voiceError);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [language]);

  // Synchronize initial greeting
  useEffect(() => {
    if (isOpen) {
      setTranscript('');
      setAssistantReply(t.voiceWelcome);
      speakText(t.voiceWelcome);
    } else {
      stopSpeaking();
      setIsListening(false);
      if (recognitionRef.current) recognitionRef.current.stop();
    }
  }, [isOpen]);

  const toggleAssistant = () => {
    setIsOpen(!isOpen);
  };

  const startListening = () => {
    if (!supportSpeech) {
      setAssistantReply("Microphone speech not supported in this browser. Please use the manual command field below to simulate commands.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setAssistantReply('');
      
      const langLocales: Record<Language, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        ta: 'ta-IN',
        mr: 'mr-IN'
      };
      
      recognitionRef.current.lang = langLocales[language];
      
      try {
        recognitionRef.current.start();
        setIsListening(true);
        setAssistantReply(t.voiceListening);
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Command Processing Logic (Multilingual)
  const processCommand = (cmd: string) => {
    const cleanCmd = cmd.toLowerCase().trim();
    setTranscript(cmd);

    // Helpers
    const matches = (words: string[]) => words.some(word => cleanCmd.includes(word));

    // Route transitions
    if (matches(['dashboard', 'home', 'account', 'खाता', 'बैलेंस', 'पैसा', 'இருப்பு', 'கணக்கு', 'शिल्लक'])) {
      if (!isLoggedIn) {
        setAssistantReply("Please sign in first. Redirecting to mobile login.");
        speakText("Please sign in first. Redirecting to mobile login.");
        navigateTo('auth');
      } else {
        setAssistantReply("Opening your main account dashboard.");
        speakText("Opening your main account dashboard.");
        navigateTo('dashboard');
      }
    } else if (matches(['transfer', 'send', 'pay', 'पैसे भेजें', 'भेजें', 'பணம் அனுப்ப', 'பணம்', 'पाठवा'])) {
      if (!isLoggedIn) {
        setAssistantReply("Please sign in first.");
        speakText("Please sign in first.");
        navigateTo('auth');
      } else {
        setAssistantReply("Opening money transfer page.");
        speakText("Opening money transfer page.");
        navigateTo('transfer');
      }
    } else if (matches(['savings', 'goal', 'piggy', 'बचत', 'சேமிப்பு'])) {
      if (!isLoggedIn) {
        setAssistantReply("Please sign in first.");
        speakText("Please sign in first.");
      } else {
        setAssistantReply("Opening your savings goals.");
        speakText("Opening your savings goals.");
        navigateTo('savings');
      }
    } else if (matches(['scheme', 'government', 'pm-kisan', 'योजना', 'सरकारी', 'திட்டம்', 'திட்டங்கள்'])) {
      setAssistantReply("Opening Government Schemes panel.");
      speakText("Opening Government Schemes panel.");
      navigateTo('schemes');
    } else if (matches(['learn', 'academy', 'quiz', 'सीखें', 'क्विज', 'படிக்க', 'शिका', 'प्रश्नमंजुषा'])) {
      setAssistantReply("Opening Learning Academy. Answer quizzes to earn coins.");
      speakText("Opening Learning Academy. Answer quizzes to earn coins.");
      navigateTo('learning');
    } else if (matches(['reward', 'coin', 'badge', 'पुरस्कार', 'பரிசு', 'बक्षीस'])) {
      if (!isLoggedIn) {
        setAssistantReply("Please sign in first.");
        speakText("Please sign in first.");
      } else {
        setAssistantReply("Opening rewards chest.");
        speakText("Opening rewards chest.");
        navigateTo('rewards');
      }
    } else if (matches(['english'])) {
      setLanguage('en');
      setAssistantReply("Language set to English.");
      speakText("Language set to English.");
    } else if (matches(['hindi', 'हिंदी'])) {
      setLanguage('hi');
      setAssistantReply("भाषा हिंदी कर दी गई है।");
      speakText("भाषा हिंदी कर दी गई है।");
    } else if (matches(['tamil', 'தமிழ்'])) {
      setLanguage('ta');
      setAssistantReply("மொழி தமிழாக மாற்றப்பட்டுள்ளது.");
      speakText("மொழி தமிழாக மாற்றப்பட்டுள்ளது.");
    } else if (matches(['marathi', 'मराठी'])) {
      setLanguage('mr');
      setAssistantReply("भाषा मराठी करण्यात आली आहे.");
      speakText("भाषा मराठी करण्यात आली आहे.");
    } else {
      const helpMsg = t.voiceHelpList;
      setAssistantReply("Command not recognized. " + helpMsg);
      speakText(helpMsg);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCommand.trim()) return;
    processCommand(manualCommand);
    setManualCommand('');
  };

  return (
    <>
      {/* Pulse floating mascot button */}
      <div className="fixed bottom-20 right-6 md:bottom-6 z-40">
        <motion.button
          onClick={toggleAssistant}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 rounded-full bg-brand-emerald text-white flex items-center justify-center shadow-xl shadow-brand-emerald/30 border-2 border-white/20 relative"
          aria-label="Ask Seva Assistant"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-full border-4 border-brand-emerald animate-ping opacity-25" />
          <div className="text-3xl">🌱</div>
          <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase shadow">
            Seva
          </span>
        </motion.button>
      </div>

      {/* Voice Assistant Panel Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4">
            {/* Background Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={toggleAssistant}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Content Card */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="relative w-full max-w-lg glass rounded-3xl p-6 shadow-2xl overflow-hidden border border-white/20"
            >
              <div className="flex items-center justify-between border-b border-brand-slate/10 dark:border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌱</span>
                  <div>
                    <h3 className="font-sora font-extrabold text-base text-brand-forest dark:text-white">
                      Mascot Seva (Audio Helper)
                    </h3>
                    <p className="text-[10px] text-brand-slate/60 dark:text-white/40 uppercase tracking-wider font-extrabold">
                      Voice Navigation Node
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleAssistant}
                  className="p-2 rounded-xl hover:bg-brand-slate/5 dark:hover:bg-white/5 text-brand-slate/50 dark:text-white/50"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Speech sound wave display area */}
              <div className="h-44 flex flex-col items-center justify-center bg-brand-slate/5 dark:bg-black/10 rounded-2xl p-4 gap-3 relative border border-brand-slate/5">
                {isListening ? (
                  /* Pulsating SVG Speech Waves */
                  <div className="flex items-center gap-1.5 h-16">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                      <motion.div
                        key={i}
                        animate={{
                          height: [20, 50, 20],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.1,
                          ease: 'easeInOut',
                        }}
                        className="w-1.5 rounded-full bg-brand-emerald"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-brand-slate/10 dark:bg-white/5 flex items-center justify-center text-brand-slate/40 dark:text-white/30 border border-brand-slate/10">
                    <Volume2 size={32} className={assistantReply ? "text-brand-emerald animate-pulse" : ""} />
                  </div>
                )}

                <div className="text-center px-4">
                  {transcript && (
                    <p className="text-xs text-brand-slate/60 dark:text-white/40 italic mb-1">
                      You said: "{transcript}"
                    </p>
                  )}
                  <p className="font-bold text-sm text-brand-forest dark:text-white line-clamp-3 leading-relaxed">
                    {assistantReply || "Tap the microphone below to start speaking."}
                  </p>
                </div>
              </div>

              {/* Audio and Simulated Interaction Bar */}
              <div className="flex flex-col gap-4 mt-6">
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={startListening}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
                      isListening
                        ? 'bg-red-500 text-white shadow-red-500/20 scale-105 animate-pulse'
                        : 'bg-brand-emerald text-white shadow-brand-emerald/20 hover:scale-105'
                    }`}
                  >
                    <Mic size={28} />
                  </button>
                </div>

                <div className="text-center text-[10px] text-brand-slate/40 dark:text-white/30 font-bold uppercase tracking-wider">
                  {supportSpeech ? "Microphone Active (Web Speech API)" : "Microphone not supported, use simulator below"}
                </div>

                {/* Simulated command options for user convenience (helpful for sandbox testing) */}
                <div className="border-t border-brand-slate/10 dark:border-white/5 pt-4">
                  <form onSubmit={handleManualSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={manualCommand}
                      onChange={e => setManualCommand(e.target.value)}
                      placeholder="Simulate typing a voice command..."
                      className="flex-1 px-4 py-2.5 rounded-xl border border-brand-slate/10 dark:border-white/10 bg-white/50 dark:bg-black/20 text-xs font-bold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-brand-forest dark:bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] flex items-center gap-1.5"
                    >
                      <span>Send</span>
                      <CornerDownLeft size={12} />
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-1.5 mt-3 justify-center">
                    {['Check Balance', 'Send Money', 'Open Savings', 'Hindi', 'Tamil'].map(suggestion => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => processCommand(suggestion)}
                        className="px-2.5 py-1 rounded-lg bg-brand-slate/5 dark:bg-white/5 hover:bg-brand-slate/10 dark:hover:bg-white/10 text-[10px] font-bold text-brand-slate/60 dark:text-white/50"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

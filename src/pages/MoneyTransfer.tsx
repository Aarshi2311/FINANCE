import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, QrCode, Sliders, ChevronRight, User, CheckCircle, RefreshCcw, Camera, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const MoneyTransfer: React.FC = () => {
  const {
    t,
    sendMoney,
    userBalance,
    speakText,
    navigateTo,
    offlineMode,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'phone' | 'qr'>('phone');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [amount, setAmount] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successTx, setSuccessTx] = useState<{ amount: number; recipient: string; date: string } | null>(null);

  // QR Scanner States
  const [scanning, setScanning] = useState(false);

  // Slider Confirm gesture parameters
  const [slideProgress, setSlideProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const frequentContacts = [
    { name: 'Ramu Groceries', phone: '9876543210' },
    { name: 'Kisan Seed Depot', phone: '9123456789' },
    { name: 'Sarla Devi (Mother)', phone: '9567890123' },
    { name: 'Vijay Tractor Repair', phone: '9789012345' },
  ];

  const handleContactTap = (contact: { name: string; phone: string }) => {
    setRecipientPhone(contact.phone);
    setRecipientName(contact.name);
    setErrorMsg('');
    speakText("Recipient selected: " + contact.name);
  };

  const handleDrag = (event: any, info: any) => {
    if (!containerRef.current) return;
    const width = containerRef.current.offsetWidth - 68; // width minus handle size
    const progress = Math.max(0, Math.min(100, (info.point.x - containerRef.current.getBoundingClientRect().left) / width * 100));
    setSlideProgress(progress);
  };

  const handleDragEnd = (event: any, info: any) => {
    if (!containerRef.current) return;
    const width = containerRef.current.offsetWidth - 68;
    const currentX = info.point.x - containerRef.current.getBoundingClientRect().left;

    if (currentX >= width * 0.85) {
      // Trigger payment
      setSlideProgress(100);
      submitTransfer();
    } else {
      // Bounce back
      setSlideProgress(0);
    }
  };

  const submitTransfer = () => {
    const valAmt = parseFloat(amount);
    if (!recipientPhone || recipientPhone.length < 10) {
      setErrorMsg(t.invalidPhone);
      speakText(t.invalidPhone);
      setSlideProgress(0);
      return;
    }
    if (isNaN(valAmt) || valAmt <= 0) {
      setErrorMsg(t.invalidAmount);
      speakText(t.invalidAmount);
      setSlideProgress(0);
      return;
    }
    if (userBalance < valAmt) {
      setErrorMsg(t.insufficientFunds);
      speakText(t.insufficientFunds);
      setSlideProgress(0);
      return;
    }

    const name = recipientName || `+91 ${recipientPhone}`;
    const success = sendMoney(recipientPhone, valAmt, name);

    if (success) {
      setErrorMsg('');
      setSuccessTx({
        amount: valAmt,
        recipient: name,
        date: new Date().toLocaleDateString(),
      });

      // Play canvas-confetti fireworks celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });

      // Read audio confirmation
      const speech = t.transferSuccess
        .replace('{amount}', valAmt.toString())
        .replace('{recipient}', name);
      speakText(speech);
    } else {
      setErrorMsg("Transaction failed.");
      setSlideProgress(0);
    }
  };

  // Mock scan trigger
  const triggerMockScan = () => {
    setScanning(true);
    speakText("Opening QR camera scanner.");
  };

  const handleMockScanResult = () => {
    setScanning(false);
    setRecipientPhone('9876543210');
    setRecipientName('Ramu Groceries');
    setAmount('500');
    setActiveTab('phone');
    speakText("QR scanned successfully. Selected Ramu Groceries for ₹500.");
  };

  const handleHover = (text: string) => {
    speakText(text);
  };

  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left max-w-4xl mx-auto">
      <h2
        className="font-sora font-extrabold text-2xl text-brand-forest dark:text-white"
        onMouseEnter={() => handleHover(t.transferTitle)}
      >
        {t.transferTitle}
      </h2>

      {/* Success Notification Template */}
      <AnimatePresence>
        {successTx ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass p-6 rounded-3xl border border-brand-emerald bg-brand-emerald/10 text-center flex flex-col items-center gap-6 shadow-xl relative overflow-hidden"
          >
            {/* Sparkles background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-emerald/10 to-transparent pointer-events-none" />

            <div className="w-16 h-16 rounded-full bg-brand-emerald text-white flex items-center justify-center text-3xl shadow-lg shadow-brand-emerald/20 animate-bounce">
              ✓
            </div>

            <div>
              <h3 className="font-sora font-extrabold text-xl text-brand-forest dark:text-white mb-2">
                {t.success}
              </h3>
              <p className="text-sm font-bold text-brand-slate/85 dark:text-white/80 max-w-sm mx-auto leading-relaxed">
                {t.transferSuccess
                  .replace('{amount}', successTx.amount.toString())
                  .replace('{recipient}', successTx.recipient)}
              </p>
            </div>

            {/* Simulated Receipt Details */}
            <div className="w-full max-w-xs border-y border-brand-slate/10 dark:border-white/5 py-4 my-2 text-xs flex flex-col gap-2 font-bold text-brand-slate/60 dark:text-white/50">
              <div className="flex justify-between">
                <span>Receipt Number:</span>
                <span className="font-mono text-brand-forest dark:text-white">TXN-4927503</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="text-brand-forest dark:text-white">{successTx.date}</span>
              </div>
              <div className="flex justify-between">
                <span>Verification State:</span>
                <span className="text-brand-emerald uppercase tracking-wider">Verified Secure</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSuccessTx(null);
                setPhoneState();
                navigateTo('dashboard');
              }}
              className="px-8 py-3 rounded-2xl bg-brand-forest dark:bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] transition-transform cursor-pointer"
            >
              Back to Account
            </button>
          </motion.div>
        ) : (
          /* Transfer Input Module */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Inputs Pane */}
            <div className="md:col-span-8 glass p-6 md:p-8 rounded-[32px] border border-brand-slate/10 dark:border-white/5 flex flex-col gap-6 shadow-sm">
              
              {/* Option Tabs */}
              <div className="grid grid-cols-2 bg-brand-slate/5 dark:bg-white/5 p-1.5 rounded-2xl border border-brand-slate/10 dark:border-white/5">
                <button
                  onClick={() => setActiveTab('phone')}
                  onMouseEnter={() => handleHover(t.sendToPhone)}
                  className={`py-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'phone'
                      ? 'bg-brand-emerald text-white shadow-sm'
                      : 'text-brand-slate hover:bg-brand-slate/10 dark:text-white/70'
                  }`}
                >
                  <Phone size={16} />
                  <span>{t.sendToPhone}</span>
                </button>
                <button
                  onClick={triggerMockScan}
                  onMouseEnter={() => handleHover(t.qrCodeScan)}
                  className="py-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 text-brand-slate hover:bg-brand-slate/10 dark:text-white/70"
                >
                  <QrCode size={16} />
                  <span>{t.qrCodeScan}</span>
                </button>
              </div>

              {/* Form Input fields */}
              <div className="flex flex-col gap-4 text-left">
                {/* Phone Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                    {t.recipientPhone}
                  </label>
                  <div className="w-full px-4 py-3 rounded-2xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center gap-3">
                    <span className="text-sm font-extrabold text-brand-slate/50">+91</span>
                    <input
                      type="number"
                      value={recipientPhone}
                      onChange={e => {
                        setRecipientPhone(e.target.value.slice(0, 10));
                        if (e.target.value.length === 10) {
                          // Try auto fill contact name if exists
                          const match = frequentContacts.find(c => c.phone === e.target.value);
                          if (match) setRecipientName(match.name);
                        } else {
                          setRecipientName('');
                        }
                      }}
                      placeholder="10-digit number"
                      className="bg-transparent text-sm font-extrabold tracking-wider w-full focus:outline-none text-brand-forest dark:text-white font-mono"
                    />
                  </div>
                  {recipientName && (
                    <div className="text-xs text-brand-emerald font-extrabold">
                      Verified Contact Name: {recipientName}
                    </div>
                  )}
                </div>

                {/* Amount Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                    {t.amountLabel}
                  </label>
                  <div className="w-full px-4 py-3 rounded-2xl border border-brand-slate/15 dark:border-white/10 bg-white/50 dark:bg-black/20 flex items-center gap-3">
                    <span className="text-sm font-extrabold text-brand-slate/50">₹</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      placeholder="Enter amount, e.g. 500"
                      className="bg-transparent text-sm font-extrabold tracking-wider w-full focus:outline-none text-brand-forest dark:text-white font-mono"
                    />
                  </div>
                </div>

                {offlineMode && (
                  <div className="flex gap-2 items-start p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold leading-relaxed">
                    <AlertCircle size={16} className="shrink-0" />
                    <div>
                      {t.offlineWarning}
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div className="text-xs text-red-500 font-bold leading-relaxed">
                    {errorMsg}
                  </div>
                )}

                {/* Slide to Pay slider confirmation (Highly premium WWDC design) */}
                <div className="flex flex-col gap-2 mt-6">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-brand-slate/50 dark:text-white/40 text-center">
                    {t.slideConfirm}
                  </label>
                  
                  <div
                    ref={containerRef}
                    className="w-full h-[60px] rounded-full bg-brand-slate/10 dark:bg-white/5 border border-brand-slate/10 dark:border-white/5 relative p-1.5 overflow-hidden flex items-center select-none"
                  >
                    {/* Animated green backdrop filling progress */}
                    <div
                      style={{ width: `${slideProgress}%` }}
                      className="absolute inset-y-0 left-0 bg-brand-emerald/20 transition-all duration-75 pointer-events-none"
                    />

                    {/* Draggable Circle Knob */}
                    <motion.div
                      drag="x"
                      dragConstraints={{ left: 0, right: containerRef.current ? containerRef.current.offsetWidth - 68 : 240 }}
                      dragElastic={0.05}
                      onDrag={handleDrag}
                      onDragEnd={handleDragEnd}
                      className="w-[48px] h-[48px] rounded-full bg-brand-emerald text-white flex items-center justify-center shadow shadow-brand-emerald/30 cursor-grab active:cursor-grabbing relative z-10"
                    >
                      <ChevronRight size={22} className="animate-pulse" />
                    </motion.div>

                    <div className="absolute inset-0 flex items-center justify-center text-xs font-extrabold tracking-wider text-brand-slate/55 dark:text-white/50 pointer-events-none select-none uppercase">
                      Slide Right to Confirm
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Quick Contacts Panel */}
            <div className="md:col-span-4 flex flex-col gap-4 text-left">
              <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
                {t.recentContacts}
              </span>
              <div className="flex flex-col gap-2">
                {frequentContacts.map(contact => (
                  <button
                    key={contact.phone}
                    onClick={() => handleContactTap(contact)}
                    onMouseEnter={() => handleHover(`Send to ${contact.name}`)}
                    className="glass p-3 rounded-2xl border border-brand-slate/5 dark:border-white/5 hover:border-brand-emerald/20 transition-all flex items-center gap-3 text-left w-full shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-slate/5 dark:bg-white/5 flex items-center justify-center font-bold text-brand-emerald text-sm">
                      <User size={16} />
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-brand-forest dark:text-white">
                        {contact.name}
                      </div>
                      <div className="text-[10px] text-brand-slate/50 dark:text-white/40">
                        +91 {contact.phone}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Simulated Scanner Modal Overlay */}
      <AnimatePresence>
        {scanning && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setScanning(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm glass rounded-3xl p-6 shadow-2xl overflow-hidden border border-white/20 text-center"
            >
              <div className="flex items-center justify-between border-b border-brand-slate/10 dark:border-white/5 pb-4 mb-4 text-left">
                <div className="flex items-center gap-2">
                  <QrCode size={20} className="text-brand-emerald animate-pulse" />
                  <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                    {t.qrCodeScan}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-brand-slate/60 dark:text-white/50 mb-6 font-bold">
                {t.scanDescription}
              </p>

              {/* Simulated Camera Scanner View */}
              <div className="h-56 bg-slate-900 border-2 border-dashed border-brand-emerald/40 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center">
                <Camera size={44} className="text-white/20" />
                <span className="text-[9px] text-white/30 uppercase tracking-widest font-extrabold mt-2">
                  Simulating Camera Stream
                </span>

                {/* Pulsing Green Scan Laser Line */}
                <motion.div
                  animate={{
                    top: ['0%', '98%', '0%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute left-0 right-0 h-1 bg-brand-emerald shadow-lg shadow-brand-emerald/50 z-10 pointer-events-none"
                />

                {/* QR Code Graphic Mock */}
                <div className="w-20 h-20 bg-white p-2 rounded-lg border border-white/10 mt-4 opacity-50 flex items-center justify-center">
                  🔳
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-6">
                <button
                  onClick={handleMockScanResult}
                  className="w-full py-3 rounded-2xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  {t.scannerSimulate}
                </button>
                <button
                  onClick={() => setScanning(false)}
                  className="w-full py-3 rounded-2xl bg-brand-slate/5 dark:bg-white/5 text-brand-slate dark:text-white/70 text-xs font-bold"
                >
                  {t.closeScanner}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Placeholder state compiler sync
function setPhoneState() {}

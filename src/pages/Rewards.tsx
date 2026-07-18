import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Rewards: React.FC = () => {
  const { rewardCoins, addRewardCoins, speakText, t } = useApp();

  const [hasScratched, setHasScratched] = useState(false);
  const [scratchReward, setScratchReward] = useState<number>(0);
  const [percentScratched, setPercentScratched] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isScratchingRef = useRef(false);

  const handleResetCard = () => {
    setHasScratched(false);
    setPercentScratched(0);
    const amt = Math.floor(20 + Math.random() * 80);
    setScratchReward(amt);
    
    setTimeout(() => {
      initCanvas();
    }, 100);
  };

  useEffect(() => {
    handleResetCard();
  }, []);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (parent) {
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    }

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#ffb300');
    grad.addColorStop(0.5, '#b45309');
    grad.addColorStop(1, '#fef08a');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Sora, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH WITH FINGER', canvas.width / 2, canvas.height / 2);
  };

  const getPercentCleared = (ctx: CanvasRenderingContext2D, width: number, height: number): number => {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    let count = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] === 0) count++;
    }
    return Math.floor((count / (data.length / 4)) * 100);
  };

  const handleScratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || hasScratched) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    const percent = getPercentCleared(ctx, canvas.width, canvas.height);
    setPercentScratched(percent);

    if (percent > 45 && !hasScratched) {
      setHasScratched(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      addRewardCoins(scratchReward);

      // Cinematic Multi-Nozzle Fireworks Confetti Shower
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      const txt = t.cardScratched.replace('{amount}', scratchReward.toString());
      speakText(txt);
    }
  };

  const onMouseDown = (e: React.MouseEvent) => {
    isScratchingRef.current = true;
    handleScratch(e.clientX, e.clientY);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isScratchingRef.current) return;
    handleScratch(e.clientX, e.clientY);
  };

  const onMouseUp = () => {
    isScratchingRef.current = false;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    isScratchingRef.current = true;
    handleScratch(e.touches[0].clientX, e.touches[0].clientY);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isScratchingRef.current) return;
    handleScratch(e.touches[0].clientX, e.touches[0].clientY);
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
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="font-sora font-extrabold text-2xl text-brand-forest dark:text-white"
            onMouseEnter={() => handleHover(t.rewardsTitle)}
          >
            {t.rewardsTitle}
          </h2>
          <p className="text-xs text-brand-slate/60 dark:text-white/40 font-bold mt-0.5">
            {t.rewardsSubtitle}
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/20 text-sm font-extrabold flex items-center gap-1.5 self-start sm:self-center">
          <span>🪙</span>
          <span>{rewardCoins} Wallet Coins</span>
        </div>
      </div>

      {/* Primary Row: Scratch Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mt-2">
        <div className="md:col-span-6 flex flex-col gap-4">
          <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
            {t.scratchCardTitle}
          </span>

          <div className="w-full aspect-[1.6/1] rounded-3xl border border-brand-slate/10 dark:border-white/5 relative overflow-hidden shadow-lg select-none">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-forest to-brand-emerald flex flex-col items-center justify-center text-center p-6 text-white">
              <span className="text-4xl animate-bounce">🪙</span>
              <h3 className="font-sora font-extrabold text-2xl mt-2">
                +{scratchReward} Coins
              </h3>
              <p className="text-[10px] uppercase font-extrabold tracking-widest text-brand-emerald mt-1">
                Cashback Claimed to Wallet
              </p>
            </div>

            {!hasScratched && (
              <canvas
                ref={canvasRef}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onMouseLeave={onMouseUp}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onMouseUp}
                className="absolute inset-0 z-10 w-full h-full cursor-crosshair touch-none"
              />
            )}
          </div>

          <div className="flex items-center justify-between px-2">
            <span className="text-[10px] text-brand-slate/40 dark:text-white/30 font-bold uppercase tracking-wider">
              {hasScratched ? 'Card Claimed' : `Scratch progress: ${percentScratched}%`}
            </span>
            {hasScratched && (
              <button
                onClick={handleResetCard}
                className="flex items-center gap-1 text-xs font-extrabold text-brand-emerald hover:underline cursor-pointer"
              >
                <RefreshCw size={12} />
                <span>Next Scratch Card</span>
              </button>
            )}
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col gap-4">
          <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
            {t.myAchievements}
          </span>

          <div
            onMouseMove={handleSpotlight}
            className="glass p-6 rounded-[28px] border border-brand-slate/10 dark:border-white/5 flex flex-col gap-4 shadow-sm h-full justify-between spotlight-card"
          >
            <div className="flex flex-col gap-4 relative z-10">
              <div className="flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center text-lg">
                  👑
                </div>
                <div>
                  <h4 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                    Super Saver Milestones
                  </h4>
                  <p className="text-xs text-brand-slate/60 leading-relaxed font-jakarta mt-0.5">
                    Save money continuously for 3 consecutive weeks to win a 200 gold coin chest.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start border-t border-brand-slate/5 pt-4">
                <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 text-brand-emerald flex items-center justify-center text-lg">
                  🛡️
                </div>
                <div>
                  <h4 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                    Fraud Safety Shield
                  </h4>
                  <p className="text-xs text-brand-slate/60 leading-relaxed font-jakarta mt-0.5">
                    Finish all quiz categories and review safety protocols to activate secure-user status.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-brand-slate/40 dark:text-white/30 font-bold uppercase border-t border-brand-slate/5 pt-4 relative z-10">
              Verified by Samriddhi Gamification Engine
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Rewards;

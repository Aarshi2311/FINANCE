import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { VoiceAssistant } from './components/VoiceAssistant';
import { CursorFollower } from './components/CursorFollower';
import Footer from './components/Footer';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { MoneyTransfer } from './pages/MoneyTransfer';
import { Savings } from './pages/Savings';
import { GovernmentSchemes } from './pages/GovernmentSchemes';
import { LearningCenter } from './pages/LearningCenter';
import { Rewards } from './pages/Rewards';
import { ProfileSettings } from './pages/ProfileSettings';

import { motion, AnimatePresence } from 'framer-motion';

const AppContent: React.FC = () => {
  const { currentRoute, theme } = useApp();
  const [isA11yOpen, setIsA11yOpen] = useState(false);

  const renderPage = () => {
    switch (currentRoute) {
      case 'landing':
        return <LandingPage />;
      case 'auth':
        return <AuthPage />;
      case 'dashboard':
        return <Dashboard />;
      case 'transfer':
        return <MoneyTransfer />;
      case 'savings':
        return <Savings />;
      case 'schemes':
        return <GovernmentSchemes />;
      case 'learning':
        return <LearningCenter />;
      case 'rewards':
        return <Rewards />;
      case 'settings':
        return <ProfileSettings />;
      default:
        return <LandingPage />;
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
    exit: {
      opacity: 0,
      y: -15,
      transition: {
        duration: 0.25,
        ease: [0.7, 0, 0.84, 0] as any,
      },
    },
  };

  return (
    <div
      className={`gradient-bg ${theme} min-h-screen flex flex-col relative overflow-hidden bg-brand-cream dark:bg-brand-obsidian warm:bg-brand-warm-dark text-brand-forest dark:text-white/80 warm:text-brand-yellow transition-colors duration-300`}
    >
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[260px] h-[260px] rounded-full bg-brand-emerald/10 blur-[160px] animate-float-slow" />
        <div className="absolute bottom-12 right-10 w-[280px] h-[280px] rounded-full bg-brand-gold/10 blur-[180px] animate-float-slow animation-delay-2000" />
        <div className="absolute top-1/3 left-10 w-[140px] h-[140px] rounded-full bg-brand-mint/15 blur-[130px] animate-float-slow animation-delay-1200" />
      </div>

      {/* Cursor Effect */}
      <CursorFollower />

      {/* Header */}
      <Header onToggleAccessibility={() => setIsA11yOpen(true)} />

      {/* Main Layout */}
      <div className="flex flex-1 w-full max-w-7xl mx-auto relative px-4 md:px-6">
        <Navigation />

        <main className="flex-1 w-full overflow-x-hidden min-h-[calc(100vh-65px)] py-4 md:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Voice Assistant */}
      <VoiceAssistant />

      {/* Footer */}
      <Footer />

      {/* Accessibility Drawer */}
      <AccessibilityPanel
        isOpen={isA11yOpen}
        onClose={() => setIsA11yOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
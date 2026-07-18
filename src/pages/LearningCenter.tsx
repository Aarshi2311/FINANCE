import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { safetyLessons, quizQuestions } from '../data/learning';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BookOpen, CheckCircle, AlertCircle, Play, ChevronRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LearningCenter: React.FC = () => {
  const {
    language,
    t,
    addRewardCoins,
    unlockBadge,
    badges,
    speakText,
  } = useApp();

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  // Lesson details modal
  const [viewedLesson, setViewedLesson] = useState<string | null>(null);

  const activeQuestion = quizQuestions[currentQuestionIdx];

  const handleHover = (text: string) => {
    speakText(text);
  };

  const handleOptionSelect = (idx: number) => {
    if (quizSubmitted) return;
    setSelectedOptionIdx(idx);
    speakText(activeQuestion.options[language][idx]);
  };

  const handleQuizSubmit = () => {
    if (selectedOptionIdx === null || quizSubmitted) return;
    setQuizSubmitted(true);

    const isCorrect = selectedOptionIdx === activeQuestion.answerIndex;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      addRewardCoins(20); // Award 20 coins
      speakText("Correct answer! You earned 20 coins. " + activeQuestion.explanation[language]);
    } else {
      speakText("Incorrect answer. " + activeQuestion.explanation[language]);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptionIdx(null);
    setQuizSubmitted(false);

    if (currentQuestionIdx + 1 < quizQuestions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setQuizComplete(true);
      
      // Celebrate completion
      confetti({
        particleCount: 100,
        spread: 70,
        colors: ['#059669', '#d97706'],
      });

      // Unlock Badge logic
      if (quizScore + (selectedOptionIdx === activeQuestion.answerIndex ? 1 : 0) === quizQuestions.length) {
        unlockBadge('quiz_champ');
        speakText("Congratulations! You completed the quiz with a perfect score and unlocked the Quiz Champion badge!");
      } else {
        speakText("Quiz completed successfully! Keep learning to earn badges.");
      }
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setQuizSubmitted(false);
    setQuizScore(0);
    setQuizComplete(false);
  };

  const handleReadLesson = (lessonId: string, lessonTitle: string, lessonDesc: string) => {
    setViewedLesson(lessonId);
    speakText(`${lessonTitle}: ${lessonDesc}`);
    
    // Unlock badge for reviewing safety rules
    if (lessonId === 'verify-merchant') {
      unlockBadge('secure_user');
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-6 text-left max-w-4xl mx-auto">
      
      {/* Title */}
      <div>
        <h2
          className="font-sora font-extrabold text-2xl text-brand-forest dark:text-white"
          onMouseEnter={() => handleHover(t.learnTitle)}
        >
          {t.learnTitle}
        </h2>
        <p className="text-xs text-brand-slate/60 dark:text-white/40 font-bold mt-0.5">
          {t.learnSubtitle}
        </p>
      </div>

      {/* Safety Lessons Segment */}
      <div className="flex flex-col gap-3">
        <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40 border-b border-brand-slate/10 pb-1">
          {t.safetyLessonTitle}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {safetyLessons.map(lesson => (
            <div
              key={lesson.id}
              onClick={() => handleReadLesson(lesson.id, lesson.title[language], lesson.description[language])}
              onMouseEnter={() => handleHover(lesson.title[language])}
              className="glass p-5 rounded-2xl border border-brand-slate/5 dark:border-white/5 hover:border-brand-emerald/20 transition-all flex flex-col gap-3 text-left shadow-sm cursor-pointer hover:translate-y-[-2px] group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-slate/5 dark:bg-white/5 flex items-center justify-center text-brand-emerald group-hover:scale-105 transition-transform text-lg">
                {lesson.id === 'otp-safety' ? '🛡️' : lesson.id === 'pin-privacy' ? '🔑' : '💡'}
              </div>
              <div>
                <h4 className="font-sora font-extrabold text-xs text-brand-forest dark:text-white mb-1">
                  {lesson.title[language]}
                </h4>
                <p className="text-[10px] text-brand-slate/55 dark:text-white/40 font-bold uppercase tracking-widest flex items-center gap-0.5">
                  <span>Read Guide</span>
                  <ChevronRight size={10} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quizzes Segment */}
      <div className="border-t border-brand-slate/10 dark:border-white/5 pt-6 mt-2 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Side: Quiz Form Box */}
        <div className="md:col-span-8 glass p-6 rounded-[28px] border border-brand-slate/10 dark:border-white/5 flex flex-col gap-4 shadow-sm">
          <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
            {t.quizSection}
          </span>

          <AnimatePresence mode="wait">
            {!quizComplete ? (
              <motion.div
                key={activeQuestion.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col gap-4"
              >
                <div className="text-sm font-bold text-brand-forest dark:text-white leading-relaxed">
                  {activeQuestion.id}. {activeQuestion.question[language]}
                </div>

                {/* Options List */}
                <div className="flex flex-col gap-2">
                  {activeQuestion.options[language].map((option, idx) => {
                    const isSelected = selectedOptionIdx === idx;
                    const isCorrectOption = idx === activeQuestion.answerIndex;
                    
                    let bgStyle = 'bg-brand-slate/5 dark:bg-white/5 hover:bg-brand-slate/10 dark:hover:bg-white/10';
                    let borderStyle = 'border-brand-slate/10 dark:border-white/15';

                    if (isSelected) {
                      bgStyle = 'bg-brand-emerald/10 text-brand-emerald';
                      borderStyle = 'border-brand-emerald';
                    }
                    if (quizSubmitted) {
                      if (isCorrectOption) {
                        bgStyle = 'bg-brand-emerald/10 text-brand-emerald dark:text-brand-emerald/70';
                        borderStyle = 'border-brand-emerald';
                      } else if (isSelected) {
                        bgStyle = 'bg-red-500/10 text-red-600 dark:text-red-400';
                        borderStyle = 'border-red-500';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        disabled={quizSubmitted}
                        className={`p-4 rounded-xl border transition-all text-xs font-bold text-left leading-relaxed ${bgStyle} ${borderStyle}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {/* Submit / Next Button */}
                <div className="flex gap-2 mt-4">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={selectedOptionIdx === null}
                      className="w-full py-3.5 rounded-2xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] cursor-pointer disabled:opacity-50 disabled:scale-100"
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="w-full py-3.5 rounded-2xl bg-brand-forest dark:bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02]"
                    >
                      {currentQuestionIdx + 1 < quizQuestions.length ? 'Next Question' : 'Complete Quiz'}
                    </button>
                  )}
                </div>

                {/* Explanation text */}
                <AnimatePresence>
                  {quizSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-2 items-start p-3 bg-brand-slate/5 rounded-xl text-xs font-bold text-brand-slate/75 leading-relaxed"
                    >
                      {selectedOptionIdx === activeQuestion.answerIndex ? (
                        <CheckCircle size={16} className="text-brand-emerald shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        {activeQuestion.explanation[language]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              /* Completed screen */
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-6 flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center text-3xl">
                  🏆
                </div>

                <div>
                  <h3 className="font-sora font-extrabold text-base text-brand-forest dark:text-white">
                    Safety Quiz Completed!
                  </h3>
                  <p className="text-xs text-brand-slate/60 mt-1">
                    Your Score: {quizScore} of {quizQuestions.length} correct
                  </p>
                </div>

                <button
                  onClick={handleResetQuiz}
                  className="px-6 py-3 rounded-xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02] cursor-pointer"
                >
                  Restart Quiz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Unlocked Badges Shelf */}
        <div className="md:col-span-4 flex flex-col gap-3 text-left">
          <span className="font-sora font-extrabold text-xs uppercase tracking-wider text-brand-slate/50 dark:text-white/40">
            {t.unlockedBadges}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'first_saver', icon: '🌱', title: 'First Saver', desc: 'Plant your first saving goal crop.' },
              { id: 'secure_user', icon: '🛡️', title: 'Secure User', desc: 'Read all visual security safety rules.' },
              { id: 'quiz_champ', icon: '🏆', title: 'Quiz Champ', desc: 'Get a perfect score on safety quiz.' },
            ].map(badge => {
              const isUnlocked = badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  onMouseEnter={() => handleHover(`${badge.title}: ${isUnlocked ? 'Unlocked' : 'Locked'}. ${badge.desc}`)}
                  className={`glass p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    isUnlocked
                      ? 'border-brand-emerald bg-brand-emerald/5 opacity-100'
                      : 'border-brand-slate/10 opacity-30 select-none'
                  }`}
                >
                  <span className="text-2xl">{badge.icon}</span>
                  <div className="font-extrabold text-[11px] text-brand-forest dark:text-white leading-tight">
                    {badge.title}
                  </div>
                  {isUnlocked && (
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-brand-emerald bg-brand-emerald/10 px-1.5 py-0.5 rounded">
                      Unlocked
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lesson detailed modal */}
      <AnimatePresence>
        {viewedLesson && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewedLesson(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm glass rounded-3xl p-6 shadow-2xl border border-white/20 text-center flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center text-2xl mx-auto">
                💡
              </div>

              <div>
                <h3 className="font-sora font-extrabold text-sm text-brand-forest dark:text-white">
                  {safetyLessons.find(l => l.id === viewedLesson)?.title[language]}
                </h3>
                <p className="text-xs text-brand-slate/75 mt-3 leading-relaxed">
                  {safetyLessons.find(l => l.id === viewedLesson)?.description[language]}
                </p>
              </div>

              <button
                onClick={() => setViewedLesson(null)}
                className="w-full py-3 rounded-xl bg-brand-emerald text-white text-xs font-bold hover:scale-[1.02]"
              >
                Understood
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

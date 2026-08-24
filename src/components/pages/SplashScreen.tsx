import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onStart?: () => void;
  onFinish?: () => void;
  onGetStarted?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart, onFinish, onGetStarted }) => {
  const handleStart = () => {
    if (onStart) {
      onStart();
    } else if (onFinish) {
      onFinish();
    } else if (onGetStarted) {
      onGetStarted();
    }
  };
  return (
    <div
      id="splash-screen-container"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F5] text-[#1E293B] overflow-hidden select-none px-4"
    >
      {/* Background Animated Subtle Pastel Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.7, 0.4],
            x: [0, 25, 0],
            y: [0, -25, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FEF9C3] blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.45, 0.75, 0.45],
            x: [0, -30, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FCE7F3] blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.35, 0.6, 0.35],
            x: [0, 20, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-[#E0F2FE] blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.6, 0.35],
            x: [0, -20, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-1/4 -left-20 w-80 h-80 rounded-full bg-[#EDE9FE] blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-md w-full text-center flex flex-col items-center">
        {/* Step 1: Animated ConsumerIQ Logo */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6"
        >
          <div className="w-24 h-24 rounded-3xl bg-linear-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center shadow-xl shadow-rose-200/50 ring-8 ring-white/80">
            <span className="text-white font-black text-4xl tracking-tight drop-shadow-sm">C</span>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, duration: 0.4, type: 'spring' }}
            className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-white text-indigo-600 flex items-center justify-center shadow-md ring-2 ring-indigo-100"
          >
            <Sparkles className="w-4 h-4 text-indigo-600 fill-indigo-100" />
          </motion.div>
        </motion.div>

        {/* Step 2: ConsumerIQ Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-3"
        >
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
            Consumer<span className="text-indigo-600">IQ</span>
          </h1>
          <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-indigo-700 tracking-wider">
            AI ENGINE
          </span>
        </motion.div>

        {/* Step 3: Tagline directly below name */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-xl sm:text-2xl font-semibold text-slate-700 mb-8"
        >
          Validate Before You Build.
        </motion.p>

        {/* Step 4: [ LET'S GET STARTED → ] Button directly below tagline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="w-full flex justify-center"
        >
          <button
            id="btn-splash-get-started"
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-98 cursor-pointer"
          >
            <span>LET&apos;S GET STARTED</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-6 text-xs text-slate-400 font-medium"
        >
          AI-driven market demand & viability intelligence
        </motion.p>
      </div>
    </div>
  );
};


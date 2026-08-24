import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div
      id="landing-page-container"
      className="relative min-h-[calc(100vh-80px)] w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Subtle animated ambient pastel floating shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 25, 0, -25, 0],
            y: [0, -20, 10, -10, 0],
            scale: [1, 1.05, 0.98, 1.03, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-[#FEF9C3]/70 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -30, 15, -20, 0],
            y: [0, 25, -15, 20, 0],
            scale: [1, 1.08, 0.95, 1.04, 1]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#FCE7F3]/65 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 20, -25, 15, 0],
            y: [0, -25, 20, -15, 0],
            scale: [1, 0.95, 1.07, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-28 left-1/3 w-[30rem] h-[30rem] rounded-full bg-[#EDE9FE]/75 blur-3xl"
        />
      </div>

      {/* Main Center Content */}
      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center justify-center py-12">
        {/* 1. Logo Fades In */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-linear-to-tr from-amber-400 via-rose-400 to-indigo-600 flex items-center justify-center shadow-xl shadow-indigo-500/15 ring-8 ring-white/90">
            <span className="text-white font-black text-4xl sm:text-5xl drop-shadow-xs select-none">
              C
            </span>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.35, duration: 0.4, type: 'spring', stiffness: 200 }}
            className="absolute -bottom-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white text-indigo-600 flex items-center justify-center shadow-md ring-2 ring-indigo-50"
          >
            <Sparkles className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-indigo-600 fill-indigo-100" />
          </motion.div>
        </motion.div>

        {/* 2. ConsumerIQ text appears */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
          className="mb-4"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Consumer<span className="text-indigo-600">IQ</span>
          </h1>
        </motion.div>

        {/* 3. Tagline slides upward */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: 'easeOut' }}
          className="mb-3"
        >
          <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            &ldquo;Validate before you build.&rdquo;
          </p>
        </motion.div>

        {/* Short description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.6, ease: 'easeOut' }}
          className="text-base sm:text-lg text-slate-600 font-medium max-w-md mx-auto mb-10 leading-relaxed"
        >
          Turn an idea into a data-backed product decision.
        </motion.p>

        {/* 4. One Large CTA appears */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.75, ease: 'easeOut' }}
          className="w-full sm:w-auto"
        >
          <button
            id="landing-lets-get-started-btn"
            onClick={onGetStarted}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3.5 px-9 py-4.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-black text-base sm:text-lg tracking-wide shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all duration-200 cursor-pointer"
          >
            <span>LET&apos;S GET STARTED</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

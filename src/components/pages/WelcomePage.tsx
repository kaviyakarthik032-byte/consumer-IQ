import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Search, Users, TrendingUp, CheckCircle2 } from 'lucide-react';
import { UserAccount } from '../../types';

interface WelcomePageProps {
  user: UserAccount | null;
  onBegin: () => void;
  onBack: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ user, onBegin, onBack }) => {
  const firstName = user?.name ? user.name.split(' ')[0] : 'Founder';

  return (
    <div id="welcome-page-container" className="min-h-[calc(100vh-140px)] flex flex-col justify-center items-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="max-w-xl w-full bg-white/90 backdrop-blur-md rounded-3xl border border-white/80 shadow-lg shadow-indigo-500/5 p-8 sm:p-10 text-center relative overflow-hidden"
      >
        {/* Ambient Corner Accents */}
        <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-[#FEF9C3]/60 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-32 h-32 rounded-full bg-[#FCE7F3]/60 blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="relative w-16 h-16 rounded-3xl bg-linear-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-rose-200/50 ring-4 ring-white">
            <span className="text-white font-black text-2xl drop-shadow-xs">C</span>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white text-indigo-600 flex items-center justify-center shadow-xs">
              <Sparkles className="w-3 h-3 text-indigo-600 fill-indigo-100" />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50/90 border border-indigo-100/80 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Welcome, {firstName}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Let&apos;s validate your idea.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto font-medium">
            Answer a few quick questions about your product. ConsumerIQ will research the market and evaluate its potential.
          </p>

          {/* 3 Step highlights */}
          <div className="grid grid-cols-3 gap-3 mb-8 text-left">
            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center text-xs font-bold mb-2">
                1
              </div>
              <div className="text-xs font-bold text-slate-900 mb-0.5">Quick Input</div>
              <div className="text-[11px] text-slate-500">Define concept & price</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-xs font-bold mb-2">
                2
              </div>
              <div className="text-xs font-bold text-slate-900 mb-0.5">Market Research</div>
              <div className="text-[11px] text-slate-500">Autonomous market research</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xs font-bold mb-2">
                3
              </div>
              <div className="text-xs font-bold text-slate-900 mb-0.5">Validation IQ</div>
              <div className="text-[11px] text-slate-500">BUILD / PIVOT verdict</div>
            </div>
          </div>

          <button
            id="welcome-begin-btn"
            type="button"
            onClick={onBegin}
            className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <span>Let&apos;s Begin</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

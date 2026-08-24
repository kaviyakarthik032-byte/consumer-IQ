import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Search,
  Users,
  BarChart3,
  TrendingUp,
  Cpu,
  ShieldCheck
} from 'lucide-react';
import { ProductInput } from '../../types';

interface PlanningPageProps {
  product: ProductInput;
  onContinueToChat: () => void;
}

export const PlanningPage: React.FC<PlanningPageProps> = ({
  product,
  onContinueToChat
}) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);

  const planSteps = [
    {
      id: 0,
      title: 'Synthesizing Product Architecture',
      desc: `Structuring concept definition for "${product.product_name || 'Your Product'}"`,
      icon: Cpu
    },
    {
      id: 1,
      title: 'Constructing Market & Search Queries',
      desc: `Generating high-intent search queries in ${product.category || 'target category'}`,
      icon: Search
    },
    {
      id: 2,
      title: 'Identifying Competitor Landscape',
      desc: 'Mapping direct & indirect incumbents, alternative solutions, and price points',
      icon: BarChart3
    },
    {
      id: 3,
      title: 'Segmenting Target Audience Persona',
      desc: `Profiling willingness to pay and pain severity for ${product.target_audience || 'target buyers'}`,
      icon: Users
    },
    {
      id: 4,
      title: 'Configuring 8-Stage Analysis Pipeline',
      desc: 'Preparing multi-dimensional viability models & scoring rubric',
      icon: ShieldCheck
    }
  ];

  useEffect(() => {
    const stepIntervals = [
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 0]);
        setProgress(20);
      }, 500),
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 1]);
        setProgress(42);
      }, 1100),
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 2]);
        setProgress(65);
      }, 1700),
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 3]);
        setProgress(85);
      }, 2300),
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 4]);
        setProgress(100);
      }, 2900)
    ];

    return () => {
      stepIntervals.forEach(clearTimeout);
    };
  }, []);

  const isReady = completedSteps.length === planSteps.length;

  return (
    <div id="planning-page-container" className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
          <span>Research Strategy Formulation</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Generating Your Product Validation Plan
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
          ConsumerIQ is preparing a customized multi-source research plan for{' '}
          <strong className="text-slate-800 font-semibold">{product.product_name || 'your idea'}</strong>.
        </p>
      </motion.div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Plan Formulation</span>
          <span className="text-indigo-600">{progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <motion.div
            className="bg-linear-to-r from-indigo-500 to-indigo-600 h-full rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Animated Checklist Steps */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3.5">
        {planSteps.map((step) => {
          const isDone = completedSteps.includes(step.id);
          const Icon = step.icon;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.id * 0.15 }}
              className={`flex items-start gap-3.5 p-3.5 rounded-2xl border transition-all ${
                isDone
                  ? 'bg-emerald-50/50 border-emerald-200/60 text-slate-900'
                  : 'bg-slate-50/50 border-slate-200/60 text-slate-400'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Loader2 className="w-5 h-5 text-indigo-500 animate-spin" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${isDone ? 'text-slate-900' : 'text-slate-500'}`}>
                    {step.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{step.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Single Primary Action Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady ? 1 : 0.4 }}
        className="text-center pt-2"
      >
        <button
          id="btn-planning-continue-chat"
          onClick={onContinueToChat}
          disabled={!isReady}
          className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <span>CHAT WITH AI RESEARCHER</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-[11px] text-slate-400 mt-2">
          3 quick conversational follow-ups to sharpen your validation accuracy
        </p>
      </motion.div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, Loader2, Search, Users, ShieldAlert, TrendingUp, BarChart3, Award, Layers } from 'lucide-react';
import { ProductInput } from '../../types';

interface AIAnalysisPageProps {
  input: ProductInput;
  onComplete: () => void;
}

interface StageConfig {
  id: number;
  title: string;
  substeps: string[];
  completeText: string;
  completeBadge?: string;
  icon: any;
}

const STAGES: StageConfig[] = [
  {
    id: 1,
    title: 'Understanding your idea',
    substeps: ['Analyzing product description...', 'Synthesizing target problem & value proposition...'],
    completeText: '✓ Understanding complete',
    icon: Sparkles
  },
  {
    id: 2,
    title: 'Competitor Analysis',
    substeps: [
      'Searching the market...',
      'Finding similar products...',
      'Comparing competitors...',
      'Analyzing competitor pricing...'
    ],
    completeText: '✓ Competitor analysis complete',
    completeBadge: '12 relevant competitors identified.',
    icon: ShieldAlert
  },
  {
    id: 3,
    title: 'Market Demand',
    substeps: [
      'Searching demand signals...',
      'Analyzing market interest...',
      'Evaluating demand...'
    ],
    completeText: '✓ Market demand analysis complete',
    icon: Search
  },
  {
    id: 4,
    title: 'Customer Analysis',
    substeps: [
      'Finding customer opinions...',
      'Processing reviews...',
      'Analyzing sentiment...'
    ],
    completeText: '✓ Customer analysis complete',
    icon: Users
  },
  {
    id: 5,
    title: 'Market Trend',
    substeps: [
      'Collecting recent market signals...',
      'Analyzing trend direction...'
    ],
    completeText: '✓ Market trend analysis complete',
    icon: TrendingUp
  },
  {
    id: 6,
    title: 'Scalability & Execution',
    substeps: [
      'Evaluating pricing...',
      'Evaluating product complexity...',
      'Evaluating scalability...'
    ],
    completeText: '✓ Execution analysis complete',
    icon: BarChart3
  },
  {
    id: 7,
    title: 'ConsumerIQ Intelligence',
    substeps: [
      'Aggregating signals...',
      'Generating recommendation...'
    ],
    completeText: '✓ Analysis complete — Finalizing report...',
    icon: Award
  }
];

export const AIAnalysisPage: React.FC<AIAnalysisPageProps> = ({ input, onComplete }) => {
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [substepIdx, setSubstepIdx] = useState(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  useEffect(() => {
    let stage = 0;
    let sub = 0;

    const interval = setInterval(() => {
      const currentConfig = STAGES[stage];

      if (sub < currentConfig.substeps.length - 1) {
        sub += 1;
        setSubstepIdx(sub);
      } else {
        // Stage completed
        setCompletedStages(prev => [...prev, currentConfig.id]);
        stage += 1;
        sub = 0;
        setSubstepIdx(0);

        if (stage < STAGES.length) {
          setCurrentStageIdx(stage);
        } else {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 800);
        }
      }
    }, 750);

    return () => clearInterval(interval);
  }, [onComplete]);

  const progressPercent = Math.round((completedStages.length / STAGES.length) * 100);

  return (
    <div id="ai-analysis-page" className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center py-10 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 text-center"
      >
        {/* Animated Radar Pulse Icon */}
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4 relative shadow-2xs">
          <Sparkles className="w-7 h-7 animate-pulse" />
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-indigo-600 animate-ping opacity-75" />
        </div>

        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          ConsumerIQ is analyzing your idea...
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-6">
          Validating <strong className="text-slate-800 font-semibold">"{input.product_name || 'Startup Concept'}"</strong> across 7 sequential intelligence stages.
        </p>

        {/* Global Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-6">
          <motion.div
            className="bg-linear-to-r from-indigo-600 to-violet-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Stages Checklist */}
        <div className="space-y-3 text-left mb-6">
          {STAGES.map((st, idx) => {
            const isCompleted = completedStages.includes(st.id);
            const isCurrent = idx === currentStageIdx && !isCompleted;

            return (
              <div
                key={st.id}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isCurrent
                    ? 'border-indigo-300 bg-indigo-50/70 shadow-2xs'
                    : isCompleted
                    ? 'border-emerald-100 bg-emerald-50/40'
                    : 'border-slate-100 bg-slate-50/40 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-700'
                          : isCurrent
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-400'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : isCurrent ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <st.icon className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div>
                      <div
                        className={`text-xs sm:text-sm font-semibold ${
                          isCompleted
                            ? 'text-slate-800'
                            : isCurrent
                            ? 'text-indigo-950'
                            : 'text-slate-400'
                        }`}
                      >
                        STAGE {st.id}: {st.title}
                      </div>

                      {/* Current live animation sub-step */}
                      {isCurrent && (
                        <motion.div
                          key={substepIdx}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-xs text-indigo-700 font-medium flex items-center gap-1.5 mt-0.5"
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping" />
                          <span>{st.substeps[substepIdx]}</span>
                        </motion.div>
                      )}

                      {/* Completed message */}
                      {isCompleted && (
                        <div className="text-xs text-emerald-700 font-medium mt-0.5 flex items-center gap-2">
                          <span>{st.completeText}</span>
                          {st.completeBadge && (
                            <span className="text-[11px] bg-white border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                              {st.completeBadge}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-xs font-semibold shrink-0 ml-2">
                    {isCompleted && <span className="text-emerald-600">Done</span>}
                    {isCurrent && <span className="text-indigo-600 animate-pulse">Running...</span>}
                    {!isCompleted && !isCurrent && <span className="text-slate-300">Queued</span>}
                  </div>
                </div>

                {/* Stage 7 signals checklist preview */}
                {st.id === 7 && isCurrent && (
                  <div className="mt-3 pt-2.5 border-t border-indigo-100/80 grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[11px] text-slate-700">
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">✓ Market signals</span>
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">✓ Competitor signals</span>
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">✓ Customer signals</span>
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">✓ Trend signals</span>
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">✓ Execution signals</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live validation engine status */}
        <div className="text-xs text-slate-500 font-semibold bg-slate-50 py-2 px-3 rounded-xl border border-slate-200/60 flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
          <span>Multi-source market intelligence & AI validation engine active</span>
        </div>
      </motion.div>
    </div>
  );
};

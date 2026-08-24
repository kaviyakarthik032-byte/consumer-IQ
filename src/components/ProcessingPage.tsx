import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, Sparkles, Activity } from 'lucide-react';
import { ProductInput } from '../types';

interface ProcessingPageProps {
  product: ProductInput;
  onComplete: () => void;
}

const STEPS = [
  'Understanding Product',
  'Evaluating Target Audience',
  'Analyzing Market Demand',
  'Evaluating Customer Desirability',
  'Studying Competition',
  'Checking Market Trends',
  'Evaluating Execution Feasibility',
  'Generating Recommendation'
];

export const ProcessingPage: React.FC<ProcessingPageProps> = ({ product, onComplete }) => {
  const [completedSteps, setCompletedSteps] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    // Total duration ~ 3.6s
    const stepInterval = 440; // ms per step
    const interval = setInterval(() => {
      setCompletedSteps((prev) => {
        const next = prev + 1;
        const calcProgress = Math.min(100, Math.round((next / STEPS.length) * 100));
        setProgress(calcProgress);

        if (next >= STEPS.length) {
          clearInterval(interval);
          // Allow short 400ms pause to see 100% complete, then transition
          setTimeout(() => {
            onComplete();
          }, 450);
        }
        return next;
      });
    }, stepInterval);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-10">
        {/* Animated AI Brain Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-200">
          <Activity className="h-8 w-8 text-white animate-pulse" />
        </div>

        {/* Headings */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
            <Sparkles className="h-3.5 w-3.5 text-violet-600 animate-spin" />
            <span>AI Neural Analysis</span>
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Analyzing Your Idea
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            ConsumerIQ is evaluating your product across multiple factors.
          </p>

          {/* Product context chip */}
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            <span className="font-bold text-slate-900">{product.product_name}</span>
            <span>•</span>
            <span className="text-violet-600 font-semibold">{product.category}</span>
            <span>•</span>
            <span className="text-slate-900 font-bold">{product.price}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
            <span>Validation Engine Progress</span>
            <span className="text-violet-600 font-extrabold">{progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 8 Step List */}
        <div className="mt-8 space-y-2.5">
          {STEPS.map((step, idx) => {
            const isFinished = idx < completedSteps;
            const isCurrent = idx === completedSteps;
            const isPending = idx > completedSteps;

            return (
              <div
                key={step}
                id={`step-progress-${idx}`}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all duration-200 ${
                  isFinished
                    ? 'bg-emerald-50/60 text-slate-900 font-medium border border-emerald-100/50'
                    : isCurrent
                    ? 'bg-violet-50/70 border border-violet-200 text-violet-700 font-bold shadow-xs'
                    : 'text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isFinished ? (
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                      ✓
                    </div>
                  ) : isCurrent ? (
                    <Loader2 className="h-4 w-4 text-violet-600 animate-spin flex-shrink-0" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-slate-200 flex-shrink-0" />
                  )}
                  <span>{step}</span>
                </div>

                <div className="text-xs">
                  {isFinished ? (
                    <span className="text-emerald-600 font-bold">Done</span>
                  ) : isCurrent ? (
                    <span className="text-violet-600 font-bold animate-pulse">Running</span>
                  ) : (
                    <span className="text-slate-400">Waiting</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

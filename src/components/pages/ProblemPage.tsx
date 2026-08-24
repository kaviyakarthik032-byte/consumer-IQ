import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ProductInput } from '../../types';

interface ProblemPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ProblemPage: React.FC<ProblemPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const value = input.problem_solved || '';
  const canContinue = value.trim().length > 0;

  return (
    <div id="problem-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 3 of 8</span>
        <span>PROBLEM STATEMENT</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[37.5%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          What problem are you solving?
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          Describe the core user friction, pain point, or inefficiency that exists today.
        </p>

        <div className="space-y-4 mb-8">
          <div>
            <textarea
              id="problem-solved-input"
              rows={5}
              required
              value={value}
              onChange={(e) => onChange('problem_solved', e.target.value)}
              placeholder="e.g. People forget to drink enough water throughout busy work hours, leading to chronic dehydration, afternoon fatigue, and low mental focus. Existing reminder apps are noisy and ignored..."
              className="w-full p-4 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none leading-relaxed"
            />
          </div>

          <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-semibold">Pro tip for high validation accuracy:</strong>{' '}
              Focus on why current solutions fail and how frequently this problem occurs in daily life.
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="problem-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="problem-continue-btn"
            type="button"
            disabled={!canContinue}
            onClick={onNext}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-medium shadow-xs transition-all cursor-pointer ${
              canContinue
                ? 'bg-indigo-600 hover:bg-indigo-700'
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

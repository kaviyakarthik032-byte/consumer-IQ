import React from 'react';
import { motion } from 'motion/react';
import { Search, ShieldAlert, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductInput } from '../../types';

interface CompetitionPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const CompetitionPage: React.FC<CompetitionPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const isKnowing = input.knows_competitors === 'yes';

  return (
    <div id="competition-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 7 of 8</span>
        <span>COMPETITION ANALYSIS</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[87.5%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Who are your competitors?
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          Tell us about existing players in this space, or let our AI autonomously discover them.
        </p>

        {/* Choice Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <button
            id="competitor-choice-known-btn"
            type="button"
            onClick={() => onChange('knows_competitors', 'yes')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
              isKnowing
                ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-100/70 text-indigo-700 flex items-center justify-center mb-3">
              <ShieldAlert className="w-4.5 h-4.5" />
            </div>
            <div className="text-sm font-semibold text-slate-900 mb-1">I know my competitors</div>
            <div className="text-xs text-slate-500">I have specific competitors or direct alternatives in mind</div>
          </button>

          <button
            id="competitor-choice-auto-btn"
            type="button"
            onClick={() => {
              onChange('knows_competitors', 'no');
              onChange('competitor_names', '');
            }}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
              !isKnowing
                ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-100/70 text-indigo-700 flex items-center justify-center mb-3">
              <Search className="w-4.5 h-4.5" />
            </div>
            <div className="text-sm font-semibold text-slate-900 mb-1">Find competitors for me</div>
            <div className="text-xs text-slate-500">
              Autonomous market research engine will scan public benchmarks and competitor registries to map the landscape
            </div>
          </button>
        </div>

        {/* Input for competitor names if "I know my competitors" */}
        {isKnowing ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-8"
          >
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Competitor Names (comma-separated)
            </label>
            <input
              id="competitor-names-input"
              type="text"
              value={input.competitor_names || ''}
              onChange={(e) => onChange('competitor_names', e.target.value)}
              placeholder="e.g. Larq, HidrateSpark, Milton, Hydro Flask"
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
          >
            <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              ConsumerIQ will automatically issue live search queries through our autonomous search engine pipeline to identify market incumbents, substitute workflows, and pricing tiers.
            </p>
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="competition-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="competition-continue-btn"
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-xs transition-all cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

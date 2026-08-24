import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ArrowLeft, Lightbulb, Zap, CheckCircle2 } from 'lucide-react';
import { ProductInput } from '../../types';

interface DifferentiatorPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const QUICK_EXAMPLES = [
  '10x faster workflow through automated AI synthesis',
  'Half the price of existing legacy incumbents',
  'Integrated directly into WhatsApp / native mobile alerts',
  'Privacy-first local architecture without cloud tracking',
  'Proprietary hardware integration with 30-day battery life'
];

export const DifferentiatorPage: React.FC<DifferentiatorPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  return (
    <div id="differentiator-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 5 of 8</span>
        <span>UNIQUE VALUE & DIFFERENTIATION</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[62.5%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          What makes your idea different?
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          Explain your unique value proposition, secret sauce, or why customers would choose you over existing alternatives.
        </p>

        {/* Input */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Your Unique Advantage / Secret Sauce
          </label>
          <textarea
            id="differentiator-input"
            rows={5}
            value={input.differentiator || ''}
            onChange={(e) => onChange('differentiator', e.target.value)}
            placeholder="e.g. Unlike generic water filters, ours automatically alerts users via Bluetooth when minerals drop below healthy levels, at 40% lower cost than imported brands."
            className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-normal leading-relaxed"
          />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="mb-8 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2.5">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Common differentiation angles (click to add):</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => {
                  const current = input.differentiator ? `${input.differentiator}. ${example}` : example;
                  onChange('differentiator', current);
                }}
                className="text-xs px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 text-slate-600 transition-colors cursor-pointer text-left"
              >
                + {example}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="differentiator-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="differentiator-continue-btn"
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

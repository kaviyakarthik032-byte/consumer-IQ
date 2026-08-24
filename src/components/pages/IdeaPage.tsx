import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { ProductInput } from '../../types';

interface IdeaPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const INSPIRATION_IDEAS = [
  'Smart Water Bottle with Hydration Lights',
  'AI Study Planner & Syllabus Parser',
  'Eco-Friendly Biodegradable Mailers',
  'Remote Team Async Standup Bot',
  'Personal Finance Micro-Investment App'
];

export const IdeaPage: React.FC<IdeaPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const canContinue = input.product_name.trim().length > 0;

  return (
    <div id="idea-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 2 of 8</span>
        <span>IDEA DEFINITION</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[25%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Tell us about your idea.
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          Give your concept a working name and a brief summary of what it does.
        </p>

        <div className="space-y-6 mb-8">
          {/* Product Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Product / Service Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="idea-product-name-input"
              type="text"
              required
              value={input.product_name}
              onChange={(e) => onChange('product_name', e.target.value)}
              placeholder="e.g. Smart Hydration Flask, AI Study Schedule Pro"
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
            />
          </div>

          {/* Quick Inspiration Chips */}
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>Need inspiration? Try clicking one:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {INSPIRATION_IDEAS.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => onChange('product_name', idea)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Short Description / Overview
            </label>
            <textarea
              id="idea-description-input"
              rows={3}
              value={input.description || ''}
              onChange={(e) => onChange('description', e.target.value)}
              placeholder="Briefly describe the key functionality or experience in 1-2 sentences..."
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
            />
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="idea-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="idea-continue-btn"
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

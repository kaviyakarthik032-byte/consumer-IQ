import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles, Check } from 'lucide-react';
import { ProductInput } from '../../types';

interface IdeaIntakeStepPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onComplete: () => void;
  onBackToHome: () => void;
}

export const IdeaIntakeStepPage: React.FC<IdeaIntakeStepPageProps> = ({
  input,
  onChange,
  onComplete,
  onBackToHome
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const totalSteps = 5;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBackToHome();
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return Boolean(input.product_name.trim());
      case 2:
        return Boolean(input.target_audience.trim());
      case 3:
        return Boolean(input.problem_solved.trim());
      case 4:
        return Boolean(input.monetization_model?.trim() || input.differentiator?.trim());
      case 5:
        return Boolean(input.price.trim());
      default:
        return true;
    }
  };

  const stepSuggestions: Record<number, string[]> = {
    1: ['Smart Waste Segregation Bin', 'AI Study Planner', 'Eco-friendly Water Bottle', 'Remote Fitness Coach App'],
    2: ['Urban households & apartment residents', 'University students & exam takers', 'Busy working professionals', 'Small business owners'],
    3: ['Difficulty sorting recyclable waste at home', 'Procrastination and disorganized study schedules', 'Lack of affordable healthy meal options', 'High cost of personal trainers'],
    4: ['Direct-to-Consumer e-commerce', 'Monthly SaaS subscription', 'Retail stores & supermarkets', 'Mobile app in-app purchases'],
    5: ['₹499 one-time', '₹299 / month', '₹1,499 upfront', '₹999 / year']
  };

  return (
    <div
      id="idea-intake-container"
      className="relative min-h-[calc(100vh-80px)] w-full flex flex-col justify-between max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      {/* Top Step Header */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
              NEW VALIDATION
            </span>
          </div>
          <span className="text-xs font-bold text-slate-500">
            Step {currentStep} of {totalSteps}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-indigo-600 rounded-full"
            initial={{ width: `${((currentStep - 1) / totalSteps) * 100}%` }}
            animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Main Single-Question Area */}
      <div className="my-auto py-8">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                  What are you building?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  Give your product or service idea a clear name or concept summary.
                </p>
              </div>

              <div>
                <input
                  id="intake-step1-name"
                  type="text"
                  autoFocus
                  value={input.product_name}
                  onChange={(e) => {
                    onChange('product_name', e.target.value);
                    if (!input.description) {
                      onChange('description', e.target.value);
                    }
                  }}
                  placeholder="e.g. Smart Waste Segregation Bin"
                  className="w-full px-5 py-4 text-lg sm:text-xl font-bold text-slate-900 bg-white rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Suggestions:
                </span>
                <div className="flex flex-wrap gap-2">
                  {stepSuggestions[1].map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => {
                        onChange('product_name', sug);
                        onChange('description', sug);
                      }}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200/80 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                  Who is this for?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  Describe the primary target audience or customer persona you are serving.
                </p>
              </div>

              <div>
                <textarea
                  id="intake-step2-audience"
                  rows={3}
                  autoFocus
                  value={input.target_audience}
                  onChange={(e) => onChange('target_audience', e.target.value)}
                  placeholder="e.g. Urban households, apartment dwellers, and eco-conscious families"
                  className="w-full px-5 py-4 text-base sm:text-lg font-medium text-slate-900 bg-white rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none resize-none"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Suggestions:
                </span>
                <div className="flex flex-wrap gap-2">
                  {stepSuggestions[2].map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => onChange('target_audience', sug)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200/80 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                  What problem does it solve?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  What is the acute pain point or friction your customer currently experiences?
                </p>
              </div>

              <div>
                <textarea
                  id="intake-step3-problem"
                  rows={4}
                  autoFocus
                  value={input.problem_solved}
                  onChange={(e) => onChange('problem_solved', e.target.value)}
                  placeholder="e.g. People want to recycle but find manual sorting confusing and time-consuming, resulting in recyclable materials ending up in landfills."
                  className="w-full px-5 py-4 text-base sm:text-lg font-medium text-slate-900 bg-white rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none resize-none"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Suggestions:
                </span>
                <div className="flex flex-wrap gap-2">
                  {stepSuggestions[3].map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => onChange('problem_solved', sug)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200/80 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                  How will customers get it?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  Select or describe your distribution channel and business model.
                </p>
              </div>

              <div>
                <input
                  id="intake-step4-channel"
                  type="text"
                  autoFocus
                  value={input.monetization_model || ''}
                  onChange={(e) => {
                    onChange('monetization_model', e.target.value);
                    if (!input.differentiator) {
                      onChange('differentiator', e.target.value);
                    }
                  }}
                  placeholder="e.g. Direct-to-Consumer e-commerce & monthly subscription"
                  className="w-full px-5 py-4 text-base sm:text-lg font-medium text-slate-900 bg-white rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Common Channels:
                </span>
                <div className="flex flex-wrap gap-2">
                  {stepSuggestions[4].map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => {
                        onChange('monetization_model', sug);
                        onChange('differentiator', sug);
                      }}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200/80 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                  What&apos;s your expected price?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  What is the target price point or subscription fee per customer?
                </p>
              </div>

              <div>
                <input
                  id="intake-step5-price"
                  type="text"
                  autoFocus
                  value={input.price}
                  onChange={(e) => onChange('price', e.target.value)}
                  placeholder="e.g. ₹499 or ₹999 / month"
                  className="w-full px-5 py-4 text-lg sm:text-xl font-bold text-slate-900 bg-white rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Suggestions:
                </span>
                <div className="flex flex-wrap gap-2">
                  {stepSuggestions[5].map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => onChange('price', sug)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200/80 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Buttons Footer */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-200/70">
        <button
          id="intake-btn-back"
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-white text-sm font-bold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          id="intake-btn-continue"
          type="button"
          disabled={!isStepValid()}
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-sm sm:text-base shadow-md shadow-indigo-600/20 transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
        >
          <span>{currentStep === totalSteps ? 'Continue to Conversation →' : 'Continue →'}</span>
        </button>
      </div>
    </div>
  );
};

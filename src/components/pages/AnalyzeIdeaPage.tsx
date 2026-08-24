import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Tag,
  DollarSign,
  Users,
  Target,
  Shield,
  Layers
} from 'lucide-react';
import { ProductInput } from '../../types';
import { SAMPLE_IDEAS } from '../../data/sampleIdeas';

interface AnalyzeIdeaPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onSubmit: () => void;
  onSelectSample: (sample: any) => void;
  onBack: () => void;
}

export const AnalyzeIdeaPage: React.FC<AnalyzeIdeaPageProps> = ({
  input,
  onChange,
  onSubmit,
  onSelectSample,
  onBack
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const targetAudiences = [
    'College Students',
    'Remote Workers',
    'Small Business Owners',
    'Busy Parents',
    'Fitness Enthusiasts',
    'Developers & Engineers',
    'Freelancers & Creators',
    'Other'
  ];

  const categories = [
    'SaaS / Software',
    'Health & Wellness',
    'E-Commerce & CPG',
    'EdTech & Learning',
    'FinTech & Finance',
    'Consumer Hardware',
    'Sustainability & Eco',
    'Food & Beverage'
  ];

  const samplePricePoints = [
    '$9.99/mo',
    '$29/mo',
    '$79/mo',
    '$49 one-time',
    '$199 one-time',
    'Free + Premium'
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      onSubmit();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const handleSampleClick = (sample: any) => {
    onSelectSample(sample);
  };

  return (
    <div id="analyze-idea-wizard-container" className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header & Back */}
      <div className="flex items-center justify-between">
        <button
          id="btn-analyze-wizard-back"
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentStep === 1 ? 'Back to Home' : 'Previous Question'}</span>
        </button>

        <div className="text-xs font-bold text-slate-500">
          Question <span className="text-indigo-600 font-extrabold">{currentStep}</span> of {totalSteps}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <motion.div
          className="bg-indigo-600 h-full rounded-full"
          initial={{ width: `${((currentStep - 1) / totalSteps) * 100}%` }}
          animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        />
      </div>

      {/* Sample Ideas Quick Selector */}
      <div className="bg-[#FAF8F5] border border-amber-200/70 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-900 mb-2">
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>TRY A SAMPLE IDEA:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_IDEAS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              id={`sample-idea-btn-${sample.id}`}
              onClick={() => handleSampleClick(sample)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 text-xs font-semibold text-slate-700 hover:text-indigo-700 transition-all cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3 h-3 text-indigo-500" />
              <span>{sample.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wizard Card Container */}
      <motion.div
        key={`step-${currentStep}`}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        transition={{ duration: 0.25 }}
        className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6"
      >
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {currentStep === 1 && "What is your product or business idea?"}
            {currentStep === 2 && "What problem does it solve?"}
            {currentStep === 3 && "Who is your target customer?"}
            {currentStep === 4 && "What category does it belong to?"}
            {currentStep === 5 && "What price are you planning to charge?"}
            {currentStep === 6 && "What makes your idea different from existing solutions?"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {currentStep === 1 && "Give your product a clear name and a concise description of what it does."}
            {currentStep === 2 && "Describe the specific friction, frustration, or workflow gap your customers experience."}
            {currentStep === 3 && "Specify who will get the most value and ultimately purchase this product."}
            {currentStep === 4 && "Choose the market category that best fits your product's domain."}
            {currentStep === 5 && "Estimate your planned pricing model or retail price point."}
            {currentStep === 6 && "Explain your unique wedge, defensibility, or unfair competitive advantage."}
          </p>
        </div>

        {/* Question 1: Name & Brief Concept */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Product Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="wizard-input-product-name"
                type="text"
                autoFocus
                value={input.product_name}
                onChange={(e) => onChange('product_name', e.target.value)}
                placeholder="e.g. Smart Hydration Tumbler, AI Study Buddy, EcoMailer"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Quick Summary / Tagline
              </label>
              <input
                id="wizard-input-tagline"
                type="text"
                value={input.description}
                onChange={(e) => onChange('description', e.target.value)}
                placeholder="e.g. A vacuum-insulated bottle with hydration tracking sensors and LED reminders"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-slate-800"
              />
            </div>
          </div>
        )}

        {/* Question 2: Problem Solved */}
        {currentStep === 2 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              The Pain Point or Need <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="wizard-input-problem"
              autoFocus
              rows={4}
              value={input.problem_solved}
              onChange={(e) => onChange('problem_solved', e.target.value)}
              placeholder="e.g. Most people forget to drink enough water throughout busy workdays, leading to fatigue and poor health. Existing smart bottles are overpriced, leak frequently, or have clunky apps."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-slate-800 leading-relaxed resize-none"
            />
          </div>
        )}

        {/* Question 3: Target Customer */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Select or Type Your Target Audience
            </label>
            <div className="flex flex-wrap gap-2">
              {targetAudiences.map((aud) => {
                const isSelected = input.target_audience === aud;
                return (
                  <button
                    key={aud}
                    type="button"
                    onClick={() => onChange('target_audience', aud)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {aud}
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Custom Audience / Specific Details:
              </label>
              <input
                id="wizard-input-target-custom"
                type="text"
                value={input.target_audience}
                onChange={(e) => onChange('target_audience', e.target.value)}
                placeholder="e.g. Desk-bound remote professionals & athletes aged 22-45"
                className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-slate-800"
              />
            </div>
          </div>
        )}

        {/* Question 4: Category */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Select Product Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {categories.map((cat) => {
                const isSelected = input.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onChange('category', cat)}
                    className={`p-3 rounded-2xl text-xs font-bold text-center border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs ring-2 ring-indigo-300'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Question 5: Pricing */}
        {currentStep === 5 && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Planned Price Point
            </label>
            <div className="flex flex-wrap gap-2">
              {samplePricePoints.map((price) => (
                <button
                  key={price}
                  type="button"
                  onClick={() => onChange('price', price)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    input.price === price
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {price}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Custom Price / Pricing Strategy:
              </label>
              <input
                id="wizard-input-price-custom"
                type="text"
                autoFocus
                value={input.price}
                onChange={(e) => onChange('price', e.target.value)}
                placeholder="e.g. $49 retail or $29/mo subscription"
                className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-slate-800"
              />
            </div>
          </div>
        )}

        {/* Question 6: Differentiator / Moat */}
        {currentStep === 6 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Unique Advantage / Differentiator
            </label>
            <textarea
              id="wizard-input-differentiator"
              autoFocus
              rows={4}
              value={input.differentiator}
              onChange={(e) => onChange('differentiator', e.target.value)}
              placeholder="e.g. Built-in UV-C self-cleaning cap, 30-day battery life, and frictionless Apple Health / Google Fit sync without a mandatory paid subscription."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-slate-800 leading-relaxed resize-none"
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            id="wizard-prev-btn"
            type="button"
            onClick={handlePrev}
            className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
          >
            {currentStep === 1 ? 'Cancel' : '← Back'}
          </button>

          <button
            id="wizard-next-btn"
            type="button"
            onClick={handleNext}
            disabled={currentStep === 1 && !input.product_name.trim()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
          >
            <span>{currentStep === totalSteps ? 'Continue to Planning' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};


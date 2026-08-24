import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, MapPin, CreditCard, ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductInput } from '../../types';

interface MarketPricingPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const BUSINESS_MODELS = [
  { id: 'One-time Purchase', label: 'One-time Purchase', desc: 'Direct product sale or upfront lifetime license' },
  { id: 'Subscription', label: 'Subscription', desc: 'Monthly or annual recurring subscription (SaaS / membership)' },
  { id: 'Freemium', label: 'Freemium', desc: 'Free core tier with paid pro upgrades' },
  { id: 'Commission', label: 'Commission / Take-Rate', desc: 'Transaction fee or marketplace percentage' },
  { id: 'Not Decided', label: 'Not Decided', desc: 'Still exploring optimal revenue architecture' },
];

const LOCATION_OPTIONS = [
  'India (Pan-India)',
  'Tier 1 & Tier 2 Metros',
  'Global / Remote',
  'United States & North America',
  'Southeast Asia & APAC',
  'Europe',
];

const PRICE_PRESETS = ['₹299', '₹499', '₹999', '₹1,999', '₹4,999', 'Free / Ad-supported'];

export const MarketPricingPage: React.FC<MarketPricingPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const currentModel = input.monetization_model || 'One-time Purchase';
  const currentLocation = input.target_location || 'India (Pan-India)';

  return (
    <div id="market-pricing-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 6 of 8</span>
        <span>MARKET & PRICING</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[75%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Tell us about your market.
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          Define your pricing expectations, target geography, and business revenue model.
        </p>

        <div className="space-y-6 mb-8">
          {/* Expected Price */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Expected Price / Unit Cost
            </label>
            <div className="relative mb-2.5">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                ₹
              </span>
              <input
                id="market-price-input"
                type="text"
                value={input.price}
                onChange={(e) => onChange('price', e.target.value)}
                placeholder="e.g. ₹499 or ₹999/month"
                className="w-full pl-12 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
              />
            </div>

            {/* Quick Price Presets */}
            <div className="flex flex-wrap gap-2">
              {PRICE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChange('price', preset)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                    input.price === preset
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Target Location */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Location / Primary Market
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {LOCATION_OPTIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => onChange('target_location', loc)}
                  className={`p-2.5 text-left rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    currentLocation === loc
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 font-semibold ring-1 ring-indigo-500/30'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Business Model */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Business Model
            </label>
            <div className="space-y-2">
              {BUSINESS_MODELS.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => onChange('monetization_model', model.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    currentModel === model.id
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{model.label}</div>
                    <div className="text-xs text-slate-500">{model.desc}</div>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-3 ${
                      currentModel === model.id
                        ? 'border-indigo-600 bg-indigo-600'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {currentModel === model.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="market-pricing-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="market-pricing-continue-btn"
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

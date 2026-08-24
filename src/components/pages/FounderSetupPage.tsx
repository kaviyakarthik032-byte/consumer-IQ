import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Briefcase, Smartphone, Cloud, PlusCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductInput } from '../../types';

interface FounderSetupPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const BUILD_OPTIONS = [
  { id: 'Product', label: 'Product', desc: 'Physical goods, hardware, consumer electronics or D2C', icon: Package },
  { id: 'Service', label: 'Service', desc: 'Agency, marketplace, consulting or concierge service', icon: Briefcase },
  { id: 'Mobile App', label: 'Mobile App', desc: 'iOS or Android mobile application', icon: Smartphone },
  { id: 'SaaS', label: 'SaaS', desc: 'Web platform, B2B cloud software or digital subscription', icon: Cloud },
  { id: 'Other', label: 'Other', desc: 'Community, content, open-source or hybrid concept', icon: PlusCircle },
];

export const FounderSetupPage: React.FC<FounderSetupPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const currentSelection = input.build_type || 'Product';
  const [customType, setCustomType] = useState(
    BUILD_OPTIONS.some(o => o.id === currentSelection) ? '' : currentSelection
  );

  const handleSelect = (id: string) => {
    if (id === 'Other') {
      onChange('build_type', customType || 'Other');
    } else {
      onChange('build_type', id);
    }
  };

  const handleCustomChange = (val: string) => {
    setCustomType(val);
    onChange('build_type', val || 'Other');
  };

  return (
    <div id="founder-setup-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 1 of 8</span>
        <span>FOUNDER SETUP</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[12.5%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Let's understand what you're building.
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          What category best describes the product or service you are bringing to market?
        </p>

        {/* Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
          {BUILD_OPTIONS.map((opt) => {
            const isSelected =
              opt.id === 'Other'
                ? currentSelection === 'Other' || !BUILD_OPTIONS.some(o => o.id === currentSelection)
                : currentSelection === opt.id;

            return (
              <button
                key={opt.id}
                id={`build-type-${opt.id.toLowerCase().replace(/\s+/g, '-')}-btn`}
                type="button"
                onClick={() => handleSelect(opt.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <opt.icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900 mb-0.5">{opt.label}</div>
                  <div className="text-xs text-slate-500 leading-relaxed">{opt.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Type Input if 'Other' is selected */}
        {(currentSelection === 'Other' || !BUILD_OPTIONS.some(o => o.id === currentSelection)) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-8"
          >
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Specify your build model
            </label>
            <input
              id="founder-custom-build-type-input"
              type="text"
              value={customType}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="e.g. AI Workflow Agent, Hardware Kit, Micro-Community"
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="founder-setup-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="founder-setup-continue-btn"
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

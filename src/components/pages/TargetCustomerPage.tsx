import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Heart, Building2, Trees, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductInput } from '../../types';

interface TargetCustomerPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const AUDIENCE_OPTIONS = [
  { id: 'Students', label: 'Students', desc: 'College, university and high school learners', icon: GraduationCap },
  { id: 'Working Professionals', label: 'Working Professionals', desc: 'Tech workers, knowledge workers, creators and executives', icon: Briefcase },
  { id: 'Families', label: 'Families', desc: 'Parents, kids, seniors and household organizers', icon: Heart },
  { id: 'Businesses', label: 'Businesses', desc: 'B2B startups, SMBs, agencies and enterprise departments', icon: Building2 },
  { id: 'Rural Communities', label: 'Rural Communities', desc: 'Tier 3/4 towns, regional cooperatives and agriculture', icon: Trees },
  { id: 'Other', label: 'Other', desc: 'Specialized niche, hobbyist community or custom demographic', icon: Users },
];

export const TargetCustomerPage: React.FC<TargetCustomerPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const currentAudience = input.target_audience || 'Students';
  const [customAudience, setCustomAudience] = useState(
    AUDIENCE_OPTIONS.some(a => a.id === currentAudience) ? '' : currentAudience
  );

  const handleSelect = (id: string) => {
    if (id === 'Other') {
      onChange('target_audience', customAudience || 'Other');
    } else {
      onChange('target_audience', id);
    }
  };

  const handleCustomChange = (val: string) => {
    setCustomAudience(val);
    onChange('target_audience', val || 'Other');
  };

  const canContinue = input.target_audience.trim().length > 0;

  return (
    <div id="target-customer-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 4 of 8</span>
        <span>TARGET AUDIENCE</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-[50%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Who are you building this for?
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          Identify your primary early adopters and customer persona.
        </p>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
          {AUDIENCE_OPTIONS.map((opt) => {
            const isSelected =
              opt.id === 'Other'
                ? currentAudience === 'Other' || !AUDIENCE_OPTIONS.some(a => a.id === currentAudience)
                : currentAudience === opt.id;

            return (
              <button
                key={opt.id}
                id={`target-customer-${opt.id.toLowerCase().replace(/\s+/g, '-')}-btn`}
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

        {/* Custom Audience Input if Other */}
        {(currentAudience === 'Other' || !AUDIENCE_OPTIONS.some(a => a.id === currentAudience)) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-8"
          >
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Specify your target customer segment
            </label>
            <input
              id="custom-target-audience-input"
              type="text"
              value={customAudience}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="e.g. Marathon Runners, High-growth Shopify store owners, Dental clinics"
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="target-customer-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="target-customer-continue-btn"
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

import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, MessageSquare, ClipboardCheck, Layers, TrendingUp, ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductInput } from '../../types';

interface ValidationStatusPageProps {
  input: ProductInput;
  onChange: (field: keyof ProductInput, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const STAGES = [
  { id: 'Just an idea', label: 'Just an idea', desc: 'Initial concept with no external validation yet', icon: Lightbulb },
  { id: 'Talked to customers', label: 'Talked to customers', desc: 'Conducted 5+ qualitative discovery chats', icon: MessageSquare },
  { id: 'Conducted a survey', label: 'Conducted a survey', desc: 'Gathered structured survey responses or waitlist signups', icon: ClipboardCheck },
  { id: 'Have a prototype', label: 'Have a prototype', desc: 'Created an MVP, alpha build, Figma click-through or 3D sample', icon: Layers },
  { id: 'Already selling', label: 'Already selling', desc: 'Have paying customers, active pilots or revenue traction', icon: TrendingUp },
];

export const ValidationStatusPage: React.FC<ValidationStatusPageProps> = ({
  input,
  onChange,
  onNext,
  onBack
}) => {
  const currentStage = input.validation_stage || 'Just an idea';

  return (
    <div id="validation-status-page" className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">Step 8 of 8</span>
        <span>VALIDATION STATUS</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div className="bg-indigo-600 h-full rounded-full transition-all duration-300 w-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
          How far along are you?
        </h1>
        <p className="text-sm text-slate-600 mb-8">
          This helps the ConsumerIQ engine weight its recommendations to your exact execution stage.
        </p>

        {/* Stages List */}
        <div className="space-y-3 mb-8">
          {STAGES.map((stage) => {
            const isSelected = currentStage === stage.id;
            return (
              <button
                key={stage.id}
                id={`validation-stage-${stage.id.toLowerCase().replace(/\s+/g, '-')}-btn`}
                type="button"
                onClick={() => onChange('validation_stage', stage.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <stage.icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 mb-0.5">{stage.label}</div>
                    <div className="text-xs text-slate-500">{stage.desc}</div>
                  </div>
                </div>

                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ml-4 ${
                    isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="validation-status-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="validation-status-continue-btn"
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

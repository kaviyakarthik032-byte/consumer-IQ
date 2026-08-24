import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Lightbulb,
  Target,
  Rocket,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Compass,
  Briefcase,
  GraduationCap,
  TrendingUp,
  BarChart2,
  DollarSign,
  Users
} from 'lucide-react';
import { OnboardingAnswers, UserAccount } from '../../types';

interface OnboardingPageProps {
  user: UserAccount | null;
  onComplete: (answers: OnboardingAnswers) => void;
  onSkip: () => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ user, onComplete, onSkip }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [answers, setAnswers] = useState<OnboardingAnswers>({
    role: 'Founder',
    ideaStage: 'Just an idea',
    validationPriority: 'Demand',
    primaryGoal: 'Validate my idea'
  });

  const roles = [
    {
      id: 'Founder',
      title: 'Founder',
      description: 'Building an early-stage venture or new startup',
      icon: Rocket
    },
    {
      id: 'Student',
      title: 'Student',
      description: 'Exploring venture ideas or academic projects',
      icon: GraduationCap
    },
    {
      id: 'Entrepreneur',
      title: 'Entrepreneur',
      description: 'Launching business lines or scaling commerce',
      icon: Briefcase
    },
    {
      id: 'Product Manager',
      title: 'Product Manager',
      description: 'Validating new product features or offerings',
      icon: Compass
    }
  ];

  const stages = [
    { id: 'Just an idea', label: 'Just an idea', desc: 'Conceptual stage, exploring viability' },
    { id: 'Researching', label: 'Researching', desc: 'Gathering early insights & competitor info' },
    { id: 'Prototype', label: 'Prototype / MVP', desc: 'Have initial prototype or mockups built' },
    { id: 'Early product', label: 'Early product', desc: 'Beta testing with initial beta testers' },
    { id: 'Already launched', label: 'Already launched', desc: 'Live in market, validating expansion' }
  ];

  const validationFocuses = [
    { id: 'Demand', label: 'Market Demand', desc: 'Are real customers searching for this?', icon: TrendingUp },
    { id: 'Competition', label: 'Competition', desc: 'How crowded is the space & who dominates?', icon: BarChart2 },
    { id: 'Pricing', label: 'Pricing & Monetization', desc: 'Will buyers pay my proposed pricing model?', icon: DollarSign },
    { id: 'Target audience', label: 'Target Audience Fit', desc: 'Who is the ideal customer persona?', icon: Users }
  ];

  const goals = [
    { id: 'Validate my idea', label: 'Validate my idea', desc: 'Determine if this startup is worth pursuing' },
    { id: 'Improve my idea', label: 'Improve my idea', desc: 'Refine the value proposition & positioning' },
    { id: 'Understand my market', label: 'Understand my market', desc: 'Get objective TAM and search velocity metrics' },
    { id: 'Find my target customers', label: 'Find my target customers', desc: 'Pinpoint early-adopter buyer demographics' }
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div id="onboarding-page-container" className="min-h-[calc(100vh-140px)] flex flex-col justify-center py-10 px-4">
      <div className="max-w-xl w-full mx-auto">
        {/* Top Progress Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                id="onboarding-back-btn"
                onClick={handleBack}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
              Step {step} of {totalSteps}
            </span>
          </div>

          <button
            id="onboarding-skip-btn"
            onClick={onSkip}
            className="text-xs font-medium text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Skip to Dashboard →
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mb-8">
          <motion.div
            initial={false}
            animate={{ width: `${(step / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-linear-to-r from-indigo-600 to-violet-500 rounded-full"
          />
        </div>

        {/* Main Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8"
        >
          {/* STEP 1: ROLE */}
          {step === 1 && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  What best describes you{user?.name ? `, ${user.name}` : ''}?
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  ConsumerIQ tailors validation recommendations to your background.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {roles.map((item) => {
                  const Icon = item.icon;
                  const isSelected = answers.role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, role: item.id })}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="font-bold text-sm text-slate-900 mb-0.5">{item.title}</div>
                      <div className="text-[11px] text-slate-500 leading-snug">{item.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: STAGE */}
          {step === 2 && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  What stage is your idea in?
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  This sets the baseline for execution risk and demand depth.
                </p>
              </div>

              <div className="space-y-2.5 mb-8">
                {stages.map((item) => {
                  const isSelected = answers.ideaStage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, ideaStage: item.id })}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm text-slate-900">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: FOCUS */}
          {step === 3 && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  What do you want to validate most?
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  We'll surface deeper insights and signals for this core priority.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {validationFocuses.map((item) => {
                  const Icon = item.icon;
                  const isSelected = answers.validationPriority === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, validationPriority: item.id })}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="font-bold text-sm text-slate-900 mb-0.5">{item.label}</div>
                      <div className="text-[11px] text-slate-500 leading-snug">{item.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: GOAL */}
          {step === 4 && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  What is your main validation goal?
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  ConsumerIQ will align your final actionable roadmap to this goal.
                </p>
              </div>

              <div className="space-y-2.5 mb-8">
                {goals.map((item) => {
                  const isSelected = answers.primaryGoal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, primaryGoal: item.id })}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm text-slate-900">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            id={`onboarding-step-${step}-continue-btn`}
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
          >
            <span>{step === totalSteps ? 'Complete & Go to Dashboard' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

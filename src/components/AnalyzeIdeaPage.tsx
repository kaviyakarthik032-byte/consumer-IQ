import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RotateCcw,
  Lightbulb,
  AlertCircle,
  Check,
  CheckCircle2,
  Users,
  DollarSign,
  Search,
  Shield,
  Layers,
  GraduationCap,
  Briefcase,
  Home,
  Building,
  Trees,
  HelpCircle,
  Edit3,
  Compass,
  TrendingUp,
  Cpu,
  BarChart3
} from 'lucide-react';
import { ProductInput, SampleIdea } from '../types';
import { SAMPLE_IDEAS } from '../data/sampleIdeas';

interface AnalyzeIdeaPageProps {
  initialData?: ProductInput;
  onSubmit: (data: ProductInput) => void;
  onSelectSample: (sample: SampleIdea) => void;
}

export const AnalyzeIdeaPage: React.FC<AnalyzeIdeaPageProps> = ({
  initialData,
  onSubmit,
  onSelectSample
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  // Step-by-step state
  const [formData, setFormData] = useState<ProductInput>({
    product_name: initialData?.product_name || '',
    problem_solved: initialData?.problem_solved || '',
    target_audience: initialData?.target_audience || '',
    differentiator: initialData?.differentiator || '',
    monetization_model: initialData?.monetization_model || '',
    price: initialData?.price || '',
    pricing_strategy: initialData?.pricing_strategy || '',
    knows_competitors: initialData?.knows_competitors || '',
    competitor_names: initialData?.competitor_names || '',
    validation_stage: initialData?.validation_stage || '',
    category: initialData?.category || '',
    description: initialData?.description || ''
  });

  const [customAudience, setCustomAudience] = useState<string>('');
  const [customAudienceSelected, setCustomAudienceSelected] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Sync initialData
  useEffect(() => {
    if (initialData && initialData.product_name) {
      setFormData({
        product_name: initialData.product_name || '',
        problem_solved: initialData.problem_solved || '',
        target_audience: initialData.target_audience || '',
        differentiator: initialData.differentiator || '',
        monetization_model: initialData.monetization_model || '',
        price: initialData.price || '',
        pricing_strategy: initialData.pricing_strategy || '',
        knows_competitors: initialData.knows_competitors || '',
        competitor_names: initialData.competitor_names || '',
        validation_stage: initialData.validation_stage || '',
        category: initialData.category || '',
        description: initialData.description || ''
      });

      const standardAudiences = ['Students', 'Working Professionals', 'Families', 'Businesses', 'Rural Communities'];
      if (initialData.target_audience && !standardAudiences.includes(initialData.target_audience)) {
        setCustomAudience(initialData.target_audience);
        setCustomAudienceSelected(true);
      }
    }
  }, [initialData]);

  // Update field and clear error
  const updateField = (field: keyof ProductInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setValidationError(null);
  };

  // Step Validation logic
  const validateCurrentStep = (): boolean => {
    setValidationError(null);
    switch (currentStep) {
      case 1:
        if (!formData.product_name.trim()) {
          setValidationError('Please enter what product or service you plan to build.');
          return false;
        }
        return true;
      case 2:
        if (!formData.problem_solved?.trim()) {
          setValidationError('Please explain the problem your idea solves.');
          return false;
        }
        return true;
      case 3:
        if (!formData.target_audience.trim()) {
          setValidationError('Please select or specify your primary target customer.');
          return false;
        }
        return true;
      case 4:
        if (!formData.differentiator?.trim()) {
          setValidationError('Please describe what makes your idea unique or different.');
          return false;
        }
        return true;
      case 5:
        if (!formData.monetization_model?.trim()) {
          setValidationError('Please select how you plan to make money.');
          return false;
        }
        return true;
      case 6:
        if (!formData.price?.trim()) {
          setValidationError('Please enter a target price (in INR).');
          return false;
        }
        return true;
      case 7:
        if (!formData.knows_competitors) {
          setValidationError('Please choose whether you know existing competitors.');
          return false;
        }
        if (formData.knows_competitors === 'yes' && !formData.competitor_names?.trim()) {
          setValidationError('Please list at least one competitor name or switch to "No".');
          return false;
        }
        return true;
      case 8:
        if (!formData.validation_stage?.trim()) {
          setValidationError('Please select your current idea validation stage.');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < 9) {
        setDirection('forward');
        setCurrentStep((prev) => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection('backward');
      setValidationError(null);
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const jumpToStep = (stepNumber: number) => {
    setDirection(stepNumber > currentStep ? 'forward' : 'backward');
    setValidationError(null);
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = () => {
    // Compile comprehensive description from step responses
    const compiledDescription = [
      formData.problem_solved ? `Problem: ${formData.problem_solved}` : '',
      formData.differentiator ? `Differentiation: ${formData.differentiator}` : '',
      formData.monetization_model ? `Business Model: ${formData.monetization_model}` : '',
      formData.validation_stage ? `Stage: ${formData.validation_stage}` : ''
    ]
      .filter(Boolean)
      .join(' | ');

    // Normalize price format with INR
    let formattedPrice = formData.price.trim();
    if (!formattedPrice.startsWith('₹') && !formattedPrice.startsWith('Rs') && !formattedPrice.startsWith('$')) {
      formattedPrice = `₹${formattedPrice}`;
    }

    const payload: ProductInput = {
      ...formData,
      price: formattedPrice,
      category: formData.category || 'Technology & Innovation',
      description: formData.description || compiledDescription || `${formData.product_name} targeting ${formData.target_audience}`
    };

    onSubmit(payload);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && currentStep !== 2 && currentStep !== 4) {
      e.preventDefault();
      if (currentStep === 9) {
        handleFinalSubmit();
      } else {
        handleNext();
      }
    }
  };

  const handleResetAll = () => {
    setFormData({
      product_name: '',
      problem_solved: '',
      target_audience: '',
      differentiator: '',
      monetization_model: '',
      price: '',
      pricing_strategy: '',
      knows_competitors: '',
      competitor_names: '',
      validation_stage: '',
      category: '',
      description: ''
    });
    setCustomAudience('');
    setCustomAudienceSelected(false);
    setValidationError(null);
    setDirection('backward');
    setCurrentStep(1);
  };

  const handleSelectSampleIdea = (sample: SampleIdea) => {
    setFormData({
      product_name: sample.name,
      problem_solved: sample.problem_solved || sample.description,
      target_audience: sample.target_audience,
      differentiator: sample.differentiator || sample.tagline,
      monetization_model: sample.monetization_model || 'One-time purchase',
      price: sample.price,
      pricing_strategy: sample.pricing_strategy || 'Customer affordability',
      knows_competitors: sample.knows_competitors || 'yes',
      competitor_names: sample.competitor_names || 'Direct Market Rivals',
      validation_stage: sample.validation_stage || 'Have a prototype',
      category: sample.category,
      description: sample.description
    });
    setCustomAudience('');
    setCustomAudienceSelected(false);
    setValidationError(null);
    onSelectSample(sample);
  };

  // Target Customer Options
  const AUDIENCE_OPTIONS = [
    { label: 'Students', desc: 'High school, undergrad, & grad learners', icon: GraduationCap },
    { label: 'Working Professionals', desc: 'Remote workers, creators, & managers', icon: Briefcase },
    { label: 'Families', desc: 'Parents, kids, & household decision makers', icon: Home },
    { label: 'Businesses', desc: 'B2B SMBs, startups, & enterprises', icon: Building },
    { label: 'Rural Communities', desc: 'Tier-2/3 towns, agriculture, & grassroots', icon: Trees },
    { label: 'Other', desc: 'Specify a custom target demographic', icon: Users }
  ];

  // Monetization Options
  const MONETIZATION_OPTIONS = [
    { label: 'One-time purchase', desc: 'Standard retail, hardware, or single-sale software', badge: 'Transactional' },
    { label: 'Subscription', desc: 'Recurring monthly or annual recurring SaaS / membership', badge: 'Recurring MRR' },
    { label: 'Freemium', desc: 'Free baseline usage with paid premium feature upgrades', badge: 'High Acquisition' },
    { label: 'Commission', desc: 'Marketplace take-rate or percentage per transaction', badge: 'Volume Driven' },
    { label: 'Not decided yet', desc: 'Exploring unit economics and pricing flexibility', badge: 'Flexible' }
  ];

  // Pricing Strategy Options
  const PRICING_STRATEGY_OPTIONS = [
    { label: 'Competitor pricing', desc: 'Benchmarked against prevailing market alternatives' },
    { label: 'Customer affordability', desc: 'Optimized for target buyer willingness to pay' },
    { label: 'Production cost', desc: 'Cost-plus margin pricing model' },
    { label: 'Not sure yet', desc: 'Testing demand elasticity and pricing tiers' }
  ];

  // Validation Stage Options
  const VALIDATION_STAGE_OPTIONS = [
    { label: 'Just an idea', desc: 'Fresh hypothesis, zero external feedback yet', stepNum: '01' },
    { label: 'Talked to a few customers', desc: 'Informal discovery interviews with 5–10 people', stepNum: '02' },
    { label: 'Conducted a survey', desc: 'Quantitative polling and structured audience feedback', stepNum: '03' },
    { label: 'Have a prototype', desc: 'Working MVP, Figma mockups, or hardware sample', stepNum: '04' },
    { label: 'Already selling', desc: 'Live early revenue, pilot customers, or pre-orders', stepNum: '05' }
  ];

  const progressPercentage = Math.round((currentStep / 8) * 100);

  // Motion variants
  const slideVariants = {
    initial: (dir: string) => ({
      opacity: 0,
      x: dir === 'forward' ? 24 : -24,
      scale: 0.98
    }),
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.28, ease: 'easeOut' }
    },
    exit: (dir: string) => ({
      opacity: 0,
      x: dir === 'forward' ? -24 : 24,
      scale: 0.98,
      transition: { duration: 0.2, ease: 'easeIn' }
    })
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Onboarding Header & Progress Tracker */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600 text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-violet-700">
                AI Validation Assistant
              </span>
              <h2 className="text-sm font-semibold text-slate-800">
                {currentStep <= 8 ? `Step ${currentStep} of 8: Startup Intake` : 'Confirmation & Review'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {currentStep > 1 && (
              <button
                type="button"
                id="btn-onboarding-reset"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Start Over</span>
              </button>
            )}
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-extrabold text-violet-700 border border-violet-100">
              {currentStep <= 8 ? `${progressPercentage}% Complete` : '100% Ready'}
            </span>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-600 to-blue-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, (currentStep / 8) * 100)}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Quick Sample Selector Drawer (Only on steps 1-3) */}
      {currentStep <= 3 && (
        <div className="mb-6 rounded-2xl border border-violet-100 bg-violet-50/60 p-3.5 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-violet-600 flex-shrink-0" />
              <span className="text-xs font-bold text-violet-950">
                Need inspiration? Load a pre-validated sample:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {SAMPLE_IDEAS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  id={`btn-sample-${sample.id}`}
                  onClick={() => handleSelectSampleIdea(sample)}
                  className="rounded-lg border border-violet-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 shadow-2xs hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all active:scale-95"
                >
                  {sample.name} ({sample.price})
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Single-Question Interactive Container */}
      <div className="relative rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <AnimatePresence mode="wait" custom={direction}>
          {/* ================= STEP 1 ================= */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 1 • Product Definition
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  What product or service are you planning to build?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Give your concept a clear, memorable working name or working title.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="step-product-name" className="block text-xs font-bold uppercase text-slate-700">
                  Product / Service Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="step-product-name"
                  autoFocus
                  value={formData.product_name}
                  onChange={(e) => updateField('product_name', e.target.value)}
                  placeholder="e.g., Smart Water Bottle, AI Study Planner, Compostable Mailers"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50/50 px-4 py-3.5 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100 transition-all"
                />
              </div>

              {/* Suggestions chips */}
              <div className="pt-2">
                <span className="text-xs font-medium text-slate-500">Popular suggestions:</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    'AI Video Repurposing Tool',
                    'Smart Electric Toothbrush',
                    'B2B Vendor Payment Tracker',
                    'Personalized Meal Kit for Diabetics'
                  ].map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      onClick={() => updateField('product_name', idea)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-900 transition-colors"
                    >
                      + {idea}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= STEP 2 ================= */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 2 • Problem Statement
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  What problem does your idea solve?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Describe the primary user frustration, daily bottleneck, or unresolved struggle your customers face.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="step-problem-solved" className="block text-xs font-bold uppercase text-slate-700">
                  Problem & Pain Point Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="step-problem-solved"
                  autoFocus
                  rows={5}
                  value={formData.problem_solved}
                  onChange={(e) => updateField('problem_solved', e.target.value)}
                  placeholder="e.g., Working professionals forget to stay hydrated during long work hours, leading to midday fatigue, headaches, and low energy levels."
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50/50 p-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100 transition-all resize-y"
                />
              </div>

              <div className="rounded-xl bg-violet-50/70 p-3.5 border border-violet-100 text-xs text-violet-900 flex items-start gap-2">
                <Lightbulb className="h-4 w-4 text-violet-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Tip:</strong> Great problem statements focus on <em>who</em> experiences the pain, <em>when</em> it occurs, and <em>why</em> existing solutions fall short.
                </span>
              </div>
            </motion.div>
          )}

          {/* ================= STEP 3 ================= */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 3 • Target Audience
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Who is your target customer?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Select your primary buyer persona or enter a custom niche segment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AUDIENCE_OPTIONS.map((opt) => {
                  const isSelected =
                    opt.label === 'Other'
                      ? customAudienceSelected
                      : formData.target_audience === opt.label && !customAudienceSelected;
                  const Icon = opt.icon;

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      id={`opt-audience-${opt.label.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        if (opt.label === 'Other') {
                          setCustomAudienceSelected(true);
                          updateField('target_audience', customAudience || '');
                        } else {
                          setCustomAudienceSelected(false);
                          updateField('target_audience', opt.label);
                        }
                      }}
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-violet-600 bg-violet-50/80 ring-2 ring-violet-500/20 shadow-xs'
                          : 'border-slate-200 bg-slate-50/40 hover:border-violet-300 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl flex-shrink-0 ${
                          isSelected ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900">{opt.label}</span>
                          {isSelected && <CheckCircle2 className="h-4 w-4 text-violet-600" />}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Audience Input if 'Other' selected */}
              {customAudienceSelected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="pt-2 space-y-1.5"
                >
                  <label htmlFor="input-custom-audience" className="block text-xs font-bold uppercase text-slate-700">
                    Specify Your Custom Target Audience <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="input-custom-audience"
                    autoFocus
                    value={customAudience}
                    onChange={(e) => {
                      setCustomAudience(e.target.value);
                      updateField('target_audience', e.target.value);
                    }}
                    placeholder="e.g., Solo Gym Owners, Real Estate Brokers, Senior Citizens"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-100"
                  />
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ================= STEP 4 ================= */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 4 • Core Differentiation
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  What makes your idea different?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Highlight your unique value proposition, technology edge, or 10x better execution angle.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="step-differentiator" className="block text-xs font-bold uppercase text-slate-700">
                  Unique Differentiator & Unfair Advantage <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="step-differentiator"
                  autoFocus
                  rows={5}
                  value={formData.differentiator}
                  onChange={(e) => updateField('differentiator', e.target.value)}
                  placeholder="e.g., Unlike standard bottles, our bottle integrates an affordable LED ring and companion mobile widget that adjusts water reminders based on daily weather and activity levels."
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50/50 p-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100 transition-all resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-slate-600">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-center">
                  <span className="font-bold text-violet-700">⚡ 10x Faster / Easier</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Saves hours of friction</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-center">
                  <span className="font-bold text-violet-700">💰 50% Lower Cost</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Disruptive pricing point</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-center">
                  <span className="font-bold text-violet-700">🎯 Hyper-Specialized</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Built solely for one niche</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= STEP 5 ================= */}
          {currentStep === 5 && (
            <motion.div
              key="step-5"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 5 • Monetization Architecture
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  How do you plan to make money?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Choose your primary revenue stream and business model.
                </p>
              </div>

              <div className="space-y-3">
                {MONETIZATION_OPTIONS.map((item) => {
                  const isSelected = formData.monetization_model === item.label;

                  return (
                    <button
                      key={item.label}
                      type="button"
                      id={`opt-monetization-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => updateField('monetization_model', item.label)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-violet-600 bg-violet-50/90 ring-2 ring-violet-500/20 shadow-xs'
                          : 'border-slate-200 bg-slate-50/40 hover:border-violet-300 hover:bg-white'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{item.label}</span>
                          <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                          isSelected ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ================= STEP 6 ================= */}
          {currentStep === 6 && (
            <motion.div
              key="step-6"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 6 • Pricing Strategy
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  What price are you considering?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Enter your expected retail or subscription price in INR (₹).
                </p>
              </div>

              {/* Price input in INR */}
              <div className="space-y-2">
                <label htmlFor="step-price-input" className="block text-xs font-bold uppercase text-slate-700">
                  Target Price in INR (₹) <span className="text-rose-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 font-bold text-slate-500 text-lg">
                    ₹
                  </div>
                  <input
                    type="text"
                    id="step-price-input"
                    autoFocus
                    value={formData.price.replace(/^₹\s*/, '')}
                    onChange={(e) => updateField('price', `₹${e.target.value.replace(/^₹\s*/, '')}`)}
                    placeholder="e.g. 499 (or ₹299/mo)"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/50 pl-10 pr-4 py-3.5 text-lg font-bold text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100 transition-all"
                  />
                </div>
                {/* Fast pricing presets */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] text-slate-500">Quick presets:</span>
                  {['₹299', '₹499', '₹999', '₹1,499', '₹2,999', '₹9,999'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => updateField('price', preset)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-900 transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 on Step 6: How did you decide this price? */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <label className="block text-xs font-bold uppercase text-slate-700">
                  How did you decide this price?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PRICING_STRATEGY_OPTIONS.map((item) => {
                    const isSelected = formData.pricing_strategy === item.label;

                    return (
                      <button
                        key={item.label}
                        type="button"
                        id={`opt-pricing-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => updateField('pricing_strategy', item.label)}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                          isSelected
                            ? 'border-violet-600 bg-violet-50/80 ring-1 ring-violet-500/20 font-bold text-slate-900'
                            : 'border-slate-200 bg-slate-50/40 hover:border-violet-200 text-slate-700'
                        }`}
                      >
                        <div
                          className={`flex h-4 w-4 rounded-full border mt-0.5 flex-shrink-0 items-center justify-center ${
                            isSelected ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <Check className="h-2.5 w-2.5" />}
                        </div>
                        <div>
                          <span className="text-xs font-bold block">{item.label}</span>
                          <span className="text-[11px] text-slate-500 block">{item.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= STEP 7 ================= */}
          {currentStep === 7 && (
            <motion.div
              key="step-7"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 7 • Competitive Landscape
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Do you already know any competitors?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Tell us who is already in this space or let ConsumerIQ discover them for you.
                </p>
              </div>

              {/* Yes / No Choices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  id="opt-competitors-yes"
                  onClick={() => updateField('knows_competitors', 'yes')}
                  className={`flex flex-col rounded-2xl border p-5 text-left transition-all ${
                    formData.knows_competitors === 'yes'
                      ? 'border-violet-600 bg-violet-50/90 ring-2 ring-violet-500/20 shadow-xs'
                      : 'border-slate-200 bg-slate-50/40 hover:border-violet-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-slate-900">Yes, I know competitors</span>
                    {formData.knows_competitors === 'yes' && <CheckCircle2 className="h-5 w-5 text-violet-600" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    I have identified 1 or more specific brands, products, or legacy alternatives.
                  </p>
                </button>

                <button
                  type="button"
                  id="opt-competitors-no"
                  onClick={() => {
                    updateField('knows_competitors', 'no');
                    updateField('competitor_names', '');
                  }}
                  className={`flex flex-col rounded-2xl border p-5 text-left transition-all ${
                    formData.knows_competitors === 'no'
                      ? 'border-violet-600 bg-violet-50/90 ring-2 ring-violet-500/20 shadow-xs'
                      : 'border-slate-200 bg-slate-50/40 hover:border-violet-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-slate-900">No, I'm not sure</span>
                    {formData.knows_competitors === 'no' && <CheckCircle2 className="h-5 w-5 text-violet-600" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    ConsumerIQ should discover competitors automatically during analysis.
                  </p>
                </button>
              </div>

              {/* If Yes: Competitor text input */}
              {formData.knows_competitors === 'yes' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="pt-2 space-y-2"
                >
                  <label htmlFor="step-competitor-names" className="block text-xs font-bold uppercase text-slate-700">
                    Competitor Names <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="step-competitor-names"
                    autoFocus
                    value={formData.competitor_names}
                    onChange={(e) => updateField('competitor_names', e.target.value)}
                    placeholder="e.g., Larq, HidrateSpark, Milton, Tupperware"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-100"
                  />
                  <p className="text-[11px] text-slate-500">
                    Separate multiple competitor names with commas.
                  </p>
                </motion.div>
              )}

              {/* If No: Note */}
              {formData.knows_competitors === 'no' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="rounded-2xl bg-blue-50/70 p-4 border border-blue-100 text-xs text-blue-900 flex items-start gap-2.5"
                >
                  <Search className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-blue-950">Autonomous Competitor Discovery Enabled:</strong>
                    <p className="mt-0.5 text-blue-800">
                      ConsumerIQ will discover market competitors through autonomous market research during validation.
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ================= STEP 8 ================= */}
          {currentStep === 8 && (
            <motion.div
              key="step-8"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onKeyDown={handleKeyDown}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 8 • Current Traction
                </span>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  How much have you validated your idea so far?
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Select the stage that best matches where you are right now.
                </p>
              </div>

              <div className="space-y-3">
                {VALIDATION_STAGE_OPTIONS.map((item) => {
                  const isSelected = formData.validation_stage === item.label;

                  return (
                    <button
                      key={item.label}
                      type="button"
                      id={`opt-stage-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => updateField('validation_stage', item.label)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-violet-600 bg-violet-50/90 ring-2 ring-violet-500/20 shadow-xs'
                          : 'border-slate-200 bg-slate-50/40 hover:border-violet-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                            isSelected ? 'bg-violet-600 text-white' : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {item.stepNum}
                        </span>
                        <div>
                          <span className="text-sm font-bold text-slate-900">{item.label}</span>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                      {isSelected && <CheckCircle2 className="h-5 w-5 text-violet-600 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ================= STEP 9: CONFIRMATION ================= */}
          {currentStep === 9 && (
            <motion.div
              key="step-9"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-6"
            >
              {/* Header */}
              <div className="text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-100">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Ready for Execution</span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Your idea is ready for validation.
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Review your startup parameters below before initiating autonomous multi-pillar evaluation.
                </p>
              </div>

              {/* Answers Summary Grid */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 divide-y divide-slate-200/80">
                {/* 1. Product Name */}
                <div className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Product Name
                    </span>
                    <p className="text-base font-extrabold text-slate-900">{formData.product_name}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-800"
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                </div>

                {/* 2. Problem Solved */}
                <div className="py-3 flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Problem Solved
                    </span>
                    <p className="text-xs font-medium text-slate-700 leading-relaxed mt-0.5">
                      {formData.problem_solved}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(2)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-800"
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                </div>

                {/* 3. Target Customer & Differentiation */}
                <div className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Target Customer
                      </span>
                      <p className="text-xs font-bold text-slate-900 mt-0.5">{formData.target_audience}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(3)}
                      className="text-xs font-semibold text-violet-600 hover:text-violet-800"
                    >
                      Edit
                    </button>
                  </div>

                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Differentiator
                      </span>
                      <p className="text-xs font-medium text-slate-700 mt-0.5 line-clamp-2">
                        {formData.differentiator}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(4)}
                      className="text-xs font-semibold text-violet-600 hover:text-violet-800"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                {/* 4. Monetization, Price, Competitors, Stage */}
                <div className="py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Business Model</span>
                    <span className="font-bold text-slate-900">{formData.monetization_model || 'Standard'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Target Price</span>
                    <span className="font-extrabold text-violet-700">{formData.price}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Competitors</span>
                    <span className="font-bold text-slate-900">
                      {formData.knows_competitors === 'yes' ? formData.competitor_names : 'Market Discovery'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Validation Stage</span>
                    <span className="font-bold text-slate-900">{formData.validation_stage}</span>
                  </div>
                </div>
              </div>

              {/* Evaluation Pillars Preview */}
              <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet-900">
                  ConsumerIQ will evaluate:
                </h4>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-slate-700">
                  <div className="flex items-center gap-2 font-semibold">
                    <TrendingUp className="h-4 w-4 text-violet-600 flex-shrink-0" />
                    <span>Market Demand</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <Users className="h-4 w-4 text-violet-600 flex-shrink-0" />
                    <span>Customer Desirability</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <Shield className="h-4 w-4 text-violet-600 flex-shrink-0" />
                    <span>Competitive Landscape</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <Compass className="h-4 w-4 text-violet-600 flex-shrink-0" />
                    <span>Market Trend</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <DollarSign className="h-4 w-4 text-violet-600 flex-shrink-0" />
                    <span>Business Viability</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <Cpu className="h-4 w-4 text-violet-600 flex-shrink-0" />
                    <span>Execution Feasibility</span>
                  </div>
                </div>
              </div>

              {/* Prominent CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  id="btn-step-back-review"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Edit</span>
                </button>

                <button
                  type="button"
                  id="btn-analyze-my-idea-final"
                  onClick={handleFinalSubmit}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>Analyze My Idea →</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Validation Error Message Alert */}
        {validationError && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700"
          >
            <AlertCircle className="h-4 w-4 text-rose-600 flex-shrink-0" />
            <span>{validationError}</span>
          </motion.div>
        )}

        {/* Navigation Controls for Steps 1 through 8 */}
        {currentStep <= 8 && (
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
            <div>
              {currentStep > 1 ? (
                <button
                  type="button"
                  id="btn-onboarding-back"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-xs text-slate-400">Step 1 of 8</span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block text-[11px] text-slate-400">
                Press <strong>Enter ↵</strong> to continue
              </span>

              <button
                type="button"
                id="btn-onboarding-next"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-violet-200 hover:bg-violet-700 hover:shadow-violet-300 active:scale-95 transition-all"
              >
                <span>{currentStep === 8 ? 'Review Summary →' : 'Continue →'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

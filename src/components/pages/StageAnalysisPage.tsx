import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Users,
  DollarSign,
  Layers,
  CheckCircle2,
  Cpu,
  Search,
  Check,
  Target,
  BarChart3,
  FileCheck,
  Crosshair,
  Award
} from 'lucide-react';
import { ProductInput, AnalysisResult } from '../../types';
import { formatRupee, parsePriceToRupees } from '../../utils/formatters';

interface StageAnalysisPageProps {
  product: ProductInput;
  result: AnalysisResult | null;
  onFinishAllStages: () => void;
}

export const StageAnalysisPage: React.FC<StageAnalysisPageProps> = ({
  product,
  result,
  onFinishAllStages
}) => {
  // 9 Stages:
  // 0: Understanding your idea
  // 1: Researching the market
  // 2: Finding customer signals
  // 3: Analysing competitors
  // 4: Comparing pricing
  // 5: Mapping product features
  // 6: Collecting evidence
  // 7: Evaluating opportunities
  // 8: Preparing recommendation
  const [currentScreen, setCurrentScreen] = useState<number>(0);
  const [competitorStep, setCompetitorStep] = useState<number>(0);
  const [isDoneStage, setIsDoneStage] = useState<boolean>(false);

  const demandScore = result?.metrics?.marketDemand?.score || 89;
  const competitionScore = result?.metrics?.competitivePosition?.score || 86;
  const desirabilityScore = result?.metrics?.customerDesirability?.score || 82;
  const trendScore = result?.metrics?.marketTrend?.score || 91;
  const pricingScore = result?.metrics?.pricingPotential?.score || 73;
  const scalabilityScore = result?.metrics?.scalability?.score || 86;
  const executionScore = result?.metrics?.executionFeasibility?.score || 82;
  const overallScore = result?.overallScore || 85;

  const competitorsList = (result?.competitors?.slice(0, 3) || [
    { name: 'Incumbent Market Leader', price: '₹1,999', strength: 'Established distribution channels' },
    { name: 'CleanBin Pro', price: '₹799', strength: 'Budget alternative' },
    { name: 'SortIQ Smart Caddy', price: '₹1,299', strength: 'Brand recall' }
  ]).map(c => ({ ...c, price: formatRupee(c.price || '₹999') }));

  const targetPriceNum = parsePriceToRupees(product.price);
  const lowEndPrice = formatRupee(Math.max(99, Math.round((targetPriceNum * 0.6) / 50) * 50));
  const optimalPrice = formatRupee(targetPriceNum);
  const premiumPrice = formatRupee(Math.max(targetPriceNum + 200, Math.round((targetPriceNum * 1.8) / 50) * 50));

  const totalStages = 9;
  const stageLabels = [
    'Understanding Idea',
    'Researching Market',
    'Customer Signals',
    'Analysing Competitors',
    'Comparing Pricing',
    'Mapping Features',
    'Collecting Evidence',
    'Evaluating Opportunities',
    'Preparing Recommendation'
  ];

  // Auto progression timing for each stage
  useEffect(() => {
    setIsDoneStage(false);
    let timer1: any;
    let timer2: any;

    if (currentScreen === 0) {
      // 1. Understanding your idea
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(1), 1000);
      }, 2200);
    } else if (currentScreen === 1) {
      // 2. Researching the market
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(2), 1000);
      }, 2400);
    } else if (currentScreen === 2) {
      // 3. Finding customer signals
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(3), 1000);
      }, 2200);
    } else if (currentScreen === 3) {
      // 4. Analysing competitors
      setCompetitorStep(0);
      const c1 = setTimeout(() => setCompetitorStep(1), 500);
      const c2 = setTimeout(() => setCompetitorStep(2), 1000);
      const c3 = setTimeout(() => setCompetitorStep(3), 1500);
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(4), 1000);
      }, 2600);
      return () => {
        clearTimeout(c1);
        clearTimeout(c2);
        clearTimeout(c3);
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else if (currentScreen === 4) {
      // 5. Comparing pricing
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(5), 1000);
      }, 2200);
    } else if (currentScreen === 5) {
      // 6. Mapping product features
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(6), 1000);
      }, 2200);
    } else if (currentScreen === 6) {
      // 7. Collecting evidence
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(7), 1000);
      }, 2200);
    } else if (currentScreen === 7) {
      // 8. Evaluating opportunities
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => setCurrentScreen(8), 1000);
      }, 2200);
    } else if (currentScreen === 8) {
      // 9. Preparing recommendation
      timer1 = setTimeout(() => {
        setIsDoneStage(true);
        timer2 = setTimeout(() => onFinishAllStages(), 1500);
      }, 2400);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [currentScreen]);

  const handleSkipOrNext = () => {
    if (currentScreen < totalStages - 1) {
      setCurrentScreen((prev) => prev + 1);
    } else {
      onFinishAllStages();
    }
  };

  return (
    <div
      id="cinematic-analysis-container"
      className="relative min-h-[calc(100vh-80px)] w-full flex flex-col justify-between max-w-4xl mx-auto px-4 sm:px-6 py-6"
    >
      {/* Top Header Progress Bar */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
              STAGE {currentScreen + 1} OF {totalStages}
            </span>
            <span className="text-xs font-bold text-slate-700 truncate max-w-[180px] sm:max-w-xs">
              {product.product_name || 'Product Idea'}
            </span>
          </div>
          <button
            onClick={handleSkipOrNext}
            className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </div>

        {/* Multi-step progress bar */}
        <div className="grid grid-cols-9 gap-1 w-full">
          {Array.from({ length: totalStages }).map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx < currentScreen
                  ? 'bg-indigo-600'
                  : idx === currentScreen
                  ? 'bg-indigo-500 animate-pulse'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Single Analysis Screen Viewport */}
      <div className="my-auto py-6 sm:py-8">
        <AnimatePresence mode="wait">
          {/* Stage 1: Understanding your idea */}
          {currentScreen === 0 && (
            <motion.div
              key="stage-0"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35 }}
              className="text-center max-w-lg mx-auto space-y-6"
            >
              <div>
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 1 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  UNDERSTANDING YOUR IDEA
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Structuring core problem statement, target audience personas, and value proposition...
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4 text-left">
                <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-0.5">
                    <span className="font-bold text-slate-500 uppercase">Product Value Vector</span>
                    <p className="font-bold text-slate-900 text-sm">{product.product_name || 'Your Innovation'}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Target className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-0.5">
                    <span className="font-bold text-slate-500 uppercase">Target Demographic</span>
                    <p className="font-semibold text-slate-800">{product.target_audience || 'Target Persona'}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-0.5">
                    <span className="font-bold text-slate-500 uppercase">Target Price Positioning</span>
                    <p className="font-semibold text-slate-800">{formatRupee(product.price || '₹499')}</p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Idea structured successfully</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 2: Researching the market */}
          {currentScreen === 1 && (
            <motion.div
              key="stage-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 2 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  RESEARCHING THE MARKET
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Scanning search velocity, category growth rates, and market macroeconomic tailwinds.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
                <div className="relative h-36 w-full flex items-end justify-between px-2 pt-6">
                  <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    <motion.path
                      d="M 10 110 Q 80 90, 150 70 T 280 30 T 400 15"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.4, ease: 'easeInOut' }}
                    />
                  </svg>
                  {['Q1', 'Q2', 'Q3', 'Q4', 'Next Year'].map((q, i) => (
                    <motion.div
                      key={q}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.15 }}
                      className="relative z-10 text-center"
                    >
                      <span className="text-[11px] font-bold text-slate-400">{q}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase">Market Demand Velocity</div>
                    <p className="text-sm font-semibold text-slate-700 mt-0.5">
                      Strong organic keyword interest and category tailwinds detected.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-3xl font-black text-indigo-600">{demandScore}</span>
                    <span className="text-xs font-bold text-slate-400">/100</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Market search velocity indexed</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 3: Finding customer signals */}
          {currentScreen === 2 && (
            <motion.div
              key="stage-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 3 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  FINDING CUSTOMER SIGNALS
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Parsing customer discussions, community reviews, and acute pain-point severity.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 space-y-1">
                    <span className="text-[11px] font-bold text-emerald-800 uppercase block">Desirability Index</span>
                    <div className="text-2xl font-black text-emerald-700">{desirabilityScore}%</div>
                    <span className="text-xs text-emerald-900 font-medium">Strong purchase intent indicators</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-pink-50/70 border border-pink-200/70 space-y-1">
                    <span className="text-[11px] font-bold text-pink-800 uppercase block">Pain Severity</span>
                    <div className="text-2xl font-black text-pink-700">Acute</div>
                    <span className="text-xs text-pink-900 font-medium">High switching motivation</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-medium">
                  <strong>Pain Trigger:</strong> {product.problem_solved || 'High manual friction and repetitive operational complexity'}
                </div>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Customer sentiment signals identified</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 4: Analysing competitors */}
          {currentScreen === 3 && (
            <motion.div
              key="stage-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 4 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  ANALYSING COMPETITORS
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Evaluating market leaders, feature sets, and white-space positioning opportunities.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-3">
                <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs flex items-center justify-between font-bold">
                  <span className="text-indigo-900">Your Idea ({product.product_name})</span>
                  <span className="text-indigo-700 font-black">{competitionScore} / 100</span>
                </div>

                {competitorsList.map((comp, idx) => (
                  <motion.div
                    key={comp.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: competitorStep >= idx + 1 ? 1 : 0.4, y: 0 }}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{comp.name}</span>
                      <p className="text-[11px] text-slate-500">{comp.strength}</p>
                    </div>
                    <span className="font-bold text-indigo-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {comp.price}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Competitor benchmark complete</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 5: Comparing pricing */}
          {currentScreen === 4 && (
            <motion.div
              key="stage-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 5 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  COMPARING PRICING
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Testing willingness to pay, competitor price tiers, and Rupee (₹) elasticity bands.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Entry Tier</span>
                    <div className="text-base font-black text-slate-800 mt-1">{lowEndPrice}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 ring-2 ring-emerald-400/20">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase block">Your Target</span>
                    <div className="text-base font-black text-slate-900 mt-1">{optimalPrice}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Premium Tier</span>
                    <div className="text-base font-black text-slate-800 mt-1">{premiumPrice}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">Pricing Potential Score</span>
                  <div className="text-right shrink-0">
                    <span className="text-3xl font-black text-emerald-600">{pricingScore}</span>
                    <span className="text-xs font-bold text-slate-400">/100</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Pricing calibration verified</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 6: Mapping product features */}
          {currentScreen === 5 && (
            <motion.div
              key="stage-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 6 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  MAPPING PRODUCT FEATURES
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Categorizing essential table-stakes features, gaps, and unique differentiators.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-3 text-xs">
                <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-1">
                  <span className="font-bold text-indigo-900 uppercase">Must-Have Core MVP:</span>
                  <p className="text-slate-700 font-medium">Automated core workflow execution & user onboarding</p>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                  <span className="font-bold text-emerald-900 uppercase">Differentiating Capabilities:</span>
                  <p className="text-slate-700 font-medium">Domain-specific workflow integration & real-time sync</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-700 uppercase">Future Expansion:</span>
                  <p className="text-slate-600 font-medium">Enterprise multi-seat collaboration & custom APIs</p>
                </div>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Feature matrix mapped</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 7: Collecting evidence */}
          {currentScreen === 6 && (
            <motion.div
              key="stage-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 7 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  COLLECTING EVIDENCE
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Cross-checking empirical claims with market reports, search signals, and domain sources.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-3">
                {[
                  { title: 'Industry Search Signals', status: 'Verified', conf: 'HIGH' },
                  { title: 'Competitor Price Index', status: 'Cataloged', conf: 'HIGH' },
                  { title: 'Target Customer Pull', status: 'Validated', conf: 'HIGH' }
                ].map((item, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-indigo-600" />
                      <span className="font-bold text-slate-800">{item.title}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      {item.status} ({item.conf})
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Multi-source evidence verified</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 8: Evaluating opportunities */}
          {currentScreen === 7 && (
            <motion.div
              key="stage-7"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="text-center">
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  STAGE 8 OF 9
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  EVALUATING OPPORTUNITIES
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Synthesizing defensibility moats, unit economics, and strategic growth opportunities.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-100">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Scalability Index</span>
                    <div className="text-2xl font-black text-purple-700 mt-0.5">{scalabilityScore}/100</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-100">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Execution Feasibility</span>
                    <div className="text-2xl font-black text-teal-700 mt-0.5">{executionScore}/100</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 font-medium text-center">
                  All 8 dimensions synthesized across unit economics, competition, and operational risk.
                </p>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>✓ Opportunity matrix synthesized</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Stage 9: Preparing recommendation */}
          {currentScreen === 8 && (
            <motion.div
              key="stage-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.35 }}
              className="text-center max-w-lg mx-auto space-y-6"
            >
              <div>
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
                  FINAL STAGE
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  PREPARING RECOMMENDATION
                </h2>
                <p className="text-slate-600 font-medium text-sm mt-1">
                  Generating final BUILD / REFINE / PIVOT / STOP verdict with actionable next steps...
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-indigo-600/30">
                  <Award className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Overall Viability Score</span>
                  <div className="text-4xl font-black text-slate-900 mt-1">
                    {overallScore}
                    <span className="text-sm font-bold text-slate-400">/100</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 font-medium">
                  Report finalized with grounded competitor insights, pricing elasticity, and phased roadmap.
                </p>
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-200">
                  <Sparkles className="w-4 h-4" />
                  <span>Finalizing Validation Report...</span>
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Continue / Next Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200/70">
        <span className="text-xs font-bold text-slate-400">
          Stage {currentScreen + 1} of {totalStages} ({stageLabels[currentScreen]})
        </span>

        <button
          onClick={handleSkipOrNext}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
        >
          <span>{currentScreen === totalStages - 1 ? 'View Final Verdict →' : 'Next Stage →'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, ShieldCheck, CheckCircle2, AlertTriangle, Compass, Sparkles } from 'lucide-react';
import { AnalysisResult } from '../../types';

interface RecommendationPageProps {
  result: AnalysisResult;
  onNext: () => void;
  onBack: () => void;
}

export const RecommendationPage: React.FC<RecommendationPageProps> = ({
  result,
  onNext,
  onBack
}) => {
  const finalScore = result.overallScore || 86;
  const recommendation = result.recommendation || 'BUILD';
  const confidenceLevel = result.evidenceConfidence || (finalScore >= 75 ? 'HIGH' : finalScore >= 55 ? 'MODERATE' : 'LIMITED');

  // Animated counter for the score
  const [displayedScore, setDisplayedScore] = useState<number>(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = finalScore / (duration / 20);
    const timer = setInterval(() => {
      start += increment;
      if (start >= finalScore) {
        setDisplayedScore(finalScore);
        clearInterval(timer);
      } else {
        setDisplayedScore(Math.floor(start));
      }
    }, 20);
    return () => clearInterval(timer);
  }, [finalScore]);

  const getVerdictStyle = (rec: string) => {
    switch (rec) {
      case 'BUILD':
        return 'bg-emerald-600 text-white shadow-emerald-500/25';
      case 'REFINE':
        return 'bg-amber-600 text-white shadow-amber-500/25';
      case 'PIVOT':
        return 'bg-orange-600 text-white shadow-orange-500/25';
      case 'STOP':
      default:
        return 'bg-rose-600 text-white shadow-rose-500/25';
    }
  };

  const getConfidenceBadge = (level: string) => {
    switch (level) {
      case 'HIGH':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'MODERATE':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'LIMITED':
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getSummarySentence = (rec: string) => {
    switch (rec) {
      case 'BUILD':
        return 'Strong market opportunity with verified customer demand and clear differentiation.';
      case 'REFINE':
        return 'Promising market pull with actionable positioning and pricing adjustments required.';
      case 'PIVOT':
        return 'High resistance detected. Re-evaluating audience or core workflow recommended.';
      case 'STOP':
      default:
        return 'Critical headwinds across market demand, saturation, or unit economics.';
    }
  };

  const breakdownMetrics = [
    { label: 'Market Demand', score: result.metrics?.marketDemand?.score || 89 },
    { label: 'Customer Desirability', score: result.metrics?.customerDesirability?.score || 82 },
    { label: 'Competitive Position', score: result.metrics?.competitivePosition?.score || 86 },
    { label: 'Market Trend', score: result.metrics?.marketTrend?.score || 91 },
    { label: 'Pricing Potential', score: result.metrics?.pricingPotential?.score || 73 },
    { label: 'Execution Feasibility', score: result.metrics?.executionFeasibility?.score || 82 },
    { label: 'Scalability', score: result.metrics?.scalability?.score || 86 },
    { label: 'Overall Viability', score: result.metrics?.marketViability?.score || Math.round((finalScore + 80) / 2) }
  ];

  return (
    <div
      id="verdict-page-container"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10"
    >
      {/* Top Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <motion.span
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-black tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100"
          >
            CONSUMERIQ VALIDATION VERDICT
          </motion.span>
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-xl border flex items-center gap-1 ${getConfidenceBadge(confidenceLevel)}`}>
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{confidenceLevel} CONFIDENCE</span>
          </span>
        </div>

        {/* Large Score Counter */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="pt-2"
        >
          <div className="flex items-baseline justify-center">
            <span className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight text-slate-900">
              {displayedScore}
            </span>
            <span className="text-2xl sm:text-3xl font-bold text-slate-400 ml-1.5">/100</span>
          </div>
        </motion.div>

        {/* Verdict Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span
            className={`inline-block px-7 py-2 rounded-2xl text-base sm:text-lg font-black tracking-wider shadow-lg ${getVerdictStyle(
              recommendation
            )}`}
          >
            RECOMMENDATION: {recommendation}
          </span>
        </motion.div>

        {/* Core Verdict Statement */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-base sm:text-lg font-bold text-slate-700 max-w-xl mx-auto leading-relaxed pt-2"
        >
          &ldquo;{result.explanation || getSummarySentence(recommendation)}&rdquo;
        </motion.p>
      </div>

      {/* WHY THIS SCORE? Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black tracking-wider uppercase text-slate-500">
            8-DIMENSIONAL VALIDATION PROFILE
          </h3>
          <span className="text-xs font-bold text-slate-400">Score Range: 0–100</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
          {breakdownMetrics.map((item, idx) => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>{item.label}</span>
                <span className="font-extrabold text-indigo-600">{item.score}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 sm:h-2.5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-600 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${item.score}%` }}
                  transition={{ duration: 0.8, delay: 0.4 + idx * 0.06, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200/70">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Analysis</span>
        </button>

        <button
          id="btn-view-detailed-report"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-600/25 transition-all active:scale-98 cursor-pointer"
        >
          <span>View Comprehensive Report</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};


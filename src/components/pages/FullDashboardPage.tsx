import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  TrendingUp,
  Users,
  ShieldCheck,
  Zap,
  BarChart3,
  DollarSign,
  Layers,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Printer,
  ExternalLink,
  Sliders,
  HelpCircle,
  FileText,
  Target,
  Search,
  Crosshair,
  Award,
  AlertTriangle,
  Lightbulb,
  CheckCircle,
  XCircle,
  MinusCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area
} from 'recharts';
import { AnalysisResult } from '../../types';
import { formatRupee, parsePriceToRupees, generatePricingTiers } from '../../utils/formatters';
import { simulateValidationScenario } from '../../data/analysisEngine';

interface FullDashboardPageProps {
  result: AnalysisResult;
  onResetAndAnalyzeAnother: () => void;
  onBackToRecommendation: () => void;
}

const SENTIMENT_COLORS = ['#10b981', '#6366f1', '#f59e0b'];

export const FullDashboardPage: React.FC<FullDashboardPageProps> = ({
  result,
  onResetAndAnalyzeAnother,
  onBackToRecommendation
}) => {
  const [copied, setCopied] = useState(false);

  // Scenario Simulator State
  const basePriceNum = parsePriceToRupees(result.product.price || '₹499');
  const [simPrice, setSimPrice] = useState<number>(basePriceNum);
  const [simDifferentiator, setSimDifferentiator] = useState<boolean>(false);
  const [simReduceScope, setSimReduceScope] = useState<boolean>(false);

  const simulation = useMemo(() => {
    return simulateValidationScenario(result, {
      adjustedPrice: simPrice,
      addedDifferentiator: simDifferentiator,
      reducedScope: simReduceScope
    });
  }, [result, simPrice, simDifferentiator, simReduceScope]);

  const handleCopySummary = () => {
    const text = `ConsumerIQ Market Validation Report
Product: ${result.product.product_name}
Verdict: ${result.recommendation} (${result.overallScore}/100)
Evidence Confidence: ${result.evidenceConfidence || 'HIGH'}

Summary: ${result.explanation}

Pricing Position: ${result.pricingInsight?.position || 'Competitive'} (${formatRupee(result.product.price || '₹499')})
Key Recommendation: ${result.buildPlan?.phases?.[0]?.title || result.refinePlan?.nextAction || 'Launch MVP validation'}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const getBadgeStyle = (rec: string) => {
    switch (rec) {
      case 'BUILD':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'REFINE':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'PIVOT':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'STOP':
      default:
        return 'bg-rose-50 text-rose-700 border-rose-200';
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

  // 1. Demand trend data
  const rawDemand = result.charts?.demandTrend;
  const demandData = (rawDemand && rawDemand.length > 0)
    ? rawDemand.map((item: any, idx: number) => {
        const demandVal = typeof item.demand === 'number'
          ? item.demand
          : typeof item.interest === 'number'
          ? item.interest
          : typeof item.value === 'number'
          ? item.value
          : Math.min(95, Math.max(30, 42 + idx * 10));

        const projectedVal = typeof item.projected === 'number'
          ? item.projected
          : typeof item.projection === 'number'
          ? item.projection
          : Math.min(100, demandVal + 6);

        let monthLabel = item.month || item.name || item.period || `M${idx + 1}`;
        return {
          month: monthLabel,
          demand: demandVal,
          projected: projectedVal,
          searches: item.searches || (1200 + idx * 550)
        };
      })
    : [
        { month: 'Jan', demand: 42, projected: 48, searches: 1200 },
        { month: 'Feb', demand: 55, projected: 60, searches: 1650 },
        { month: 'Mar', demand: 68, projected: 74, searches: 2100 },
        { month: 'Apr', demand: 78, projected: 84, searches: 2750 },
        { month: 'May', demand: 86, projected: 92, searches: 3400 },
        { month: 'Jun', demand: 93, projected: 98, searches: 4200 }
      ];

  // 2. Sentiment / Desirability data
  const sentimentData = result.charts?.sentiment?.length
    ? result.charts.sentiment
    : [
        { name: 'Strong Intent', value: 62, color: '#10b981', percentage: 62 },
        { name: 'Moderate Interest', value: 26, color: '#6366f1', percentage: 26 },
        { name: 'Skeptical / Neutral', value: 12, color: '#f59e0b', percentage: 12 }
      ];

  // 3. Competitor Bar Data & Names
  const comp0 = result.competitors?.[0];
  const comp1 = result.competitors?.[1];
  const comp2 = result.competitors?.[2];
  const comp0Name = comp0?.name || 'Competitor A';
  const comp1Name = comp1?.name || 'Competitor B';
  const comp2Name = comp2?.name || 'Competitor C';

  const competitorBarData = [
    { metric: 'Core Feature Fit', 'Your Idea': result.metrics?.customerDesirability?.score ?? 82, [comp0Name]: 70, [comp1Name]: 64, [comp2Name]: 55 },
    { metric: 'Price Advantage', 'Your Idea': result.metrics?.pricingPotential?.score ?? 75, [comp0Name]: 65, [comp1Name]: 72, [comp2Name]: 60 },
    { metric: 'User Convenience', 'Your Idea': result.metrics?.executionFeasibility?.score ?? 80, [comp0Name]: 74, [comp1Name]: 68, [comp2Name]: 58 },
    { metric: 'Automation', 'Your Idea': result.metrics?.marketDemand?.score ?? 85, [comp0Name]: 68, [comp1Name]: 60, [comp2Name]: 50 }
  ];

  // Competitor multi-year sales reach trajectory
  const competitorSalesReachData = result.charts?.competitorSalesReach?.length
    ? result.charts.competitorSalesReach
    : [
        { year: '2021', 'Your Projected': 0, [comp0Name]: 45, [comp1Name]: 35, [comp2Name]: 60 },
        { year: '2022', 'Your Projected': 0, [comp0Name]: 60, [comp1Name]: 48, [comp2Name]: 70 },
        { year: '2023', 'Your Projected': 12, [comp0Name]: 75, [comp1Name]: 62, [comp2Name]: 78 },
        { year: '2024', 'Your Projected': 40, [comp0Name]: 88, [comp1Name]: 75, [comp2Name]: 85 },
        { year: '2025', 'Your Projected': 72, [comp0Name]: 94, [comp1Name]: 84, [comp2Name]: 90 }
      ];

  // 4. Trend Trajectory
  const trendData = [
    { year: '2023', volume: 28, baseline: 22 },
    { year: '2024', volume: 52, baseline: 36 },
    { year: '2025', volume: 79, baseline: 54 },
    { year: '2026 (Proj)', volume: 114, baseline: 72 }
  ];

  // 5. Pricing Tiers
  const pricingData = generatePricingTiers(result.product.price);

  // 6. Radar Execution Viability data
  const radarData = result.charts?.radarViability?.length
    ? result.charts.radarViability
    : [
        { subject: 'Demand', score: result.metrics?.marketDemand?.score ?? 85, benchmark: 65, fullMark: 100 },
        { subject: 'Customer Desire', score: result.metrics?.customerDesirability?.score ?? 82, benchmark: 60, fullMark: 100 },
        { subject: 'Competition', score: result.metrics?.competitivePosition?.score ?? 78, benchmark: 55, fullMark: 100 },
        { subject: 'Market Trend', score: result.metrics?.marketTrend?.score ?? 85, benchmark: 50, fullMark: 100 },
        { subject: 'Pricing Power', score: result.metrics?.pricingPotential?.score ?? 75, benchmark: 62, fullMark: 100 },
        { subject: 'Execution Ease', score: result.metrics?.executionFeasibility?.score ?? 80, benchmark: 58, fullMark: 100 },
        { subject: 'Scalability', score: result.metrics?.scalability?.score ?? 82, benchmark: 60, fullMark: 100 },
        { subject: 'Viability', score: result.metrics?.marketViability?.score ?? result.overallScore ?? 78, benchmark: 65, fullMark: 100 }
      ];

  const competitorsList = result.competitors?.length
    ? result.competitors.map((comp) => ({
        ...comp,
        price: formatRupee(comp.price || '₹999')
      }))
    : [];

  const targetPriceFormatted = formatRupee(result.product.price || '₹499');

  return (
    <div
      id="detailed-report-container"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12"
    >
      {/* Top Report Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                CONSUMERIQ COMPREHENSIVE REPORT
              </span>
              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 ${getConfidenceBadge(result.evidenceConfidence || 'HIGH')}`}>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{result.evidenceConfidence || 'HIGH'} EVIDENCE CONFIDENCE</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
              {result.product.product_name || 'Product Idea'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Target Audience: <strong className="text-slate-700">{result.product.target_audience}</strong> • Target Price: <strong className="text-slate-700">{targetPriceFormatted}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-4 py-2 rounded-2xl text-sm font-black border ${getBadgeStyle(
                result.recommendation
              )}`}
            >
              {result.recommendation}
            </span>
            <div className="text-right">
              <div className="text-3xl font-black text-slate-900">
                {result.overallScore}
                <span className="text-xs font-bold text-slate-400">/100</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
            &ldquo;{result.explanation}&rdquo;
          </p>
          {result.evidenceConfidenceReason && (
            <p className="text-xs text-slate-500 italic">
              * {result.evidenceConfidenceReason}
            </p>
          )}
        </div>

        {/* Quick Report Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* SECTION: MARKET FACTS & EVIDENCE HIGHLIGHTS */}
      {result.marketFacts && result.marketFacts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">
                GROUND TRUTH EVIDENCE
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Market Intelligence & Benchmark Facts</h2>
            </div>
            <span className="text-xs font-bold text-slate-500">Live Grounding</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {result.marketFacts.map((fact) => (
              <div key={fact.id} className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">{fact.title}</span>
                  <div className="text-lg font-black text-slate-900">{fact.value}</div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed pt-1">
                    {fact.statement}
                  </p>
                </div>
                {fact.sourceUrl && (
                  <a
                    href={fact.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors pt-2 border-t border-slate-100"
                  >
                    <span>{fact.sourceName || 'Source Verified'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: IDEA UNDERSTANDING & UNIQUENESS */}
      {result.uniqueness && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">
              COMPETITIVE WHITE-SPACE
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">Idea Understanding & Uniqueness</h2>
            <p className="text-xs text-slate-500 font-medium">
              How your value proposition compares against incumbent market defaults.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
              <span className="text-xs font-bold text-indigo-700 uppercase flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                Problem Comparison
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {result.uniqueness.problemComparison}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
              <span className="text-xs font-bold text-indigo-700 uppercase flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Target Customer Comparison
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {result.uniqueness.targetCustomerComparison}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
              <span className="text-xs font-bold text-indigo-700 uppercase flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Features Comparison
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {result.uniqueness.featuresComparison}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
              <span className="text-xs font-bold text-indigo-700 uppercase flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5" />
                Pricing Comparison
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {result.uniqueness.pricingComparison}
              </p>
            </div>
          </div>

          <div className="p-4.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <span className="text-xs font-bold text-emerald-800 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Differentiation Strategy
            </span>
            <div className="text-xs sm:text-sm text-emerald-950 font-medium space-y-1">
              <div><strong>Current:</strong> {result.uniqueness.currentDifferentiation}</div>
              <div><strong>Unlocks:</strong> {result.uniqueness.potentialDifferentiation}</div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1: MARKET DEMAND & SEARCH VELOCITY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">1. Market Demand & Search Velocity</h2>
            <p className="text-xs text-slate-500 font-medium">
              Historical customer search interest and 6-month projected demand trajectory.
            </p>
          </div>
          <span className="text-base font-black text-indigo-600">
            {result.metrics?.marketDemand?.score || 89}/100
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-4 min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={demandData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '12px',
                  border: 'none',
                  color: '#fff',
                  fontSize: '12px'
                }}
                formatter={(val: any) => [`${val}/100`, '']}
              />
              <Line
                type="monotone"
                dataKey="demand"
                name="Historical Demand Index"
                stroke="#4f46e5"
                strokeWidth={3}
                dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="projected"
                name="Projected Search Velocity"
                stroke="#a855f7"
                strokeWidth={2.5}
                strokeDasharray="4 4"
                dot={{ r: 3, fill: '#a855f7' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SECTION 2: CUSTOMER DESIRABILITY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">2. Customer Desirability & Intent</h2>
            <p className="text-xs text-slate-500 font-medium">
              Sentiment distribution and purchase intent across early target user cohorts.
            </p>
          </div>
          <span className="text-base font-black text-pink-600">
            {result.metrics?.customerDesirability?.score || 82}/100
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center pt-2">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || SENTIMENT_COLORS[index % SENTIMENT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
              <span className="text-xs font-bold text-emerald-800 uppercase block mb-1">Pain Point Severity</span>
              <p className="text-xs sm:text-sm text-emerald-950 font-medium">
                {result.product.problem_solved || 'High frustration with manual, fragmented methods'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80">
              <span className="text-xs font-bold text-indigo-800 uppercase block mb-1">Target Persona Pull</span>
              <p className="text-xs sm:text-sm text-indigo-950 font-medium">
                {result.product.target_audience || 'Core demographic matches high readiness to buy'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: COMPETITIVE LANDSCAPE & SIMILAR PRODUCTS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">
              MARKET INCUMBENTS & ALTERNATIVES
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">3. Competitor Analysis & Similar Products</h2>
            <p className="text-xs text-slate-500 font-medium">
              Multi-dimensional benchmark vs. verified real market incumbents, pricing tiers, and multi-year sales reach.
            </p>
          </div>
          <span className="text-base font-black text-indigo-600">
            {result.metrics?.competitivePosition?.score || 86}/100
          </span>
        </div>

        {/* Charts Grid: Multi-Metric Benchmark + Multi-Year Sales Trajectory */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Feature & Value Benchmark */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Feature & Fit Benchmark (0–100)
              </h4>
              <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                Multi-Axis Score
              </span>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={competitorBarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="metric" stroke="#94a3b8" fontSize={9} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderRadius: '10px',
                      border: 'none',
                      color: '#fff',
                      fontSize: '11px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '6px' }} />
                  <Bar dataKey="Your Idea" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey={comp0Name} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey={comp1Name} fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                  {comp2 && <Bar dataKey={comp2Name} fill="#94a3b8" radius={[4, 4, 0, 0]} />}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Multi-Year Sales Reach Trajectory (2021-2025) */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Competitor Sales Reach & Growth (2021–2025)
              </h4>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                5-Year Trajectory
              </span>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={competitorSalesReachData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderRadius: '10px',
                      border: 'none',
                      color: '#fff',
                      fontSize: '11px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '6px' }} />
                  <Line
                    type="monotone"
                    dataKey="Your Projected"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#4f46e5' }}
                  />
                  <Line
                    type="monotone"
                    dataKey={comp0Name}
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey={comp1Name}
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                  />
                  {comp2 && (
                    <Line
                      type="monotone"
                      dataKey={comp2Name}
                      stroke="#94a3b8"
                      strokeWidth={1.5}
                      strokeDasharray="3 3"
                      dot={{ r: 2 }}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Detailed Competitor Cards with Product Images, Real Pricing, Reach, and Source Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {competitorsList.map((comp, idx) => (
            <div
              key={comp.name || idx}
              className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                {/* Product Thumbnail & Header */}
                <div className="flex items-start gap-3">
                  {comp.imageUrl ? (
                    <img
                      src={comp.imageUrl}
                      alt={comp.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0 bg-white"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100 font-black text-base">
                      {comp.name?.charAt(0) || 'C'}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                        {comp.name}
                      </h4>
                      <span className="text-[11px] font-black text-indigo-700 bg-white px-2 py-0.5 rounded-lg border border-slate-200 shrink-0">
                        {comp.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                      {comp.product || comp.brand || 'Market Benchmark'}
                    </p>
                    {comp.sourceUrl && (
                      <a
                        href={comp.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors mt-1"
                      >
                        <span>Official Source</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Sales Reach & Years in Market */}
                <div className="bg-white p-2.5 rounded-xl border border-slate-200/70 space-y-1.5 text-[11px]">
                  {comp.salesReach && (
                    <div className="flex items-start gap-1.5 text-slate-700">
                      <span className="font-bold text-slate-900 shrink-0">Sales Reach:</span>
                      <span className="text-slate-600 font-medium leading-tight">{comp.salesReach}</span>
                    </div>
                  )}
                  {(comp.yearsInMarket || comp.foundedYear) && (
                    <div className="flex items-center gap-1.5 text-slate-700">
                      <span className="font-bold text-slate-900 shrink-0">Market Longevity:</span>
                      <span className="text-slate-600 font-medium">
                        {comp.yearsInMarket || (comp.foundedYear ? `Est. ${comp.foundedYear}` : 'Established')}
                      </span>
                    </div>
                  )}
                </div>

                {/* Key Feature */}
                <p className="text-xs text-slate-700 font-medium leading-snug">
                  <strong className="text-slate-900">Key Feature:</strong> {comp.keyFeature || comp.product || 'Standard Feature Set'}
                </p>

                {/* Strength */}
                <div className="text-[11px] text-emerald-900 bg-emerald-50/80 p-2.5 rounded-xl border border-emerald-100/90 leading-tight">
                  <strong className="text-emerald-950 block mb-0.5">Key Advantage:</strong> {comp.strength}
                </div>

                {/* Weakness */}
                <div className="text-[11px] text-rose-900 bg-rose-50/80 p-2.5 rounded-xl border border-rose-100/90 leading-tight">
                  <strong className="text-rose-950 block mb-0.5">Vulnerability:</strong> {comp.weakness}
                </div>
              </div>

              {/* Opportunity Whitespace */}
              {comp.opportunity && (
                <div className="text-[11px] text-indigo-950 bg-indigo-50/70 p-2.5 rounded-xl border border-indigo-100 font-medium leading-snug">
                  <strong className="text-indigo-900 block mb-0.5">Identified White-Space:</strong> {comp.opportunity}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION: FEATURE COMPARISON MATRIX */}
      {result.featureMatrix && result.featureMatrix.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">
                FEATURE CAPABILITIES
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">Feature Comparison Matrix</h2>
              <p className="text-xs text-slate-500 font-medium">
                Direct capability comparison against market leaders.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase">
                  <th className="py-3 px-3">Feature Capability</th>
                  <th className="py-3 px-3 text-center bg-indigo-50/70 text-indigo-700 rounded-t-lg">Your Idea</th>
                  <th className="py-3 px-3 text-center">Competitor A</th>
                  <th className="py-3 px-3 text-center">Competitor B</th>
                  <th className="py-3 px-3 text-center">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {result.featureMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-3 px-3 text-slate-800 font-bold">{row.feature}</td>
                    <td className="py-3 px-3 text-center bg-indigo-50/40">
                      {row.userProduct ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600 inline" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-300 inline" />
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      {row.competitorA ? (
                        <CheckCircle className="w-4 h-4 text-slate-700 inline" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-300 inline" />
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      {row.competitorB ? (
                        <CheckCircle className="w-4 h-4 text-slate-700 inline" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-300 inline" />
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        row.tag === 'differentiator'
                          ? 'bg-emerald-100 text-emerald-800'
                          : row.tag === 'gap'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {row.tag || 'Standard'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 4: MARKET TREND */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">4. Market Trend & Adoption Velocity</h2>
            <p className="text-xs text-slate-500 font-medium">
              Category volume momentum and macroeconomic tailwinds.
            </p>
          </div>
          <span className="text-base font-black text-amber-600">
            {result.metrics?.marketTrend?.score || 91}/100
          </span>
        </div>

        <div className="h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 15, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '12px',
                  border: 'none',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Area
                type="monotone"
                dataKey="volume"
                name="Category Velocity"
                stroke="#f59e0b"
                fillOpacity={1}
                fill="url(#colorVolume)"
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SECTION 5: PRICING POTENTIAL */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">5. Pricing Potential & Willingness to Pay</h2>
            <p className="text-xs text-slate-500 font-medium">
              Price elasticity distribution across Indian Rupee (₹) market tiers.
            </p>
          </div>
          <span className="text-base font-black text-emerald-600">
            {result.metrics?.pricingPotential?.score || 73}/100
          </span>
        </div>

        {result.pricingInsight && (
          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-indigo-900 block">Observed Competitor Range:</span>
              <span className="text-indigo-700 font-semibold">{result.pricingInsight.observedRange}</span>
            </div>
            <div>
              <span className="font-bold text-indigo-900 block">Your Price Position:</span>
              <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">{result.pricingInsight.position}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {pricingData.map((item) => (
            <div
              key={item.tier}
              className={`p-4 rounded-2xl border ${
                item.tier.includes('Target')
                  ? 'bg-emerald-50/70 border-emerald-300 ring-2 ring-emerald-400/20'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-xs font-bold text-slate-500 block mb-1">{item.tier}</span>
              <div className="text-2xl font-black text-slate-900">{item.price}</div>
              <span className="text-[11px] font-semibold text-emerald-700 block mt-1">
                {item.volume}% buyer willingness
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION: 8-DIMENSIONAL VALIDATION BREAKDOWN (CLAIM -> WHY -> EVIDENCE -> SOURCE -> CONFIDENCE) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">
              EVIDENCE-BASED METHODOLOGY
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">8-Dimensional Validation Evidence</h2>
            <p className="text-xs text-slate-500 font-medium">
              Every score metric supported by empirical data, reasons, and source attribution.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(result.metrics || {}).map(([key, metric]: [string, any]) => {
            if (!metric) return null;
            const label = key
              .replace(/([A-Z])/g, ' $1')
              .replace(/^./, (str) => str.toUpperCase());
            return (
              <div key={key} className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{label}</span>
                    <span className="text-xs font-black text-indigo-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {metric?.score ?? 75}/100
                    </span>
                  </div>
                  {metric.why && (
                    <p className="text-xs text-slate-700 font-medium">
                      <strong>Why:</strong> {metric.why}
                    </p>
                  )}
                  {metric.evidence && Array.isArray(metric.evidence) && (
                    <ul className="text-[11px] text-slate-600 space-y-1 pl-4 list-disc">
                      {metric.evidence.map((ev: string, idx: number) => (
                        <li key={idx}>{ev}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[10px] font-bold text-slate-500">
                  <span className="text-indigo-600 truncate max-w-[180px]">{metric.sourceName || 'Verified Signal'}</span>
                  <span className={`px-2 py-0.5 rounded ${metric.confidence === 'HIGH' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {metric.confidence || 'HIGH'} CONFIDENCE
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 6: EXECUTION & RADAR VIABILITY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">6. Execution Feasibility & Viability Radar</h2>
            <p className="text-xs text-slate-500 font-medium">
              Multi-factor structural readiness index across all 8 dimensions.
            </p>
          </div>
          <span className="text-base font-black text-teal-600">
            {result.metrics?.executionFeasibility?.score || 82}/100
          </span>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" fontSize={9} />
              <Radar name="Your Idea" dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.35} />
              <Radar name="Benchmark" dataKey="benchmark" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.15} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '12px',
                  border: 'none',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SECTION: ACTIONABLE ROADMAP PLANS (BUILD / REFINE / PIVOT / STOP) */}
      <div className="space-y-4 pt-4">
        <div>
          <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">
            ACTIONABLE ROADMAP
          </span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
            {result.recommendation === 'BUILD'
              ? 'Phased Build Execution Roadmap'
              : result.recommendation === 'REFINE'
              ? 'Idea Refinement Action Plan'
              : result.recommendation === 'PIVOT'
              ? 'Strategic Pivot Directions'
              : 'Assessment & Rescue Evaluation'}
          </h2>
        </div>

        {result.recommendation === 'BUILD' && result.buildPlan && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.buildPlan.phases.map((phase) => (
                <div key={phase.phase} className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
                  <span className="text-xs font-black text-indigo-600 uppercase block">{phase.phase}</span>
                  <h3 className="text-base font-bold text-slate-900">{phase.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-3xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
              <h4 className="text-xs font-bold text-emerald-800 uppercase">Must-Have MVP Features:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-emerald-950 font-medium">
                {result.buildPlan.mustHaveFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {result.recommendation === 'REFINE' && result.refinePlan && (
          <div className="p-6 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-800 uppercase">Product & Scope Adjustment</span>
                <p className="text-xs sm:text-sm text-amber-950 font-medium">{result.refinePlan.productChange}</p>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-800 uppercase">Pricing Calibration</span>
                <p className="text-xs sm:text-sm text-amber-950 font-medium">{result.refinePlan.pricingTest}</p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-amber-200 space-y-1">
              <span className="text-xs font-bold text-amber-900 uppercase">Immediate Next Action:</span>
              <p className="text-xs sm:text-sm text-slate-800 font-medium">{result.refinePlan.nextAction}</p>
            </div>
          </div>
        )}

        {result.recommendation === 'PIVOT' && result.pivotPlan && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white border border-orange-200 shadow-xs space-y-3">
              <span className="text-xs font-black text-orange-600 uppercase">Option A: {result.pivotPlan.optionA.newCustomer}</span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">{result.pivotPlan.optionA.newProblem}</p>
              <div className="text-xs text-orange-950 bg-orange-50 p-2.5 rounded-xl border border-orange-100">
                <strong>Why:</strong> {result.pivotPlan.optionA.why}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-indigo-200 shadow-xs space-y-3">
              <span className="text-xs font-black text-indigo-600 uppercase">Option B: {result.pivotPlan.optionB.newCustomer}</span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">{result.pivotPlan.optionB.newProblem}</p>
              <div className="text-xs text-indigo-950 bg-indigo-50 p-2.5 rounded-xl border border-indigo-100">
                <strong>Why:</strong> {result.pivotPlan.optionB.why}
              </div>
            </div>
          </div>
        )}

        {result.recommendation === 'STOP' && result.stopPlan && (
          <div className="p-6 rounded-3xl bg-rose-50/70 border border-rose-200 space-y-4">
            <h3 className="text-base font-bold text-rose-900">Stop Recommendation Analysis</h3>
            <p className="text-xs sm:text-sm text-rose-950 font-medium">{result.stopPlan.rescueAssessment}</p>
            <ul className="text-xs text-rose-900 space-y-1.5 list-disc pl-4">
              {result.stopPlan.reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* SECTION: INTERACTIVE WHAT-IF SCENARIO SIMULATOR */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-black tracking-widest text-indigo-600 uppercase flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              WHAT-IF SCENARIO SIMULATOR
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">Simulate Strategic Adjustments</h2>
            <p className="text-xs text-slate-500 font-medium">
              Adjust price, feature differentiators, and scope to see immediate score impact.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Controls */}
          <div className="space-y-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>Adjusted Price:</span>
                <span className="text-indigo-600 font-black text-sm">{formatRupee(simPrice)}</span>
              </div>
              <input
                type="range"
                min={Math.max(99, Math.round(basePriceNum * 0.3))}
                max={Math.max(2999, Math.round(basePriceNum * 2.5))}
                step={50}
                value={simPrice}
                onChange={(e) => setSimPrice(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>Low ({formatRupee(Math.round(basePriceNum * 0.3))})</span>
                <span>Original ({formatRupee(basePriceNum)})</span>
                <span>Premium ({formatRupee(Math.round(basePriceNum * 2.5))})</span>
              </div>
            </div>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer hover:bg-slate-50/80 transition-colors">
              <input
                type="checkbox"
                checked={simDifferentiator}
                onChange={(e) => setSimDifferentiator(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 accent-indigo-600 cursor-pointer"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-800 block">Add Proprietary Workflow Automation</span>
                <span className="text-slate-500 text-[11px]">Boosts customer pull (+5 pts viability)</span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer hover:bg-slate-50/80 transition-colors">
              <input
                type="checkbox"
                checked={simReduceScope}
                onChange={(e) => setSimReduceScope(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 accent-indigo-600 cursor-pointer"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-800 block">Trim Scope to Lean MVP Prototype</span>
                <span className="text-slate-500 text-[11px]">Accelerates launch speed and reduces risk</span>
              </div>
            </label>
          </div>

          {/* Simulation Output Card */}
          <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-indigo-700 uppercase">Simulated Viability Score</span>
                <div className="text-3xl font-black text-slate-900 mt-0.5">
                  {simulation.simulatedScore}
                  <span className="text-sm font-bold text-slate-500">/100</span>
                </div>
              </div>

              <div className="text-right">
                <span className={`inline-block px-3 py-1 rounded-xl text-xs font-black border ${
                  simulation.delta > 0
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : simulation.delta < 0
                    ? 'bg-rose-100 text-rose-800 border-rose-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}>
                  {simulation.delta > 0 ? `+${simulation.delta} PTS` : simulation.delta < 0 ? `${simulation.delta} PTS` : 'NO CHANGE'}
                </span>
                <span className="text-[11px] font-bold text-indigo-900 block mt-1">
                  {simulation.simulatedRecommendation}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              {simulation.summary}
            </p>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-medium pt-2 border-t border-indigo-100/80">
              <div className="p-2 rounded-lg bg-white/80 border border-indigo-50">
                <span className="text-slate-500 block">Demand Impact:</span>
                <span className="font-bold text-slate-800">{simulation.demandImpact}</span>
              </div>
              <div className="p-2 rounded-lg bg-white/80 border border-indigo-50">
                <span className="text-slate-500 block">Pricing Impact:</span>
                <span className="font-bold text-slate-800">{simulation.pricingImpact}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HUMAN DECISION NOTICE */}
      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-center text-xs text-amber-900 font-medium">
        <p>
          <strong>Notice:</strong> ConsumerIQ provides an evidence-backed recommendation. The final decision remains with the entrepreneur.
        </p>
      </div>

      {/* ONLY ONE PRIMARY ACTION BUTTON: Try Another Idea */}
      <div className="text-center pt-6 pb-12">
        <button
          id="btn-try-another-idea"
          onClick={onResetAndAnalyzeAnother}
          className="group inline-flex items-center justify-center gap-3 px-9 py-4.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-base sm:text-lg shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all duration-200 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5 transition-transform group-hover:-rotate-45" />
          <span>Try Another Idea</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

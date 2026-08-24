export type PageId =
  | 'splash'
  | 'auth'
  | 'landing'
  | 'onboarding'
  | 'home'
  | 'welcome'
  | 'analyze_idea'
  | 'founder_setup'
  | 'idea'
  | 'problem'
  | 'target_customer'
  | 'differentiator'
  | 'market_pricing'
  | 'competition'
  | 'validation_status'
  | 'review'
  | 'planning'
  | 'ai_chat'
  | 'ready_to_validate'
  | 'ai_analysis'
  | 'analysis_stage'
  | 'results'
  | 'recommendation'
  | 'full_dashboard'
  | 'dashboard'
  | 'reports'
  | 'profile';

export type AnalysisStageKey =
  | 'competitors'
  | 'competitor_analysis'
  | 'market_demand'
  | 'customer_interest'
  | 'market_trends'
  | 'pricing'
  | 'pricing_potential'
  | 'scalability'
  | 'execution'
  | 'execution_feasibility'
  | 'recommendation'
  | 'final_recommendation';

export interface OnboardingAnswers {
  role?: string;
  ideaStage?: string;
  validationPriority?: string;
  primaryGoal?: string;
}

export interface UserAccount {
  name: string;
  email: string;
  isLoggedIn: boolean;
  avatar?: string;
  isVerified?: boolean;
}

export interface ProductInput {
  product_name: string;
  problem_solved: string;
  target_audience: string;
  category: string;
  price: string;
  differentiator: string;
  // Optional enriched fields for backend processing
  build_type?: string;
  description?: string;
  target_location?: string;
  monetization_model?: string;
  pricing_strategy?: string;
  knows_competitors?: 'yes' | 'no' | string;
  competitor_names?: string;
  validation_stage?: string;
  chatResponses?: { [questionId: string]: string };
}

export interface ChatQuestion {
  id: string;
  question: string;
  options?: string[];
  contextHint?: string;
  placeholder?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export interface SampleIdea {
  id: string;
  name: string;
  problem_solved: string;
  target_audience: string;
  category: string;
  price: string;
  differentiator: string;
  build_type?: string;
  description?: string;
  badge: string;
  tagline: string;
  target_location?: string;
  monetization_model?: string;
  pricing_strategy?: string;
  knows_competitors?: 'yes' | 'no' | string;
  competitor_names?: string;
  validation_stage?: string;
}

export interface MetricEvidenceItem {
  score: number;
  explanation: string;
  why?: string;
  evidence?: string[];
  confidence?: 'HIGH' | 'MODERATE' | 'LIMITED';
  sourceUrl?: string;
  sourceName?: string;
  sourceDomain?: string;
}

export type MetricItem = MetricEvidenceItem;

export interface MarketFact {
  id: string;
  title: string;
  value: string | number;
  statement: string;
  sourceUrl?: string;
  sourceDomain?: string;
  sourceName?: string;
}

export interface EvidenceCategoryItem {
  evidenceId: string;
  category: 'Market Demand' | 'Customer Need' | 'Competitors' | 'Pricing' | 'Product Trends' | 'Market Opportunity' | 'Viability' | 'Scalability' | 'Execution' | string;
  claim: string;
  whyRelevant: string;
  sourceTitle?: string;
  sourceDomain?: string;
  sourceUrl?: string;
  sourceDate?: string;
  confidence: 'HIGH' | 'MODERATE' | 'LIMITED';
}

export interface DemandTrendPoint {
  month: string;
  demand: number;
  projected: number;
  searches?: number;
}

export interface SentimentPoint {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export interface CompetitorComparisonPoint {
  metric: string;
  userProduct: number;
  [competitorName: string]: number | string | undefined;
}

export interface CompetitorDetailCard {
  name: string;
  brand?: string;
  product: string;
  imageUrl?: string;
  price: string;
  currency?: string;
  rawPrice?: number;
  salesReach?: string;
  isSalesDataAvailable?: boolean;
  yearsInMarket?: string;
  foundedYear?: number;
  salesTrajectory?: { year: string; salesReachScore: number; volumeLabel: string }[];
  marketReach?: string;
  features?: string[];
  targetCustomer?: string;
  keyFeature: string;
  strength: string;
  weakness: string;
  sourceUrl?: string;
  productUrl?: string;
  companyUrl?: string;
  similarity?: number;
  opportunity?: string;
  evidence?: string;
}

export interface CompetitorSalesReachPoint {
  year: string;
  userProjected?: number;
  [competitorName: string]: string | number | undefined;
}

export interface CompetitorPricingPoint {
  name: string;
  product: string;
  price: number;
  formattedPrice?: string;
  salesScore?: number;
  reachLabel?: string;
  sourceUrl?: string;
  imageUrl?: string;
  isUser?: boolean;
}

export interface FeatureComparisonRow {
  feature: string;
  userProduct: boolean;
  competitorValues?: { [competitorName: string]: boolean };
  competitorA?: boolean;
  competitorB?: boolean;
  competitorC?: boolean;
  tag?: 'common' | 'gap' | 'differentiator';
}

export interface ProductUniqueness {
  problemComparison: string;
  targetCustomerComparison: string;
  featuresComparison: string;
  pricingComparison: string;
  currentDifferentiation: string;
  potentialDifferentiation: string;
}

export interface BuildPlan {
  mustHaveFeatures: string[];
  differentiatingFeatures: string[];
  optionalFeatures?: string[];
  phases: { phase: string; title: string; description: string }[];
  nextSteps?: string[];
}

export interface RefinePlan {
  productChange: string;
  targetCustomerChange: string;
  pricingTest: string;
  positioningChange: string;
  featuresToAdd: string[];
  afterRefinement: string;
  nextAction: string;
}

export interface PivotPlan {
  reasons: string[];
  optionA: { newCustomer: string; newProblem: string; why: string; evidence: string; potentialAdvantage?: string };
  optionB: { newCustomer: string; newProblem: string; why: string; evidence: string; potentialAdvantage?: string };
  recommendedDirection?: string;
}

export interface StopPlan {
  reasons: string[];
  evidence: string[];
  rescueAssessment: string;
  canBeRescued: boolean;
  realisticAlternative?: string;
}

export interface RadarPoint {
  subject: string;
  score: number;
  benchmark: number;
  fullMark: number;
}

export interface InsightItem {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'neutral' | 'warning' | 'info';
  tag: string;
}

export interface SearchSource {
  sourceId?: string;
  title: string;
  domain: string;
  snippet: string;
  url: string;
  date?: string;
  sourceType?: string;
  relevance?: string;
  badge?: string;
  confidence?: 'HIGH' | 'MODERATE' | 'LIMITED';
}

export type RecommendationType = 'BUILD' | 'REFINE' | 'PIVOT' | 'STOP';

export interface PricingInsight {
  proposedPrice: string;
  observedRange: string;
  lowPrice?: number;
  highPrice?: number;
  competitorPrices?: { product: string; company: string; price: string; sourceUrl?: string }[];
  isWithinRange?: boolean;
  position: 'Below observed range' | 'Within observed range' | 'Above observed range';
  analysis: string;
  recommendedTestPrice?: string;
  pricingAdvice?: string;
  sourceUrl?: string;
}

export interface AnalysisResult {
  id?: string;
  product: ProductInput;
  overallScore: number;
  recommendation: RecommendationType;
  confidence: number;
  explanation: string;
  evidenceConfidence?: 'HIGH' | 'MODERATE' | 'LIMITED';
  evidenceConfidenceReason?: string;
  metrics: {
    marketDemand: MetricItem;
    customerDesirability: MetricItem;
    competitivePosition: MetricItem;
    marketTrend: MetricItem;
    pricingPotential: MetricItem;
    executionFeasibility: MetricItem;
    scalability: MetricItem;
    marketViability?: MetricItem;
  };
  marketFacts?: MarketFact[];
  evidenceCategories?: EvidenceCategoryItem[];
  charts: {
    demandTrend: DemandTrendPoint[];
    sentiment: SentimentPoint[];
    competitorComparison: CompetitorComparisonPoint[];
    radarViability: RadarPoint[];
    pricingComparison?: {
      category: string;
      low: number;
      median: number;
      high: number;
      userPrice: number;
      verdict: 'Competitive' | 'Premium' | 'Affordable' | 'High-risk';
    };
    competitorSalesReach?: CompetitorSalesReachPoint[];
    hasReliableSalesTrajectory?: boolean;
    competitorPricingMatrix?: CompetitorPricingPoint[];
  };
  competitors?: CompetitorDetailCard[];
  similarProducts?: CompetitorDetailCard[];
  featureMatrix?: FeatureComparisonRow[];
  commonFeatures?: string[];
  featureGaps?: string[];
  differentiators?: string[];
  uniqueness?: ProductUniqueness;
  pricingInsight?: PricingInsight;
  buildPlan?: BuildPlan;
  refinePlan?: RefinePlan;
  pivotPlan?: PivotPlan;
  stopPlan?: StopPlan;
  differentiationInsight?: string;
  insights: InsightItem[];
  reasons: string[];
  strengths: string[];
  risks: string[];
  sources: SearchSource[];
  nextSteps: string[];
  timestamp?: string;
  disclaimer?: string;
}

export interface ValidationReportSummary {
  id: string;
  productName: string;
  category: string;
  overallScore: number;
  recommendation: RecommendationType;
  targetAudience: string;
  price: string;
  createdAt: string;
  result: AnalysisResult;
}


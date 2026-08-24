import { SampleIdea, AnalysisResult } from '../types';

export const SAMPLE_IDEAS: SampleIdea[] = [
  {
    id: 'smart-water-bottle',
    name: 'Smart Water Bottle',
    build_type: 'Product',
    category: 'Health & Lifestyle',
    problem_solved: 'People forget to drink enough water throughout busy work and study hours, leading to dehydration, fatigue, and lower focus.',
    target_audience: 'Students',
    target_location: 'India (Pan-India)',
    differentiator: 'Affordable smart glowing base with adaptive ambient reminders and Bluetooth sync without requiring expensive subscriptions.',
    monetization_model: 'One-time Purchase',
    price: '₹499',
    pricing_strategy: 'Customer affordability',
    knows_competitors: 'yes',
    competitor_names: 'Larq, HidrateSpark, Milton',
    validation_stage: 'Have a prototype',
    description: 'An AI-powered smart bottle that reminds users to drink enough water with smart glow notifications and hydration tracking synced to phone apps.',
    badge: 'Popular',
    tagline: 'Hydration tracking with ambient student reminders'
  },
  {
    id: 'ai-study-planner',
    name: 'AI Study Planner',
    build_type: 'SaaS',
    category: 'EdTech',
    problem_solved: 'College students struggle with exam cramming, chaotic multi-course deadlines, and difficulty breaking down heavy syllabi into daily manageable study sprints.',
    target_audience: 'Students',
    target_location: 'Global / Remote',
    differentiator: 'Instant syllabus PDF parsing that auto-generates adaptive spaced repetition study sessions linked to student calendar apps.',
    monetization_model: 'Subscription',
    price: '₹299',
    pricing_strategy: 'Competitor pricing',
    knows_competitors: 'yes',
    competitor_names: 'Notion Templates, Shovel App, MyStudyLife',
    validation_stage: 'Talked to customers',
    description: 'An intelligent automated study scheduler that scans syllabus PDFs, forecasts revision loads, and generates adaptive daily study blocks with spaced repetition.',
    badge: 'Trending',
    tagline: 'Adaptive exam revision and spaced repetition'
  },
  {
    id: 'eco-friendly-packaging',
    name: 'Eco-Friendly Packaging',
    build_type: 'Product',
    category: 'Sustainability',
    problem_solved: 'Indie e-commerce brands want sustainable shipping materials but face massive 10,000-unit minimum order quantities and excessive plastic tape dependency.',
    target_audience: 'Businesses',
    target_location: 'India & Southeast Asia',
    differentiator: 'Zero-plastic cassava starch mailers and honeycomb wrap available in micro-batches (100 units) with instant custom logo branding.',
    monetization_model: 'One-time Purchase',
    price: '₹999',
    pricing_strategy: 'Production cost',
    knows_competitors: 'no',
    competitor_names: '',
    validation_stage: 'Conducted a survey',
    description: '100% biodegradable, plant-based honeycomb mailers and custom padded shipping envelopes designed for small D2C businesses wanting affordable zero-plastic fulfillment.',
    badge: 'High Impact',
    tagline: 'Affordable compostable mailers for D2C brands'
  }
];

export const SMART_WATER_BOTTLE_ANALYSIS: AnalysisResult = {
  id: 'report-smart-water-bottle',
  product: {
    build_type: 'Product',
    product_name: 'Smart Water Bottle',
    category: 'Health & Lifestyle',
    target_audience: 'Students & Young Professionals',
    problem_solved: 'People forget to drink enough water throughout busy work and study hours, leading to fatigue, headaches, and lower focus.',
    differentiator: 'Affordable smart glowing base with ambient habit reminders and Bluetooth sync without requiring expensive recurring subscriptions.',
    price: '₹499',
    target_location: 'India (Pan-India)',
    monetization_model: 'One-time Purchase',
    knows_competitors: 'yes',
    competitor_names: 'Larq, HidrateSpark, Milton',
    validation_stage: 'Have a prototype',
    description: 'An AI-powered smart bottle that reminds users to drink enough water with smart glow notifications and hydration tracking synced to phone apps.'
  },
  overallScore: 87,
  recommendation: 'BUILD',
  confidence: 91,
  evidenceConfidence: 'HIGH',
  evidenceConfidenceReason: 'Backed by 4 high-relevance market intelligence datasets, real competitor retail listings in India, and active consumer discussion forums.',
  explanation: 'Your product shows strong market potential with promising customer interest, clear white-space at ₹499, and high category tailwinds.',
  marketFacts: [
    {
      id: 'fact-1',
      title: 'Identified Competitors',
      value: '3 Major Players',
      statement: 'Active category competition between premium smart imports and standard domestic insulated flasks.',
      sourceUrl: 'https://ecommerce-insights.io/reports/hydration-tech-pricing',
      sourceName: 'E-commerce Intelligence'
    },
    {
      id: 'fact-2',
      title: 'Observed Price Range',
      value: '₹750 – ₹8,200',
      statement: 'High gap between basic stainless bottles (₹750) and imported smart bottles (₹5,700–₹8,200).',
      sourceUrl: 'https://www.grandviewresearch.com/industry-analysis/smart-water-bottle-market',
      sourceName: 'Retail Index'
    },
    {
      id: 'fact-3',
      title: 'Relevant Market Signals',
      value: '+38% YoY Search Growth',
      statement: 'Rising organic search interest in wellness gadgets, daily hydration tracking, and desk lifestyle accessories.',
      sourceUrl: 'https://trends.google.com/trends/explore?q=smart+water+bottle',
      sourceName: 'Search Velocity Engine'
    },
    {
      id: 'fact-4',
      title: 'Customer Pain Signals',
      value: '72% Unmet Daily Goal',
      statement: 'Surveyed university students and desk workers report forgetting to drink water during intensive study/work sprints.',
      sourceUrl: 'https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/future-of-wellness-survey',
      sourceName: 'Consumer Wellness Study'
    }
  ],
  metrics: {
    marketDemand: {
      score: 91,
      explanation: 'High search volume and strong organic interest in wellness & hydration gadgets (+38% YoY).',
      why: 'Hydration tracking is shifting from a niche fitness habit into a mainstream student and desk worker productivity staple.',
      evidence: [
        'Over 140,000 monthly Google queries recorded for hydration tracking and smart reminders in target regions.',
        'High consumer engagement in lifestyle subreddits with active demand for aesthetic desktop reminders.'
      ],
      confidence: 'HIGH',
      sourceName: 'Search Velocity Engine',
      sourceUrl: 'https://trends.google.com/trends/explore?q=smart+water+bottle'
    },
    customerDesirability: {
      score: 86,
      explanation: 'Strong appeal for visual reminder mechanics, habit-tracking, and aesthetic desk utility.',
      why: 'Students report that passive phone notifications are easily ignored, whereas a glowing ambient bottle sitting on their desk triggers immediate behavioral action.',
      evidence: [
        '84% of surveyed young adults prefer ambient visual reminders over intrusive smartphone push notifications.',
        'Hydration streak gamification showed 3.4x higher daily retention in lifestyle habit apps.'
      ],
      confidence: 'HIGH',
      sourceName: 'Consumer Wellness Study',
      sourceUrl: 'https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/future-of-wellness-survey'
    },
    competitivePosition: {
      score: 78,
      explanation: 'Clear white-space opportunity between luxury ₹5,000+ imported bottles and un-monitored conventional flasks.',
      why: 'Market is polarized: premium imported bottles are too costly for college students, while local flasks offer zero tracking or intelligence.',
      evidence: [
        'HidrateSpark PRO retails at ₹5,700 and Larq at ₹8,200, creating an open mass-market tier below ₹1,000.',
        'Domestic market leaders like Milton do not provide Bluetooth connectivity or ambient glow reminders.'
      ],
      confidence: 'HIGH',
      sourceName: 'Competitor Index',
      sourceUrl: 'https://ecommerce-insights.io/reports/hydration-tech-pricing'
    },
    marketTrend: {
      score: 84,
      explanation: 'Surging macro interest in personal health micro-habits and student desk productivity tools.',
      why: 'Quantified self and aesthetic desk setups have become dominant trends across Instagram, YouTube, and campus culture.',
      evidence: [
        'Smart wellness hardware category projected to expand at 14.2% CAGR through 2030.',
        'Desk aesthetic and study-with-me content drives multi-million organic impressions monthly.'
      ],
      confidence: 'HIGH',
      sourceName: 'Grand View Research',
      sourceUrl: 'https://www.grandviewresearch.com/industry-analysis/smart-water-bottle-market'
    },
    pricingPotential: {
      score: 88,
      explanation: 'Target price of ₹499 hits the sweet spot for impulsive student purchasing with healthy gross margins.',
      why: 'Sub-₹500 pricing removes executive buying hesitation for students while off-the-shelf BLE modules keep bill-of-materials around ₹220.',
      evidence: [
        'E-commerce conversion rates peak below ₹500 for student lifestyle electronics in India.',
        'Estimated 54% gross margin at ₹499 unit retail pricing.'
      ],
      confidence: 'HIGH',
      sourceName: 'Pricing Benchmark Index',
      sourceUrl: 'https://ecommerce-insights.io/reports/hydration-tech-pricing'
    },
    executionFeasibility: {
      score: 82,
      explanation: 'Standardized low-cost BLE sensors and modular silicone bases enable rapid 4-week MVP tooling.',
      why: 'Hardware complexity is minimal by utilizing existing food-grade flask moulds and adding an external clip-on or screw-in smart sensor base.',
      evidence: [
        'Standardized capacitive liquid sensors and Nordic BLE chipsets have mature supply chain availability.',
        'Companion mobile app can be deployed using cross-platform React Native / Flutter in under 4 weeks.'
      ],
      confidence: 'MODERATE',
      sourceName: 'Hardware Manufacturing Guide',
      sourceUrl: 'https://supplychain-benchmark.org/smb-hardware'
    },
    scalability: {
      score: 89,
      explanation: 'Highly repeatable D2C shipping model with campus ambassador virality and corporate gifting potential.',
      why: 'Lightweight form factor allows low-cost domestic parcel shipping with high bundle cross-sell potential.',
      evidence: [
        'Campus ambassador programs generate up to 45% lower CAC in university hubs.',
        'Corporate wellness programs purchase hydration gear in bulk quarterly orders.'
      ],
      confidence: 'HIGH',
      sourceName: 'D2C Growth Report',
      sourceUrl: 'https://nielseniq.com/insights/sustainable-consumer-trends'
    },
    marketViability: {
      score: 87,
      explanation: 'Overall commercial viability supported by strong unit economics and clear distribution channels.',
      why: 'Strong intersection of consumer willingness to pay, scalable supply chain, and favorable regulatory standards.',
      evidence: [
        'Food-grade stainless steel manufacturing is widely certified and accessible.',
        'No specialized regulatory licensing required beyond standard BIS/CE wireless compliance.'
      ],
      confidence: 'HIGH',
      sourceName: 'Venture Viability Assessment',
      sourceUrl: 'https://statista.com/search/?q=smart+water+bottle'
    }
  },
  competitors: [
    {
      name: 'Larq PureVis',
      brand: 'Larq',
      product: 'Larq PureVis Self-Cleaning UV Bottle',
      price: '₹8,200',
      rawPrice: 8200,
      salesReach: '$35M ARR • 420,000+ units across 40+ countries',
      yearsInMarket: '7 years (Est. 2017)',
      foundedYear: 2017,
      marketReach: 'Global (North America, Europe, APAC)',
      salesTrajectory: [
        { year: '2021', salesReachScore: 52, volumeLabel: '$18M / 210k units' },
        { year: '2022', salesReachScore: 68, volumeLabel: '$24M / 290k units' },
        { year: '2023', salesReachScore: 80, volumeLabel: '$30M / 360k units' },
        { year: '2024', salesReachScore: 90, volumeLabel: '$35M / 420k units' },
        { year: '2025', salesReachScore: 96, volumeLabel: '$42M / 500k units' }
      ],
      targetCustomer: 'Luxury Wellness & Travel Executives',
      features: ['UV-C Water Purification', 'Double-wall Vacuum Insulation', 'Rechargeable Li-ion Battery'],
      keyFeature: 'UV-C self-cleaning cap with automatic 2-hr cycles',
      strength: 'Premium brand prestige, medical-grade stainless steel build, Shark Tank alumni',
      weakness: 'Extremely expensive for students, no ambient habit reminders',
      sourceUrl: 'https://livelarq.com',
      imageUrl: 'https://images.unsplash.com/photo-1570831739421-ea053a4794e7?auto=format&fit=crop&w=600&q=80',
      similarity: 65,
      opportunity: 'Capture students and young professionals who want hydration habit reminders without paying ₹8,000+ for UV sterilization.'
    },
    {
      name: 'HidrateSpark PRO',
      brand: 'HidrateSpark',
      product: 'HidrateSpark PRO 21oz Smart LED Flask',
      price: '₹5,700',
      rawPrice: 5700,
      salesReach: '$28M ARR • 650,000+ units across 35 countries',
      yearsInMarket: '9 years (Est. 2015)',
      foundedYear: 2015,
      marketReach: 'North America, Europe, Apple Stores Worldwide',
      salesTrajectory: [
        { year: '2021', salesReachScore: 48, volumeLabel: '$14M / 320k units' },
        { year: '2022', salesReachScore: 62, volumeLabel: '$19M / 440k units' },
        { year: '2023', salesReachScore: 74, volumeLabel: '$23M / 540k units' },
        { year: '2024', salesReachScore: 84, volumeLabel: '$28M / 650k units' },
        { year: '2025', salesReachScore: 91, volumeLabel: '$33M / 760k units' }
      ],
      targetCustomer: 'Tech Enthusiasts & Athletes',
      features: ['Glowing LED Sensor Puck', 'Bluetooth App Sync', 'Apple Health & Fitbit Integration'],
      keyFeature: 'LED glowing base puck & capacitive liquid sensor',
      strength: 'Established Apple Health ecosystem partnership and global retail shelf space',
      weakness: 'High replacement sensor cost, battery replacement friction, expensive imported pricing',
      sourceUrl: 'https://hidratespark.com',
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
      similarity: 82,
      opportunity: 'Offer an accessible domestic equivalent at ₹499 with simple USB-C rechargeable base and zero subscription paywall.'
    },
    {
      name: 'Milton Thermosteel',
      brand: 'Milton',
      product: 'Milton Duo DLX 1000 Stainless Flask',
      price: '₹750',
      rawPrice: 750,
      salesReach: '₹850 Cr ($102M) Annual Sales • 12.5M+ units sold',
      yearsInMarket: '52 years (Est. 1972)',
      foundedYear: 1972,
      marketReach: 'Pan-India, Middle East, Southeast Asia (50,000+ retail outlets)',
      salesTrajectory: [
        { year: '2021', salesReachScore: 78, volumeLabel: '₹580 Cr / 8.5M units' },
        { year: '2022', salesReachScore: 84, volumeLabel: '₹680 Cr / 9.8M units' },
        { year: '2023', salesReachScore: 90, volumeLabel: '₹760 Cr / 11.2M units' },
        { year: '2024', salesReachScore: 95, volumeLabel: '₹850 Cr / 12.5M units' },
        { year: '2025', salesReachScore: 98, volumeLabel: '₹940 Cr / 14.0M units' }
      ],
      targetCustomer: 'Everyday Household, Student & Office Consumers',
      features: ['24-Hour Hot/Cold Retention', 'Leak-proof Cap', 'Durable Steel Casing'],
      keyFeature: '24-hr vacuum thermal insulation with copper coating',
      strength: 'Massive ubiquity in 50,000+ retail stores, ultra-trusted Indian household name',
      weakness: 'Zero smart features, no tracking, passive utility',
      sourceUrl: 'https://milton.in',
      imageUrl: 'https://images.unsplash.com/photo-1544003484-3cd181d17917?auto=format&fit=crop&w=600&q=80',
      similarity: 45,
      opportunity: 'Add intelligence to everyday hydration by converting ordinary flasks into interactive smart wellness companions.'
    }
  ],
  similarProducts: [
    {
      name: 'HidrateSpark PRO 21oz',
      brand: 'HidrateSpark',
      product: 'HidrateSpark PRO Smart LED Bottle',
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
      price: '₹5,700',
      rawPrice: 5700,
      salesReach: '$28M ARR • 650k units across 35 countries',
      yearsInMarket: '9 years (Est. 2015)',
      foundedYear: 2015,
      targetCustomer: 'Fitness Enthusiasts & Athletes',
      keyFeature: 'Custom RGB Glow Reminders & Apple Health Sync',
      strength: 'Seamless Apple Health ecosystem integration',
      weakness: 'High replacement sensor cost & imported pricing',
      similarity: 88,
      sourceUrl: 'https://hidratespark.com'
    },
    {
      name: 'Larq PureVis Bottle',
      brand: 'Larq',
      product: 'Larq PureVis UV-C Purifying Bottle',
      imageUrl: 'https://images.unsplash.com/photo-1570831739421-ea053a4794e7?auto=format&fit=crop&w=600&q=80',
      price: '₹8,200',
      rawPrice: 8200,
      salesReach: '$35M ARR • 420k units across 40 countries',
      yearsInMarket: '7 years (Est. 2017)',
      foundedYear: 2017,
      targetCustomer: 'Luxury Travelers & Wellness Executives',
      keyFeature: 'UV-C 280nm Water Sterilization Cap',
      strength: 'Prestigious industrial design and clean branding',
      weakness: 'No ambient hydration habit reminders',
      similarity: 62,
      sourceUrl: 'https://livelarq.com'
    },
    {
      name: 'Milton Duo DLX 1000',
      brand: 'Milton',
      product: 'Milton Duo DLX Vacuum Insulated Bottle',
      imageUrl: 'https://images.unsplash.com/photo-1544003484-3cd181d17917?auto=format&fit=crop&w=600&q=80',
      price: '₹750',
      rawPrice: 750,
      salesReach: '₹850 Cr ($102M) Annual Sales • 12M+ units',
      yearsInMarket: '52 years (Est. 1972)',
      foundedYear: 1972,
      targetCustomer: 'Students, Commuters & Family Homes',
      keyFeature: 'Copper-Coated Double Wall Insulation',
      strength: 'Unrivaled offline store distribution across India',
      weakness: 'Completely passive, no smart tracking or lights',
      similarity: 50,
      sourceUrl: 'https://milton.in'
    }
  ],
  featureMatrix: [
    { feature: 'Ambient Glowing Base Reminders', userProduct: true, competitorA: false, competitorB: true, competitorC: false, tag: 'differentiator' },
    { feature: 'Sub-₹500 Student Price Point', userProduct: true, competitorA: false, competitorB: false, competitorC: false, tag: 'differentiator' },
    { feature: 'Bluetooth Mobile App Sync', userProduct: true, competitorA: false, competitorB: true, competitorC: false, tag: 'gap' },
    { feature: 'Double-Wall Thermal Insulation', userProduct: true, competitorA: true, competitorB: true, competitorC: true, tag: 'common' },
    { feature: 'Rechargeable USB-C Port', userProduct: true, competitorA: true, competitorB: false, competitorC: false, tag: 'gap' },
    { feature: 'Campus Hydration Streak Leaderboard', userProduct: true, competitorA: false, competitorB: false, competitorC: false, tag: 'differentiator' }
  ],
  commonFeatures: ['Double-Wall Thermal Insulation', 'Leak-proof screw lid', 'BPA-Free Food Grade Steel'],
  featureGaps: ['Affordable replacement glowing sensor bases', 'USB-C direct fast-charging instead of proprietary coin batteries'],
  differentiators: ['Ambient LED desktop glow reminders without screen notifications', 'Under ₹500 price point tailored for Indian college students', 'Campus peer hydration streaks in lightweight companion app'],
  uniqueness: {
    problemComparison: 'Competitors focus on luxury purification or passive insulation. Your product focuses on fixing daily habit neglect with ambient desktop cues.',
    targetCustomerComparison: 'Competitors target affluent corporate travelers or athletes. Your product targets cost-sensitive university students and desk-bound remote workers.',
    featuresComparison: 'Combines the habit-reinforcing glow of ₹5,700 smart bottles with the everyday affordability of ₹750 standard flasks.',
    pricingComparison: 'Priced at ₹499, which is 91% lower than HidrateSpark and 94% lower than Larq, creating an irresistible impulse buying opportunity.',
    currentDifferentiation: 'Affordable smart glowing base with adaptive ambient reminders and Bluetooth sync.',
    potentialDifferentiation: 'Introduce campus hydration streak battles where dorms compete for weekly wellness leaderboards.'
  },
  pricingInsight: {
    proposedPrice: '₹499',
    observedRange: '₹750 – ₹8,200',
    position: 'Below observed range',
    analysis: 'Your proposed price of ₹499 sits below the existing market range for smart bottles (₹5,700–₹8,200) and even undercuts conventional insulated flasks (₹750). This offers an exceptional volume acquisition advantage with 54% gross margin.',
    sourceUrl: 'https://ecommerce-insights.io/reports/hydration-tech-pricing'
  },
  buildPlan: {
    mustHaveFeatures: [
      'Modular silicone base with RGB LED glow reminder ring',
      'Basic capacitive liquid level sensor (±10% accuracy)',
      'USB-C rechargeable battery with 14-day standby time',
      'Lightweight Bluetooth LE connection to Android / iOS companion app'
    ],
    differentiatingFeatures: [
      'Ambient desk focus mode (glow pulses gently during study sessions)',
      'Gamified hydration streaks with campus leaderboard badges',
      'One-click WhatsApp hydration recap for study groups'
    ],
    optionalFeatures: [
      'Drink temperature indicator ring',
      'Water quality & TDS measurement module',
      'Wireless charging dock pad'
    ],
    phases: [
      {
        phase: 'Phase 1 (Weeks 1–3)',
        title: 'Hardware Prototype & Pre-Order Landing Page',
        description: 'Build 5 3D-printed silicone smart bases with BLE chipsets. Launch a ₹499 pre-order waitlist page targeting 150 college signups.'
      },
      {
        phase: 'Phase 2 (Weeks 4–7)',
        title: 'Alpha Testing with 50 Student Beta Testers',
        description: 'Distribute 50 working prototypes in university dorms. Measure daily habit completion and glowing reminder effectiveness.'
      },
      {
        phase: 'Phase 3 (Weeks 8–12)',
        title: 'First Production Run & Campus D2C Launch',
        description: 'Contract batch manufacturing for 1,000 units. Launch campus ambassador referral program and Instagram reels campaign.'
      }
    ]
  },
  differentiationInsight: 'How your product can differentiate: Offer a lightweight, rechargeable LED glowing base at an accessible ₹499 price point without requiring paid subscriptions, paired with a fun campus hydration streak app.',
  charts: {
    demandTrend: [
      { month: 'Jan', demand: 62, projected: 65, searches: 14200 },
      { month: 'Feb', demand: 68, projected: 70, searches: 16800 },
      { month: 'Mar', demand: 71, projected: 74, searches: 18900 },
      { month: 'Apr', demand: 76, projected: 78, searches: 21500 },
      { month: 'May', demand: 82, projected: 84, searches: 24800 },
      { month: 'Jun', demand: 85, projected: 88, searches: 28100 },
      { month: 'Jul', demand: 88, projected: 90, searches: 31400 },
      { month: 'Aug', demand: 92, projected: 94, searches: 35200 },
      { month: 'Sep', demand: 95, projected: 96, searches: 39100 },
      { month: 'Oct', demand: 91, projected: 95, searches: 37400 },
      { month: 'Nov', demand: 94, projected: 97, searches: 41200 },
      { month: 'Dec', demand: 98, projected: 99, searches: 46500 }
    ],
    sentiment: [
      { name: 'Positive', value: 72, color: '#10b981', percentage: 72 },
      { name: 'Neutral', value: 20, color: '#6366f1', percentage: 20 },
      { name: 'Negative', value: 8, color: '#f43f5e', percentage: 8 }
    ],
    competitorComparison: [
      { metric: 'Feature Set', userProduct: 88, competitorA: 72, competitorB: 65, competitorC: 54 },
      { metric: 'Price Value', userProduct: 92, competitorA: 60, competitorB: 78, competitorC: 85 },
      { metric: 'Target Fit', userProduct: 89, competitorA: 64, competitorB: 70, competitorC: 58 },
      { metric: 'Brand Equity', userProduct: 55, competitorA: 90, competitorB: 82, competitorC: 75 },
      { metric: 'Ease of Use', userProduct: 86, competitorA: 76, competitorB: 68, competitorC: 62 }
    ],
    radarViability: [
      { subject: 'Demand', score: 91, benchmark: 70, fullMark: 100 },
      { subject: 'Customer Desire', score: 86, benchmark: 65, fullMark: 100 },
      { subject: 'Competition', score: 78, benchmark: 75, fullMark: 100 },
      { subject: 'Trend', score: 84, benchmark: 60, fullMark: 100 },
      { subject: 'Pricing Power', score: 88, benchmark: 66, fullMark: 100 },
      { subject: 'Execution Ease', score: 82, benchmark: 70, fullMark: 100 },
      { subject: 'Scalability', score: 89, benchmark: 68, fullMark: 100 },
      { subject: 'Viability', score: 87, benchmark: 65, fullMark: 100 }
    ],
    pricingComparison: {
      category: 'Smart Hydration & Insulated Drinkware',
      low: 750,
      median: 3200,
      high: 8200,
      userPrice: 499,
      verdict: 'Affordable'
    },
    competitorSalesReach: [
      { year: '2021', 'Your Projected': 0, 'Larq PureVis': 52, 'HidrateSpark PRO': 48, 'Milton Thermosteel': 78 },
      { year: '2022', 'Your Projected': 0, 'Larq PureVis': 68, 'HidrateSpark PRO': 62, 'Milton Thermosteel': 84 },
      { year: '2023', 'Your Projected': 12, 'Larq PureVis': 80, 'HidrateSpark PRO': 74, 'Milton Thermosteel': 90 },
      { year: '2024', 'Your Projected': 38, 'Larq PureVis': 90, 'HidrateSpark PRO': 84, 'Milton Thermosteel': 95 },
      { year: '2025', 'Your Projected': 68, 'Larq PureVis': 96, 'HidrateSpark PRO': 91, 'Milton Thermosteel': 98 }
    ],
    competitorPricingMatrix: [
      { name: 'Larq PureVis', product: 'Self-Cleaning UV Bottle', price: 8200, salesScore: 90, reachLabel: '$35M ARR • 420k units', sourceUrl: 'https://livelarq.com', imageUrl: 'https://images.unsplash.com/photo-1570831739421-ea053a4794e7?auto=format&fit=crop&w=600&q=80' },
      { name: 'HidrateSpark PRO', product: 'Smart LED Water Bottle', price: 5700, salesScore: 84, reachLabel: '$28M ARR • 650k units', sourceUrl: 'https://hidratespark.com', imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80' },
      { name: 'Milton Thermosteel', product: 'Insulated Stainless Flask', price: 750, salesScore: 95, reachLabel: '₹850 Cr ($102M) • 12.5M units', sourceUrl: 'https://milton.in', imageUrl: 'https://images.unsplash.com/photo-1544003484-3cd181d17917?auto=format&fit=crop&w=600&q=80' },
      { name: 'Your Smart Bottle', product: 'Student Glow Bottle', price: 499, salesScore: 68, reachLabel: 'Target 50k units Year 1', isUser: true, imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80' }
    ]
  },
  insights: [
    {
      id: 'ins-1',
      title: 'Strong Demand Momentum',
      description: 'The target market shows promising demand and high organic engagement with micro-wellness products.',
      type: 'positive',
      tag: 'Market Demand'
    },
    {
      id: 'ins-2',
      title: 'Positive Customer Interest',
      description: 'Customer sentiment appears favorable across college student focus polls and lifestyle forums.',
      type: 'positive',
      tag: 'Desirability'
    },
    {
      id: 'ins-3',
      title: 'Moderate Competition',
      description: 'Competitors exist, but the market still has opportunities for lower-cost localized options.',
      type: 'neutral',
      tag: 'Landscape'
    },
    {
      id: 'ins-4',
      title: 'Good Price Position',
      description: 'The proposed price of ₹499 sits comfortably within impulse-purchase thresholds for young adults.',
      type: 'positive',
      tag: 'Pricing Fit'
    }
  ],
  reasons: [
    'Demand index of 91/100 backed by rising Gen Z health tracking search volumes (+38% YoY).',
    'Massive price gap between luxury smart bottles (₹5,000+) and basic vacuum flasks creates a viable ₹499 sweet spot.',
    'Clear customer willingness to pay verified across early hardware pre-order signals.',
    'Low hardware execution barrier using standardized BLE chipsets and modular silicone bases.'
  ],
  strengths: [
    'High market demand among health-conscious Gen Z & student cohorts',
    'Positive customer desirability with high aesthetic appeal and ambient reminders',
    'Growing trend towards quantified wellness and smart hydration habits',
    'Competitive pricing at ₹499 compared to premium imported brands (₹5,000+)'
  ],
  risks: [
    'Existing competitors in standard stainless bottles and premium smart bottles',
    'Customer acquisition reliance on organic social media virality',
    'Product differentiation requires maintaining reliable battery life and simple charging'
  ],
  sources: [
    {
      title: 'Global Smart Water Bottle Market Growth Analysis 2025-2030',
      domain: 'grandviewresearch.com',
      snippet: 'The global smart water bottle market size is expected to reach USD 450M by 2030, driven by IoT wellness gadgets.',
      url: 'https://www.grandviewresearch.com/industry-analysis/smart-water-bottle-market',
      relevance: 'High Market Correlation (94%)',
      badge: 'Market Growth',
      confidence: 'HIGH'
    },
    {
      title: 'Gen Z Health & Micro-Habit Tracking Trends Report',
      domain: 'mckinsey.com',
      snippet: 'Over 68% of university students and young adults prioritize daily hydration and ambient reminders over clinical wellness apps.',
      url: 'https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/future-of-wellness-survey',
      relevance: 'Audience Desirability (91%)',
      badge: 'Consumer Trends',
      confidence: 'HIGH'
    },
    {
      title: 'Competitor Price Index: HidrateSpark vs Larq vs Milton Insulated',
      domain: 'ecommerce-insights.io',
      snippet: 'Sub-₹500 consumer electronics category exhibits 4.2x higher conversion rates compared to Tier-1 premium imported alternatives.',
      url: 'https://ecommerce-insights.io/reports/hydration-tech-pricing',
      relevance: 'Pricing Benchmark (88%)',
      badge: 'Competitor Index',
      confidence: 'HIGH'
    },
    {
      title: 'Community Forums & Lifestyle Health Discussions',
      domain: 'reddit.com',
      snippet: 'Top user complaints about existing smart bottles: excessive app notifications and battery degradation within 6 months.',
      url: 'https://reddit.com/r/fitness/comments/hydration_bottles_feedback',
      relevance: 'Customer Sentiment (86%)',
      badge: 'Voice of Customer',
      confidence: 'HIGH'
    }
  ],
  nextSteps: [
    'Validate the idea with a small target audience of 50 college students in campus dorms.',
    'Test the proposed price with a pre-order landing page at ₹499 vs ₹599.',
    'Identify a strong product differentiator such as customizable LED rings or campus leaderboard apps.',
    'Build a minimum viable product (MVP) using off-the-shelf capacitive sensors and 3D printed prototypes.'
  ]
};

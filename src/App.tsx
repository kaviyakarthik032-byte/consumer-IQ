import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AmbientPastelBackground } from './components/layout/AmbientPastelBackground';
import { PageId, ProductInput, AnalysisResult, UserAccount, SampleIdea, OnboardingAnswers } from './types';
import { generateLocalAnalysis } from './data/analysisEngine';
import { SAMPLE_IDEAS } from './data/sampleIdeas';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

// Page Components
import { SplashScreen } from './components/pages/SplashScreen';
import { LandingPage } from './components/pages/LandingPage';
import { AuthPage } from './components/pages/AuthPage';
import { OnboardingPage } from './components/pages/OnboardingPage';
import { HomePage } from './components/pages/HomePage';
import { WelcomePage } from './components/pages/WelcomePage';
import { IdeaIntakeStepPage } from './components/pages/IdeaIntakeStepPage';
import { AIChatPage } from './components/pages/AIChatPage';
import { ReadyToValidatePage } from './components/pages/ReadyToValidatePage';
import { StageAnalysisPage } from './components/pages/StageAnalysisPage';
import { RecommendationPage } from './components/pages/RecommendationPage';
import { FullDashboardPage } from './components/pages/FullDashboardPage';
import { ReportsPage } from './components/pages/ReportsPage';
import { ProfilePage } from './components/pages/ProfilePage';

const INITIAL_PRODUCT_DATA: ProductInput = {
  build_type: 'Product',
  product_name: '',
  description: '',
  problem_solved: '',
  target_audience: 'Working Professionals',
  target_location: 'India (Pan-India)',
  differentiator: '',
  monetization_model: 'One-time Purchase',
  price: '₹499',
  pricing_strategy: 'Customer affordability',
  knows_competitors: 'no',
  competitor_names: '',
  validation_stage: 'Just an idea',
  category: 'Consumer Tech'
};

const PROTECTED_PAGES: PageId[] = [
  'home',
  'analyze_idea',
  'welcome',
  'founder_setup',
  'idea',
  'problem',
  'target_customer',
  'differentiator',
  'market_pricing',
  'competition',
  'validation_status',
  'review',
  'planning',
  'ai_chat',
  'ready_to_validate',
  'ai_analysis',
  'onboarding',
  'profile'
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('splash');
  const [user, setUser] = useState<UserAccount | null>(null);
  const [onboardingAnswers, setOnboardingAnswers] = useState<OnboardingAnswers | null>(null);
  const [productData, setProductData] = useState<ProductInput>(INITIAL_PRODUCT_DATA);
  const [chatAnswers, setChatAnswers] = useState<Record<string, string>>({});
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  // Initialize Firebase session persistence and listen to auth state changes
  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          // Google users or verified email users are permitted
          const isGoogle = firebaseUser.providerData.some((p) => p.providerId === 'google.com');
          if (firebaseUser.emailVerified || isGoogle) {
            setUser({
              name:
                firebaseUser.displayName ||
                firebaseUser.email?.split('@')[0] ||
                'Founder',
              email: firebaseUser.email || 'founder@consumeriq.ai',
              isLoggedIn: true,
              isVerified: true
            });
          } else {
            // Unverified accounts stay logged out from protected areas
            setUser(null);
          }
        } else {
          setUser(null);
        }
      });

      return () => {
        unsubscribe();
      };
    }
  }, []);

  // Pre-seed 3 rich validation reports for immediate exploration in Reports & Home
  const [reports, setReports] = useState<AnalysisResult[]>(() => {
    return SAMPLE_IDEAS.map((sample, idx) => {
      const mockInput: ProductInput = {
        build_type: sample.build_type || 'Product',
        product_name: sample.name,
        description: sample.description,
        problem_solved: sample.problem_solved || sample.description,
        target_audience: sample.target_audience,
        target_location: sample.target_location || 'Global / India',
        differentiator: sample.differentiator || sample.tagline,
        monetization_model: sample.monetization_model || 'Direct Purchase',
        price: sample.price,
        pricing_strategy: sample.pricing_strategy || 'Value based',
        knows_competitors: 'yes',
        competitor_names: sample.competitor_names || 'Incumbent Brands',
        validation_stage: sample.validation_stage || 'Have a prototype',
        category: sample.category
      };
      const res = generateLocalAnalysis(mockInput);
      res.id = `report-${idx + 1}`;
      res.timestamp = new Date(Date.now() - (idx + 1) * 86400000 * 2).toISOString();
      return res;
    });
  });

  // Field change handler
  const handleFieldChange = (field: keyof ProductInput, value: string) => {
    setProductData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  // Safe navigation with route protection for Home & Analyze pages
  const navigateTo = (page: PageId) => {
    if (PROTECTED_PAGES.includes(page) && (!user || !user.isLoggedIn || !user.isVerified)) {
      setCurrentPage('auth');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset logic for analyzing another idea
  const handleResetAndAnalyzeAnother = () => {
    setProductData({
      build_type: 'Product',
      product_name: '',
      description: '',
      problem_solved: '',
      target_audience: '',
      target_location: '',
      differentiator: '',
      monetization_model: '',
      price: '',
      pricing_strategy: '',
      knows_competitors: 'no',
      competitor_names: '',
      validation_stage: 'Just an idea',
      category: 'Consumer Tech'
    });
    setChatAnswers({});
    setAnalysisResult(null);
    navigateTo('idea');
  };

  // Sample idea selection from landing / home
  const handleSelectSampleIdea = (sample: SampleIdea) => {
    const input: ProductInput = {
      build_type: sample.build_type || 'Product',
      product_name: sample.name,
      description: sample.description,
      problem_solved: sample.problem_solved || sample.description,
      target_audience: sample.target_audience,
      target_location: sample.target_location || 'Global / India',
      differentiator: sample.differentiator || sample.tagline,
      monetization_model: sample.monetization_model || 'One-time Purchase',
      price: sample.price,
      pricing_strategy: sample.pricing_strategy || 'Customer affordability',
      knows_competitors: sample.knows_competitors || 'yes',
      competitor_names: sample.competitor_names || 'Incumbent Brands',
      validation_stage: sample.validation_stage || 'Have a prototype',
      category: sample.category
    };
    setProductData(input);
    navigateTo('ai_chat');
  };

  // Move to AI Chat after completing the 5-step idea intake
  const handleIdeaFormSubmit = () => {
    navigateTo('ai_chat');
  };

  // Trigger analysis pipeline when Ready to Validate
  const handleStartAnalysis = async () => {
    navigateTo('ai_analysis');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...productData,
          chat_context: chatAnswers
        })
      });

      if (response.ok) {
        const data = await response.json();
        const fullResult: AnalysisResult = {
          ...data,
          id: `report-${Date.now()}`,
          timestamp: new Date().toISOString()
        };
        setAnalysisResult(fullResult);
        setReports((prev) => [fullResult, ...prev]);
      } else {
        const fallback = generateLocalAnalysis(productData);
        fallback.id = `report-${Date.now()}`;
        fallback.timestamp = new Date().toISOString();
        setAnalysisResult(fallback);
        setReports((prev) => [fallback, ...prev]);
      }
    } catch {
      const fallback = generateLocalAnalysis(productData);
      fallback.id = `report-${Date.now()}`;
      fallback.timestamp = new Date().toISOString();
      setAnalysisResult(fallback);
      setReports((prev) => [fallback, ...prev]);
    }
  };

  const handleAnalysisCompleted = () => {
    if (!analysisResult) {
      const fallback = generateLocalAnalysis(productData);
      fallback.id = `report-${Date.now()}`;
      fallback.timestamp = new Date().toISOString();
      setAnalysisResult(fallback);
      setReports((prev) => [fallback, ...prev]);
    }
    navigateTo('recommendation');
  };

  const handleViewExistingReport = (report: AnalysisResult) => {
    setAnalysisResult(report);
    setProductData(report.product);
    navigateTo('full_dashboard');
  };

  // If splash screen is active, show it full-screen without header/footer
  if (currentPage === 'splash') {
    return (
      <SplashScreen
        onStart={() => {
          navigateTo(user ? 'home' : 'auth');
        }}
        onFinish={() => {
          navigateTo(user ? 'home' : 'auth');
        }}
        onGetStarted={() => {
          navigateTo(user ? 'home' : 'auth');
        }}
      />
    );
  }

  // Active page resolution: protect pages if unauthenticated
  const isPageProtected = PROTECTED_PAGES.includes(currentPage);
  const isAuthenticated = Boolean(user && user.isLoggedIn && user.isVerified);
  const activeView = isPageProtected && !isAuthenticated ? 'auth' : currentPage;

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-slate-900 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Global Ambient Pastel Glow Effect across every page */}
      <AmbientPastelBackground />

      {/* Universal Header */}
      <Header
        currentPage={activeView}
        user={user}
        onNavigate={navigateTo}
        onReset={handleResetAndAnalyzeAnother}
        onSignOut={() => {
          setUser(null);
          navigateTo('landing');
        }}
      />

      {/* Main Pages Container */}
      <main className="flex-1 relative z-10 w-full max-w-full overflow-x-hidden">
        {/* LANDING PAGE */}
        {activeView === 'landing' && (
          <LandingPage
            onGetStarted={() => navigateTo('auth')}
            onSelectSampleIdea={handleSelectSampleIdea}
          />
        )}

        {/* AUTH PAGE */}
        {activeView === 'auth' && (
          <AuthPage
            onSuccess={(account) => {
              setUser(account);
              navigateTo('home');
            }}
            onBack={() => navigateTo('landing')}
          />
        )}

        {/* 4-STEP ONBOARDING */}
        {activeView === 'onboarding' && (
          <OnboardingPage
            user={user}
            onComplete={(answers) => {
              setOnboardingAnswers(answers);
              navigateTo('home');
            }}
            onSkip={() => navigateTo('home')}
          />
        )}

        {/* HOME DASHBOARD (Protected) */}
        {activeView === 'home' && (
          <HomePage
            user={user}
            recentReports={reports}
            onAnalyzeNewIdea={handleResetAndAnalyzeAnother}
            onViewReport={handleViewExistingReport}
            onSelectSampleIdea={handleSelectSampleIdea}
          />
        )}

        {/* IDEA INTAKE — 5-STEP STREAMLINED FLOW */}
        {(activeView === 'idea' || activeView === 'analyze_idea' || activeView === 'founder_setup' || activeView === 'welcome' || activeView === 'problem' || activeView === 'target_customer' || activeView === 'differentiator' || activeView === 'market_pricing' || activeView === 'competition' || activeView === 'validation_status' || activeView === 'review') && (
          <IdeaIntakeStepPage
            input={productData}
            onChange={handleFieldChange}
            onComplete={() => navigateTo('ai_chat')}
            onBack={() => navigateTo('home')}
          />
        )}

        {/* AI CHAT WORKSPACE */}
        {activeView === 'ai_chat' && (
          <AIChatPage
            product={productData}
            onFinishChat={(answers) => {
              setChatAnswers(answers);
              handleStartAnalysis();
            }}
            onBack={() => navigateTo('idea')}
          />
        )}

        {/* SCREEN 7 — READY TO VALIDATE */}
        {activeView === 'ready_to_validate' && (
          <ReadyToValidatePage
            product={productData}
            chatAnswers={chatAnswers}
            onStartValidation={handleStartAnalysis}
            onBack={() => navigateTo('ai_chat')}
          />
        )}

        {/* SCREEN 8 — 8-STAGE ANALYSIS FLOW */}
        {activeView === 'ai_analysis' && (
          <StageAnalysisPage
            product={productData}
            result={analysisResult}
            onFinishAllStages={handleAnalysisCompleted}
          />
        )}

        {/* RECOMMENDATION SUMMARY */}
        {(activeView === 'results' || activeView === 'recommendation') && analysisResult && (
          <RecommendationPage
            result={analysisResult}
            onNext={() => navigateTo('full_dashboard')}
            onBack={() => navigateTo('review')}
          />
        )}

        {/* FULL 7-METRIC INTELLIGENCE DASHBOARD */}
        {(activeView === 'full_dashboard' || activeView === 'dashboard') && analysisResult && (
          <FullDashboardPage
            result={analysisResult}
            onResetAndAnalyzeAnother={handleResetAndAnalyzeAnother}
            onBackToRecommendation={() => navigateTo('recommendation')}
          />
        )}

        {/* REPORTS DIRECTORY */}
        {activeView === 'reports' && (
          <ReportsPage
            reports={reports}
            onSelectReport={handleViewExistingReport}
            onAnalyzeNew={handleResetAndAnalyzeAnother}
          />
        )}

        {/* PROFILE PAGE */}
        {activeView === 'profile' && (
          <ProfilePage
            user={user}
            onboardingAnswers={onboardingAnswers}
            totalValidations={reports.length}
            onReOnboard={() => navigateTo('onboarding')}
            onAnalyzeNew={handleResetAndAnalyzeAnother}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer
        onNavigate={navigateTo}
        onReset={handleResetAndAnalyzeAnother}
      />
    </div>
  );
}

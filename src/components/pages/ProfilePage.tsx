import React from 'react';
import { UserAccount, OnboardingAnswers } from '../../types';
import { User, Mail, ShieldCheck, Award, Rocket, CheckCircle2, ArrowRight } from 'lucide-react';

interface ProfilePageProps {
  user: UserAccount | null;
  onboardingAnswers: OnboardingAnswers | null;
  totalValidations: number;
  onReOnboard: () => void;
  onAnalyzeNew: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onboardingAnswers,
  totalValidations,
  onReOnboard,
  onAnalyzeNew
}) => {
  return (
    <div id="profile-page-container" className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center text-2xl font-bold shadow-md shadow-indigo-500/20">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'F'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{user?.name || 'Founder'}</h1>
              {user?.isVerified && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-500">{user?.email || 'founder@consumeriq.ai'}</p>
          </div>
        </div>

        <button
          onClick={onAnalyzeNew}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          + Validate New Idea
        </button>
      </div>

      {/* Profile Details & Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Onboarding Preferences */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Founder Profile</h2>
            <button
              onClick={onReOnboard}
              className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold cursor-pointer"
            >
              Update
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">Founder Role:</span>
              <span className="font-semibold text-slate-800">{onboardingAnswers?.role || 'Founder'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">Venture Stage:</span>
              <span className="font-semibold text-slate-800">{onboardingAnswers?.ideaStage || 'Just an idea'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">Core Focus:</span>
              <span className="font-semibold text-slate-800">{onboardingAnswers?.validationPriority || 'Market Demand'}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Main Goal:</span>
              <span className="font-semibold text-slate-800">{onboardingAnswers?.primaryGoal || 'Validate my idea'}</span>
            </div>
          </div>
        </div>

        {/* Engine Usage & Tier */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Validation Engine Tier</h2>
          </div>

          <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-indigo-950">Founder Pro Tier</span>
              <span className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded-full">ACTIVE</span>
            </div>
            <p className="text-[11px] text-indigo-700 leading-relaxed">
              Full access to 7-metric market scoring, competitor moats, and customer desirability analysis.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500">Completed Validations:</span>
              <span className="font-bold text-slate-900">{totalValidations}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-500">AI Intelligence Model:</span>
              <span className="font-semibold text-indigo-600">Gemini Flash Validation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

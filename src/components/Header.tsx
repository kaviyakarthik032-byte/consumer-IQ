import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  User,
  LogOut,
  Menu,
  X,
  FileText,
  PlusCircle,
  Home as HomeIcon,
  Compass
} from 'lucide-react';
import { PageId, UserAccount } from '../types';
import { signOutUser } from '../lib/firebase';

interface HeaderProps {
  currentPage: PageId;
  user: UserAccount | null;
  onNavigate: (page: PageId) => void;
  onReset: () => void;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  user,
  onNavigate,
  onReset,
  onSignOut
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isHome = currentPage === 'home' || currentPage === 'landing';
  const isAnalyze = [
    'founder_setup',
    'idea',
    'problem',
    'target_customer',
    'differentiator',
    'market_pricing',
    'competition',
    'validation_status',
    'review',
    'ai_analysis',
    'planning',
    'ai_chat',
    'ready_to_validate',
    'analyze_idea'
  ].includes(currentPage);
  const isReports =
    currentPage === 'reports' ||
    ['results', 'recommendation', 'full_dashboard', 'dashboard'].includes(currentPage);
  const isProfile = currentPage === 'profile';

  const handleLogout = async () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    await signOutUser();
    if (onSignOut) {
      onSignOut();
    } else {
      onNavigate('auth');
    }
  };

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    onNavigate(page);
  };

  const handleAnalyzeClick = () => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    onReset();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/85 backdrop-blur-md transition-all shadow-2xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          id="btn-header-logo"
          onClick={() => handleNavClick(user ? 'home' : 'landing')}
          className="group flex items-center gap-2 text-left focus:outline-none cursor-pointer shrink-0"
        >
          <div className="relative flex h-8.5 w-8.5 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-linear-to-tr from-amber-400 via-rose-400 to-indigo-500 shadow-xs transition-transform group-hover:scale-105 ring-2 ring-white/90 shrink-0">
            <span className="text-white font-black text-sm sm:text-base drop-shadow-xs">C</span>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-white text-indigo-600 flex items-center justify-center shadow-xs">
              <Sparkles className="w-2 h-2 text-indigo-600 fill-indigo-100" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900">
              Consumer<span className="text-indigo-600">IQ</span>
            </span>
            <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold text-indigo-700 ring-1 ring-inset ring-indigo-500/20 tracking-wider">
              AI ENGINE
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 backdrop-blur-xs p-1 rounded-2xl border border-slate-200/50">
          <button
            id="nav-link-home"
            onClick={() => handleNavClick(user ? 'home' : 'landing')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isHome
                ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Home
          </button>

          <button
            id="nav-link-analyze-idea"
            onClick={handleAnalyzeClick}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isAnalyze
                ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Analyze Idea
          </button>

          <button
            id="nav-link-reports"
            onClick={() => handleNavClick('reports')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isReports
                ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Reports
          </button>

          {user && (
            <button
              id="nav-link-profile"
              onClick={() => handleNavClick('profile')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isProfile
                  ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Profile
            </button>
          )}
        </nav>

        {/* Desktop Right Side Profile & Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                id="header-user-badge-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-all shadow-2xs cursor-pointer"
              >
                <div className="w-5.5 h-5.5 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="truncate max-w-[120px] font-bold">{user.name}</span>
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <div className="text-xs font-bold text-slate-900 truncate">{user.name}</div>
                    <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                  </div>
                  <button
                    onClick={() => handleNavClick('profile')}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2 font-medium cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Profile Settings</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('reports')}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2 font-medium cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Saved Reports</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-semibold border-t border-slate-100 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              id="header-login-btn"
              onClick={() => handleNavClick('auth')}
              className="text-xs font-bold text-slate-700 hover:text-indigo-600 transition-colors px-3 py-2 cursor-pointer"
            >
              Log In
            </button>
          )}

          {/* If on home, header button is clean and subtle */}
          {currentPage !== 'home' && (
            <button
              id="btn-header-analyze-new"
              onClick={handleAnalyzeClick}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm shadow-indigo-500/20 transition-all hover:bg-indigo-700 active:scale-98 cursor-pointer"
            >
              <span>Analyze Idea</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          {user && (
            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-[11px] font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          <button
            id="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200/80 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-lg px-4 py-4 space-y-3 animate-in slide-in-from-top-2">
          {user && (
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/70 mb-2">
              <div className="text-xs font-bold text-slate-900">{user.name}</div>
              <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
            </div>
          )}

          <div className="flex flex-col space-y-1">
            <button
              id="mobile-nav-home"
              onClick={() => handleNavClick(user ? 'home' : 'landing')}
              className={`flex items-center gap-2.5 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isHome ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <HomeIcon className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              id="mobile-nav-analyze"
              onClick={handleAnalyzeClick}
              className={`flex items-center gap-2.5 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isAnalyze ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Analyze New Idea</span>
            </button>

            <button
              id="mobile-nav-reports"
              onClick={() => handleNavClick('reports')}
              className={`flex items-center gap-2.5 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isReports ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Validation Reports</span>
            </button>

            {user && (
              <button
                id="mobile-nav-profile"
                onClick={() => handleNavClick('profile')}
                className={`flex items-center gap-2.5 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isProfile ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Founder Profile</span>
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {user ? (
              <button
                id="mobile-btn-logout"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                id="mobile-btn-login"
                onClick={() => handleNavClick('auth')}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                <span>Log In / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

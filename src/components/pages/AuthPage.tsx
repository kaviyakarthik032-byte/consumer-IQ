import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  Loader2,
  KeyRound,
  Globe2,
  Copy,
  Check
} from 'lucide-react';
import { UserAccount } from '../../types';
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  resendVerificationEmail,
  sendPasswordReset,
  verifyUserEmailStatus,
  getCurrentHostname,
  isFirebaseConfigured
} from '../../lib/firebase';

interface AuthPageProps {
  onSuccess: (account: UserAccount) => void;
  onBack: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess, onBack }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false);
  const [resendSent, setResendSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);

  // Loading states
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isResendLoading, setIsResendLoading] = useState(false);
  const [isResetLoading, setIsResetLoading] = useState(false);
  const [isCheckVerificationLoading, setIsCheckVerificationLoading] = useState(false);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [showResendPrompt, setShowResendPrompt] = useState(false);

  const currentHost = getCurrentHostname();

  const handleCopyHostname = () => {
    navigator.clipboard.writeText(currentHost);
    setCopiedDomain(true);
    setTimeout(() => setCopiedDomain(false), 2000);
  };

  // Google Login
  const handleGoogleLogin = async () => {
    if (isGoogleLoading || isEmailLoading) return;
    setErrorMsg('');
    setUnauthorizedDomain(null);
    setShowResendPrompt(false);
    setIsGoogleLoading(true);

    try {
      if (isFirebaseConfigured) {
        const response = await signInWithGoogle();
        if (response.error) {
          setErrorMsg(response.error);
          if (response.isUnauthorizedDomain) {
            setUnauthorizedDomain(response.unauthorizedHostname || currentHost);
          }
          setIsGoogleLoading(false);
          return;
        }

        if (response.user) {
          const account: UserAccount = {
            name: response.user.displayName || response.user.email?.split('@')[0] || 'Founder',
            email: response.user.email || 'founder@consumeriq.ai',
            isLoggedIn: true,
            isVerified: true
          };
          onSuccess(account);
        }
      } else {
        const account: UserAccount = {
          name: 'Google Founder',
          email: 'founder@consumeriq.ai',
          isLoggedIn: true,
          isVerified: true
        };
        onSuccess(account);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Google sign-in is temporarily unavailable.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  // Email / Password Login
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEmailLoading || isGoogleLoading) return;

    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setErrorMsg('');
    setUnauthorizedDomain(null);
    setShowResendPrompt(false);
    setIsEmailLoading(true);

    try {
      if (isFirebaseConfigured) {
        const response = await signInWithEmail(email.trim(), password);

        if (response.error) {
          setErrorMsg(response.error);
          if (response.isUnauthorizedDomain) {
            setUnauthorizedDomain(response.unauthorizedHostname || currentHost);
          }
          if (response.isUnverified) {
            setShowResendPrompt(true);
          }
          setIsEmailLoading(false);
          return;
        }

        if (response.user) {
          const account: UserAccount = {
            name: response.user.displayName || response.user.email?.split('@')[0] || 'Founder',
            email: response.user.email || email.trim(),
            isLoggedIn: true,
            isVerified: true
          };
          onSuccess(account);
        }
      } else {
        const account: UserAccount = {
          name: email.split('@')[0] || 'Founder',
          email: email.trim(),
          isLoggedIn: true,
          isVerified: true
        };
        onSuccess(account);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Email or password is incorrect.');
    } finally {
      setIsEmailLoading(false);
    }
  };

  // Email / Password Sign Up
  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEmailLoading || isGoogleLoading) return;

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password should be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setErrorMsg('');
    setUnauthorizedDomain(null);
    setIsEmailLoading(true);

    try {
      if (isFirebaseConfigured) {
        const response = await signUpWithEmail(email.trim(), password, name.trim());
        if (response.error) {
          setErrorMsg(response.error);
          if (response.isUnauthorizedDomain) {
            setUnauthorizedDomain(response.unauthorizedHostname || currentHost);
          }
          setIsEmailLoading(false);
          return;
        }
      }
      // Switch to Verification View
      setIsVerifyingEmail(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsEmailLoading(false);
    }
  };

  // Forgot Password
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isResetLoading) return;

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setUnauthorizedDomain(null);
    setIsResetLoading(true);

    try {
      if (isFirebaseConfigured) {
        const res = await sendPasswordReset(email.trim());
        if (res.error) {
          setErrorMsg(res.error);
          if (res.isUnauthorizedDomain) {
            setUnauthorizedDomain(currentHost);
          }
          setIsResetLoading(false);
          return;
        }
      }
      setResetSent(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to send password reset email.');
    } finally {
      setIsResetLoading(false);
    }
  };

  // Resend verification email
  const handleResendVerification = async () => {
    if (isResendLoading || !email) return;
    setIsResendLoading(true);
    setErrorMsg('');
    try {
      if (isFirebaseConfigured) {
        const res = await resendVerificationEmail(email.trim(), password);
        if (res.error) {
          setErrorMsg(res.error);
          if (res.isUnauthorizedDomain) {
            setUnauthorizedDomain(currentHost);
          }
          setIsResendLoading(false);
          return;
        }
      }
      setResendSent(true);
      setTimeout(() => setResendSent(false), 5000);
    } catch {
      setErrorMsg('Failed to resend verification email.');
    } finally {
      setIsResendLoading(false);
    }
  };

  // Check email verification status after user clicks confirmation link
  const handleCheckVerifiedStatus = async () => {
    if (isCheckVerificationLoading) return;
    setIsCheckVerificationLoading(true);
    setErrorMsg('');

    try {
      if (isFirebaseConfigured) {
        const response = await verifyUserEmailStatus(email.trim(), password);
        if (response.error || response.isUnverified || !response.user) {
          setErrorMsg(response.error || 'Email is not verified yet. Please check your inbox and click the verification link.');
          setIsCheckVerificationLoading(false);
          return;
        }

        const account: UserAccount = {
          name: name.trim() || response.user.displayName || email.split('@')[0] || 'Founder',
          email: response.user.email || email.trim(),
          isLoggedIn: true,
          isVerified: true
        };
        onSuccess(account);
      } else {
        const account: UserAccount = {
          name: name.trim() || email.split('@')[0] || 'Founder',
          email: email.trim(),
          isLoggedIn: true,
          isVerified: true
        };
        onSuccess(account);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Verification check failed.');
    } finally {
      setIsCheckVerificationLoading(false);
    }
  };

  return (
    <div
      id="auth-page-container"
      className="min-h-[calc(100vh-120px)] flex flex-col justify-center py-6 sm:py-10 px-4 w-full max-w-full overflow-x-hidden"
    >
      <div className="max-w-md w-full mx-auto">
        {/* Back Link */}
        <button
          id="auth-back-to-landing-btn"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors duration-150 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing</span>
        </button>

        {/* Polished SaaS Authentication Card with warm cream and pastel ambient tints */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 shadow-xl shadow-indigo-900/5 p-6 sm:p-8 relative overflow-hidden"
        >
          {/* Subtle pastel ambient corner glows: pastel yellow, pastel pink, soft lavender */}
          <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-[#FEF9C3]/70 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-[#FCE7F3]/70 blur-2xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-[#EDE9FE]/40 blur-3xl pointer-events-none" />

          {/* Logo & Tagline Header */}
          <div className="text-center mb-6 relative z-10">
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-300 via-rose-400 to-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-md shadow-rose-200/60 ring-4 ring-white">
              <span className="text-white font-black text-2xl drop-shadow-xs">C</span>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white text-indigo-600 flex items-center justify-center shadow-xs">
                <Sparkles className="w-3 h-3 text-indigo-600 fill-indigo-100" />
              </div>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Consumer<span className="text-indigo-600">IQ</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
              Validate Before You Build — Demand & viability intelligence
            </p>
          </div>

          {/* Unauthorized Domain Explainer Banner */}
          {unauthorizedDomain && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-4 rounded-2xl bg-amber-50/90 border border-amber-300 text-left space-y-2 relative z-10"
            >
              <div className="flex items-start gap-2.5">
                <Globe2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 font-semibold">
                  This app domain is not yet authorized in Firebase Authentication.
                </div>
              </div>
              <p className="text-[11px] text-amber-800 leading-relaxed pl-6">
                To allow Google & Email auth on this domain, add this hostname to Firebase Console:
              </p>
              <div className="ml-6 flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-amber-200 text-[11px] font-mono text-slate-800">
                <span className="truncate max-w-[200px]">{unauthorizedDomain}</span>
                <button
                  type="button"
                  onClick={handleCopyHostname}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer ml-2 shrink-0"
                >
                  {copiedDomain ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedDomain ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* General Error Message */}
          {errorMsg && !unauthorizedDomain && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-xs font-medium text-rose-700 bg-rose-50/90 py-2.5 px-3.5 rounded-2xl border border-rose-200 flex items-start gap-2 text-left relative z-10"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div>{errorMsg}</div>
                {showResendPrompt && (
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={isResendLoading}
                    className="text-[11px] font-bold text-indigo-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${isResendLoading ? 'animate-spin' : ''}`} />
                    <span>Resend verification email to {email}</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {/* VIEW 1: EMAIL VERIFICATION SCREEN */}
            {isVerifyingEmail ? (
              <motion.div
                key="view-verification"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="text-center py-2 relative z-10"
              >
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-600 text-white flex items-center justify-center mx-auto mb-4 ring-4 ring-white shadow-md shadow-rose-200/50">
                  <Mail className="w-8 h-8 text-white drop-shadow-xs" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white text-indigo-600 flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3 h-3 text-indigo-600 fill-indigo-100" />
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-1">
                  Verification email sent
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mb-5 max-w-xs mx-auto leading-relaxed">
                  Please verify your email before continuing.
                </p>

                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 mb-5 text-left space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Sent to: <strong className="text-slate-900">{email}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Click the confirmation link in the email to activate your account.</span>
                  </div>
                </div>

                {resendSent && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 text-xs font-medium text-emerald-700 bg-emerald-50 py-2 px-3 rounded-xl border border-emerald-200 flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>A new verification link has been sent!</span>
                  </motion.div>
                )}

                <div className="space-y-2.5">
                  <button
                    id="btn-verify-check-continue"
                    onClick={handleCheckVerifiedStatus}
                    disabled={isCheckVerificationLoading}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all duration-150 cursor-pointer disabled:opacity-50"
                  >
                    {isCheckVerificationLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Checking status...</span>
                      </>
                    ) : (
                      <>
                        <span>I&apos;ve verified my email</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <button
                    id="btn-resend-verification-email"
                    onClick={handleResendVerification}
                    disabled={isResendLoading}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-98 text-slate-700 font-semibold text-xs transition-all duration-150 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isResendLoading ? 'animate-spin' : ''}`} />
                    <span>Resend verification email</span>
                  </button>

                  <button
                    id="btn-back-to-signin-tab"
                    onClick={() => {
                      setIsVerifyingEmail(false);
                      setActiveTab('login');
                      setErrorMsg('');
                    }}
                    className="w-full text-center text-xs font-semibold text-slate-500 hover:text-indigo-600 py-1.5 transition-colors cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </div>
              </motion.div>
            ) : activeTab === 'forgot' ? (
              /* VIEW 2: FORGOT PASSWORD */
              <motion.div
                key="view-forgot"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="py-2 relative z-10"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-2xs">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black text-slate-900 text-center tracking-tight mb-1">
                  Reset your password
                </h2>
                <p className="text-xs text-slate-600 text-center mb-5 max-w-xs mx-auto">
                  Enter your email address and we will send you a secure link to reset your password.
                </p>

                {resetSent ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <p className="text-xs font-bold text-emerald-900">
                      Password reset link sent to <strong>{email}</strong>
                    </p>
                    <p className="text-[11px] text-emerald-800">
                      Please check your inbox and spam folder, then follow the instructions.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('login');
                        setResetSent(false);
                        setErrorMsg('');
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-2xs transition-all cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleForgotPassword} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="forgot-email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="founder@consumeriq.ai"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <button
                      id="btn-send-password-reset"
                      type="submit"
                      disabled={isResetLoading}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all duration-150 cursor-pointer disabled:opacity-50"
                    >
                      {isResetLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending reset link...</span>
                        </>
                      ) : (
                        <>
                          <span>Send reset link</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('login');
                        setErrorMsg('');
                      }}
                      className="w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-800 py-1 transition-colors cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              /* VIEW 3: LOGIN / SIGN UP MAIN VIEW */
              <motion.div
                key="view-main-auth"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative z-10"
              >
                {/* PROMINENT GOOGLE BUTTON */}
                <div className="mb-5">
                  <button
                    id="auth-google-continue-btn"
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={isGoogleLoading || isEmailLoading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 hover:border-indigo-200 active:scale-98 text-slate-800 font-black text-xs sm:text-sm shadow-xs transition-all duration-150 cursor-pointer disabled:opacity-60"
                  >
                    {isGoogleLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                        <span className="text-indigo-700">Connecting to Google...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          />
                        </svg>
                        <span>Continue with Google</span>
                      </>
                    )}
                  </button>
                </div>

                {/* OR DIVIDER */}
                <div className="relative flex items-center justify-center my-4">
                  <div className="border-t border-slate-200 w-full" />
                  <span className="bg-white px-3 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    or continue with email
                  </span>
                  <div className="border-t border-slate-200 w-full" />
                </div>

                {/* Toggle Sign In / Sign Up Tabs */}
                <div className="flex bg-slate-100 p-1 rounded-2xl mb-4">
                  <button
                    id="tab-toggle-login"
                    type="button"
                    onClick={() => {
                      setActiveTab('login');
                      setErrorMsg('');
                      setUnauthorizedDomain(null);
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer ${
                      activeTab === 'login'
                        ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    id="tab-toggle-register"
                    type="button"
                    onClick={() => {
                      setActiveTab('register');
                      setErrorMsg('');
                      setUnauthorizedDomain(null);
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer ${
                      activeTab === 'register'
                        ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                {/* Form 1: Sign In */}
                {activeTab === 'login' && (
                  <form onSubmit={handleEmailLogin} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="login-email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="founder@consumeriq.ai"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-700">Password</label>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('forgot');
                            setErrorMsg('');
                          }}
                          className="text-[11px] font-semibold text-indigo-600 hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="login-password-input"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <button
                      id="btn-submit-signin"
                      type="submit"
                      disabled={isEmailLoading || isGoogleLoading}
                      className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all duration-150 cursor-pointer disabled:opacity-50"
                    >
                      {isEmailLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Signing in...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign In</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* Form 2: Create Account (Sign Up) */}
                {activeTab === 'register' && (
                  <form onSubmit={handleEmailRegister} className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="signup-name-input"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Chen"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="signup-email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@startup.io"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="signup-password-input"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 6 characters"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="signup-confirm-password-input"
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter your password"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <button
                      id="btn-submit-signup"
                      type="submit"
                      disabled={isEmailLoading || isGoogleLoading}
                      className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all duration-150 cursor-pointer disabled:opacity-50"
                    >
                      {isEmailLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Creating account...</span>
                        </>
                      ) : (
                        <>
                          <span>Create Account</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

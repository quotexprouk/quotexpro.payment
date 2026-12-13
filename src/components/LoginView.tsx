import React, { useState } from 'react';
import { ArrowRight, Check, Eye, EyeOff, Globe, X } from 'lucide-react';
import { AccountType, AuthTab, LanguageCode } from '../types';
import { BrandLogo, GoogleLogo } from './Icons';
import { FAQ_DATABASE } from '../data/mockMarket';

interface LoginViewProps {
  onLoginSuccess: (email: string, initialAccount: AccountType, currency: string) => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  language,
  onChangeLanguage,
}) => {
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [currency, setCurrency] = useState('USD');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [infoModal, setInfoModal] = useState<'about' | 'faq' | 'blog' | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!password.trim() || password.length < 4) {
      setErrorMsg('Password must be at least 4 characters.');
      return;
    }
    if (authTab === 'registration' && !agreeTerms) {
      setErrorMsg('Please confirm the Service Agreement.');
      return;
    }
    onLoginSuccess(email.trim(), authTab === 'registration' ? 'DEMO' : 'LIVE', currency);
  };

  const handleGoogleLogin = () => {
    onLoginSuccess('trader.google@market-qx.info', 'LIVE', currency);
  };

  const handleDemoDirect = () => {
    setMenuOpen(false);
    onLoginSuccess('demo.trader@market-qx.info', 'DEMO', 'USD');
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#1B1F2D] text-white flex flex-col overflow-x-hidden">
      {/* Subtle Background Chart Line matching IMG_0181 */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-[55%] opacity-40"
        >
          <defs>
            <linearGradient id="loginChartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D4E89" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1B1F2D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,460 L120,410 L210,435 L330,350 L440,385 L560,295 L700,320 L830,240 L970,270 L1110,190 L1240,220 L1350,155 L1440,175 L1440,700 L0,700 Z"
            fill="url(#loginChartGrad)"
          />
          <path
            d="M0,460 L120,410 L210,435 L330,350 L440,385 L560,295 L700,320 L830,240 L970,270 L1110,190 L1240,220 L1350,155 L1440,175"
            fill="none"
            stroke="#244B7A"
            strokeWidth="2.5"
          />
        </svg>
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />
      </div>

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            setAuthTab('login');
          }}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          aria-label="Home"
        >
          <BrandLogo className="w-8 h-8 sm:w-9 sm:h-9" />
          <span className="hidden sm:inline-block font-bold text-lg tracking-tight text-white">
            QUOTEX
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#9BA3B8]">
          <button
            type="button"
            onClick={handleDemoDirect}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Demo account
          </button>
          <button
            type="button"
            onClick={() => setInfoModal('about')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            About us
          </button>
          <button
            type="button"
            onClick={() => setInfoModal('faq')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            FAQ
          </button>
          <button
            type="button"
            onClick={() => setInfoModal('blog')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Blog
          </button>
        </nav>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-[#9BA3B8] hover:text-white transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>{language}</span>
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-28 bg-[#2B3040] border border-[#3E455B] rounded-lg shadow-xl py-1 z-50">
                {(['EN', 'BN', 'ES', 'HI'] as LanguageCode[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(l);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-[#353B4E] ${
                      language === l ? 'text-[#2B99FF]' : 'text-white'
                    }`}
                  >
                    {l === 'EN' ? 'English' : l === 'BN' ? 'বাংলা' : l === 'ES' ? 'Español' : 'हिन्दी'}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setAuthTab('login');
              setMenuOpen(false);
            }}
            className="px-4 py-2 rounded-md bg-[#2B3040] hover:bg-[#343A4D] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthTab('registration');
              setMenuOpen(false);
            }}
            className="px-4 py-2 rounded-md bg-[#0FAF59] hover:bg-[#12BF62] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-[0_4px_16px_rgba(15,175,89,0.28)]"
          >
            Sign up
          </button>

          {/* Mobile 2-line hamburger button matching IMG_0181 */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden ml-1 w-9 h-9 flex flex-col items-center justify-center gap-1.5 text-white cursor-pointer"
            aria-label="Toggle Menu"
          >
            <span className="w-6 h-[2.5px] bg-white rounded-full block" />
            <span className="w-6 h-[2.5px] bg-white rounded-full block" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10">
        <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-white text-center mb-6 sm:mb-7 text-balance">
          {authTab === 'login' ? 'Sign In To Your Account' : 'Registration'}
        </h1>

        {/* Auth Card matching IMG_0181 */}
        <div className="w-full max-w-[420px] bg-[#2B3040] rounded-xl p-5 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.45)] border border-white/[0.04]">
          {/* Login / Registration Switcher */}
          <div className="bg-[#3E4456] p-1.5 rounded-lg grid grid-cols-2 gap-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setErrorMsg('');
              }}
              className={`py-2.5 rounded-md text-sm font-semibold transition-all cursor-pointer ${
                authTab === 'login'
                  ? 'bg-[#2E3446] text-white shadow-sm'
                  : 'text-[#B4BAC9] hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('registration');
                setErrorMsg('');
              }}
              className={`py-2.5 rounded-md text-sm font-semibold transition-all cursor-pointer ${
                authTab === 'registration'
                  ? 'bg-[#2E3446] text-white shadow-sm'
                  : 'text-[#B4BAC9] hover:text-white'
              }`}
            >
              Registration
            </button>
          </div>

          <div className="h-px w-full bg-[#3A4054] mb-6" />

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Notched Floating Label Email Input */}
            <div className="relative">
              <label
                htmlFor="auth-email"
                className="absolute -top-2.5 left-3 px-1.5 bg-[#2B3040] text-xs font-medium text-[#8C94AA] z-10"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="name@example.com"
                className="w-full h-12 px-3.5 rounded-md bg-transparent border border-[#4D546A] focus:border-[#2B99FF] focus:outline-none text-sm text-white placeholder-[#5B637A] transition-colors"
              />
            </div>

            {/* Notched Floating Label Password Input */}
            <div className="relative">
              <label
                htmlFor="auth-password"
                className="absolute -top-2.5 left-3 px-1.5 bg-[#2B3040] text-xs font-medium text-[#8C94AA] z-10"
              >
                Password
              </label>
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={authTab === 'login' ? 'current-password' : 'new-password'}
                placeholder="••••••••"
                className="w-full h-12 pl-3.5 pr-11 rounded-md bg-transparent border border-[#4D546A] focus:border-[#2B99FF] focus:outline-none text-sm text-white placeholder-[#5B637A] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C94AA] hover:text-white p-1 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>

            {authTab === 'registration' && (
              <div className="relative">
                <label
                  htmlFor="auth-currency"
                  className="absolute -top-2.5 left-3 px-1.5 bg-[#2B3040] text-xs font-medium text-[#8C94AA] z-10"
                >
                  Currency
                </label>
                <select
                  id="auth-currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full h-12 px-3.5 rounded-md bg-[#2B3040] border border-[#4D546A] focus:border-[#2B99FF] focus:outline-none text-sm text-white"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="BDT">BDT (৳)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            )}

            {/* Remember me & Forgot Password */}
            {authTab === 'login' ? (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setRememberMe(!rememberMe)}
                  className="flex items-center gap-2.5 text-sm text-white cursor-pointer select-none"
                >
                  <span
                    className={`w-5 h-5 rounded-[4px] flex items-center justify-center transition-colors ${
                      rememberMe ? 'bg-white' : 'bg-[#353B4E] border border-[#4D546A]'
                    }`}
                  >
                    {rememberMe && <Check className="w-3.5 h-3.5 text-[#2B99FF] stroke-[3]" />}
                  </span>
                  <span>Remember me</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForgotOpen(true);
                    setResetSent(false);
                  }}
                  className="text-sm font-medium text-[#2B99FF] hover:text-[#55AEFF] transition-colors cursor-pointer"
                >
                  Forgot your password?
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAgreeTerms(!agreeTerms)}
                className="flex items-start gap-2.5 text-xs text-[#B4BAC9] text-left cursor-pointer"
              >
                <span
                  className={`w-5 h-5 rounded-[4px] shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                    agreeTerms ? 'bg-white' : 'bg-[#353B4E] border border-[#4D546A]'
                  }`}
                >
                  {agreeTerms && <Check className="w-3.5 h-3.5 text-[#2B99FF] stroke-[3]" />}
                </span>
                <span>
                  I confirm that I am 18 years old or older and accept the Service Agreement
                </span>
              </button>
            )}

            {errorMsg && (
              <p className="text-xs font-medium text-[#FF6B5B] bg-[#FF6B5B]/10 border border-[#FF6B5B]/30 rounded-md px-3 py-2">
                {errorMsg}
              </p>
            )}

            {/* Sign in Button with circle arrow */}
            <button
              type="submit"
              className="w-full h-12 rounded-md bg-[#2B99FF] hover:bg-[#238AE8] active:scale-[0.99] text-white font-semibold text-[15px] flex items-center justify-center gap-2.5 transition-all shadow-[0_6px_20px_rgba(43,153,255,0.3)] cursor-pointer"
            >
              <span>{authTab === 'login' ? 'Sign in' : 'Registration'}</span>
              <span className="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-white stroke-[2.5]" />
              </span>
            </button>
          </form>

          {/* Sign in via divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-[#3A4054]" />
            <span className="text-sm text-[#8C94AA] whitespace-nowrap">Sign in via</span>
            <div className="h-px flex-1 bg-[#3A4054]" />
          </div>

          {/* Google Sign In */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="px-10 py-2.5 rounded-md border border-[#4B5368] hover:border-[#6A7490] hover:bg-[#32384B] transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Sign in via Google"
            >
              <GoogleLogo className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Demo Access Helper */}
        <button
          type="button"
          onClick={handleDemoDirect}
          className="mt-5 text-xs font-medium text-[#8C94AA] hover:text-white transition-colors cursor-pointer"
        >
          Or try instant <span className="text-[#0FAF59] font-semibold">Demo Account ($10,000)</span> →
        </button>
      </main>

      {/* Mobile Fullscreen Menu Drawer matching IMG_0182 */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#1B1F2D] flex flex-col justify-between md:hidden animate-in fade-in duration-150">
          <div className="px-4 h-16 flex items-center justify-between">
            <BrandLogo className="w-8 h-8" />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setMenuOpen(false);
                }}
                className="px-4 py-2 rounded-md bg-[#2B3040] text-white text-sm font-semibold"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-white"
                aria-label="Close Menu"
              >
                <X className="w-7 h-7 stroke-[2.2]" />
              </button>
            </div>
          </div>

          <nav className="flex flex-col items-center justify-center gap-10 text-[18px] font-semibold text-white">
            <button type="button" onClick={handleDemoDirect} className="hover:text-[#2B99FF]">
              Demo account
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setInfoModal('about');
              }}
              className="hover:text-[#2B99FF]"
            >
              About us
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setInfoModal('faq');
              }}
              className="hover:text-[#2B99FF]"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setInfoModal('blog');
              }}
              className="hover:text-[#2B99FF]"
            >
              Blog
            </button>
          </nav>

          <div className="px-4 pb-8 pt-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setMenuOpen(false);
                }}
                className="px-5 py-2.5 rounded-md bg-[#2B3040] text-white text-sm font-semibold"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('registration');
                  setMenuOpen(false);
                }}
                className="px-5 py-2.5 rounded-md bg-[#0FAF59] text-white text-sm font-semibold"
              >
                Sign up
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const order: LanguageCode[] = ['EN', 'BN', 'ES', 'HI'];
                const next = order[(order.indexOf(language) + 1) % order.length];
                onChangeLanguage(next);
              }}
              className="flex items-center gap-2 text-white text-sm font-semibold px-2 py-1.5"
            >
              <Globe className="w-5 h-5" />
              <span>{language}</span>
            </button>
          </div>
        </div>
      )}

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#2B3040] rounded-xl p-6 border border-[#3E455B]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Password Recovery</h3>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="text-[#8C94AA] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {resetSent ? (
              <div className="space-y-4">
                <p className="text-sm text-[#B4BAC9]">
                  Recovery instructions have been sent to <span className="text-white font-semibold">{email || 'your email'}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="w-full h-11 rounded-md bg-[#2B99FF] text-white text-sm font-semibold cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-[#8C94AA]">
                  Enter your account email and we will send a password reset link.
                </p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-11 px-3 rounded-md bg-[#1B1F2D] border border-[#4D546A] text-sm text-white focus:border-[#2B99FF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setResetSent(true)}
                  className="w-full h-11 rounded-md bg-[#2B99FF] hover:bg-[#238AE8] text-white text-sm font-semibold cursor-pointer"
                >
                  Send Recovery Link
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Info Modal (About us / FAQ / Blog) */}
      {infoModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#2B3040] rounded-xl p-6 border border-[#3E455B] max-h-[85dvh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold capitalize">
                {infoModal === 'about' ? 'About Us' : infoModal === 'faq' ? 'Frequently Asked Questions' : 'Market Blog'}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="text-[#8C94AA] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {infoModal === 'about' && (
              <div className="space-y-3 text-sm text-[#B4BAC9] leading-relaxed">
                <p>
                  Market QX delivers ultra-fast digital options execution, real-time candlestick charting, and up to 94% asset payouts across Forex, Crypto, and Commodities.
                </p>
                <p>
                  Every trader gets an instant $10,000 Demo account alongside a multi-currency Live trading environment, automated signals, and competitive monthly tournaments.
                </p>
              </div>
            )}
            {infoModal === 'faq' && (
              <div className="space-y-4">
                {FAQ_DATABASE.map((item, idx) => (
                  <div key={idx} className="border-b border-[#3A4054] pb-3 last:border-none">
                    <h4 className="text-sm font-semibold text-white mb-1">{item.q}</h4>
                    <p className="text-xs text-[#9BA3B8] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            )}
            {infoModal === 'blog' && (
              <div className="space-y-4 text-sm text-[#B4BAC9]">
                <div className="p-3.5 rounded-lg bg-[#1F2433] border border-[#353C50]">
                  <p className="text-xs text-[#2B99FF] font-semibold mb-1">Trading Strategy</p>
                  <h4 className="font-bold text-white mb-1">Mastering 1-Minute OTC Support & Resistance</h4>
                  <p className="text-xs text-[#9BA3B8]">
                    Learn how to spot clean price reversals at key psychological round levels on CAD/CHF and EUR/USD.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#1F2433] border border-[#353C50]">
                  <p className="text-xs text-[#0FAF59] font-semibold mb-1">Tournaments</p>
                  <h4 className="font-bold text-white mb-1">Trader of the Year 2026: $300,000 Prize Pool</h4>
                  <p className="text-xs text-[#9BA3B8]">
                    Top 100 participants split the $300,000 prize pool before January 2.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

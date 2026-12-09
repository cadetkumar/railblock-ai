import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2, 
  Cpu, 
  KeyRound, 
  X, 
  Radio
} from 'lucide-react';

export default function Login({ onNavigate }) {
  const [plannerId, setPlannerId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  const handleDemoFill = (role) => {
    if (role === 'planner') {
      setPlannerId('planner.nr04@railnet.gov.in');
      setPassword('RailBlock@Planner2026');
    } else {
      setPlannerId('admin.ops@railnet.gov.in');
      setPassword('AdminHQ#Rail2026');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!plannerId || !password) return;
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setAuthSuccess(true);
      setTimeout(() => {
        setAuthSuccess(false);
        if (onNavigate) {
          if (plannerId.includes('planner')) {
            onNavigate('planner');
          } else {
            onNavigate('admin');
          }
        }
      }, 1000);
    }, 700);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSubmitted(true);
    setTimeout(() => {
      setShowForgotModal(false);
      setForgotSubmitted(false);
      setForgotEmail('');
    }, 2500);
  };

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.history.back();
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col font-sans overflow-x-hidden bg-slate-900 selection:bg-[#f37021] selection:text-white">
      
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img 
          src="/vande_bharat_bg.jpg" 
          alt="Indian Railways Semi-High Speed Train with OHE wires and track infrastructure in bright daylight"
          className="w-full h-full object-cover object-[center_right] sm:object-center transform scale-100"
        />
        
        {/* Subtle daylight gradient overlay to maintain high clarity & contrast without darkening the scene */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-slate-900/25 to-transparent backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-sky-900/10" />
      </div>
      <div className="relative z-20 w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/90 hover:bg-white text-[#0b2545] hover:text-slate-950 font-bold text-xs sm:text-sm border border-white/40 shadow-md hover:shadow-lg backdrop-blur-md transition-all duration-200 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#0b2545] group-hover:-translate-x-0.5 transition-transform" />
          <span>Back</span>
        </button>


      </div>
      <main className="relative z-10 flex-1 flex flex-col justify-center max-w-[1700px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        
        {/* Content Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 xl:col-span-5 w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto lg:mr-8 xl:mr-12">
            <div className="bg-white rounded-2xl shadow-2xl shadow-slate-950/40 border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-slate-950/50">
              
              {/* CARD BODY: Form Content */}
              <div className="p-6 sm:p-8">
                
                {/* Brand Logo & Large Centered Heading */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-2.5 mb-3">
                    <span className="inline-flex w-10 h-10 rounded-xl overflow-hidden border border-[#0b2545]/20 shadow-sm bg-white shrink-0">
                      <img
                        src="/logo.jpeg"
                        alt="RailBlock AI Logo"
                        className="w-full h-full object-cover object-[50%_32%] scale-[1.9] origin-center"
                      />
                    </span>
                    <span className="text-xl font-extrabold text-[#0b2545] tracking-tight">
                      RailBlock AI
                    </span>
                  </div>

                  <h1 className="text-xl sm:text-2xl font-black text-[#0b2545] tracking-tight uppercase">
                    WELCOME TO RAILBLOCK AI
                  </h1>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                    Railway Operations Intelligence Platform
                  </p>
                </div>

                {/* Authentication Success Banner */}
                {authSuccess && (
                  <div className="mb-5 p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center gap-3 animate-in fade-in duration-300 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div className="text-xs">
                      <div className="font-bold">Authentication Successful!</div>
                      <div className="text-emerald-700">Access granted to Railway Block Decision Engine.</div>
                    </div>
                  </div>
                )}

                {/* Main Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Planner ID Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                       Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={plannerId}
                        onChange={(e) => setPlannerId(e.target.value)}
                        placeholder="e.g. planner.nr04@railnet.gov.in"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0b2545] focus:border-transparent transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full pl-10 pr-11 py-2.5 bg-slate-50/70 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0b2545] focus:border-transparent transition-all shadow-inner"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-[#f37021] rounded border-slate-300 focus:ring-[#f37021] cursor-pointer"
                      />
                      <span className="text-xs font-semibold text-slate-700">Remember Me</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-xs font-bold text-[#0b2545] hover:text-[#f37021] hover:underline transition-colors cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  {/* PROMINENT ORANGE SIGN IN BUTTON */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-2 py-3 px-6 bg-[#f37021] hover:bg-[#d95e12] active:bg-[#bf4e0b] text-white font-extrabold text-sm tracking-wider uppercase rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2.5 disabled:opacity-75 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {isLoading ? (
                      <span className="inline-flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Authenticating...
                      </span>
                    ) : (
                      <>
                        <span>SIGN IN</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* DEMO ACCESS SECTION */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Quick Demo Access
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">1-Click Test Credentials</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDemoFill('planner')}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md font-semibold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Cpu className="w-3.5 h-3.5 text-[#0b2545]" />
                      <span>Planner Demo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDemoFill('admin')}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md font-semibold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Cpu className="w-3.5 h-3.5 text-[#0b2545]" />
                      <span>Admin Demo</span>
                    </button>
                  </div>
                </div>

                {/* SYSTEM STATUS */}
                <div className="mt-5 pt-3.5 border-t border-slate-100">
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50/80 border border-emerald-200/80">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-emerald-950">
                        Railway Operations System Online
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-white px-2 py-0.5 rounded shadow-2xs border border-emerald-100">
                      Secure Planner Access
                    </span>
                  </div>
                  
                  <div className="mt-2 text-center text-[10px] text-slate-400 font-medium flex items-center justify-center gap-1.5">
                    <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
                    <span>256-Bit Encrypted Indian Railways Operations Network</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-center items-end text-right pr-4 xl:pr-8 select-none pointer-events-none">
            <div className="space-y-3 drop-shadow-md">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0b2545]/70 backdrop-blur-md border border-white/30 text-white text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>MINISTRY OF RAILWAYS</span>
              </div>

              {/* Large Subtle Background Heading */}
              <h2 className="text-5xl xl:text-7xl font-black text-white/95 tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                RAILBLOCK AI
              </h2>

              {/* Subheading & Pillars */}
              <p className="text-lg xl:text-2xl font-bold text-sky-100/90 tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                Intelligence <span className="text-amber-300">|</span> Optimization <span className="text-amber-300">|</span> Coordination
              </p>

            </div>
          </div>

        </div>
        <footer className="relative z-10 w-full pt-4 pb-2 text-center text-white/90 drop-shadow-md text-xs">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 px-4 py-1.5 rounded-full bg-slate-900/50 backdrop-blur-sm border border-white/15">
            <span className="font-bold italic text-amber-300">
              "AI Recommends. Railway Planners Decide."
            </span>
            <span className="hidden sm:inline text-white/40">•</span>
            <span className="font-semibold text-slate-200">
              RailBlock AI Operations Portal
            </span>
          </div>
        </footer>

      </main>
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 border border-slate-200 relative">
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-[#f37021] flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Reset Planner Access</h3>
                <p className="text-xs text-slate-500">Official Indian Railways RailNet Credentials</p>
              </div>
            </div>

            {forgotSubmitted ? (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <div className="font-bold text-sm">Reset Link Dispatched</div>
                <div className="text-xs text-emerald-700 mt-1">
                  A secure one-time verification link has been sent to your registered RailNet email address.
                </div>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Enter your official Division/Zonal RailNet ID or registered email address. A password reset ticket will be generated automatically.
                </p>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    RailNet ID / Email
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="e.g. planner.nr04@railnet.gov.in"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0b2545]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#f37021] hover:bg-[#d95e12] transition-colors cursor-pointer"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

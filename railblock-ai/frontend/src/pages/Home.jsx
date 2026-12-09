import React, { useEffect, useState } from 'react';
import { 
  Menu, 
  X, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Cpu,
  Calendar,
  GitMerge,
  Activity,
  AlertTriangle,
  TrendingUp,
  LayoutDashboard,
  BarChart3,
  Layers,
  Sparkles,

} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Objective from '../components/Objective';
import About from '../components/About';
import Features from '../components/Features';

export default function Home({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('features');
  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sections = ['features', 'about', 'objectives']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: '-96px 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 selection:bg-emerald-900 selection:text-white">
      <header className="w-full bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-[1500px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 h-20 flex items-center justify-between">
          <div 
            onClick={() => onNavigate && onNavigate('home')} 
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="inline-flex w-8 h-8 rounded-full overflow-hidden border border-[#0f4833]/20 shadow-sm bg-white shrink-0">
              <img
                src="/logo.jpeg"
                alt="RailBlock AI logo"
                className="w-full h-full object-cover object-[50%_32%] scale-[1.9] origin-center"
              />
            </span>
            <span className="text-xl font-bold tracking-tight text-gray-950">
              RailBlock AI
            </span>
          </div>
          <Navbar/>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <button 
              onClick={() => onNavigate && onNavigate('login')}
              className="text-[14px] font-semibold text-gray-800 hover:text-[#0f4833] transition-colors cursor-pointer"
            >
              Log in
            </button>
            
            <a
              href="https://vistaar-sigma.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-bold text-white bg-[#0f4833] hover:bg-[#0c3928] rounded-lg shadow-sm transition-all cursor-pointer gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-300" />
              <span>Explore RailBlock AI</span>
            </a>

          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-black hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-gray-200 bg-white px-4 pt-3 pb-6 space-y-3">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('features');
                }}
                className={`relative text-left text-base py-1 ${activeSection === 'features' ? 'font-semibold text-[#0f4833]' : 'font-medium text-gray-700 hover:text-black'}`}
              >
                Features
                {activeSection === 'features' && <span className="absolute bottom-0 left-0 w-16 h-[2.5px] bg-[#0f4833] rounded-full"></span>}
              </button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('about');
                }}
                className={`relative text-left text-base py-1 ${activeSection === 'about' ? 'font-semibold text-[#0f4833]' : 'font-medium text-gray-700 hover:text-black'}`}
              >
                About
                {activeSection === 'about' && <span className="absolute bottom-0 left-0 w-16 h-[2.5px] bg-[#0f4833] rounded-full"></span>}
              </button> 
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('objectives');
                }}
                className={`relative text-left text-base py-1 ${activeSection === 'objectives' ? 'font-semibold text-[#0f4833]' : 'font-medium text-gray-700 hover:text-black'}`}
              >
                Objectives
                {activeSection === 'objectives' && <span className="absolute bottom-0 left-0 w-16 h-[2.5px] bg-[#0f4833] rounded-full"></span>}
              </button>
            </div>
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onNavigate) onNavigate('login');
                }}
                className="text-center py-2 font-semibold text-gray-800"
              >
                Log in
              </button>
              <a
                href="https://vistaar-sigma.vercel.app/"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0f4833] rounded-lg shadow-sm"
              >
                Explore RailBlock AI
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Hero Section */}
      <section id="hero" className="relative flex-1 flex flex-col justify-between overflow-hidden min-h-[calc(100vh-80px)]">
        {/* Background video container */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-slate-900">
          <video
            autoPlay
            muted
            // loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
            poster="/railway_hero_bg.jpeg"
          >
            <source src="/train-video.mp4" type="video/mp4" />
          </video>
          
          {/* Top bright daylight wash overlay for crisp typography */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/75 sm:via-white/60 to-transparent pointer-events-none h-[65%]" />
          
          {/* Subtle contrast grading */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 md:pt-16 pb-12 text-center flex flex-col items-center justify-between min-h-[calc(100vh-80px)]">
          
          {/* Top Hero Text Group */}
          <div className="w-full flex flex-col items-center">
            {/* Small Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f4833]/10 backdrop-blur-md border border-[#0f4833]/25 text-[#0f4833] text-xs sm:text-[13px] font-bold tracking-wider uppercase mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0f4833]" />
              <span>RAILWAY OPERATIONS INTELLIGENCE</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-black tracking-tight text-gray-950 leading-none mb-3 sm:mb-4">
              RailBlock AI
            </h1>

            {/* Subheading */}
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-bold text-gray-950 tracking-tight mb-4 sm:mb-5">
              Smarter Blocks. Smoother Operations.
            </h2>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base md:text-lg text-gray-800 font-medium max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-2">
              AI-powered railway maintenance planning that prioritizes critical work, detects conflicts and coordinates maintenance blocks around train operations.
            </p>
          </div>

          {/* Bottom Hero Call to Action Buttons */}
          <div className="w-full pt-12 sm:pt-20 pb-8 sm:pb-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://vistaar-sigma.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 text-[15px] font-black text-white bg-[#0f4833] hover:bg-[#0c3928] active:bg-[#092a1e] rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-center cursor-pointer inline-flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
            >
              <LayoutDashboard className="w-5 h-5 text-emerald-300" />
              <span>Explore RailBlock AI</span>
              <ArrowRight className="w-4 h-4" />
            </a>

          </div>

        </div>
      </section>

      {/* Features Section */}
      <Features/>
      {/* About Section */}
      <About/>
      {/* Key Objectives Section */}
      <section id="objectives" className="py-20 sm:py-28 bg-white border-t border-gray-200/80 scroll-mt-16 w-full">
        <div className="max-w-[1500px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0f4833]/10 border border-[#0f4833]/20 text-[#0f4833] text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <CheckCircle2 className="w-4 h-4" />
              Strategic Goals
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-gray-950 tracking-tight mb-4 leading-tight">
              Key Platform Objectives
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto font-normal">
              Ten targeted pillars engineered to maximize railway infrastructure availability, safety, and cross-departmental coordination.
            </p>
            <div className="h-1.5 w-24 bg-[#0f4833] mx-auto rounded-full mt-5" />
          </div>

          {/* Objectives Grid (10 items) */}
          <Objective/>
          
          {/* Bottom Call to Action Card */}
          <div className="mt-14 p-6 sm:p-10 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div>
              <h4 className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight mb-1">
                Transform Railway Maintenance Planning
              </h4>
              <p className="text-sm text-gray-600 max-w-2xl">
                Experience seamless multi-department coordination and AI-driven block optimization in our interactive planner sandbox.
              </p>
            </div>
            <a
              href="https://vistaar-sigma.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0f4833] hover:bg-[#0c3928] text-white font-bold text-sm rounded-xl shadow transition-all whitespace-nowrap cursor-pointer"
            >
              <span>Explore RailBlock AI</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>
      <Footer/>
    </div>
  );
}

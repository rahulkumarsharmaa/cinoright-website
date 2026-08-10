import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronsRight,
  Sun,
  Landmark,
  Award,
  Lock,
  TrendingUp,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

import heroPersonImg from '../assets/cinoright_hero_person.webp';

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger smooth staggered entrance transition on mount
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const trustBadges = [
    {
      icon: ChevronsRight,
      iconColor: 'text-brand-primary',
      title: 'NPCI',
      subtitle: 'READY'
    },
    {
      icon: Sun,
      iconColor: 'text-slate-400',
      title: 'UIDAI',
      subtitle: 'COMPLIANT'
    },
    {
      icon: Landmark,
      iconColor: 'text-slate-400',
      title: 'RBI',
      subtitle: 'GUIDELINES'
    },
    {
      icon: Award,
      iconColor: 'text-slate-400',
      title: 'ISO',
      subtitle: 'CERTIFIED'
    },
    {
      icon: Lock,
      iconColor: 'text-slate-400',
      title: 'PCI DSS',
      subtitle: 'COMPLIANT'
    },
    {
      icon: TrendingUp,
      iconColor: 'text-slate-400',
      title: 'NSDL',
      subtitle: 'PARTNER'
    }
  ];

  return (
    <section className="relative bg-white pt-2 sm:pt-4 pb-8 sm:pb-12 px-3 sm:px-6 lg:px-8">
      
      {/* 1. MAIN HERO LIGHT GRAY CARD CONTAINER */}
      <div className="mx-auto max-w-7xl rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs">
        
        {/* Background Ambient Blurs with Logo Red Glow Accent */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-slate-300/30 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
          
          {/* LEFT CONTENT COLUMN */}
          <div className="lg:col-span-7 space-y-6 text-left">

            {/* Main Headline Container */}
            <div className="space-y-2 relative">
              
              {/* Hand-drawn sketchy curved SVG Arrow pointing to the right image */}
              <div
                style={{ transitionDelay: '350ms' }}
                className={`hidden lg:block absolute -top-14 -right-10 lg:-right-14 w-32 h-20 text-brand-primary pointer-events-none transform rotate-6 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                  isLoaded ? 'opacity-100 scale-100 rotate-6' : 'opacity-0 scale-50 rotate-0'
                }`}
              >
                <svg viewBox="0 0 120 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path
                    d="M10,55 C45,10 85,15 105,42"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="4 2"
                  />
                  <path
                    d="M95,42 L108,44 L105,31"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] overflow-hidden">
                {/* Line 1: Empower Your Business With */}
                <span
                  style={{ transitionDelay: '80ms' }}
                  className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Empower Your Business With
                </span>

                {/* Line 2 & 3: Advanced B2B Fintech Software */}
                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '180ms' }}
                    className={`inline-block mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Advanced
                  </span>
                  
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    B2B Fintech Software
                  </span>
                </span>
              </h1>
            </div>

            {/* Subtext Paragraph with Staggered Slide Transition */}
            <p
              style={{ transitionDelay: '400ms' }}
              className={`text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              Launch your secure and feature-rich fintech solutions with Cinoright. Build your digital finance platform faster with powerful APIs and expert development.
            </p>

            {/* Action Buttons Row with Staggered Spring Pop Transition */}
            <div
              style={{ transitionDelay: '520ms' }}
              className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
              }`}
            >
              
              {/* Primary Button with Cinoright Red Accent Hover */}
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#18181b] hover:bg-brand-primary text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-md hover:shadow-brand-primary/30 transition-all duration-300 group cursor-pointer"
              >
                <span>Get Started Now</span>
                <div className="h-7 w-7 rounded-full bg-brand-primary group-hover:bg-white flex items-center justify-center transition-all duration-300">
                  <ArrowUpRight className="h-4 w-4 text-white group-hover:text-brand-primary transition-colors" />
                </div>
              </Link>

            </div>

            {/* Metrics Strip with Staggered Entrance */}
            <div
              style={{ transitionDelay: '550ms' }}
              className={`pt-6 border-t border-slate-300/60 grid grid-cols-3 gap-6 max-w-lg transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
              }`}
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-1">
                  <span>100%</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Client satisfaction</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-1">
                  <span>300+</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Active clients</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-1">
                  <span>24/7</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Live technical support</div>
              </div>
            </div>

          </div>

          {/* RIGHT PERSON IMAGE COLUMN with Smooth Scale & Entrance */}
          <div
            style={{ transitionDelay: '200ms' }}
            className={`lg:col-span-5 flex justify-center lg:justify-end relative transition-all duration-800 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
              isLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
            }`}
          >
            <div className="relative max-w-md w-full">
              
              {/* Subtle Red Frame Ambient Shadow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary/20 to-amber-500/10 rounded-[32px] blur-xl opacity-70 pointer-events-none"></div>
              <img
                src={heroPersonImg}
                alt="Cinoright Fintech Professional"
                className="relative w-full h-auto object-contain max-h-[480px] lg:max-h-[520px] rounded-3xl drop-shadow-md z-10"
              />
            </div>
          </div>

        </div>

      </div>

      {/* 2. COMPLIANCE & PARTNER TRUST RIBBON BELOW HERO */}
      <div
        style={{ transitionDelay: '700ms' }}
        className={`mx-auto max-w-7xl pt-10 pb-4 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between lg:justify-around gap-6 sm:gap-8 px-4 py-5 border-b border-slate-200/70">
          {trustBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <ScrollReveal key={idx} direction="up-from-bottom" delay={idx * 80}>
                <div className="flex items-center gap-2.5 group">
                  <Icon className={`h-5 w-5 ${badge.iconColor} transition-transform group-hover:scale-110`} />
                  <div className="text-left leading-none">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-700 tracking-tight block">
                      {badge.title}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider block mt-0.5">
                      {badge.subtitle}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import aepsApiImg from '../../assets/images/services/aeps-api.png';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Users,
  Copy,
  Check,
  Zap,
  Cpu
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import TypewriterCodeBlock from '../../components/TypewriterCodeBlock';

export default function AepsApi() {
  const [copied, setCopied] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const sampleJson = `{
  "status": "SUCCESS",
  "message": "AEPS Cash Withdrawal Completed",
  "data": {
    "transaction_id": "CNR_AEPS_771920",
    "service": "CASH_WITHDRAWAL",
    "aadhaar_last4": "4812",
    "bank_name": "State Bank of India",
    "amount": 5000.00,
    "rRN": "421908129012",
    "agent_commission": 12.50,
    "timestamp": "2026-08-05T17:36:00Z"
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const featuresList = [
    {
      title: "Instant Integration & Docs",
      description: "Developer-first API design with comprehensive documentation, SDKs, and sandbox environments.",
      icon: Cpu,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Affordable Pricing Model",
      description: "Transparent and competitive AEPS Payment API pricing designed for startups and large enterprises.",
      icon: Zap,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "Dedicated Technical Support",
      description: "24/7 technical assistance and dedicated account managers for smooth onboarding and resolution.",
      icon: Users,
      color: "bg-purple-50 text-purple-600 border-purple-100"
    },
    {
      title: "High Uptime & Secure Infrastructure",
      description: "Biometric UIDAI-compliant encryption with redundant server architecture to ensure 99.99% uptime.",
      icon: ShieldCheck,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-12 sm:pb-16 px-3 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-7xl rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>
          
          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-6 text-left">

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] overflow-hidden">
                <span
                  style={{ transitionDelay: '80ms' }}
                  className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Empower Your Platform With
                </span>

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
                    AEPS API Solutions
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Boost your Fintech Business with India’s trusted AEPS API. Our API is a fast, secure, and scalable banking API built for fintech platforms.
              </p>

              <div
                style={{ transitionDelay: '520ms' }}
                className={`pt-2 flex flex-wrap items-center gap-4 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
                }`}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 bg-[#18181b] hover:bg-brand-primary text-white px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                >
                  <span>Get Started with Cinoright</span>
                  <div className="h-7 w-7 rounded-full bg-brand-primary group-hover:bg-white flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="h-4 w-4 text-white group-hover:text-brand-primary transition-colors" />
                  </div>
                </Link>
              </div>

              {/* Badges */}
              <div
                style={{ transitionDelay: '550ms' }}
                className={`pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-bold text-slate-600 border-t border-slate-300/60 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Aadhaar Cash Withdrawal</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Balance Inquiry</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Mini Statement</span>
                </div>
              </div>

            </div>

            {/* Right Column Code JSON snippet */}
            <div
              style={{ transitionDelay: '450ms' }}
              className={`lg:col-span-5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
              }`}
            >
              <div className="bg-[#0f172a] rounded-3xl border border-slate-800 shadow-2xl p-5 sm:p-6 text-left relative overflow-hidden h-[390px] sm:h-[410px] flex flex-col justify-between">
                <div
                  style={{ transitionDelay: '250ms' }}
                  className={`flex items-center justify-between pb-3 mb-3 border-b border-slate-800 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-amber-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">POST /api/v1/aeps/withdraw</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-slate-800/80 hover:bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <TypewriterCodeBlock code={sampleJson} isLoaded={isLoaded} colorClass="text-blue-400" />

                <div
                  style={{ transitionDelay: `${240 + sampleJson.split('\n').length * 35 + 60}ms` }}
                  className={`mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-blue-400">
                    <span>UIDAI Encrypted</span>
                  </div>
                  <span>Instant Settlement</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>      {/* 2. OVERVIEW SECTION */}
      <section className="py-16 md:py-24 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl space-y-12">
          
          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Reliable AEPS API for Seamless Banking Integration
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                Cinoright is the top AEPS API provider in India, allowing fintech businesses and developers to access secure, real-time banking solutions. Our AEPS Banking API allows cash withdrawal, balance inquiry, and mini statement using Aadhaar-based authentication. There is no required paperwork, no delays, just instant transactions.
              </p>
            </div>
          </ScrollReveal>

          {/* Core Feature Grid */}
          <div className="pt-4 space-y-6 max-w-5xl mx-auto">
            <ScrollReveal direction="down-from-top" delay={100}>
              <div className="text-center pb-2">
                <h3 className="text-2xl font-bold text-slate-900">Features of Cinoright AEPS API</h3>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuresList.map((item, index) => {
                const IconComp = item.icon;
                return (
                  <ScrollReveal key={index} direction="up-from-bottom" delay={index * 100}>
                    <div className="bg-slate-50/60 border border-slate-200/90 rounded-[28px] p-7 text-left hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex items-start gap-5 h-full">
                      <div className={`h-12 w-12 rounded-2xl border ${item.color} flex items-center justify-center transition-transform group-hover:scale-105 shrink-0`}>
                        <IconComp className="h-6 w-6" />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* IMAGE SHOWCASE SECTION */}
      <section className="py-10 md:py-14 px-4 bg-white">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="rounded-[36px] bg-gradient-to-br from-blue-50 via-white to-teal-50 border border-blue-100/80 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0">
                <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 space-y-4 text-left">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">
                    Aadhaar-based Banking, Anytime & Anywhere
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Enable cash withdrawals, balance inquiries, and mini statements using just a fingerprint — no card, no PIN, no paperwork.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-blue-600 font-extrabold text-sm border-b-2 border-blue-200 hover:border-blue-500 pb-0.5 transition-colors"
                  >
                    <span>Integrate AEPS API now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="lg:col-span-7 h-64 sm:h-72 lg:h-80 overflow-hidden">
                  <img
                    src={aepsApiImg}
                    alt="AEPS API - Aadhaar biometric banking illustration"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. WHAT MAKES OUR AEPS SOFTWARE DIFFERENT */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 relative">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <ScrollReveal direction="down-from-top" className="lg:col-span-6">
              <div className="text-left space-y-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  What Makes Our AEPS Software Different?
                </h2>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Cinoright combines strong Micro ATM API capabilities with a developer-friendly AEPS Software API, guaranteeing Banks, NBFCs, and fintech partners get compliant, RBI-aligned solutions.
                </p>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Whether you are building a retail banking app or expanding rural fintech, our APIs deliver reliability, speed, and scalability.
                </p>
                
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#18181b] hover:bg-blue-600 text-white font-extrabold px-7 py-3.5 rounded-full text-xs tracking-wider transition-all duration-300"
                  >
                    <span>Request Technical Consultation</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <ScrollReveal direction="up-from-bottom" delay={100}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">Zero</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Paperwork Required</div>
                  <div className="text-xs text-slate-500 font-medium">Instant digital onboarding for retailers and business agents.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={200}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">2-Factor</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Biometric Auth</div>
                  <div className="text-xs text-slate-500 font-medium">Supports all major biometric scanner devices (Mantra, Morpho, Startek).</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={300}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">Micro ATM</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Integration Ready</div>
                  <div className="text-xs text-slate-500 font-medium">Seamlessly extend to debit card swipe & cash withdrawal terminals.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={400}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">Instant</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Wallet Payout</div>
                  <div className="text-xs text-slate-500 font-medium">Withdrawal amounts credited instantly to agent wallet balance.</div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="relative rounded-4xl bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 text-left overflow-hidden">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Get Started with Cinoright Today!
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                    Integrate the most reliable AEPS API. Contact our team for API documentation and free technical consultation.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-blue-600 text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                  >
                    <span>Free Technical Consultation</span>
                  </Link>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}

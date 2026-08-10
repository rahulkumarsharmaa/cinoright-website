import React from 'react';
import { Link } from 'react-router-dom';
import bbpsApiImg from '../../assets/images/services/bbps-api.png';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  Copy,
  Check,
  Globe,
  Layers,
  Smartphone,
  Flame,
  Droplets,
  Tv
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import TypewriterCodeBlock from '../../components/TypewriterCodeBlock';

export default function BbpsApi() {
  const [copied, setCopied] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const sampleJson = `{
  "status": "SUCCESS",
  "message": "Electricity Bill Payment Successful",
  "data": {
    "biller_id": "TATA_POWER_DELHI",
    "consumer_number": "10029381920",
    "bill_amount": 2450.00,
    "transaction_ref": "CNRBBPS_9921048",
    "npci_txn_id": "BBPS49102849102",
    "payment_mode": "WALLET",
    "timestamp": "2026-08-05T17:38:00Z"
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatYouGet = [
    {
      title: "Quick BBPS API Integration",
      description: "Simple, developer-friendly REST API integration with comprehensive documentation and code samples.",
      icon: Zap,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "Bank-level Security & RBI Compliance",
      description: "Fully aligned with NPCI BBPS standards, offering multi-layer encryption and RBI compliance.",
      icon: ShieldCheck,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Instant Bill Fetch & Receipt",
      description: "Real-time bill fetching with exact due amount, customer name, and instant digitally signed PDF receipts.",
      icon: Zap,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      title: "Wide Biller Coverage",
      description: "Connect to 150+ billers across electricity, water, gas, DTH, mobile postpaid, and Fastag.",
      icon: Globe,
      color: "bg-teal-50 text-teal-600 border-teal-100"
    },
    {
      title: "Scalable Infrastructure",
      description: "High-concurrency cloud architecture built to effortlessly scale with your transaction growth.",
      icon: Layers,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100"
    },
    {
      title: "Dedicated Technical Support",
      description: "End-to-end assistance from expert engineers for smooth onboarding and fast time-to-market.",
      icon: Users,
      color: "bg-purple-50 text-purple-600 border-purple-100"
    }
  ];

  const billerCategories = [
    { name: "Electricity", icon: Zap, color: "text-amber-500 bg-amber-50" },
    { name: "Water Utilities", icon: Droplets, color: "text-blue-500 bg-blue-50" },
    { name: "Piped Gas", icon: Flame, color: "text-orange-500 bg-orange-50" },
    { name: "DTH & Cable TV", icon: Tv, color: "text-purple-500 bg-purple-50" },
    { name: "Mobile Postpaid", icon: Smartphone, color: "text-emerald-500 bg-emerald-50" }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-12 sm:pb-16 px-3 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-7xl rounded-4xl bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>
          
          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none"></div>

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
                  Boost Instant Bill Payments With
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Secure BBPS API
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Integrate a secure, RBI-compliant Bharat Bill Payment System API and let your customers pay every utility bill in seconds.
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
                  <span>Get Started Today!</span>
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
                  <span>150+ Connected Billers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>NPCI Direct Network</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Instant Receipt Generation</span>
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
              <div className="bg-[#0f172a] rounded-4xl border border-slate-800 shadow-2xl p-5 sm:p-6 text-left relative overflow-hidden h-[390px] sm:h-[410px] flex flex-col justify-between">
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
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">POST /api/v1/bbps/pay</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-slate-800/80 hover:bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <TypewriterCodeBlock code={sampleJson} isLoaded={isLoaded} colorClass="text-emerald-400" />

                <div
                  style={{ transitionDelay: `${240 + sampleJson.split('\n').length * 35 + 60}ms` }}
                  className={`mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <span>BBPS Central Connected</span>
                  </div>
                  <span>Instant Receipt</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-16 md:py-24 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl space-y-12">
          
          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                One Simple Integration Built for Scale & Reliability
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                Cinoright’s BBPS API gives businesses a fast & secure way to offer bill payment services. Our Bharat Bill Payment System API supports electricity, water, gas, DTH, and mobile recharge, all through one simple, developer-friendly integration built for scale and reliability.
              </p>
            </div>
          </ScrollReveal>

          {/* Biller Categories Strip */}
          <ScrollReveal direction="zoom" delay={100}>
            <div className="pt-2">
              <div className="bg-slate-50 border border-slate-200 rounded-4xl p-6 max-w-4xl mx-auto">
                <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4 text-center">Supported Utility Categories</div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {billerCategories.map((cat, i) => {
                    const CatIcon = cat.icon;
                    return (
                      <div key={i} className="flex flex-col items-center gap-2 p-3 bg-white rounded-3xl border border-slate-100 shadow-xs hover:scale-105 transition-transform">
                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${cat.color}`}>
                          <CatIcon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">{cat.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* What You Get Grid */}
          <div className="pt-4 space-y-6 max-w-5xl mx-auto">
            <ScrollReveal direction="down-from-top" delay={100}>
              <div className="text-center pb-2">
                <h3 className="text-2xl font-bold text-slate-900">What You Get With Cinoright’s BBPS API?</h3>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whatYouGet.map((item, index) => {
                const IconComp = item.icon;
                return (
                  <ScrollReveal key={index} direction="up-from-bottom" delay={index * 100}>
                    <div className="bg-slate-50/60 border border-slate-200/90 rounded-4xl p-6 text-left hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full">
                      <div className={`h-12 w-12 rounded-4xl border ${item.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-105 shrink-0`}>
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                        {item.description}
                      </p>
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
            <div className="rounded-4xl bg-gradient-to-br from-emerald-50 via-white to-orange-50 border border-emerald-100/80 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0">
                <div className="lg:col-span-7 h-64 sm:h-72 lg:h-80 overflow-hidden order-2 lg:order-1">
                  <img
                    src={bbpsApiImg}
                    alt="BBPS API - Bharat Bill Payment System utility payments illustration"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 space-y-4 text-left order-1 lg:order-2">
                  <span className="text-emerald-600 font-black uppercase tracking-widest text-xs">BBPS API in Action</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">
                    Every Utility Bill Paid in Seconds
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    One integration to rule them all — electricity, water, gas, DTH, mobile recharge, and more. Directly connected to the NPCI BBPS network.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-emerald-600 font-extrabold text-sm border-b-2 border-emerald-200 hover:border-emerald-500 pb-0.5 transition-colors"
                  >
                    <span>Start BBPS Integration</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. ABOUT OUR UTILITY BILL PAYMENT API */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 relative">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <ScrollReveal direction="down-from-top" className="lg:col-span-6">
              <div className="text-left space-y-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  About Our Utility Bill Payment API
                </h2>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Our utility Bill Payment API connects your platform directly to the NPCI BBPS network. Whether you are building a fintech business dashboard, our Bill Payment API ensures every transaction is secure and fast, reducing failures and improving customers' trust.
                </p>
                
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#18181b] hover:bg-emerald-600 text-white font-extrabold px-7 py-3.5 rounded-full text-xs tracking-wider transition-all duration-300"
                  >
                    <span>Explore BBPS API Specs</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <ScrollReveal direction="up-from-bottom" delay={100}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-emerald-600 mb-1">150+</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">State & National Billers</div>
                  <div className="text-xs text-slate-500 font-medium">Electricity boards, municipal corporations, water boards across India.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={200}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-emerald-600 mb-1">Instant</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Bill Fetching API</div>
                  <div className="text-xs text-slate-500 font-medium">Fetch due bill amount, customer name, and bill date automatically.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={300}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-emerald-600 mb-1">Auto</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Receipt Generation</div>
                  <div className="text-xs text-slate-500 font-medium">Instant PDF and digital BBPS payment receipts with NPCI reference ID.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={400}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-emerald-600 mb-1">99.9%</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Transaction Success</div>
                  <div className="text-xs text-slate-500 font-medium">Built-in retry mechanism and intelligent failover fallback.</div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 4. LAUNCH YOUR BBPS API INTEGRATION TODAY! - CTA BANNER */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="relative rounded-4xl bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 text-left overflow-hidden">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Launch Your BBPS API Integration Today!
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                    Ready to simplify bill payments for your users? Connect with our team, explore our API documentation, and start your BBPS API integration in just a few days.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-emerald-600 text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                  >
                    <span>Connect With Our Team</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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

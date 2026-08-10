import React from 'react';
import { Link } from 'react-router-dom';
import payoutApiImg from '../../assets/images/services/payout-api.png';
import {
  Zap,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Send,
  Clock,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import TypewriterCodeBlock from '../../components/TypewriterCodeBlock';

export default function PayoutApi() {
  const [copied, setCopied] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const sampleJson = `{
  "status": "SUCCESS",
  "message": "Payout Processed Successfully",
  "data": {
    "transfer_id": "CNRPAY_8892011492",
    "mode": "IMPS",
    "amount": 25000.00,
    "beneficiary": {
      "name": "Rajesh Kumar",
      "account_number": "XXXXXXXX4821",
      "ifsc": "SBIN0001234"
    },
    "utr": "421890123891",
    "settlement_status": "INSTANT_SETTLED",
    "timestamp": "2026-08-05T17:32:00Z"
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const keyFeatures = [
    {
      title: "Bulk Payout Automation",
      description: "Send thousands of payouts with one API. Save time, reduce manual work, and avoid errors.",
      icon: Zap,
      iconBg: "bg-amber-50 text-amber-600 border-amber-100",
      glowColor: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Bulk Upload & Payments",
      description: "Upload multiple payment details and process payouts together, saving time and effort.",
      icon: Send,
      iconBg: "bg-blue-50 text-blue-600 border-blue-100",
      glowColor: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "Auto Reconciliation",
      description: "Track every payout in real time with automatic transaction updates and easy record matching",
      icon: Clock,
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
      glowColor: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Secure Transactions",
      description: "Protect every payout with secure payment processing and reliable transaction controls.",
      icon: RefreshCw,
      iconBg: "bg-purple-50 text-purple-600 border-purple-100",
      glowColor: "from-purple-500/10 to-pink-500/10"
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-12 sm:pb-16 px-3 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-7xl rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>
          
          {/* Background Ambient Spheres */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            
            {/* Left Column: Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-left">

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] overflow-hidden">
                <span
                  style={{ transitionDelay: '80ms' }}
                  className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Trusted Payout API Provider In India
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '180ms' }}
                    className={`inline-block mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    For
                  </span>
                  
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Instant Payments
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Power your Payouts with India’s trusted Payout API Provider! Cinoright helps businesses automate disbursements with speed and credibility. Funds reach recipients within seconds, not days.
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

              {/* Feature Badges */}
              <div
                style={{ transitionDelay: '550ms' }}
                className={`pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-bold text-slate-600 border-t border-slate-300/60 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Sub-second Processing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>24x7 IMPS & UPI</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Bank-Grade Encryption</span>
                </div>
              </div>

            </div>

            {/* Right Column: Code Snippet Card */}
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
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">POST /api/v1/payout</span>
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
                    <span>API Online & Ready</span>
                  </div>
                  <span>Latency &lt; 200ms</span>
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
              <span className="text-amber-600 font-black uppercase tracking-widest text-xs">Payout API Provider in India</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Automate Disbursements with Speed and Credibility
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                Cinoright is a leading Payout API provider in India, helping businesses automate disbursements with speed and credibility. Whether you are an enterprise or startup, our instant Payout API solution ensures your funds reach recipients within seconds, not in days.
              </p>
            </div>
          </ScrollReveal>

          {/* Grid of Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {keyFeatures.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <ScrollReveal key={idx} direction="up-from-bottom" delay={idx * 80}>
                  <div className="group relative p-6 rounded-4xl border border-slate-200 bg-slate-50/50 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-left overflow-hidden h-full">
                    <div className={`absolute top-0 right-0 h-24 w-24 bg-gradient-to-br ${feat.glowColor} blur-2xl rounded-full -mr-6 -mt-6 group-hover:scale-125 transition-transform duration-300`}></div>
                    
                    <div className={`h-12 w-12 rounded-4xl border ${feat.iconBg} flex items-center justify-center mb-5 shrink-0 transition-transform group-hover:scale-105`}>
                      <IconComp className="h-6 w-6" />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-brand-primary transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>
      {/* IMAGE SHOWCASE SECTION */}
      <section className="py-10 md:py-14 px-4 bg-white">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="rounded-[36px] bg-gradient-to-br from-amber-50 via-white to-orange-50 border border-amber-100/80 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0">
                <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 space-y-4 text-left">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">
                    One API, Infinite Payout Possibilities
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    From bulk salary disbursements to real-time vendor settlements Cinoright's Payout API powers every financial workflow your business demands.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-amber-600 font-extrabold text-sm border-b-2 border-amber-200 hover:border-amber-500 pb-0.5 transition-colors"
                  >
                    <span>Talk to our API team</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="lg:col-span-7 h-64 sm:h-72 lg:h-80 overflow-hidden">
                  <img
                    src={payoutApiImg}
                    alt="Payout API - Instant bank transfer dashboard illustration"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. BUILT FOR EVERY BUSINESS NEED (DETAILED DEEP DIVE) */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 relative">
        <div className="mx-auto max-w-7xl space-y-16">
          
          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Built for Every Business Need
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-semibold leading-relaxed">
                We combine security and speed everything a modern business needs from a payout partner.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Bulk Payout API */}
            <ScrollReveal direction="up-from-bottom" delay={100}>
              <div className="bg-white border border-slate-200/90 rounded-4xl p-8 shadow-xs hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between text-left group h-full">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-4xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center font-black">
                    <Zap className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    Bulk Payout API for Businesses
                  </h3>
                  <p className="text-slate-600 text-sm font-medium leading-relaxed">
                    Our bulk Payout API for businesses allows you to process thousands of transactions with a single click, saving time and reducing manual errors. With seamless UPI and IMPS Payout API integration, you can send money instantly across wallets and banks at any time.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center gap-2 text-xs font-bold text-amber-600">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Single-Click Batch Execution</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Vendor Payments & Instant Settlement */}
            <ScrollReveal direction="up-from-bottom" delay={200}>
              <div className="bg-white border border-slate-200/90 rounded-4xl p-8 shadow-xs hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between text-left group h-full">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-4xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center font-black">
                    <RefreshCw className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    API for Vendor Payments
                  </h3>
                  <p className="text-slate-600 text-sm font-medium leading-relaxed">
                    Our API for Vendor Payments simplifies obtaining and settlement cycles, keeping your operations smooth and transparent. Every transaction runs on Payout API with instant settlement, giving you real-time visibility and control over cash flow.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center gap-2 text-xs font-bold text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Real-time Cash Flow Visibility</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 3: Security & Speed Combined */}
            <ScrollReveal direction="up-from-bottom" delay={300}>
              <div className="bg-white border border-slate-200/90 rounded-4xl p-8 shadow-xs hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between text-left group h-full">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-4xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Security & Speed Combined
                  </h3>
                  <p className="text-slate-600 text-sm font-medium leading-relaxed">
                    We combine security and speed — everything modern business needs from a payout partner. Built with multi-layer authorization, encryption protocols, and real-time webhook callback listeners.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center gap-2 text-xs font-bold text-blue-600">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>256-bit Bank-Grade Encryption</span>
                </div>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="relative rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 text-left overflow-hidden">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Get the Payouts API that Simplifies Payouts
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                    Say goodbye to late payments. We provide a Payout API with instant Settlement, so you have complete control over timing and transparency. Contact us today to get started with Cinoright! Integrate our Payout API and experience faster, smarter payments.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                  >
                    <span>Get Started Now</span>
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

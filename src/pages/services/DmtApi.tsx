import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  Copy,
  Check,
  Smartphone,
  Server,
  Building2
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import TypewriterCodeBlock from '../../components/TypewriterCodeBlock';

export default function DmtApi() {
  const [copied, setCopied] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const sampleJson = `{
  "status": "SUCCESS",
  "message": "DMT Money Transfer Completed",
  "data": {
    "remitter_phone": "9876543210",
    "beneficiary_account": "91827364501",
    "ifsc_code": "HDFC0000128",
    "amount": 4990.00,
    "bank_rrn": "421980124412",
    "transfer_mode": "IMPS",
    "timestamp": "2026-08-05T17:34:00Z"
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whyChooseList = [
    {
      title: "Fast Domestic Money Transfer",
      description: "Transfer money to any bank account across India 24x7 with sub-second execution speeds.",
      icon: Zap,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Wide Bank Network",
      description: "Support for all public, private, and rural cooperative banks across India via IMPS/NEFT/RTGS.",
      icon: Building2,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "High Security & Compliance",
      description: "Encrypted API transactions with multi-factor authentication for maximum compliance and safety.",
      icon: ShieldCheck,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      title: "High Uptime & Bank-level Security",
      description: "Redundant banking node infrastructure with automated failover, ensuring maximum availability.",
      icon: Server,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      title: "Easy Integration for Fintech",
      description: "Developer-friendly REST APIs with comprehensive SDKs, sandbox environment, and code samples.",
      icon: Smartphone,
      color: "bg-teal-50 text-teal-600 border-teal-100"
    },
    {
      title: "Dedicated Technical Support",
      description: "24/7 expert technical assistance and a dedicated account manager for smooth onboarding.",
      icon: Users,
      color: "bg-rose-50 text-rose-600 border-rose-100"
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
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-pink-500/10 blur-3xl pointer-events-none"></div>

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
                  Boost Every Transaction With
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Trusted DMT API Solutions
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Boost your business with Cinoright DMT API provider in India. Enable instant bank transfers through secure APIs with easy integration, high success rates, and reliable support.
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
                  <span>Start DMT Integration</span>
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
                  <span>IMPS · NEFT · RTGS</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Any Bank in India</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>24x7 Availability</span>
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
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">POST /api/v1/dmt/transfer</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-slate-800/80 hover:bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <TypewriterCodeBlock code={sampleJson} isLoaded={isLoaded} colorClass="text-purple-400" />

                <div
                  style={{ transitionDelay: `${240 + sampleJson.split('\n').length * 35 + 60}ms` }}
                  className={`mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-purple-400">
                    <span>IMPS Enabled</span>
                  </div>
                  <span>Credited Instantly</span>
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
                Grow Your Business with Reliable DMT API
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                Cinoright is a trusted DMT API provider in India, offering secure and high-speed money transfer solutions for fintech companies, digital platforms, and payment businesses. Our Domestic Money Transfer API helps you send money quickly through multiple banking channels.
              </p>
              <p className="text-slate-600 text-base font-medium leading-relaxed">
                With easy DMT API integration, businesses can launch reliable transfer services, enhance customer experience, and manage transactions with ease.
              </p>
            </div>
          </ScrollReveal>

          {/* Transfer Modes Strip */}
          <ScrollReveal direction="zoom" delay={100}>
            <div className="max-w-4xl mx-auto">
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6">
                <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4 text-center">Supported Transfer Modes</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-purple-100 rounded-4xl p-5 text-center shadow-xs hover:scale-105 transition-transform">
                    <div className="text-xl font-black text-purple-600 mb-1">IMPS</div>
                    <div className="text-xs font-bold text-slate-700 mb-1">Instant Payment Service</div>
                    <div className="text-xs text-slate-500 font-medium">24x7, Real-time settlement</div>
                  </div>
                  <div className="bg-white border border-blue-100 rounded-4xl p-5 text-center shadow-xs hover:scale-105 transition-transform">
                    <div className="text-xl font-black text-blue-600 mb-1">NEFT</div>
                    <div className="text-xs font-bold text-slate-700 mb-1">National Electronic Fund Transfer</div>
                    <div className="text-xs text-slate-500 font-medium">Batch-based, Low-cost transfer</div>
                  </div>
                  <div className="bg-white border border-emerald-100 rounded-4xl p-5 text-center shadow-xs hover:scale-105 transition-transform">
                    <div className="text-xl font-black text-emerald-600 mb-1">RTGS</div>
                    <div className="text-xs font-bold text-slate-700 mb-1">Real-time Gross Settlement</div>
                    <div className="text-xs text-slate-500 font-medium">High-value, Same-day transfers</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 3. WHY BUSINESSES CHOOSE US */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 relative">
        <div className="mx-auto max-w-6xl space-y-10">
          
          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Why Businesses Choose DMT API Provider India?
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseList.map((item, index) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={index} direction="up-from-bottom" delay={index * 100}>
                  <div className="bg-white border border-slate-200/90 rounded-4xl p-7 text-left hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
                    <div className={`h-12 w-12 rounded-4xl border ${item.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-105 shrink-0`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">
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
      </section>

      {/* 4. SIMPLIFY PAYMENTS SECTION */}
      <section className="py-16 md:py-24 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <ScrollReveal direction="down-from-top" className="lg:col-span-6">
              <div className="text-left space-y-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Simplify Payments with DMT API Provider India
                </h2>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  We offer a strong Domestic Money Transfer API designed for fast, secure, and seamless money transfers. Whether you need Instant Money Transfer, IMPS Money Transfer, or NEFT Money Transfer API solution we help businesses deliver reliable payment services.
                </p>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Smooth performance and easy scalability are built into every layer of our infrastructure.
                </p>
                
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#18181b] hover:bg-purple-600 text-white font-extrabold px-7 py-3.5 rounded-full text-xs tracking-wider transition-all duration-300"
                  >
                    <span>View API Documentation</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <ScrollReveal direction="up-from-bottom" delay={100}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-purple-600 mb-1">₹50K</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Per Txn Limit (IMPS)</div>
                  <div className="text-xs text-slate-500 font-medium">High transaction limits for business-level use cases.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={200}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-purple-600 mb-1">Instant</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Beneficiary Validation</div>
                  <div className="text-xs text-slate-500 font-medium">Verify account number and IFSC before every transfer.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={300}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-purple-600 mb-1">Auto</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Retry on Failure</div>
                  <div className="text-xs text-slate-500 font-medium">Smart retry logic routes through alternate banking nodes.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={400}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-purple-600 mb-1">Live</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Transaction Reports</div>
                  <div className="text-xs text-slate-500 font-medium">Detailed ledger, UTR tracking, and downloadable reports.</div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="relative rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 text-left overflow-hidden">

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Start Your DMT API Integration With Cinoright
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                    Partner with Cinoright, a trusted DMT API Provider in India, and launch secure, fast, and scalable money transfer services for your customers today.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-purple-600 text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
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

import React from 'react';
import { Link } from 'react-router-dom';
import upiCollectionsImg from '../../assets/images/services/upi-collections-api.png';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Building2,
  Copy,
  Check,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import TypewriterCodeBlock from '../../components/TypewriterCodeBlock';

export default function UpiCollectionsApi() {
  const [copied, setCopied] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const sampleJson = `{
  "status": "SUCCESS",
  "message": "UPI Collection Request Generated",
  "data": {
    "collection_id": "UPI_COL_9918204",
    "vpa": "cinoright@bank",
    "amount": 1500.00,
    "qr_code_url": "https://api.cinoright.com/qr/9918204.png",
    "deep_link": "upi://pay?pa=cinoright@bank&am=1500.00&tr=9918204",
    "expiry_seconds": 300,
    "settlement_type": "REALTIME"
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const benefitsList = [
    {
      title: "Bulk Processing in Seconds",
      description: "Disburse and collect high-volume UPI transactions instantly across thousands of customers simultaneously.",
      icon: Zap,
      color: "bg-cyan-50 text-cyan-600 border-cyan-100"
    },
    {
      title: "Secure & RBI Compliant",
      description: "Built with bank-grade 256-bit encryption and strict RBI compliance for maximum peace of mind.",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "Instant Real-Time Disbursement",
      description: "Instantaneous fund routing with real-time webhooks ensuring immediate ledger updates.",
      icon: CheckCircle2,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Automated Salaries & Vendor Payments",
      description: "Automate recurring payrolls, vendor settlements, customer refunds, and affiliate payouts automatically.",
      icon: Building2,
      color: "bg-purple-50 text-purple-600 border-purple-100"
    },
    {
      title: "Scalable for Businesses of All Sizes",
      description: "Designed for high throughput to effortlessly handle peak surge volumes for startups and enterprises alike.",
      icon: TrendingUp,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-12 sm:pb-16 px-3 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-[1300px] rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>
          
          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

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
                  Reliable UPI Collections API
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '180ms' }}
                    className={`inline-block mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    For Your
                  </span>
                  
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Business
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Seamless UPI Payments and Simplified for Your Business. Automate vendor payments, collections, and disbursements instantly with a reliable UPI Payout API. Start integrating today!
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
                  <span>Start Integrating Today</span>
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
                  <span>Dynamic QR & VPA</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>RBI Compliant Architecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Sub-Second Callback</span>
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
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">POST /api/v1/upi/collect</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-slate-800/80 hover:bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <TypewriterCodeBlock code={sampleJson} isLoaded={isLoaded} colorClass="text-cyan-400" />

                <div
                  style={{ transitionDelay: `${240 + sampleJson.split('\n').length * 35 + 60}ms` }}
                  className={`mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-cyan-400">
                    <span>UPI Stack Active</span>
                  </div>
                  <span>Response &lt; 150ms</span>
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
                Fast and Automated Fund Disbursement at Scale
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                Cinoright is a trusted UPI Payout API provider in India, enabling businesses to send payments to vendors, employees, and customers. Our bulk UPI Payout API for businesses ensures fast and automated fund disbursement at scale.
              </p>
            </div>
          </ScrollReveal>

          {/* Benefits Grid */}
          <div className="pt-4 space-y-6 max-w-5xl mx-auto">
            <ScrollReveal direction="down-from-top" delay={100}>
              <div className="text-center pb-2">
                <h3 className="text-2xl font-bold text-slate-900">Benefits of Our UPI Payout API</h3>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefitsList.map((item, index) => {
                const IconComp = item.icon;
                return (
                  <ScrollReveal key={index} direction="up-from-bottom" delay={index * 100}>
                    <div className="bg-slate-50/60 border border-slate-200/90 rounded-4xl p-6 text-left hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full">
                      <div className={`h-12 w-12 rounded-4xl border ${item.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-105 shrink-0`}>
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}

              {/* Extra Summary Feature Card */}
              <ScrollReveal direction="up-from-bottom" delay={500}>
                <div className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white rounded-[28px] p-6 text-left shadow-lg flex flex-col justify-between h-full">
                  <div className="space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <h4 className="text-lg font-bold">End-to-End Automation</h4>
                    <p className="text-xs sm:text-sm text-cyan-100 font-medium leading-relaxed">
                      Zero manual intervention required. Automated webhooks and instant callback triggers keep systems 100% in sync.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/20 text-xs font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Ready for Integration</span>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>

        </div>
      </section>

      {/* IMAGE SHOWCASE SECTION */}
      <section className="py-10 md:py-14 px-4 bg-white">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="rounded-[36px] bg-gradient-to-br from-cyan-50 via-white to-blue-50 border border-cyan-100/80 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0">
                <div className="lg:col-span-7 h-64 sm:h-72 lg:h-80 overflow-hidden order-2 lg:order-1">
                  <img
                    src={upiCollectionsImg}
                    alt="UPI Collections API - QR code payment flow illustration"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 space-y-4 text-left order-1 lg:order-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">
                    Collect Payments via UPI Instantly & Securely
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Generate dynamic UPI QR codes or VPA payment links and collect money from customers in real-time, with instant webhook confirmations.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-cyan-600 font-extrabold text-sm border-b-2 border-cyan-200 hover:border-cyan-500 pb-0.5 transition-colors"
                  >
                    <span>Start integrating today</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. WHY CHOOSE CINORIGHT */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 relative">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <ScrollReveal direction="down-from-top" className="lg:col-span-6">
              <div className="text-left space-y-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Why Choose Cinoright UPI Payout API?
                </h2>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Cinoright UPI Payout API is built for accuracy and reliability. With detailed documentation and dedicated integration services, businesses can automate distribution effortlessly.
                </p>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  From enterprises to startups, our API supports high-volume payouts with minimal failures and complete transparency.
                </p>
                
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#18181b] hover:bg-cyan-600 text-white font-extrabold px-7 py-3.5 rounded-full text-xs tracking-wider transition-all duration-300"
                  >
                    <span>Explore Developer Docs</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <ScrollReveal direction="up-from-bottom" delay={100}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-cyan-600 mb-1">99.9%</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Success SLA</div>
                  <div className="text-xs text-slate-500 font-medium">Smart routing across multiple banking nodes ensures high transaction success.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={200}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-cyan-600 mb-1">24x7</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Always-on API</div>
                  <div className="text-xs text-slate-500 font-medium">Disburse payouts on weekends, bank holidays, and outside office hours seamlessly.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={300}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-cyan-600 mb-1">1-Click</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Batch Disburse</div>
                  <div className="text-xs text-slate-500 font-medium">Upload CSV or trigger bulk API payload for thousands of payouts in one click.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={400}>
                <div className="bg-white border border-slate-200 p-5 rounded-4xl shadow-xs h-full">
                  <div className="text-2xl font-black text-cyan-600 mb-1">Instant</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Webhook Callback</div>
                  <div className="text-xs text-slate-500 font-medium">Real-time status updates delivered straight to your server endpoint.</div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 4. READY TO AUTOMATE YOUR PAYOUTS - CTA BANNER */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="relative rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 text-left overflow-hidden">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Ready to Automate Your Payouts?
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                    Get started with Cinoright UPI Collection API today. Contact our team to explore full API documentation and sandbox access.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-cyan-600 text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                  >
                    <span>Connect With Our Team</span>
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

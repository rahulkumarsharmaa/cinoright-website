import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Zap,
  Users,
  BarChart3,
  Lock,
  TrendingUp,
  Cpu,
  Wallet,
  Sparkles,
  ChevronDown,
  Smartphone,
  CreditCard,
  QrCode as QrIcon,
  Send
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';

export default function B2cFintechSoftware() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: "App Success Rate", value: "99.98%", icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
    { label: "Payment Latency", value: "< 80ms", icon: Zap, color: "text-amber-600 bg-amber-50 border-amber-100" },
    { label: "Consumer Wallet", value: "Instant P2P", icon: Wallet, color: "text-cyan-600 bg-cyan-50 border-cyan-100" },
    { label: "App Security", value: "256-Bit SSL", icon: Lock, color: "text-purple-600 bg-purple-50 border-purple-100" }
  ];

  const powerfulFeatures = [
    {
      id: "01",
      title: "Fintech Mobile App Development",
      description: "Custom iOS and Android consumer mobile apps designed with intuitive UI/UX, fast navigation, biometric login, and instant payment flows.",
      icon: Smartphone,
      badge: "Mobile Apps",
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      id: "02",
      title: "Digital Payment Platforms",
      description: "Unified B2C payment gateway integration supporting UPI QR payments, credit/debit cards, net banking, and instant wallet recharges.",
      icon: CreditCard,
      badge: "Payment Gateway",
      color: "bg-indigo-50 text-indigo-600 border-indigo-100"
    },
    {
      id: "03",
      title: "Customer Wallet & P2P Transfers",
      description: "Empower end-users to hold digital funds, transfer money instantly to friends or merchants, and manage personal expenses effortlessly.",
      icon: Wallet,
      badge: "Digital Wallet",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      id: "04",
      title: "Scalable Consumer Architecture",
      description: "Cloud-native backend engineered to support high-concurrency peak traffic, holiday sale rushes, and millions of active app users.",
      icon: Cpu,
      badge: "High Scale",
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      id: "05",
      title: "Advanced Security & Encryption",
      description: "Bank-grade PCI-DSS compliance, device binding, 2FA biometric verification, and automated anomaly detection for total confidentiality.",
      icon: Lock,
      badge: "Bank Security",
      color: "bg-rose-50 text-rose-600 border-rose-100"
    },
    {
      id: "06",
      title: "Real-Time Transaction Analytics",
      description: "Comprehensive analytics for consumer spending habits, automated digital receipt generation, instant SMS alerts, and app notifications.",
      icon: BarChart3,
      badge: "User Analytics",
      color: "bg-cyan-50 text-cyan-600 border-cyan-100"
    },
    {
      id: "07",
      title: "Loyalty, Cashbacks & Rewards",
      description: "Built-in gamified rewards engine to issue instant cashbacks, promo codes, referral bonuses, and customer loyalty rewards.",
      icon: Sparkles,
      badge: "Customer Engagement",
      color: "bg-purple-50 text-purple-600 border-purple-100"
    }
  ];

  const trustCards = [
    {
      title: "Customer-Focused Solutions",
      desc: "Designed around modern consumer expectations with sub-second payment speed, zero lag, and instant payment confirmations.",
      icon: Users,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Strict Confidentiality & Compliance",
      desc: "End-to-end data encryption, strict privacy safeguards, and complete regulatory compliance to protect user financial data.",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "Seamless Payment Flows",
      desc: "Simplified 1-click checkout, dynamic QR code scanner, and instant UPI collect requests for friction-free consumer payments.",
      icon: Zap,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      title: "Continuous Business Growth",
      desc: "Expand your market reach, increase user retention, and build long-term brand equity with reliable B2C software.",
      icon: TrendingUp,
      color: "bg-purple-50 text-purple-600 border-purple-100"
    }
  ];

  const faqs = [
    {
      q: "What is Cinoright's B2C Fintech Software?",
      a: "Cinoright B2C Fintech Software is a customer-focused digital payment and financial application platform that enables businesses to launch mobile wallets, payment apps, and consumer financial services."
    },
    {
      q: "Does Cinoright build custom iOS & Android mobile payment apps?",
      a: "Yes! We specialize in native and cross-platform mobile application development (iOS & Android) with custom UI/UX design, payment gateway integration, and biometric login security."
    },
    {
      q: "Is consumer data safe and confidential?",
      a: "Absolutely. Our software adheres to strict security protocols including PCI-DSS compliance, 256-bit encryption, tokenized transactions, and device binding."
    },
    {
      q: "How fast can we launch our B2C fintech payment platform?",
      a: "With our modular architecture and pre-built payment APIs, we can help you deploy your customized B2C fintech software in record time."
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (SEAMLESS WHITE BACKGROUND) */}
      {/* ========================================================================= */}
      <section className="relative pt-6 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        
        {/* Subtle Background Glow Spheres */}
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

        <div className={`max-w-7xl mx-auto relative z-10 transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-7 text-left">

              {/* Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12] overflow-hidden">
                <span
                  style={{ transitionDelay: '80ms' }}
                  className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Build Smarter <span className="text-brand-primary">B2C</span>
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '180ms' }}
                    className={`inline-block text-brand-primary mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Fintech Software
                  </span>
                  
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-slate-900 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  > 
                    For Seamless Digital Payments 
                  </span>
                </span>
              </h1>

              {/* Subheadline */}
              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-xl font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Empower your business with secure B2C fintech software built by Cinoright. Deliver faster payments, better customer experiences, and scalable digital financial solutions.
              </p>

              {/* Buttons */}
              <div
                style={{ transitionDelay: '520ms' }}
                className={`pt-2 flex flex-wrap items-center gap-4 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
                }`}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 bg-[#18181b] hover:bg-brand-primary text-white px-8 py-4 rounded-full font-extrabold text-sm sm:text-base shadow-lg transition-all duration-200 group cursor-pointer"
                >
                  <span>Get Started Today!</span>
                  <div className="h-7 w-7 rounded-full bg-brand-primary group-hover:bg-white flex items-center justify-center transition-colors">
                    <ArrowRight className="h-4 w-4 text-white group-hover:text-brand-primary transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </div>

            </div>

            {/* Right Column: Custom Built B2C Consumer App Mockup */}
            <div
              style={{ transitionDelay: '450ms' }}
              className={`lg:col-span-5 relative transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
              }`}
            >
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#0f172a] text-white p-6 sm:p-7 shadow-2xl border border-slate-800 space-y-6 relative overflow-hidden text-left">
                
                {/* Background Glow */}
                <div className="absolute top-0 right-0 h-64 w-64 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>

                {/* App Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-bold">
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">Cinoright B2C Pay</h4>
                      
                    </div>
                  </div>
                </div>

                {/* User Wallet Balance Card */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-primary to-blue-600 text-white space-y-2 shadow-lg">
                  <div className="flex items-center justify-between text-xs opacity-90 font-medium">
                    <span>Available Consumer Wallet Balance</span>
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div className="text-2xl font-black">₹ 24,850.00</div>
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span>john doe</span>
                    <span className="font-mono text-cyan-200">KYC VERIFIED</span>
                  </div>
                </div>

                {/* Quick Consumer Actions */}
                <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/70 flex flex-col items-center gap-1">
                    <QrIcon className="h-4 w-4 text-cyan-400" />
                    <span className="text-[10px] text-slate-300">Scan QR</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/70 flex flex-col items-center gap-1">
                    <Send className="h-4 w-4 text-emerald-400" />
                    <span className="text-[10px] text-slate-300">Send P2P</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/70 flex flex-col items-center gap-1">
                    <CreditCard className="h-4 w-4 text-amber-400" />
                    <span className="text-[10px] text-slate-300">Bills</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/70 flex flex-col items-center gap-1">
                    <Sparkles className="h-4 w-4 text-purple-400" />
                    <span className="text-[10px] text-slate-300">Rewards</span>
                  </div>
                </div>

                {/* Consumer Transaction Feed */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-300 font-medium">UPI Merchant Payment</span>
                  </div>
                  <span className="text-emerald-400 font-bold font-mono"> SUCCESS</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 2. METRICS BAR */}
      {/* ========================================================================= */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((st, idx) => {
              const Icon = st.icon;
              return (
                <ScrollReveal key={idx} direction="up-from-bottom" delay={idx * 80}>
                  <div className="p-5 rounded-4xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-4 text-left h-full">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center border ${st.color} shrink-0`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-black text-slate-900">{st.value}</div>
                      <div className="text-xs text-slate-500 font-bold">{st.label}</div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 3. END-TO-END B2C FINTECH SOLUTIONS SECTION */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <ScrollReveal direction="zoom">
          <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f172a] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  End-to-End B2C Fintech Software Solutions
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                  Cinoright offers reliable B2C fintech software solutions that help businesses deliver secure and convenient financial services. Our expertise in Fintech software development includes payment platforms, mobile applications, and customer-focused digital solutions that enhance user experience, transactions, and support business growth through modern technology.
                </p>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-brand-primary/30 transition-all cursor-pointer"
                >
                  <span>Request B2C App Demo</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>


      {/* ========================================================================= */}
      {/* 4. POWERFUL FEATURES OF OUR B2C FINTECH SOFTWARE */}
      {/* ========================================================================= */}

      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <ScrollReveal direction="down-from-top">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Powerful Features of Our <span className="text-brand-primary">B2C Fintech Software</span>
            </h2>
            <p className="text-slate-600 text-base font-medium">
              Our B2C Payment Software and digital Payment software are developed for seamless performance. As a trusted Fintech Software Development Company, we develop Consumer Fintech Software and support fintech App Development with scalable architecture, advanced security, and user-friendly experiences for modern businesses.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {powerfulFeatures.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <ScrollReveal key={item.id} direction="up-from-bottom" delay={(idx % 3) * 100}>
                <div className="group rounded-4xl bg-white p-7 border border-slate-200/90 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`h-12 w-12 rounded-4xl flex items-center justify-center border ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-primary transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-slate-400 group-hover:text-brand-primary transition-colors">
                    <span>FEATURE {item.id}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 5. WHY BUSINESSES TRUST OUR B2C FINTECH SOLUTIONS */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-5">

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Businesses Trust Our B2C Fintech App Development
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
              Cinoright delivers trusted consumer fintech software solutions with modern technology, high security, and seamless performance for long-term customer satisfaction and business growth.
            </p>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-primary text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                <span>Consult Our Mobile B2C Team</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="p-6 rounded-4xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className={`h-10 w-10 rounded-4xl flex items-center justify-center border ${card.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base">{card.title}</h3>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      {/* ========================================================================= */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8 text-left">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              Have questions about launching your B2C Fintech Software platform? We've got answers.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs transition-all duration-200"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-base sm:text-lg cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-5 w-5 text-brand-primary shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed font-medium border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* 7. READY TO LAUNCH YOUR B2C FINTECH PLATFORM? (CTA BANNER) */}
      {/* ========================================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-[36px] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-black text-white p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden text-center">
          
          <div className="absolute -top-24 -left-24 h-96 w-96 bg-brand-primary/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 h-96 w-96 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Ready to Launch Your B2C Fintech Platform?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
              Partner with Cinoright to build innovative B2C Fintech Software that improves customer satisfaction, simplifies digital payments, and boosts your business growth with confidentiality.
            </p>
            
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-brand-primary hover:bg-brand-primary-hover text-white px-8 py-4 rounded-full font-extrabold text-sm sm:text-base shadow-xl shadow-brand-primary/30 transition-all duration-200 group cursor-pointer"
              >
                <span>Partner With Cinoright Now</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

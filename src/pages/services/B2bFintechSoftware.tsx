import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Zap,
  Users,
  BarChart3,
  LayoutDashboard,
  Layers,
  Headphones,
  Building2,
  Lock,
  Globe,
  TrendingUp,
  Cpu,
  Wallet,
  Activity,
  ChevronDown,
  Server,
  Code2,
  Smartphone,
  FileText,
  Send,
  CreditCard,
  Check,
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';

export default function B2bFintechSoftware() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeModule, setActiveModule] = useState<string>('aeps');
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: "Uptime SLA", value: "99.99%", icon: Server, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
    { label: "API Latency", value: "< 100ms", icon: Zap, color: "text-amber-600 bg-amber-50 border-amber-100" },
    { label: "Daily Volume", value: "1M+", icon: Activity, color: "text-cyan-600 bg-cyan-50 border-cyan-100" },
    { label: "Tech Support", value: "24/7 Live", icon: Headphones, color: "text-purple-600 bg-purple-50 border-purple-100" }
  ];

  const whyChooseList = [
    {
      id: "01",
      title: "Secure & Scalable Platform",
      description: "Bank-level 256-bit AES encryption, multi-factor authentication, and cloud auto-scaling infrastructure to handle millions of transactions without downtime.",
      icon: ShieldCheck,
      badge: "Bank-Grade Security",
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      id: "02",
      title: "Easy Partner & User Management",
      description: "Hierarchical role-based access control (Admin > Master Distributor > Distributor > Retailer). Easily onboard, configure commission structures, and track network performance.",
      icon: Users,
      badge: "Hierarchy Engine",
      color: "bg-indigo-50 text-indigo-600 border-indigo-100"
    },
    {
      id: "03",
      title: "Fast API Integration",
      description: "Developer-friendly REST APIs with comprehensive documentation, Postman collections, SDKs, and sandbox environments for seamless zero-friction integration.",
      icon: Zap,
      badge: "Instant Setup",
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      id: "04",
      title: "Real-Time Transaction Monitoring",
      description: "Live transaction tracking, automated instant ledger updates, webhook notifications, and automated fraud detection triggers to safeguard your operations.",
      icon: BarChart3,
      badge: "Live Ledger",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      id: "05",
      title: "Smart Admin Dashboard",
      description: "Comprehensive central command center featuring real-time revenue graphs, instant margin calculations, custom surcharge rules, and automated dispute resolution tools.",
      icon: LayoutDashboard,
      badge: "Full Control",
      color: "bg-rose-50 text-rose-600 border-rose-100"
    },
    {
      id: "06",
      title: "Multi-Service Fintech Solutions",
      description: "Unified single-window platform combining AEPS cash withdrawal, BBPS utility bill payments, Domestic Money Transfers (DMT), recharge APIs, and PAN verifications.",
      icon: Layers,
      badge: "All-In-One",
      color: "bg-cyan-50 text-cyan-600 border-cyan-100"
    },
    {
      id: "07",
      title: "24/7 Technical Support",
      description: "Dedicated account managers and 24/7 technical desk ensuring maximum platform availability, continuous software updates, and rapid issue resolution.",
      icon: Headphones,
      badge: "Always Available",
      color: "bg-purple-50 text-purple-600 border-purple-100"
    }
  ];

  const modules = [
    {
      id: 'aeps',
      title: 'AEPS & Biometric Banking',
      icon: FingerprintIcon,
      details: [
        'Aadhaar Cash Withdrawal (CW) & Balance Inquiry (BI)',
        'Mini Statement generation across all major Indian banks',
        'Aadhaar Pay integration for higher daily transaction limits',
        'Real-time biometric device SDK driver support (Mantra, Morpho, Startek)'
      ]
    },
    {
      id: 'bbps',
      title: 'BBPS Utility Payment Engine',
      icon: FileText,
      details: [
        'Electricity, Gas, Water & Municipal Tax bill payments',
        'Postpaid Mobile, Broadband & Landline bill collections',
        'FASTag recharge, Cable TV & Loan Repayment collections',
        'Instant bill fetch & presentation with automated receipt generation'
      ]
    },
    {
      id: 'dmt',
      title: 'Money Transfer & Payouts',
      icon: Wallet,
      details: [
        'Instant Domestic Money Transfer (DMT) across all Indian banks',
        'Sender registration & OTP biometric validation',
        'Automated vendor payouts & retailer wallet settlements',
        'High success rate banking routing algorithm'
      ]
    },
    {
      id: 'recharge',
      title: 'Recharge & Verification APIs',
      icon: Smartphone,
      details: [
        'Prepaid mobile recharge for Jio, Airtel, Vi, BSNL',
        'DTH recharges with plan fetch & customer info lookup',
        'Instant PAN Card & Bank Account verification APIs',
        'Automated commission calculation & instant margin credit'
      ]
    }
  ];

  const trustCards = [
    {
      title: "Modern Architecture",
      desc: "Cloud-native microservices architecture ensuring lightning-fast execution and zero single points of failure.",
      icon: Cpu,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Strong Security",
      desc: "Encrypted data pipelines, bank-grade tokenization, and strict regulatory compliance built directly into the core.",
      icon: Lock,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "Seamless Performance",
      desc: "High throughput engine processing thousands of concurrent transactions with sub-second API execution rates.",
      icon: TrendingUp,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      title: "Long-Term Scalability",
      desc: "Designed to grow effortlessly with your business—supporting unlimited agents, distributors, and daily volumes.",
      icon: Globe,
      color: "bg-purple-50 text-purple-600 border-purple-100"
    }
  ];

  const faqs = [
    {
      q: "What is Cinoright's B2B Fintech Software?",
      a: "Cinoright B2B Fintech Software is an enterprise-grade digital financial services platform that enables businesses to offer AEPS, BBPS bill payments, money transfers, recharges, and payouts under their own brand with a unified admin portal."
    },
    {
      q: "Can I customize the platform with my own branding?",
      a: "Yes! Our platform supports full white-label customization including custom domain setup, logo integration, personalized brand colors, and tailored receipt layouts."
    },
    {
      q: "How easy is it to manage distributors and retailers?",
      a: "Our smart admin dashboard provides a multi-tier hierarchy engine (Admin > Master Distributor > Distributor > Retailer). You can easily set custom commissions, manage credit limits, track live transactions, and download detailed financial reports."
    },
    {
      q: "What technical support do you provide after launch?",
      a: "We provide 24/7 technical support, regular system updates, security patches, continuous uptime monitoring, and a dedicated technical account manager."
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">

      {/* ========================================================================= */}
      {/* 1. SEAMLESS WHITE HERO SECTION (MATCHING WEBSITE BG) */}
      {/* ========================================================================= */}
      <section className="relative pt-6 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        
        {/* Ambient Light Accent Glows */}
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

        <div className={`max-w-7xl mx-auto relative z-10 transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-7 text-left">
              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12] overflow-hidden">
                <span
                  style={{ transitionDelay: '80ms' }}
                  className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Boost Your Business With
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '180ms' }}
                    className={`inline-block mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Reliable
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

              {/* Description */}
              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-xl font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Launch a secure and feature-rich B2B Fintech Software platform with Cinoright. Automate financial services, manage your members, and grow your business faster.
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

            {/* Right Column: Custom Built Pixel-Perfect Dashboard Component (Matching Seamless White BG) */}
            <div
              style={{ transitionDelay: '450ms' }}
              className={`lg:col-span-5 relative transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
              }`}
            >
              
              <div className="rounded-4xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#0f172a] text-white p-6 sm:p-7 shadow-2xl border border-slate-800 space-y-6 relative overflow-hidden text-left">

                {/* Dashboard Top Header Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-brand-primary text-white flex items-center justify-center font-bold">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">Cinoright Admin Panel</h4>
                      <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                        SYSTEM ACTIVE (v4.5)
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-[11px] font-bold border border-brand-primary/30">
                    B2B Enterprise
                  </span>
                </div>

                {/* Metric Summary Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/70 space-y-1">
                    <div className="text-[11px] text-slate-400 font-semibold">Total Volume</div>
                    <div className="text-lg font-black text-white">₹48,50,000</div>
                    <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> +18.4% this month
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/70 space-y-1">
                    <div className="text-[11px] text-slate-400 font-semibold">Active Members</div>
                    <div className="text-lg font-black text-white">1,420 Network</div>
                    <div className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
                      <Users className="h-3 w-3" /> Retailers & Distributors
                    </div>
                  </div>
                </div>

                {/* Service Modules Chips Grid */}
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Software Services</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                      <FingerprintIcon className="h-3.5 w-3.5 text-blue-400" /> AEPS
                    </div>
                    <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-emerald-400" /> BBPS
                    </div>
                    <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                      <Send className="h-3.5 w-3.5 text-purple-400" /> DMT
                    </div>
                    <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                      <Smartphone className="h-3.5 w-3.5 text-rose-400" /> Recharge
                    </div>
                    <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                      <CreditCard className="h-3.5 w-3.5 text-amber-400" /> Payout
                    </div>
                    <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> PAN API
                    </div>
                  </div>
                </div>

                {/* Live Activity Feed */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-300 font-medium">Txn #9842 IMPS Settlement</span>
                  </div>
                  <span className="text-emerald-400 font-bold font-mono">₹5,000 SUCCESS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 2. STATS & METRICS DISPLAY BAR */}
      {/* ========================================================================= */}
      <section className="py-6 bg-white">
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
      {/* 4. WHY CHOOSE OUR B2B FINTECH SOFTWARE? */}
      {/* ========================================================================= */}
      <section id="why-choose" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <ScrollReveal direction="down-from-top">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Why Choose Our <span className="text-brand-primary">B2B Fintech Software</span>?
            </h2>
            <p className="text-slate-600 text-base font-medium">
              Everything you need to run, manage, and expand your digital financial services network from one centralized hub.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {whyChooseList.map((item, idx) => {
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
      {/* 5. PRE-INTEGRATED SOFTWARE MODULES SHOWCASE */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10 text-left">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pre-Integrated Software Modules
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              Empower your member network with all essential financial services ready out-of-the-box.
            </p>
          </div>

          {/* Module Selection Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {modules.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveModule(mod.id)}
                  className={`flex items-center gap-2.5 px-5 py-3 rounded-3xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/25 scale-105'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{mod.title}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Module Showcase */}
          {modules.filter(m => m.id === activeModule).map((mod) => (
            <div key={mod.id} className="rounded-4xl bg-white border border-slate-200 p-8 sm:p-12 shadow-md relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{mod.title}</h3>
                  <div className="space-y-3 pt-2">
                    {mod.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-3 text-slate-700 text-sm font-medium">
                        <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 flex justify-center">
                  <div className="p-6 rounded-3xl bg-slate-900 text-white text-left space-y-4 w-full shadow-lg">
                    <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                      <Code2 className="h-6 w-6 text-brand-primary" />
                      <div>
                        <div className="text-xs font-bold text-white">Software Engine Interface</div>
                        <div className="text-[11px] text-emerald-400 font-mono">STATUS: OPERATIONAL</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <div><span className="text-purple-400">POST</span> /api/v1/software/{mod.id}</div>
                      <div><span className="text-cyan-400">Response:</span> 200 SUCCESS</div>
                      <div><span className="text-emerald-400">Latency:</span> 64ms</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>


      {/* ========================================================================= */}
      {/* 6. WHY DO BUSINESSES TRUST OUR SOFTWARE DEVELOPMENT? */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-5">

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Do Businesses Trust Our B2B Fintech Software Development?
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
              Our B2B Fintech software is designed to simplify financial operations while supporting business growth. As an experienced B2B Fintech Software development company, we deliver reliable fintech software development solutions with modern technology, strong security, and seamless performance for long-term success.
            </p>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-primary text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                <span>Consult Our Software Team</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="p-6 rounded-4xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center border ${card.color}`}>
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
      {/* 7. BUILD SCALABLE B2B FINTECH SOLUTIONS SECTION */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <ScrollReveal direction="zoom">
          <div className="rounded-4xl bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f172a] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  Build Scalable B2B Fintech Software Solutions
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                  Cinoright is a reliable B2B Fintech Software Development company that develops secure, scalable digital finance solutions for startups, enterprises, and financial service providers. Our fintech software development services help businesses manage members or services such as AEPS, BBPS, money transfers, bill payment, and more through a single platform.
                </p>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-brand-primary/30 transition-all cursor-pointer"
                >
                  <span>Request Live Demo</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>


      {/* ========================================================================= */}
      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      {/* ========================================================================= */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8 text-left">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              Have questions about launching your B2B Fintech Software platform? We've got answers.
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

    </div>
  );
}

function FingerprintIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
      <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
      <path d="M17.29 21.02c.12-.6.43-2.3.43-5.02 0-3.03-.23-4-2.72-7.02" />
      <path d="M2 12a10 10 0 1 1 18-6" />
      <path d="M2 16h.01" />
      <path d="M21.8 16c.2-2 .13-3.92-.7-6.02" />
      <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
      <path d="M8.65 22c.21-.66.45-1.32.57-2" />
      <path d="M9 6.8a6 6 0 0 1 9 2.2" />
    </svg>
  );
}

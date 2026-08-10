import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Fingerprint,
  FileText,
  Send,
  Wallet,
  Smartphone,
  Layers,
  ShieldCheck,
  Users,
  Clock,
  ArrowRight,
  FileCheck,
  Plane,
  Building2
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Services() {
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    }
  }, [location]);

  const coreServices = [
    {
      id: "payout-api",
      title: "Payout API",
      description: "Facilitate direct cash withdrawals, automated payouts, and instant vendor settlements through our reliable and secure Payout API system.",
      icon: Wallet,
      glowColor: "from-amber-500/10 to-orange-500/10",
      iconColor: "text-amber-600 bg-amber-50",
      borderColor: "hover:border-amber-500/30"
    },
    {
      id: "upi-collections-api",
      title: "UPI Collections API",
      description: "Accept digital payments instantly with dynamic UPI QR codes, collection links, and real-time payment status reconciliation.",
      icon: Layers,
      glowColor: "from-cyan-500/10 to-sky-500/10",
      iconColor: "text-cyan-600 bg-cyan-50",
      borderColor: "hover:border-cyan-500/30"
    },
    {
      id: "aeps-api",
      title: "AEPS API",
      description: "Offer cash withdrawal, balance inquiry, mini statements, and banking services using Aadhaar biometric verification in rural and semi-urban areas.",
      icon: Fingerprint,
      glowColor: "from-blue-500/10 to-indigo-500/10",
      iconColor: "text-blue-600 bg-blue-50",
      borderColor: "hover:border-blue-500/30"
    },
    {
      id: "bbps-api",
      title: "BBPS API",
      description: "Enable fast bill payment services for electricity, gas, water, mobile postpaid, DTH, broadband, and fastag through our certified BBPS platform.",
      icon: FileText,
      glowColor: "from-emerald-500/10 to-teal-500/10",
      iconColor: "text-emerald-600 bg-emerald-50",
      borderColor: "hover:border-emerald-500/30"
    },
    {
      id: "dmt-api",
      title: "DMT API",
      description: "Transfer funds instantly to any bank account across India 24x7 with our high-speed, secure Domestic Money Transfer API.",
      icon: Send,
      glowColor: "from-purple-500/10 to-pink-500/10",
      iconColor: "text-purple-600 bg-purple-50",
      borderColor: "hover:border-purple-500/30"
    },
    {
      id: "mobile-recharge-api",
      title: "Mobile Recharge API",
      description: "Deliver instant prepaid mobile and DTH recharges for all major telecom operators across India with high success rates.",
      icon: Smartphone,
      glowColor: "from-rose-500/10 to-red-500/10",
      iconColor: "text-rose-600 bg-rose-50",
      borderColor: "hover:border-rose-500/30"
    },
    {
      id: "pan-card-api",
      title: "PAN Card API",
      description: "Instantly verify customer PAN details with official database verification, reducing fraud and streamlining KYC onboarding.",
      icon: FileCheck,
      glowColor: "from-blue-500/10 to-cyan-500/10",
      iconColor: "text-cyan-600 bg-cyan-50",
      borderColor: "hover:border-cyan-500/30"
    },
    {
      id: "travel-api",
      title: "Travel API",
      description: "Seamlessly book flights and hotels through one unified API with real-time seat maps and instant booking confirmation.",
      icon: Plane,
      glowColor: "from-indigo-500/10 to-blue-500/10",
      iconColor: "text-indigo-600 bg-indigo-50",
      borderColor: "hover:border-indigo-500/30"
    },
    {
      id: "b2b-fintech-software",
      title: "B2B Fintech Software",
      description: "Launch a secure and feature-rich B2B Fintech Software platform. Automate AEPS, BBPS, money transfers, member management, and business growth.",
      icon: Building2,
      glowColor: "from-blue-500/10 to-indigo-500/10",
      iconColor: "text-blue-600 bg-blue-50",
      borderColor: "hover:border-blue-500/30"
    },
    {
      id: "b2c-fintech-software",
      title: "B2C Fintech Software",
      description: "Build smarter B2C Fintech software & payment mobile apps. Empower your business with faster consumer payments and digital wallets.",
      icon: Smartphone,
      glowColor: "from-cyan-500/10 to-sky-500/10",
      iconColor: "text-cyan-600 bg-cyan-50",
      borderColor: "hover:border-cyan-500/30"
    }
  ];

  const features = [
    {
      title: "Secure Transactions",
      description: "Protected by industry-standard encryption protocols and secure biometric verifications.",
      icon: ShieldCheck,
      bgColor: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "User-Friendly Platform",
      description: "Simple, easy-to-use interface built for retailers, distributors, and business owners.",
      icon: Smartphone,
      bgColor: "bg-blue-50 text-blue-600"
    },
    {
      title: "Dedicated Desk Support",
      description: "Always available, responsive support desk helping you resolve questions instantly.",
      icon: Users,
      bgColor: "bg-purple-50 text-purple-600"
    },
    {
      title: "Real-time Settlement",
      description: "Ensures seamless liquidity with lightning-fast real-time settlement cycles.",
      icon: Clock,
      bgColor: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">

      {/* 1. HERO SECTION (BRAND THEMED CONTAINER) */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-8 sm:pb-12 px-3 sm:px-6 lg:px-8">
        
        {/* MAIN HERO LIGHT GRAY CARD CONTAINER */}
        <div className="mx-auto max-w-7xl rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs">
          
          {/* Background Ambient Blurs with Brand Primary Glow */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-slate-300/30 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

          <div className="mx-auto max-w-4xl text-center space-y-6 sm:space-y-7 relative z-10">

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08] overflow-hidden">
              <span
                style={{ transitionDelay: '80ms' }}
                className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                }`}
              >
                Complete Digital Payment &
              </span>

              <span className="block mt-1">
                <span
                  style={{ transitionDelay: '180ms' }}
                  className={`inline-block mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Rural Fintech
                </span>
                
                <span
                  style={{ transitionDelay: '280ms' }}
                  className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Solutions
                </span>
              </span>
            </h1>

            {/* Subtext */}
            <p
              style={{ transitionDelay: '400ms' }}
              className={`mx-auto max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed font-medium transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              Cinoright is a trusted digital payment platform created to enable financial transactions for retailers, distributors, and businesses across India. Offer AEPS, BBPS, DMT, payouts, and recharges from a single dashboard.
            </p>

            {/* Action Buttons */}
            <div
              style={{ transitionDelay: '520ms' }}
              className={`pt-2 flex flex-wrap justify-center items-center gap-4 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
              }`}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#18181b] hover:bg-brand-primary text-white px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
              >
                <span>Get Started Now</span>
                <div className="h-7 w-7 rounded-full bg-brand-primary group-hover:bg-white flex items-center justify-center transition-all duration-300">
                  <ArrowRight className="h-4 w-4 text-white group-hover:text-brand-primary transition-colors" />
                </div>
              </Link>
            </div>

            {/* Service Highlights Strip */}
            <div
              style={{ transitionDelay: '550ms' }}
              className={`pt-8 border-t border-slate-300/60 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
              }`}
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                  <span>150+</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Connected Billers</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                  <span>99.99%</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Success SLA</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                  <span>24/7</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">IMPS Transfer</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                  <span>Instant</span>
                  <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Wallet Payout</div>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* 2. SERVICES GRID SECTION */}
      <section className="py-20 md:py-28 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl space-y-12">

          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <span className="text-brand-primary font-black uppercase tracking-widest text-xs">Our Offerings</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Our Comprehensive <span className="relative inline-block text-brand-primary">
                  Services
                  <span className="absolute bottom-1 left-0 w-full h-1 bg-brand-secondary/40 rounded-full"></span>
                </span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch pt-4">
            {coreServices.map((service, idx) => {
              const IconComponent = service.icon;
              const servicePath = `/services/${service.id}`;
              return (
                <ScrollReveal key={idx} direction="down-from-top" delay={(idx % 3) * 100}>
                  <Link
                    id={service.id}
                    to={servicePath}
                    className={`group relative p-8 rounded-[32px] border border-slate-200 bg-slate-50/30 flex flex-col justify-between hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${service.borderColor} overflow-hidden text-left scroll-mt-28 sm:scroll-mt-32 cursor-pointer h-full`}
                  >
                    {/* Subtle color glow corner decoration */}
                    <div className={`absolute top-0 right-0 h-28 w-28 bg-gradient-to-br ${service.glowColor} blur-2xl rounded-full -mr-8 -mt-8 group-hover:scale-125 transition-transform duration-300`}></div>

                    <div className="space-y-5 relative z-10">
                      {/* Icon card wrapper */}
                      <div className={`h-12 w-12 rounded-[18px] flex items-center justify-center transition-transform group-hover:scale-108 shrink-0 ${service.iconColor}`}>
                        <IconComponent className="h-6 w-6" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-550 leading-relaxed font-semibold">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 relative z-10 flex items-center justify-start">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-450 group-hover:text-brand-primary transition-colors">
                        Partner with us
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE CINORIGHT */}
      <section className="py-20 md:py-28 px-4 bg-slate-50 relative">
        {/* Soft background decor blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] bg-brand-primary/2 blur-[100px] rounded-full"></div>

        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Left Column Text details */}
            <div className="lg:col-span-5 text-left space-y-6">

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Why Choose <br />
                <span className="relative inline-block text-brand-primary">
                  Cinoright?
                  <span className="absolute bottom-1 w-full h-1 bg-brand-secondary rounded-full"></span>
                </span>
              </h2>

              {/* Description */}
              <p className="text-slate-650 text-sm sm:text-base leading-relaxed font-semibold">
                Cinoright delivers secure transactions and a user-friendly platform for retailers and businesses. With dedicated support and reliable digital financial services, we help partners grow their business in rural and urban areas.
              </p>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-primary text-white font-extrabold px-6 py-3 rounded-full text-xs tracking-wider transition-all duration-350 hover:scale-102 active:scale-98"
                >
                  LEARN ABOUT OUR CORE BELIEFS
                </Link>
              </div>
            </div>

            {/* Right Column Grid feature items */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, idx) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 p-6 rounded-[30px] shadow-xs text-left hover:border-brand-primary/20 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group"
                    >
                      <div className={`h-11 w-11 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-105 shrink-0 ${feature.bgColor}`}>
                        <FeatureIcon className="h-5.5 w-5.5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-1.5">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION - GROW YOUR BUSINESS (MINIMAL LIGHT THEME CARD) */}
      <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <div className="relative rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 overflow-hidden text-left">
            
            {/* Ambient Accent Blur */}
            <div className="absolute -top-20 -right-20 h-80 w-80 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                  Join Cinoright and Grow Your Business Today
                </h3>

                <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                  Get in touch with us to expand your retail shop with advanced fintech solutions. Offer digital banking, utility bill payments, and money transfers from a single platform.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

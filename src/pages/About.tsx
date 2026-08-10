import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Plus,
  Minus,
  ShoppingCart,
  IndianRupee,
  TrendingUp,
  Heart,
  Users,
  Flag,
  Lightbulb,
  Building2,
  ShieldCheck,
  Percent
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "What digital services does Cinoright offer?",
      a: "We support a wide array of payment channels including Aadhaar Enabled Payment System (AEPS), Domestic Money Transfer (DMT), Aadhaar Banking, PAN Card service, Utility Bill Payments (Electricity, Water, Landline), Prepaid/Postpaid Recharges, FASTag, Municipal Taxes, CMS, Loan Repayments, Insurance, Flight Bookings, OTT subscriptions, and Credit Card Bill payments."
    },
    {
      q: "Is it safe to provide my Aadhaar and banking details?",
      a: "Yes, Cinoright complies with rigorous security standards. All transactions are fully encrypted in transit using bank-grade SSL security protocols and Aadhaar biometric verification rules."
    },
    {
      q: "How do I register as a retailer or distributor?",
      a: "You can click on our join buttons below or contact our support team. We verify your KYC credentials securely, after which you can access the portal and start earning instant commissions."
    },
    {
      q: "Are there real-time settlements for AEPS transactions?",
      a: "Absolutely. We offer industry-best commission rates and real-time settlement directly into your linked bank account, helping you maintain operational cash flow."
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary">

      {/* 1. HERO SECTION (MATCHING HOMEPAGE HERO CONTAINER & THEME) */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-8 sm:pb-12 px-3 sm:px-6 lg:px-8">
        
        {/* MAIN HERO LIGHT GRAY CARD CONTAINER */}
        <div className="mx-auto max-w-7xl rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs">
          
          {/* Background Ambient Blurs with Brand Primary Glow */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-slate-300/30 blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">

            {/* LEFT CONTENT COLUMN */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-left">

              {/* Main Headline Container */}
              <div className="space-y-3 relative">

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08] overflow-hidden">
                  <span
                    style={{ transitionDelay: '80ms' }}
                    className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Versatile Solution
                  </span>

                  <span className="block mt-1">
                    <span
                      style={{ transitionDelay: '180ms' }}
                      className={`inline-block mr-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                      }`}
                    >
                      For Your Everyday
                    </span>
                    
                    <span
                      style={{ transitionDelay: '280ms' }}
                      className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                      }`}
                    >
                      Needs
                    </span>
                  </span>
                </h1>
              </div>

              {/* Subtext Paragraph */}
              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                <strong className="text-slate-900">Cinoright Software Pvt. Ltd.</strong> builds robust B2B technology bridges connecting neighborhood merchants, distributors, and enterprises with Aadhaar banking, utility bill networks, and real-time payout channels across India.
              </p>

              {/* Action Buttons Row */}
              <div
                style={{ transitionDelay: '520ms' }}
                className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
                }`}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 bg-[#18181b] hover:bg-brand-primary text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-md hover:shadow-brand-primary/30 transition-all duration-300 group cursor-pointer"
                >
                  <span>Get Started</span>
                  <div className="h-7 w-7 rounded-full bg-brand-primary group-hover:bg-white flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="h-4 w-4 text-white group-hover:text-brand-primary transition-colors" />
                  </div>
                </Link>
              </div>

              {/* Metrics Strip */}
              <div
                style={{ transitionDelay: '550ms' }}
                className={`pt-6 border-t border-slate-300/60 grid grid-cols-3 gap-6 max-w-lg transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
                }`}
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-1">
                    <span>1000+</span>
                    <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Retail Outlets</div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-1">
                    <span>25+</span>
                    <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Districts Covered</div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-1">
                    <span>99.9%</span>
                    <span className="h-2 w-2 rounded-full bg-brand-primary inline-block"></span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Platform Uptime</div>
                </div>
              </div>

            </div>

            {/* RIGHT DASHBOARD MOCKUP WIDGET STACK */}
            <div
              style={{ transitionDelay: '450ms' }}
              className={`lg:col-span-5 relative flex justify-center items-center min-h-[380px] sm:min-h-[440px] transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
              }`}
            >
              
              {/* Floating Circle Icons */}
              <div className="absolute top-[18%] left-[2%] z-20 bg-amber-50 text-amber-600 p-3 rounded-2xl shadow-md border border-amber-200/60 hover:scale-110 transition-transform">
                <IndianRupee className="h-5 w-5 animate-pulse" />
              </div>

              <div className="absolute top-[28%] right-[2%] z-20 bg-white text-brand-primary p-3 rounded-2xl shadow-md border border-slate-200 hover:scale-110 transition-transform">
                <ShoppingCart className="h-5 w-5" />
              </div>

              {/* Floating Widget Card */}
              <div className="relative w-full max-w-[420px] aspect-square">
                
                {/* Main Card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] bg-gradient-to-br from-[#18181b] via-[#22242a] to-[#121316] text-white p-7 rounded-[32px] shadow-2xl border border-white/10 hover:scale-[1.02] transition-all duration-300 z-10 text-left">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Total Retail Settlement</span>
                      <p className="text-2xl sm:text-3xl font-black mt-1 text-white leading-none">₹984,556.34</p>
                    </div>
                    <span className="text-[10px] font-black tracking-wider text-brand-primary bg-brand-primary/10 border border-brand-primary/20 px-3 py-1 rounded-full uppercase">
                      LIVE PORTAL
                    </span>
                  </div>

                  <div className="mt-8">
                    <p className="text-sm font-semibold tracking-widest text-slate-300">•••• •••• •••• 1234</p>
                  </div>

                  <div className="flex justify-between items-end mt-6">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 block">Agent Code</span>
                      <span className="text-xs font-bold text-slate-200 mt-0.5 block">CNR-884920</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 block">Status</span>
                      <span className="text-xs font-bold text-emerald-400 mt-0.5 block">Verified</span>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="h-6 w-6 rounded-full bg-brand-primary"></div>
                      <div className="h-6 w-6 rounded-full bg-slate-700"></div>
                    </div>
                  </div>
                </div>

                {/* Overlay Card: Weekly Stats */}
                <div className="absolute top-[4%] right-0 w-[55%] bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-slate-200 z-20 text-left">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-800">Agent Earnings</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-black text-slate-900">₹12,480</span>
                    <span className="text-[10px] font-bold text-emerald-600">+14.2%</span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400 font-semibold">Real-time instant credit</div>
                </div>

                {/* Overlay Card: Trust SLA */}
                <div className="absolute bottom-[4%] left-0 w-[55%] bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-slate-200 z-20 text-left">
                  <span className="text-xs font-bold text-slate-800 block mb-1">99.99% Success SLA</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-primary rounded-full w-[99%]"></div>
                    </div>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500 font-semibold">AEPS & BBPS Transactions</div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* COMPLIANCE & PARTNER TRUST RIBBON */}
        <div className="mx-auto max-w-7xl pt-10 pb-4">
          <div className="flex flex-wrap items-center justify-between lg:justify-around gap-6 sm:gap-8 px-4 py-5 border-b border-slate-200/70 text-left">
            <ScrollReveal direction="up-from-bottom" delay={50}>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-brand-primary" />
                <div>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-700 tracking-tight block">NPCI READY</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider block mt-0.5">DIRECT SWITCH</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up-from-bottom" delay={120}>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-slate-400" />
                <div>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-700 tracking-tight block">UIDAI COMPLIANT</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider block mt-0.5">BIOMETRIC AUTH</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up-from-bottom" delay={190}>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-slate-400" />
                <div>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-700 tracking-tight block">RBI GUIDELINES</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider block mt-0.5">REGULATED PORTAL</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up-from-bottom" delay={260}>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-slate-400" />
                <div>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-700 tracking-tight block">ISO & PCI DSS</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider block mt-0.5">ENCRYPTED</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

      </section>

      {/* 2. ABOUT DETAILED SECTION (Corporate Story and Last Mile) */}
      <section className="py-20 md:py-24 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl text-left space-y-12">

          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <span className="text-brand-primary font-black uppercase tracking-widest text-xs">Empowering Cinoright Commerce</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                About <span className="relative inline-block text-brand-primary">
                  Cinoright
                </span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">

            {/* Box 1 */}
            <ScrollReveal direction="down-from-top" delay={100}>
              <div className="p-8 rounded-[36px] border border-slate-200 bg-slate-50/50 flex flex-col justify-between hover:border-brand-primary/25 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group h-full">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-[18px] bg-brand-primary/10 text-brand-primary flex items-center justify-center transition-transform group-hover:scale-105">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Fintech Platform & Services</h3>
                  <p className="text-sm text-slate-650 leading-relaxed font-semibold">
                    <strong>Cinoright Pvt. Ltd.</strong> is the fastest-growing B2B Portal that offers various services, e.g. Domestic Money Transfer, AEPS, Aadhaar Banking, Pan Card, Utility Bill Payments, DTH, Prepaid Recharges, Postpaid Recharges, Landline Postpaid Bill payments, Electricity Bill Payment, Water bill payment, CMS, Loan Repayment, FASTag Recharges, Municipal Taxes, Housing society, Flight Booking, Insurance, OTT, Credit card Bill payments etc.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Box 2 */}
            <ScrollReveal direction="down-from-top" delay={200}>
              <div className="p-8 rounded-[36px] border border-slate-200 bg-slate-50/50 flex flex-col justify-between hover:border-brand-primary/25 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group h-full">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-[18px] bg-brand-secondary/10 text-brand-secondary flex items-center justify-center transition-transform group-hover:scale-105">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Partnering Neighborhood Stores</h3>
                  <p className="text-sm text-slate-650 leading-relaxed font-semibold">
                    We partner with neighborhood Retail Stores and enable them with the tools to provide digital and financial services to their local communities. The company aims to simplify high-end technology so that it can be easily assimilated at the last mile while transforming the lives of its retail partners and customers.
                  </p>
                </div>
              </div>
            </ScrollReveal>

          </div>

          <div className="pt-4 flex justify-center">
            <div className="h-1.5 w-16 bg-brand-secondary rounded-full"></div>
          </div>
        </div>
      </section>

      {/* 3. CORE BELIEFS SECTION */}
      <section className="py-20 md:py-28 px-4 bg-slate-50/50 border-y border-slate-200/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* Left Column: Title + Sliders */}
            <div className="lg:col-span-5 text-left space-y-6">

              <ScrollReveal direction="down-from-top">
                {/* Title */}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  Our Journey & <br />
                  What We <span className="relative inline-block text-brand-primary">
                    Believe In
                    <span className="absolute bottom-1 w-full h-1 bg-brand-secondary rounded-full"></span>
                  </span>
                </h2>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-semibold mt-4">
                  This entire journey is designed to help our retail partners grow and prosper in this tech era. We believe in strengthening local retail networks, driving accessibility, and elevating families.
                </p>

                {/* Sliders Container */}
                <div className="space-y-6 pt-4">
                  {/* Slider 1: Retail Growth */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-800 uppercase tracking-wider">
                      <span>Retailer Monthly Earning Boost</span>
                      <span>90%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-250 rounded-full overflow-hidden p-[2px]">
                      <div className="h-full bg-brand-secondary rounded-full relative" style={{ width: '90%' }}>
                        <span className="absolute right-1 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white shadow-xs"></span>
                      </div>
                    </div>
                  </div>

                  {/* Slider 2: Transaction Success Rate */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-800 uppercase tracking-wider">
                      <span>Transaction Success Rate</span>
                      <span>99.2%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-250 rounded-full overflow-hidden p-[2px]">
                      <div className="h-full bg-brand-secondary rounded-full relative" style={{ width: '99%' }}>
                        <span className="absolute right-1 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white shadow-xs"></span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Get in Touch CTA */}
                <div className="pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 bg-[#1e2229] hover:bg-slate-900 text-white pl-6 pr-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-102 group active:scale-98"
                  >
                    <span className="text-sm font-bold">Contact Our Support</span>
                    <div className="p-1.5 rounded-full bg-white text-slate-900 group-hover:bg-brand-secondary group-hover:text-white transition-colors">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                </div>
              </ScrollReveal>

            </div>

            {/* Right Column: Core Beliefs 2x2 Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {/* 1. Quality of life */}
                <ScrollReveal direction="down-from-top" delay={100}>
                  <div className="bg-white border border-slate-200/60 p-6 rounded-[32px] shadow-xs text-left hover:border-brand-primary/25 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group h-full">
                    <div className="h-12 w-12 rounded-full bg-emerald-100/60 text-emerald-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                      <Heart className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Quality of Life</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-semibold">
                      Improving and raising the quality of life of our merchants and their local customer base.
                    </p>
                  </div>
                </ScrollReveal>

                {/* 2. Migrant population */}
                <ScrollReveal direction="down-from-top" delay={200}>
                  <div className="bg-white border border-slate-200/60 p-6 rounded-[32px] shadow-xs text-left hover:border-brand-primary/25 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group h-full">
                    <div className="h-12 w-12 rounded-full bg-pink-100/60 text-rose-500 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                      <Users className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Aiding Migrants</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-semibold">
                      Helping the migrant population by providing reliable, easy money transfers and banking.
                    </p>
                  </div>
                </ScrollReveal>

                {/* 3. Atmanirbhar Bharat */}
                <ScrollReveal direction="down-from-top" delay={300}>
                  <div className="bg-white border border-slate-200/60 p-6 rounded-[32px] shadow-xs text-left hover:border-brand-primary/25 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group h-full">
                    <div className="h-12 w-12 rounded-full bg-orange-100/60 text-orange-500 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                      <Flag className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Atmanirbhar Bharat</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-semibold">
                      Bringing Atmanirbhar Bharat together by fostering financial independence at the grassroots.
                    </p>
                  </div>
                </ScrollReveal>

                {/* 4. Digital Innovation */}
                <ScrollReveal direction="down-from-top" delay={400}>
                  <div className="bg-white border border-slate-200/60 p-6 rounded-[32px] shadow-xs text-left hover:border-brand-primary/25 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group h-full">
                    <div className="h-12 w-12 rounded-full bg-purple-100/60 text-purple-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Digital Innovation</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-semibold">
                      Innovating and delivering excellent digital banking options built for the Indian cinoright ecosystem.
                    </p>
                  </div>
                </ScrollReveal>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. EARNING POTENTIAL & INFORMATION CALLOUT */}
      <section className="py-20 px-4 bg-white relative">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal direction="zoom">
            <div className="bg-gradient-to-tr from-brand-primary to-slate-900 rounded-[40px] text-white p-8 md:p-12 shadow-2xl relative overflow-hidden text-left hover:scale-[1.01] transition-transform duration-300">
              <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 h-64 w-64 bg-brand-secondary/15 rounded-full blur-3xl"></div>

              <div className="relative z-10 space-y-6 max-w-3xl">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                  Excellent Earning Potential Without Additional Investment
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  cinoright provides excellent earning potential with the opportunity to develop one's business without any additional investment. We offer multiple best digital banking solutions from one's shop and rapidly increase its monthly income. Whether you are a retailer or a distributor, we have smart solutions for everyone. Therefore, connect with us as a retailer or distributor and provide unparalleled service excellence to the unbanked population.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-white">
                      <Percent className="h-5 w-5" />
                      <span className="text-sm font-bold text-white">Best Commission</span>
                    </div>
                    <p className="text-xs text-slate-200">Industry-leading payout rates on every transaction.</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-white">
                      <ShieldCheck className="h-5 w-5" />
                      <span className="text-sm font-bold text-white">Real-time Settlement</span>
                    </div>
                    <p className="text-xs text-slate-200">Instantly transfer earned payouts to your cooperative bank.</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-white">
                      <Users className="h-5 w-5" />
                      <span className="text-sm font-bold text-white">Zero Capital</span>
                    </div>
                    <p className="text-xs text-slate-200">Start with zero upfront hardware setups or server fees.</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. FAQ ACCORDION & ACTIVITY STACK */}
      <section className="pb-24 pt-10 px-4 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Left Column: FAQ Accordion */}
            <div className="lg:col-span-6 text-left space-y-6">

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Having Any Questions? <br />
                We've Got You Covered
              </h2>

              {/* Accordion Wrapper */}
              <div className="space-y-4 pt-4">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-[24px] border transition-all duration-300 overflow-hidden ${isOpen
                        ? 'border-brand-primary bg-slate-50/40 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-350'
                        }`}
                    >
                      {/* Accordion Header */}
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 focus:outline-none cursor-pointer"
                      >
                        <span className="text-sm sm:text-base pr-4">{faq.q}</span>
                        <div className={`p-1.5 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-brand-primary text-white' : 'bg-slate-100 text-slate-500'
                          }`}>
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </div>
                      </button>

                      {/* Accordion Details */}
                      <div
                        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-56 border-t border-slate-200/70 p-5' : 'max-h-0 overflow-hidden'
                          }`}
                      >
                        <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right Column: Layered "Card Activity" Logs */}
            <div className="lg:col-span-6 relative flex justify-center items-center py-8">

              {/* Back Card Stack (Lower element layered behind) */}
              <div className="absolute top-[8%] w-[80%] bg-[#faf9f6] h-72 rounded-[36px] border border-slate-200/50 shadow-xs translate-y-6 rotate-2 -z-10 opacity-70"></div>

              {/* Front Card Activity Card */}
              <div className="w-[85%] sm:w-[80%] bg-white p-6 sm:p-7 rounded-[36px] shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-slate-200/80 hover:scale-[1.02] transition-transform duration-300 z-10">

                {/* Header */}
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Realtime Logs</span>
                    <span className="text-sm font-black text-slate-900 mt-0.5 block">Card Activity</span>
                  </div>
                  {/* Option circles */}
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
                  </div>
                </div>

                {/* Transaction Rows */}
                <div className="space-y-4 pt-5">

                  {/* Row 1: Topup */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-brand-secondary/15 text-brand-secondary flex items-center justify-center shrink-0">
                        <Plus className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-black text-slate-800 block">Topup</span>
                        <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">03, 2026 at 11:24 AM</span>
                      </div>
                    </div>
                    <span className="text-sm font-black text-emerald-600">+₹500</span>
                  </div>

                  {/* Row 2: Withdrawal */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                        <Minus className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-black text-slate-800 block">Withdrawal</span>
                        <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">03, 2026 at 09:20 AM</span>
                      </div>
                    </div>
                    <span className="text-sm font-black text-slate-900">-₹200</span>
                  </div>

                  {/* Row 3: Withdrawal */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                        <Minus className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-black text-slate-800 block">Withdrawal</span>
                        <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">02, 2026 at 05:40 PM</span>
                      </div>
                    </div>
                    <span className="text-sm font-black text-slate-900">-₹200</span>
                  </div>

                </div>

                {/* Footer Insight */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-brand-secondary" />
                    Increased by 12.5% this week
                  </span>
                  <Link to="/contact" className="text-brand-primary hover:underline">
                    View Details
                  </Link>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION: JOIN TODAY */}
      <section className="py-20 md:py-24 px-4 bg-slate-50 text-center relative overflow-hidden">
        <div className="mx-auto max-w-4xl space-y-8 relative z-10">
          <span className="text-brand-secondary font-black uppercase tracking-wider text-xs">Start Growing Today</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Join Us Today & Experience <br className="hidden sm:inline" /> The Future of Fintech
          </h2>

          <p className="mx-auto max-w-2xl text-slate-600 text-sm sm:text-base font-semibold leading-relaxed">
            Our platform ensures industry-best commissions, real-time settlements, and seamless transactions, fostering growth for retailers, distributors, and partners. <strong>cinoright.com</strong> is committed to simplifying digital payments, streamlining operations, and driving financial inclusion across the country.
          </p>

          <p className="text-brand-primary text-base sm:text-lg font-black italic">
            "cinoright - your partner in digital transformation."
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
            <Link
              to="/contact"
              className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Connect as Retailer
            </Link>
            <Link
              to="/contact"
              className="bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-8 py-3.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Become Distributor
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

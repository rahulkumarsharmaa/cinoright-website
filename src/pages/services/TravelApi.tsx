import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  RefreshCw,
  Plane,
  Building2,
  Globe,
  Clock,
  TrendingUp,
  Compass,
  Copy,
  Check
} from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import TypewriterCodeBlock from '../../components/TypewriterCodeBlock';

export default function TravelApi() {
  const [copied, setCopied] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const sampleJson = `{
  "status": "SUCCESS",
  "message": "Flight & Hotel Search Completed",
  "data": {
    "booking_reference": "CNR_TRV_992104",
    "origin": "DEL",
    "destination": "BOM",
    "airline": "Air India (AI-805)",
    "departure": "2026-08-15T08:00:00Z",
    "fare_total": 4550.00,
    "pnr_status": "INSTANT_CONFIRMED",
    "timestamp": "2026-08-05T17:42:00Z"
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whyChooseList = [
    {
      title: "Flight & Hotel Booking in One API",
      description: "Access domestic and international flights along with 500,000+ hotels globally through a single unified integration.",
      icon: Plane,
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Fast & Secure API Integration",
      description: "Light-speed response times, bank-grade data security, and instant booking confirmation for your end customers.",
      icon: Zap,
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      title: "Real-Time Availability & Pricing",
      description: "Live seat maps, instant room inventory, real-time fare updates, and zero pricing latency direct from GDS systems.",
      icon: Clock,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "Easy Developer Documentation",
      description: "Developer-first REST APIs, clear request/response schemas, SDKs, and sandbox access to build in record time.",
      icon: RefreshCw,
      color: "bg-purple-50 text-purple-600 border-purple-100"
    },
    {
      title: "Scalable B2B Travel Platform",
      description: "Engineered to handle high search volumes during peak booking seasons with zero downtime or performance degradation.",
      icon: TrendingUp,
      color: "bg-teal-50 text-teal-600 border-teal-100"
    },
    {
      title: "Reliable API Performance & Support",
      description: "24/7 technical assistance, dedicated account managers, and automated failover routing for 99.9% uptime SLA.",
      icon: Users,
      color: "bg-rose-50 text-rose-600 border-rose-100"
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">

      {/* 1. HERO SECTION (LIGHT THEME) */}
      <section className="relative bg-white pt-2 sm:pt-4 pb-12 sm:pb-16 px-3 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-7xl rounded-[36px] sm:rounded-[50px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xs transition-all duration-700 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
        }`}>

          {/* Ambient Glows */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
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
                  Travel API Provider For
                </span>

                <span className="block mt-1">
                  <span
                    style={{ transitionDelay: '280ms' }}
                    className={`inline-block text-brand-primary transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                    }`}
                  >
                    Smart Booking Solutions
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '400ms' }}
                className={`text-slate-600 text-base sm:text-lg font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Connect with Cinoright today as a trusted Travel API Provider to offer flight and hotel bookings through a single robust API Platform.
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
                  <span>Start Travel Integration</span>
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
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                  <span>Flights & Hotels in One API</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                  <span>Real-Time Seat</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                  <span>Instant E-Ticket Issuance</span>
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
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-amber-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">POST /api/v1/travel/flight/search</span>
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

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <span>GDS Live Sync</span>
                  </div>
                  <span>Instant PNR Issued</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. B2B TRAVEL BUSINESSES SECTION */}
      <section id="overview" className="py-16 md:py-24 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl space-y-12">

          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Travel API Provider for B2B Travel Businesses
            </h2>
            <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
              Cinoright is a trusted Travel API provider offering secure and scalable solutions for travel businesses. With just one API makes it easy to book hotels and flights. Use specialized travel technology to streamline reservations, enhance customer satisfaction, and expand your company.
            </p>
          </div>

          {/* Industry Solutions Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {[
              { title: "Travel Agencies", desc: "Empower agents with real-time flight and hotel booking capabilities.", icon: Globe, color: "text-blue-600 bg-blue-50 border-blue-100" },
              { title: "Fintech & Portals", desc: "Integrate travel booking as a high-margin value-added service.", icon: Zap, color: "text-purple-600 bg-purple-50 border-purple-100" },
              { title: "Corporate Travel", desc: "Automate company trip itineraries and hotel reservations effortlessly.", icon: Building2, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
              { title: "OTA Platforms", desc: "Scale online travel booking traffic with direct GDS & LCC connectivity.", icon: Compass, color: "text-amber-600 bg-amber-50 border-amber-100" },
            ].map((useCase, idx) => {
              const IconComp = useCase.icon;
              return (
                <div key={idx} className="bg-slate-50/70 border border-slate-200 rounded-4xl p-6 text-left hover:shadow-md transition-all">
                  <div className={`h-11 w-11 rounded-4xl border ${useCase.color} flex items-center justify-center mb-4`}>
                    <IconComp className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">{useCase.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">{useCase.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. COMPLETE TRAVEL API INTEGRATION */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 relative">
        <div className="mx-auto max-w-6xl space-y-10">

          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Complete Travel API Integration for Every Booking
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseList.map((item, index) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={index} direction="up-from-bottom" delay={index * 100}>
                  <div className="bg-white border border-slate-200/90 rounded-4xl p-7 text-left hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full">
                    <div className={`h-12 w-12 rounded-4xl border ${item.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-105 shrink-0`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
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

      {/* 4. WHY CHOOSE CINORIGHT TRAVEL API */}
      <section className="py-16 md:py-24 px-4 bg-white relative">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <ScrollReveal direction="down-from-top" className="lg:col-span-6">
              <div className="text-left space-y-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Why Choose Cinoright Travel API?
                </h2>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Our travel solutions help travel agencies, fintech businesses, and online booking platforms simplify travel reservations. With a single API, you can grow your services and improve customer experience.
                </p>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Built with real-time GDS syncing, automated ticket generation, and high-uptime infrastructure.
                </p>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#18181b] hover:bg-blue-600 text-white font-extrabold px-7 py-3.5 rounded-full text-xs tracking-wider transition-all duration-300"
                  >
                    <span>View API Documentation</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <ScrollReveal direction="up-from-bottom" delay={100}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">1 API</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Flights & Hotels</div>
                  <div className="text-xs text-slate-500 font-medium">Unified inventory endpoint for flight tickets and hotel rooms worldwide.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={200}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">Live</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Fare & Seat Sync</div>
                  <div className="text-xs text-slate-500 font-medium">Real-time seat mapping, baggage policy, and live fare calculation.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={300}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">Auto</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Instant E-Ticketing</div>
                  <div className="text-xs text-slate-500 font-medium">Automated PNR generation and digital PDF ticket issuing.</div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up-from-bottom" delay={400}>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-4xl h-full">
                  <div className="text-2xl font-black text-blue-600 mb-1">99.9%</div>
                  <div className="text-xs font-bold text-slate-800 mb-1">Gateway Uptime</div>
                  <div className="text-xs text-slate-500 font-medium">High availability infrastructure built for enterprise booking volume.</div>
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
            <div className="relative rounded-4xl bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 text-left overflow-hidden">

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Start Your Travel Business with Cinoright
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                    Launch your travel platform with Cinoright's secure APIs. Integrate bookings quickly, serve more customers, and grow your business with our reliable travel solutions.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-6 text-xs font-bold text-slate-600">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>24/7 Account Management</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-amber-500" />
                      <span>Rapid Integration & Go-Live</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      <span>Dedicated Sandbox Test Environment</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-3.5 pt-2 lg:pt-0">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#090d16] hover:bg-blue-600 text-white px-8 py-4 font-bold text-sm sm:text-base shadow-md transition-all duration-200 group cursor-pointer"
                  >
                    <span>Partner with Cinoright</span>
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

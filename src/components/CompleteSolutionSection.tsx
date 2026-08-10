import { Link } from 'react-router-dom';
import {
  Wallet,
  Fingerprint,
  FileText,
  Send,
  Smartphone,
  FileCheck,
  Plane,
  Layers,
  Building2,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function CompleteSolutionSection() {
  const servicesList = [
    {
      title: "Payout API",
      link: "/services/payout-api",
      icon: Wallet,
      badge: "Instant Payout"
    },
    {
      title: "AEPS API",
      link: "/services/aeps-api",
      icon: Fingerprint,
      badge: "Biometric Auth"
    },  
    {
      title: "BBPS API",
      link: "/services/bbps-api",
      icon: FileText,
      badge: "150+ Billers"
    },
    {
      title: "DMT API",
      link: "/services/dmt-api",
      icon: Send,
      badge: "24x7 IMPS"
    },
    {
      title: "Mobile Recharge API",
      link: "/services/mobile-recharge-api",
      icon: Smartphone,
      badge: "All Operators"
    },
    {
      title: "PAN Card API",
      link: "/services/pan-card-api",
      icon: FileCheck,
      badge: "NSDL Verified"
    },
    {
      title: "Travel API",
      link: "/services/travel-api",
      icon: Plane,
      badge: "Flight & Hotel"
    },
    {
      title: "UPI Collections API",
      link: "/services/upi-collections-api",
      icon: Layers,
      badge: "Dynamic QR"
    },
    {
      title: "B2B Fintech Software",
      link: "/services/b2b-fintech-software",
      icon: Building2,
      badge: "Enterprise"
    },
    {
      title: "B2C Fintech Software",
      link: "/services/b2c-fintech-software",
      icon: Smartphone,
      badge: "Consumer Apps"
    }
  ];

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      
      {/* Background Ambient Blur Glows */}
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-brand-primary/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">

        {/* 1. SECTION HEADER (LEFT AND RIGHT 2-COLUMN LAYOUT) */}
        <ScrollReveal direction="down-from-top">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
            
            {/* Left Column: Badge & Sub-heading */}
            <div className="lg:col-span-6 space-y-4">

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.12]">
                Build Smarter <span className="text-brand-primary">Digital Finance Solutions</span>
              </h2>
            </div>

            {/* Right Column: Description Paragraph */}
            <div className="lg:col-span-6">
              <p className="text-slate-600 text-base sm:text-base md:text-lg font-medium leading-relaxed">
                Cinoright develops modern B2B Fintech software and B2C Fintech Software that help businesses deliver reliable financial services through a single platform. From digital payments and money transfers to utility bill payments, mobile recharge, PAN Services, and travel booking, our software supports multiple business models with secure API integrations, fast performance, and user-friendly interfaces.
              </p>
            </div>

          </div>
        </ScrollReveal>

        {/* 2. SERVICES GRID (10 SERVICES PILLS / CARDS) */}
        <ScrollReveal direction="down-from-top" delay={150}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {servicesList.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  to={item.link}
                  className="group relative rounded-3xl bg-gradient-to-b from-slate-50 to-slate-100/80 border border-slate-200/90 p-5 flex flex-col justify-between hover:bg-white hover:border-brand-primary/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-2xl bg-white border border-slate-200 text-slate-900 group-hover:bg-brand-primary group-hover:text-white group-hover:border-brand-primary flex items-center justify-center transition-all duration-300 shadow-xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-extrabold text-slate-500 bg-white border border-slate-200/80 px-2 py-0.5 rounded-full group-hover:text-brand-primary group-hover:border-brand-primary/30 transition-colors">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-brand-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-slate-500 group-hover:text-brand-primary transition-colors">
                    <span>Explore API</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}

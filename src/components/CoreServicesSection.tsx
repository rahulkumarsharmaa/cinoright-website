import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  CreditCard,
  Zap,
  Printer,
  MessageSquare,
  Percent,
  Building2,
  Check
} from 'lucide-react';

import ScrollReveal from './ScrollReveal';
import aepsImg from '../assets/service_aeps.webp';
import bbpsImg from '../assets/service_bbps.webp';
import dmtImg from '../assets/service_dmt.webp';

export default function CoreServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 relative">
      
      {/* Background Decor Ambient Spheres */}
      <div className="absolute top-20 left-10 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 h-96 w-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl space-y-16 relative z-10">
        
        {/* SECTION HEADER */}
        <ScrollReveal direction="down-from-top">
          <div className="text-center space-y-4 max-w-3xl mx-auto pb-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Core Financial Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
              Offer essential digital financial services from a single platform, earn immediate payouts, and build customer loyalty.
            </p>
          </div>
        </ScrollReveal>

        {/* SERVICES STACKED CARDS CONTAINER */}
        <div className="relative space-y-16 pb-20">
          
          {/* SERVICE 1: AEPS - STICKY CARD 1 */}
          <div className="sticky top-24 lg:top-28 z-10 rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-xl shadow-slate-900/5 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <ScrollReveal direction="down-from-top" delay={50}>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                    Aadhaar AEPS & Local Banking
                  </h3>
                </ScrollReveal>

                <div className="space-y-6 pt-2">
                  <ScrollReveal direction="down-from-top" delay={120}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <CreditCard className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Cash Withdrawal / Aadhaar ATM</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          Provide cash withdrawal services via Aadhaar ATMs, increase footfall, earn commissions, and offer seamless banking experiences to your customers locally.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="down-from-top" delay={200}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Balance Enquiry</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          Offer quick Aadhaar-enabled Balance Enquiry services, attract more customers, and help users stay informed about their bank balance instantly.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="down-from-top" delay={280}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Building2 className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Mini Statement</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          Provide customers with AEPS Mini Statement services to instantly access transaction history, enhancing customer satisfaction and generating additional revenue for agents.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                <ScrollReveal direction="down-from-top" delay={340}>
                  <div className="pt-4">
                    <Link
                      to="/services/aeps-api"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-blue-700 text-white px-7 py-3.5 font-bold text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Visual Image Box */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                <ScrollReveal direction="zoom" delay={150}>
                  <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md group">
                    <img
                      src={aepsImg}
                      alt="Aadhaar Enabled Payment System"
                      className="w-full h-auto max-h-[360px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-103"
                    />
                  </div>
                </ScrollReveal>
              </div>

            </div>
          </div>

          {/* SERVICE 2: BBPS - STICKY CARD 2 */}
          <div className="sticky top-32 lg:top-40 z-20 rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-2xl shadow-slate-900/15 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Visual Image Box */}
              <div className="lg:col-span-5 lg:order-1 relative flex justify-center items-center">
                <ScrollReveal direction="zoom" delay={150}>
                  <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md group">
                    <img
                      src={bbpsImg}
                      alt="Bharat Bill Payment System"
                      className="w-full h-auto max-h-[360px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-103"
                    />
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Details */}
              <div className="lg:col-span-7 lg:order-2 space-y-6 text-left">
                <ScrollReveal direction="down-from-top" delay={50}>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                    Instant Utility Bill Payments
                  </h3>
                </ScrollReveal>

                <div className="space-y-6 pt-2">
                  <ScrollReveal direction="down-from-top" delay={120}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">150+ Billers for Bill Payments</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          Access to 150+ Billers through BBPS simplifies bill payments, boosts convenience for customers, and earns commissions from a diverse range of services.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="down-from-top" delay={200}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">99.99% Success Ratio for Bill Payment</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          We offer a 99.99% Success Ratio for bill payments, ensuring reliable transactions for agents and boosting customer trust and satisfaction.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="down-from-top" delay={280}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <Printer className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Print Receipt</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          We provide printed receipts for bill payment transactions, ensuring transparency and reliable records for agents and customers alike.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                <ScrollReveal direction="down-from-top" delay={340}>
                  <div className="pt-4">
                    <Link
                      to="/services/bbps-api"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-amber-600 text-white px-7 py-3.5 font-bold text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>

          {/* SERVICE 3: DMT - STICKY CARD 3 */}
          <div className="sticky top-40 lg:top-52 z-30 rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.2)] transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <ScrollReveal direction="down-from-top" delay={50}>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                    Fast & Secure Money Transfers
                  </h3>
                </ScrollReveal>

                <div className="space-y-6 pt-2">
                  <ScrollReveal direction="down-from-top" delay={120}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <Percent className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Instant & Real-time Commission</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          We offer instant, real-time commissions on every domestic money transfer transaction, ensuring agents receive immediate earnings for their services.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="down-from-top" delay={200}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <Check className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Lowest Surcharge</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          We ensure the lowest surcharge on domestic money transfers, making it cost-effective for agents to serve their customers efficiently.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="down-from-top" delay={280}>
                    <div className="flex items-start gap-4 group">
                      <div className="h-10 w-10 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-900">Message Confirmation</h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                          We provide message confirmation for every domestic money transfer, ensuring agents and customers have reliable transaction records.
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                <ScrollReveal direction="down-from-top" delay={340}>
                  <div className="pt-4">
                    <Link
                      to="/services/dmt-api"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-emerald-600 text-white px-7 py-3.5 font-bold text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Visual Image Box */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                <ScrollReveal direction="zoom" delay={150}>
                  <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md group">
                    <img
                      src={dmtImg}
                      alt="Domestic Money Transfer"
                      className="w-full h-auto max-h-[360px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-103"
                    />
                  </div>
                </ScrollReveal>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

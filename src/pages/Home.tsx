import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Layers,
  Check,
  FileText,
  Percent,
  ArrowRight,
} from 'lucide-react';

import ScrollReveal from '../components/ScrollReveal';
import HeroSection from '../components/HeroSection';
import CoreServicesSection from '../components/CoreServicesSection';
import CompleteSolutionSection from '../components/CompleteSolutionSection';

type TabId = 'aeps' | 'bbps' | 'dmt' | 'payout' | 'recharge' | 'offline';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('aeps');

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-clip">

      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. COMPLETE SOLUTION FOR YOUR BUSINESS GROWTH */}
      <CompleteSolutionSection />

      {/* 3. CORE FINANCIAL SERVICES BLOCK */}
      <CoreServicesSection />

      {/* 4. MULTIPLE SERVICES INTERACTIVE TABS */}
      <section className="py-20 md:py-28 bg-white px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-6xl space-y-12">

          {/* Section Header */}
          <ScrollReveal direction="down-from-top">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Multiple Services, Single Portal
              </h2>
              <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
                Offer essential digital financial services right from your retail shop, earn instant payouts, and grow customer footfall.
              </p>
            </div>
          </ScrollReveal>

          {/* Brand Themed Tab Buttons */}
          <ScrollReveal direction="down-from-top" delay={120}>
            <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3">
              {[
                { id: 'aeps', label: 'AEPS', icon: ShieldCheck },
                { id: 'bbps', label: 'BBPS', icon: FileText },
                { id: 'dmt', label: 'DMT', icon: TrendingUp },
                { id: 'payout', label: 'AEPS Payout', icon: Layers },
                { id: 'recharge', label: 'Recharge', icon: Percent },
                { id: 'offline', label: 'Offline Desk', icon: Smartphone }
              ].map(tab => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabId)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold text-xs sm:text-sm border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#090d16] text-white border-[#090d16] shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isSelected ? 'text-brand-primary' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Brand Themed Content Card */}
          <ScrollReveal direction="zoom" delay={200}>
            <div className="mx-auto max-w-5xl bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border border-slate-200/90 p-8 sm:p-10 lg:p-12 rounded-[36px] sm:rounded-[44px] shadow-xl shadow-slate-900/5 text-left transition-all duration-300">
            {activeTab === 'aeps' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Aadhaar Enabled Payment System (AEPS)
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Empower agents to provide essential banking like cash withdrawal, balance enquiry, and mini statements using Aadhaar biometric authentication. Fast & secure transactions.
                  </p>

                  <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Biometric thumb authentication & security</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Instant cash settlement to agent wallet</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Bank-agnostic coverage across India</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-7 py-3.5 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started with AEPS</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-7 rounded-3xl shadow-sm space-y-4">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">Service Snapshot</span>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">100%</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Encrypted Biometric Auth</div>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-3xl font-black text-brand-primary">Instant</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Wallet Payout Settlement</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bbps' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Bharat Bill Payment System (BBPS)
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Pay electricity, water, gas, DTH, broadband, and fastag bills instantly. Access 150+ connected billers across India and print customer receipts.
                  </p>

                  <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>150+ Connected national utility billers</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Instant printed receipts for every transaction</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>99.99% Guaranteed success ratio</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-7 py-3.5 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started with BBPS</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-7 rounded-3xl shadow-sm space-y-4">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">Service Snapshot</span>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">150+</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Connected National Billers</div>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-3xl font-black text-brand-primary">99.99%</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Success Ratio Guarantee</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'dmt' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Domestic Money Transfer (DMT)
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Transfer money directly to any bank account in India 24/7. Enjoy high transaction success rates, lowest surcharges, and real-time commission earnings.
                  </p>

                  <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>24x7 Real-time IMPS bank transfer</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Real-time instant commission credit</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Lowest industry surcharge rates</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-7 py-3.5 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started with DMT</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-7 rounded-3xl shadow-sm space-y-4">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">Service Snapshot</span>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">24 / 7</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Instant IMPS Transfer</div>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-3xl font-black text-brand-primary">Real-time</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Agent Commission Credit</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payout' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    AEPS Payout Services
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Move your AEPS collections and wallet balances directly to your registered bank account instantly with automated, highly secure transaction pipelines.
                  </p>

                  <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Instant wallet-to-bank transfer</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Support for multiple registered bank accounts</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Automated liquidity clearance with zero delay</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-7 py-3.5 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started with Payout</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-7 rounded-3xl shadow-sm space-y-4">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">Service Snapshot</span>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">0 Delay</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Automated Settlement</div>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-3xl font-black text-brand-primary">100%</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Encrypted Bank Transfer</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'recharge' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Prepaid & Postpaid Recharges
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Process fast mobile recharges and DTH updates for all major telecom operators like Jio, Airtel, Vi, and BSNL with maximum retail margins.
                  </p>

                  <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>All major telecom & DTH operators covered</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>High commission payouts on every transaction</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Instant plan fetching & auto refund guarantee</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-7 py-3.5 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started with Recharges</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-7 rounded-3xl shadow-sm space-y-4">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">Service Snapshot</span>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">All Operators</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Jio, Airtel, Vi, BSNL</div>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-3xl font-black text-brand-primary">Instant</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Operator Topup Confirmation</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'offline' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Offline Assisted Services
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                    Submit documents and request specialized business services like offline document verification, registration submissions, and assisted customer onboarding.
                  </p>

                  <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Document verification & registration desk</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Assisted merchant onboarding process</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-brand-primary shrink-0 stroke-[2.5]" />
                      <span>Dedicated support team guidance</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#090d16] hover:bg-brand-primary text-white px-7 py-3.5 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 group"
                    >
                      <span>Get Started with Offline Desk</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-7 rounded-3xl shadow-sm space-y-4">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">Service Snapshot</span>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">Fast SLA</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Priority Verification Queue</div>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-3xl font-black text-brand-primary">Dedicated</div>
                      <div className="text-xs text-slate-500 font-semibold mt-0.5">Account Manager Support</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>

      </div>
    </section>
    </div>
  );
}
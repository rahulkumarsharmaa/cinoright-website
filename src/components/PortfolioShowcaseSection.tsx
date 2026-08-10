import { ArrowLeft, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

import portfolioImg1 from '../assets/cinoright_portfolio_1.png';
import portfolioImg2 from '../assets/cinoright_portfolio_2.png';

export default function PortfolioShowcaseSection() {
  const items = [
    {
      id: 1,
      image: portfolioImg1,
      name: 'Retail Digital Banking Engine',
      badge: 'Account Balance $32,985',
      tag: 'B2B Fintech Platform'
    },
    {
      id: 2,
      image: portfolioImg2,
      name: 'Custom Software Architecture',
      badge: 'Dedicated Engineering',
      tag: 'Enterprise Stack'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8 border-t border-slate-100">
      <div className="mx-auto max-w-7xl space-y-16">
        
        {/* TOP ROW: TITLE + NAV ARROWS */}
        <ScrollReveal direction="down-from-top">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3 max-w-xl text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Our latest portfolio <br />
                created for clients
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
                Energistically harness ubiquitous imperatives without state of the art these collaboration and idea-sharing.
              </p>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-3">
              <button
                className="h-12 w-12 rounded-full border border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center text-slate-800 cursor-pointer shadow-xs"
                aria-label="Previous portfolio item"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <button
                className="h-12 w-12 rounded-full border border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center text-slate-800 cursor-pointer shadow-xs"
                aria-label="Next portfolio item"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* PORTFOLIO CARDS DISPLAY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <ScrollReveal direction="down-from-top" delay={100}>
            <div className="group rounded-[32px] overflow-hidden bg-[#f8f7f2] border border-[#e8e4d8] p-4 transition-all duration-300 hover:shadow-xl relative h-full">
              <div className="relative overflow-hidden rounded-[24px] aspect-[4/5] bg-slate-100">
                <img
                  src={portfolioImg1}
                  alt="Fintech Portfolio Card 1"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay Stat Badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Account Amount</div>
                  <div className="text-lg font-black text-slate-900">$32,985</div>
                </div>
              </div>

              <div className="p-4 space-y-1 text-left">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{items[0].tag}</span>
                <h3 className="text-lg font-bold text-slate-900">{items[0].name}</h3>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 */}
          <ScrollReveal direction="down-from-top" delay={200}>
            <div className="group rounded-[32px] overflow-hidden bg-[#f8f7f2] border border-[#e8e4d8] p-4 transition-all duration-300 hover:shadow-xl relative h-full">
              <div className="relative overflow-hidden rounded-[24px] aspect-[4/5] bg-slate-100">
                <img
                  src={portfolioImg2}
                  alt="Fintech Portfolio Card 2"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-slate-700">
                  <div className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider">Engineered by</div>
                  <div className="text-base font-extrabold">Cinoright Dev Team</div>
                </div>
              </div>

              <div className="p-4 space-y-1 text-left">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{items[1].tag}</span>
                <h3 className="text-lg font-bold text-slate-900">{items[1].name}</h3>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 (Fintech Hub) */}
          <ScrollReveal direction="down-from-top" delay={300}>
            <div className="group rounded-[32px] overflow-hidden bg-[#18181b] text-white p-8 transition-all duration-300 hover:shadow-xl flex flex-col justify-between relative h-full">
              <div className="space-y-4 text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  Unified Ecosystem
                </span>
                <h3 className="text-2xl font-extrabold text-white leading-tight">
                  Empowering India's Digital Payments Infrastructure
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  Run AEPS cash withdrawals, BBPS utility bill payments, DMT, instant payouts & recharges seamlessly.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-800 space-y-3 text-left">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Compliance Level:</span>
                  <span className="text-emerald-400 font-bold">RBI Compliant</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>API Response Time:</span>
                  <span className="text-emerald-400 font-bold">&lt; 0.2s</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* BOTTOM STATS ROW (3 COLUMNS) */}
        <div className="pt-12 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
          
          {/* Stat 1 */}
          <ScrollReveal direction="up-from-bottom" delay={100}>
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Digital Experience
              </div>
              <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                24+
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
                We provide best customer imperatives without state of the art technology solutions.
              </p>
            </div>
          </ScrollReveal>

          {/* Stat 2 */}
          <ScrollReveal direction="up-from-bottom" delay={200}>
            <div className="space-y-2 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-8">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Total Clients
              </div>
              <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                4M
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
                We have 4 Million client all over the world you can check our customer reviews.
              </p>
            </div>
          </ScrollReveal>

          {/* Stat 3 */}
          <ScrollReveal direction="up-from-bottom" delay={300}>
            <div className="space-y-2 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-8">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Digital Solutions
              </div>
              <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                5K
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
                Digital industry is growing fast and our finance industry need better solution.
              </p>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}

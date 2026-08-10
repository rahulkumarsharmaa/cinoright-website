import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Globe,
  Share2,
  MessageCircle,
  Send,
  CheckCircle2
} from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Footer() {
  const siteTitle = 'Cinoright Software Pvt. Ltd.';

  // IntersectionObserver for per-line CTA transitions (same as hero isLoaded pattern)
  const ctaRef = useRef<HTMLDivElement>(null);
  const [ctaVisible, setCtaVisible] = useState(false);

  // IntersectionObserver for per-line Main Grid transitions
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(false);

  useEffect(() => {
    const ctaObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCtaVisible(true);
          ctaObserver.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    if (ctaRef.current) ctaObserver.observe(ctaRef.current);

    const gridObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGridVisible(true);
          gridObserver.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    if (gridRef.current) gridObserver.observe(gridRef.current);

    return () => {
      ctaObserver.disconnect();
      gridObserver.disconnect();
    };
  }, []);

  const serviceLinks = [
    { name: 'Payout API', path: '/services/payout-api' },
    { name: 'UPI Collections API', path: '/services/upi-collections-api' },
    { name: 'AEPS API', path: '/services/aeps-api' },
    { name: 'BBPS API', path: '/services/bbps-api' },
    { name: 'DMT API', path: '/services/dmt-api' },
    { name: 'Mobile Recharge API', path: '/services/mobile-recharge-api' },
    { name: 'PAN Card API', path: '/services/pan-card-api' },
    { name: 'Travel API', path: '/services/travel-api' },
    { name: 'B2B Fintech Software', path: '/services/b2b-fintech-software' },
    { name: 'B2C Fintech Software', path: '/services/b2c-fintech-software' },
  ];

  const companyLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Support', path: '/contact' },
  ];

  const policyLinks = [
    { id: 'lnk-terms', name: 'Terms & Conditions', path: '/policy/terms' },
    { id: 'lnk-privacy', name: 'Privacy Policy', path: '/policy/privacy' },
    { id: 'lnk-refund', name: 'Refund & Cancellation Policy', path: '/policy/refund' },
  ];

  return (
    <footer className="w-full bg-[#090d16] text-white pt-16 pb-10 relative z-20 font-sans overflow-hidden border-t border-slate-800">
      
      {/* Background Ambient Glow Accents */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* 1. TOP FOOTER CALL TO ACTION BANNER — per-line hero-style transitions */}
        <div ref={ctaRef} className="relative rounded-[32px] sm:rounded-[40px] bg-gradient-to-r from-[#141a29] via-[#1a2235] to-[#121724] border border-slate-800 p-8 sm:p-12 shadow-2xl overflow-hidden">
          
          {/* Subtle Ambient Red Blur Inside Banner */}
          <div className="absolute top-0 right-0 h-64 w-64 bg-brand-primary/15 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3 text-left overflow-hidden">
              
              {/* Line 1: "Turn Your Vision" — slides in from top first */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.15] overflow-hidden">
                <span
                  style={{ transitionDelay: '80ms' }}
                  className={`block transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Turn Your Vision
                </span>
                {/* Line 2: "Today!" — slides in slightly after */}
                <span
                  style={{ transitionDelay: '160ms' }}
                  className={`block text-white transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
                  }`}
                >
                  Today!
                </span>
              </h2>

              {/* Paragraph — slides in after heading */}
              <p
                style={{ transitionDelay: '260ms' }}
                className={`text-slate-400 text-sm sm:text-base font-medium leading-relaxed max-w-2xl transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                Partner with Cinoright today and build your next B2B Fintech software platform with secure APIs, expert support, and scalable technology designed for long-term growth.
              </p>
            </div>

            {/* Button — spring-pops in last */}
            <div
              style={{ transitionDelay: '400ms' }}
              className={`lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start lg:items-end justify-end gap-3.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                ctaVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
              }`}
            >
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white px-7 py-3.5 font-bold text-sm shadow-lg shadow-brand-primary/25 transition-all duration-200 group cursor-pointer"
              >
                <span>Get Started Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* 2. MAIN FOOTER CONTENT GRID — WITH STAGGERED PER-LINE TRANSITIONS */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
          
          {/* COLUMN 1: BRAND OVERVIEW & CONTACT (4 cols) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            
            {/* Logo Line */}
            <div
              style={{ transitionDelay: '60ms' }}
              className={`flex items-center transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
              }`}
            >
              <Link to="/" className="inline-block group">
                <img
                  src={logoImg}
                  alt={siteTitle}
                  className="w-32 sm:w-36 xl:w-40 h-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-all duration-300"
                />
              </Link>
            </div>

            {/* Description Line */}
            <p
              style={{ transitionDelay: '120ms' }}
              className={`text-slate-400 text-xs sm:text-sm leading-relaxed font-medium transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
              }`}
            >
              Cinoright Software Pvt. Ltd. is a premier B2B fintech infrastructure provider. We empower retail merchants, distributors, and enterprises with reliable AEPS, BBPS utility bill payments, money transfers, and custom software development solutions.
            </p>

            {/* Direct Contact Info (Staggered per line) */}
            <div className="space-y-3 pt-1 text-xs sm:text-sm text-slate-300 font-medium">
              <div
                style={{ transitionDelay: '180ms' }}
                className={`flex items-center gap-3 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <a href="tel:9521034523" className="hover:text-brand-primary transition-colors">
                  +91 95210 34523
                </a>
              </div>

              <div
                style={{ transitionDelay: '240ms' }}
                className={`flex items-center gap-3 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <a href="mailto:cinorightsoftware@gmail.com" className="hover:text-brand-primary transition-colors">
                  cinorightsoftware@gmail.com
                </a>
              </div>

              <div
                style={{ transitionDelay: '300ms' }}
                className={`flex items-center gap-3 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>Jaipur, Rajasthan, India</span>
              </div>
            </div>

            {/* Social Links Line */}
            <div
              style={{ transitionDelay: '360ms' }}
              className={`flex items-center gap-2.5 pt-2 transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                gridVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
              }`}
            >
              <a
                href="#"
                aria-label="Website"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-primary hover:bg-brand-primary/20 text-slate-400 hover:text-brand-primary flex items-center justify-center transition-all"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Share"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-primary hover:bg-brand-primary/20 text-slate-400 hover:text-brand-primary flex items-center justify-center transition-all"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Community"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-primary hover:bg-brand-primary/20 text-slate-400 hover:text-brand-primary flex items-center justify-center transition-all"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Contact"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-primary hover:bg-brand-primary/20 text-slate-400 hover:text-brand-primary flex items-center justify-center transition-all"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* COLUMN 2: SERVICES (3 cols) — Per-line staggered list */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h3
              style={{ transitionDelay: '80ms' }}
              className={`text-sm font-extrabold text-white uppercase tracking-wider transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
              }`}
            >
              Fintech Services
            </h3>
            
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 font-medium">
              {serviceLinks.map((item, idx) => (
                <li
                  key={item.path}
                  style={{ transitionDelay: `${120 + idx * 35}ms` }}
                  className={`transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <Link to={item.path} className="hover:text-brand-primary transition-colors flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-primary"></span>
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: QUICK LINKS (2 cols) — Per-line staggered list */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h3
              style={{ transitionDelay: '100ms' }}
              className={`text-sm font-extrabold text-white uppercase tracking-wider transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
              }`}
            >
              Company
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 font-medium">
              {companyLinks.map((item, idx) => (
                <li
                  key={item.path}
                  style={{ transitionDelay: `${150 + idx * 45}ms` }}
                  className={`transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: TRUST & COMPLIANCE (3 cols) — Per-line staggered */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h3
              style={{ transitionDelay: '120ms' }}
              className={`text-sm font-extrabold text-white uppercase tracking-wider transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
              }`}
            >
              Trust & Compliance
            </h3>

            <div className="space-y-2 text-xs text-slate-400 font-medium">
              <div
                style={{ transitionDelay: '180ms' }}
                className={`flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 p-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>NPCI & UIDAI Compliant Architecture</span>
              </div>

              <div
                style={{ transitionDelay: '240ms' }}
                className={`flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 p-2.5 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0" />
                <span>ISO & PCI-DSS Standard Encryption</span>
              </div>
            </div>

            <h4
              style={{ transitionDelay: '290ms' }}
              className={`text-xs font-bold text-slate-300 uppercase tracking-wider pt-2 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              Legal Policies
            </h4>

            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              {policyLinks.map((item, idx) => (
                <li
                  key={item.id}
                  style={{ transitionDelay: `${330 + idx * 45}ms` }}
                  className={`transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}
                >
                  <Link id={item.id} to={item.path} className="hover:text-brand-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 3. BOTTOM COPYRIGHT STRIP */}
        <div
          style={{ transitionDelay: '420ms' }}
          className={`pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
            gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div>
            © 2026 <span className="text-white font-bold">{siteTitle}</span>. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}


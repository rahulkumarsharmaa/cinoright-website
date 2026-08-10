import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  Mail,
  ChevronDown,
  Wallet,
  Layers,
  Fingerprint,
  FileText,
  Send,
  Smartphone,
  FileCheck,
  Plane,
  Building2
} from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const location = useLocation();

  const serviceItems = [
    { name: 'Payout API', slug: 'payout-api', path: '/services/payout-api', icon: Wallet, desc: 'Instant vendor & bank payouts' },
    { name: 'UPI Collections API', slug: 'upi-collections-api', path: '/services/upi-collections-api', icon: Layers, desc: 'Dynamic QR & instant UPI collect' },
    { name: 'AEPS API', slug: 'aeps-api', path: '/services/aeps-api', icon: Fingerprint, desc: 'Aadhaar biometric cash & inquiry' },
    { name: 'BBPS API', slug: 'bbps-api', path: '/services/bbps-api', icon: FileText, desc: 'Electricity, gas & utility bills' },
    { name: 'DMT API', slug: 'dmt-api', path: '/services/dmt-api', icon: Send, desc: '24x7 Domestic money transfer' },
    { name: 'Mobile Recharge API', slug: 'mobile-recharge-api', path: '/services/mobile-recharge-api', icon: Smartphone, desc: 'Prepaid mobile & DTH recharge' },
    { name: 'PAN Card API', slug: 'pan-card-api', path: '/services/pan-card-api', icon: FileCheck, desc: 'Instant PAN verification API' },
    { name: 'Travel API', slug: 'travel-api', path: '/services/travel-api', icon: Plane, desc: 'Flight & hotel booking engine' },
    { name: 'B2B Fintech Software', slug: 'b2b-fintech-software', path: '/services/b2b-fintech-software', icon: Building2, desc: 'All-in-one B2B software platform', featured: true },
    { name: 'B2C Fintech Software', slug: 'b2c-fintech-software', path: '/services/b2c-fintech-software', icon: Smartphone, desc: 'Consumer payment apps & platforms', featured: true },
  ];

  const email = 'info@cinoright.com';
  const phone = '7678810714';
  const logo = logoImg;
  const siteTitle = 'Cinoright';

  // Monitor scroll to update styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu & dropdown on path changes
  useEffect(() => {
    setIsOpen(false);
    setIsServicesOpen(false);
  }, [location]);

  // Sliding pill refs
  const navContainerRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLAnchorElement>(null);
  const aboutRef = useRef<HTMLAnchorElement>(null);
  const servicesRef = useRef<HTMLAnchorElement>(null);
  const contactRef = useRef<HTMLAnchorElement>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const refMap: Record<string, React.RefObject<HTMLAnchorElement | null>> = {
    '/': homeRef,
    '/about': aboutRef,
    '/services': servicesRef,
    '/contact': contactRef,
  };

  useLayoutEffect(() => {
    const path = location.pathname;
    let activeRef = refMap[path];
    if (!activeRef && path.startsWith('/services')) {
      activeRef = servicesRef;
    }
    const container = navContainerRef.current;
    if (!activeRef?.current || !container) return;
    const tabRect = activeRef.current.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    setPillStyle({
      left: tabRect.left - containerRect.left,
      width: tabRect.width,
      opacity: 1,
    });
  }, [location.pathname]);

  return (
    <header className={`sticky top-0 z-50 w-full px-3 sm:px-6 lg:px-8 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
      isScrolled ? 'pt-2.5' : 'pt-3 sm:pt-4 pb-1'
    }`}>
      <div className={`mx-auto transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
        isScrolled ? 'max-w-[1520px]' : 'max-w-[1600px]'
      }`}>
        <nav
          className={`w-full rounded-full transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${isScrolled
            ? 'bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-xl shadow-slate-900/10 py-2 px-4 sm:px-6'
            : 'bg-white/90 backdrop-blur-md border border-slate-200/60 shadow-md shadow-slate-900/5 py-2.5 px-4 sm:px-6'
            }`}
        >
          <div className={`flex items-center justify-between transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
            isScrolled ? 'h-11.5 sm:h-13' : 'h-12 sm:h-14'
          }`}>

            {/* Logo Section */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <img
                  src={logo}
                  alt={`${siteTitle} Logo`}
                  className={`h-auto object-contain transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                    isScrolled ? 'w-31 sm:w-35 xl:w-39' : 'w-32 sm:w-36 xl:w-40'
                  }`}
                />
              </Link>
            </div>

            {/* Desktop Nav Links (Center Pill Container) */}
            <div className="hidden md:flex items-center justify-center">
              <div
                ref={navContainerRef}
                className={`relative flex items-center gap-1 bg-[#f4f7fb]/90 rounded-full border border-slate-200/70 shadow-inner transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                  isScrolled ? 'p-1' : 'p-1.5'
                }`}
              >
                {/* Sliding active pill */}
                <span
                  className="absolute top-1 bottom-1 rounded-full bg-brand-primary shadow-md shadow-brand-primary/25 pointer-events-none"
                  style={{
                    left: pillStyle.left,
                    width: pillStyle.width,
                    opacity: pillStyle.opacity,
                    transition: 'left 0.4s cubic-bezier(0.4,0,0.2,1), width 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
                  }}
                />

                {/* Home Link */}
                <NavLink
                  ref={homeRef}
                  to="/"
                  className={({ isActive }) =>
                    `relative z-10 px-4 sm:px-5 py-2 text-xs font-black rounded-full tracking-wider transition-colors duration-300 ${
                      isActive && location.hash === ''
                        ? 'text-white'
                        : 'text-slate-700 hover:text-slate-900'
                    }`
                  }
                >
                  HOME
                </NavLink>

                {/* About Link */}
                <NavLink
                  ref={aboutRef}
                  to="/about"
                  className={({ isActive }) =>
                    `relative z-10 px-4 sm:px-5 py-2 text-xs font-black rounded-full tracking-wider transition-colors duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 hover:text-slate-900'
                    }`
                  }
                >
                  ABOUT
                </NavLink>

                {/* Services Link with Redesigned 2-Column Mega Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <NavLink
                    ref={servicesRef}
                    to="/services"
                    onClick={() => setIsServicesOpen(false)}
                    className={({ isActive }) =>
                      `relative z-10 px-4 sm:px-5 py-2 text-xs font-black rounded-full tracking-wider transition-colors duration-300 flex items-center gap-1.5 ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-700 hover:text-slate-900'
                      }`
                    }
                  >
                    <span>SERVICES</span>
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </NavLink>

                  {/* Services 2-Column Grid Card with Ultra Smooth Entry Animation */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[560px] lg:w-[600px] z-50 transition-all duration-400 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] transform origin-top ${
                      isServicesOpen
                        ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/15 p-3.5 space-y-2.5">
                      
                      {/* Grid layout (2 Columns) */}
                      <div className="grid grid-cols-2 gap-1.5">
                        {serviceItems.map((item, index) => {
                          const isCurrentItem = location.pathname === item.path || (location.pathname === '/services' && location.hash === `#${item.slug}`);
                          const IconComponent = item.icon;
                          const itemDelay = isServicesOpen ? `${index * 30 + 40}ms` : '0ms';

                          return (
                            <Link
                              key={item.slug}
                              to={item.path}
                              onClick={() => setIsServicesOpen(false)}
                              style={{ transitionDelay: itemDelay }}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all duration-400 group/item border ${
                                isServicesOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                              } ${
                                item.featured
                                  ? isCurrentItem
                                    ? 'bg-brand-primary text-white border-brand-primary shadow-md font-bold'
                                    : 'bg-red-50/40 border-red-200/60 hover:bg-red-50 hover:border-red-300 shadow-2xs'
                                  : isCurrentItem
                                  ? 'bg-red-50 text-brand-primary font-black border-red-200/60'
                                  : 'bg-transparent border-transparent hover:bg-slate-100/70 hover:border-slate-200/40'
                              }`}
                            >
                              {/* Lucide React Icon with Spring Scale Pop from Center */}
                              <div
                                style={{ transitionDelay: itemDelay }}
                                className={`shrink-0 mt-0.5 transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                                  isServicesOpen
                                    ? 'opacity-100 scale-100'
                                    : 'opacity-0 scale-40'
                                }`}
                              >
                                <IconComponent
                                  className={`h-5 w-5 transition-all duration-200 group-hover/item:scale-115 ${
                                    isCurrentItem
                                      ? item.featured ? 'text-white' : 'text-brand-primary'
                                      : item.featured
                                      ? 'text-brand-primary group-hover/item:text-brand-primary-hover'
                                      : 'text-slate-600 group-hover/item:text-brand-primary'
                                  }`}
                                />
                              </div>

                              {/* Text Block with Staggered Top-to-Bottom Slide Down Animation */}
                              <div
                                style={{ transitionDelay: itemDelay }}
                                className={`min-w-0 flex-1 transition-all duration-400 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                                  isServicesOpen
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 -translate-y-2'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span className={`text-xs font-black truncate tracking-tight transition-colors ${
                                    isCurrentItem
                                      ? item.featured ? 'text-white' : 'text-brand-primary'
                                      : 'text-slate-900 group-hover/item:text-brand-primary'
                                  }`}>
                                    {item.name}
                                  </span>
                                  {item.featured && (
                                    <span className={`text-[9px] uppercase tracking-wider font-black px-1.5 py-0.5 rounded-full shrink-0 shadow-2xs transition-colors ${
                                      isCurrentItem
                                        ? 'bg-white text-brand-primary'
                                        : 'bg-brand-primary text-white'
                                    }`}>
                                      NEW
                                    </span>
                                  )}
                                </div>
                                <p className={`text-[10px] font-medium truncate transition-colors ${
                                  isCurrentItem
                                    ? item.featured ? 'text-white/90' : 'text-brand-primary/80'
                                    : 'text-slate-600 group-hover/item:text-slate-800'
                                }`}>
                                  {item.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Link */}
                <NavLink
                  ref={contactRef}
                  to="/contact"
                  className={({ isActive }) =>
                    `relative z-10 px-4 sm:px-5 py-2 text-xs font-black rounded-full tracking-wider transition-colors duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 hover:text-slate-900'
                    }`
                  }
                >
                  CONTACT US
                </NavLink>

              </div>
            </div>

            {/* Right CTA Button */}
            <div className="hidden md:flex items-center">
              <a
                href="https://cinoright.com/user/login"
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 rounded-full bg-[#18181b] hover:bg-brand-primary text-white font-black tracking-wider transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] shadow-md hover:shadow-brand-primary/30 cursor-pointer active:scale-95 ${
                  isScrolled ? 'px-4.5 py-2 text-xs' : 'px-5 py-2.5 text-xs'
                }`}
              >
                <span>GET STARTED</span>
                <div className="h-6 w-6 rounded-full bg-white/20 group-hover:bg-white flex items-center justify-center transition-colors">
                  <ArrowRight className="h-3.5 w-3.5 text-white group-hover:text-brand-primary transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-full p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus:outline-none transition-all cursor-pointer"
                aria-expanded={isOpen}
                aria-controls="mobile-nav-menu"
                aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
              >
                <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
                {isOpen ? <X className="h-6 w-6 text-brand-primary" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </nav>
      </div>

      {/* MOBILE PANEL DROPDOWN */}
      <div
        id="mobile-nav-menu"
        role="navigation"
        aria-label="Mobile navigation"
        className={`md:hidden absolute top-full left-0 right-0 px-3 sm:px-6 pointer-events-auto mt-2 mx-auto rounded-3xl border border-slate-200 bg-white/98 backdrop-blur-xl shadow-2xl p-5 space-y-4 transition-all duration-300 transform origin-top ${
          isScrolled ? 'max-w-[1520px]' : 'max-w-[1600px]'
        } ${
          isOpen ? 'scale-y-100 opacity-100 translate-y-0' : 'scale-y-90 opacity-0 -translate-y-4 pointer-events-none hidden'
        }`}
      >
        <div className="space-y-1.5">
          {/* Main Links */}
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-black transition-all ${
                isActive && location.hash === ''
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100'
              }`
            }
          >
            HOME
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-black transition-all ${
                isActive
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100'
              }`
            }
          >
            ABOUT
          </NavLink>

          {/* Mobile Services Accordion */}
          <div className="rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between">
              <NavLink
                to="/services"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex-1 rounded-2xl px-4 py-3 text-sm font-black transition-all ${
                    isActive
                      ? 'bg-brand-primary text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                SERVICES
              </NavLink>
              <button
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="p-3 text-slate-600 hover:text-slate-900 cursor-pointer"
                aria-label="Toggle Services Menu"
              >
                <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Mobile Submenu links */}
            {isMobileServicesOpen && (
              <div className="p-2 my-1 bg-[#f4f7fb] rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {serviceItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.slug}
                      to={item.path}
                      onClick={() => {
                        setIsOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                      className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all ${
                        location.pathname === item.path || (location.pathname === '/services' && location.hash === `#${item.slug}`)
                          ? 'bg-red-50 text-brand-primary font-black'
                          : 'text-slate-700 hover:bg-white hover:text-brand-primary'
                      }`}
                    >
                      <IconComponent className="h-4 w-4 text-brand-primary shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-black transition-all ${
                isActive
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100'
              }`
            }
          >
            CONTACT US
          </NavLink>
        </div>

        {/* Contact Info and GET STARTED Button */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex flex-col gap-2 text-xs text-slate-500 font-semibold px-2">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand-primary" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-primary" />
              <span>{email}</span>
            </div>
          </div>

          <a
            href="https://cinoright.com/user/login"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#18181b] hover:bg-brand-primary px-4 py-3 text-xs font-black tracking-wider text-white shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <span>GET STARTED</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Route-level code splitting for better initial load performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const PayoutApi = lazy(() => import('./pages/services/PayoutApi'));
const UpiCollectionsApi = lazy(() => import('./pages/services/UpiCollectionsApi'));
const AepsApi = lazy(() => import('./pages/services/AepsApi'));
const BbpsApi = lazy(() => import('./pages/services/BbpsApi'));
const DmtApi = lazy(() => import('./pages/services/DmtApi'));
const MobileRechargeApi = lazy(() => import('./pages/services/MobileRechargeApi'));
const PanCardApi = lazy(() => import('./pages/services/PanCardApi'));
const TravelApi = lazy(() => import('./pages/services/TravelApi'));
const B2bFintechSoftware = lazy(() => import('./pages/services/B2bFintechSoftware'));
const B2cFintechSoftware = lazy(() => import('./pages/services/B2cFintechSoftware'));
const Contact = lazy(() => import('./pages/Contact'));
const PolicyPage = lazy(() => import('./pages/PolicyPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

import PageTransition from './components/PageTransition';
import { ConfigProvider } from './lib/ConfigContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}

function AppContent() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 selection:bg-brand-primary/20 selection:text-brand-primary">
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-grow">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="h-8 w-8 rounded-full border-2 border-brand-primary border-t-transparent animate-spin" aria-label="Loading page" role="status" />
          </div>
        }>
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/payout-api" element={<PayoutApi />} />
              <Route path="/payout-api" element={<PayoutApi />} />
              <Route path="/services/upi-collections-api" element={<UpiCollectionsApi />} />
              <Route path="/upi-collections-api" element={<UpiCollectionsApi />} />
              <Route path="/services/aeps-api" element={<AepsApi />} />
              <Route path="/aeps-api" element={<AepsApi />} />
              <Route path="/services/bbps-api" element={<BbpsApi />} />
              <Route path="/bbps-api" element={<BbpsApi />} />
              <Route path="/services/dmt-api" element={<DmtApi />} />
              <Route path="/dmt-api" element={<DmtApi />} />
              <Route path="/services/mobile-recharge-api" element={<MobileRechargeApi />} />
              <Route path="/mobile-recharge-api" element={<MobileRechargeApi />} />
              <Route path="/services/pan-card-api" element={<PanCardApi />} />
              <Route path="/pan-card-api" element={<PanCardApi />} />
              <Route path="/services/travel-api" element={<TravelApi />} />
              <Route path="/travel-api" element={<TravelApi />} />
              <Route path="/services/b2b-fintech-software" element={<B2bFintechSoftware />} />
              <Route path="/b2b-fintech-software" element={<B2bFintechSoftware />} />
              <Route path="/services/b2c-fintech-software" element={<B2cFintechSoftware />} />
              <Route path="/b2c-fintech-software" element={<B2cFintechSoftware />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/policy/:type" element={<PolicyPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ConfigProvider>
      <ReactLenis root options={{ lerp: 0.08 }}>
        <Router>
          <AppContent />
        </Router>
      </ReactLenis>
    </ConfigProvider>
  );
}

export default App;


import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-white">
      <div className="text-center max-w-lg mx-auto space-y-8">

        {/* 404 Visual */}
        <div className="relative inline-flex items-center justify-center">
          <span className="text-[160px] sm:text-[200px] font-black text-slate-100 leading-none select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <Search className="h-16 w-16 sm:h-20 sm:w-20 text-brand-primary opacity-80" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed">
            The page you are looking for does not exist or may have been moved.
            Let us take you back to safety.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-brand-primary/25 transition-all duration-200 hover:scale-105"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 px-7 py-3.5 rounded-full font-bold text-sm shadow-sm transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Quick Links */}
        <div className="pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mb-3">
            You might be looking for
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: 'Services', to: '/services' },
              { label: 'AEPS API', to: '/services/aeps-api' },
              { label: 'BBPS API', to: '/services/bbps-api' },
              { label: 'About Us', to: '/about' },
              { label: 'Contact', to: '/contact' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-xs font-bold text-slate-600 hover:text-brand-primary bg-slate-50 hover:bg-brand-primary/5 border border-slate-200 hover:border-brand-primary/30 px-3 py-1.5 rounded-full transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

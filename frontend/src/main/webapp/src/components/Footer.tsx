import React from 'react';
import { useApp } from '../context/AppContext.tsx';
import { TOWNS } from '../data/mockData.ts';
import { 
  Building2, 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  Sparkles,
  ArrowRight,
  Database
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setSelectedTownFilter, openBackendDocs } = useApp();

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      {/* Top Banner / Newsletter */}
      <div className="border-b border-stone-800/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-amber-950/40 p-8 rounded-2xl border border-stone-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Exclusive Private Collections</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Discover Secret Waterfront & Mountain Estates
              </h3>
              <p className="text-xs text-stone-400 mt-1 max-w-lg">
                Receive invitation-only discounts, seasonal early booking access, and concierge updates across all 5 towns.
              </p>
            </div>

            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full md:w-64 px-3.5 py-2.5 bg-stone-950/90 border border-stone-700 rounded-xl text-xs text-white placeholder:text-stone-500 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                onClick={() => alert('Thank you for subscribing to Haven VIP stays!')}
                className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0"
              >
                Join VIP
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-serif text-white tracking-wider">HAVEN STAY</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Connecting travelers and discerning guests with verified luxury properties, alpine ski chalets, oceanfront villas, and historic estates across Aspen, Miami, Austin, Seattle, and Charleston.
            </p>
            <div className="flex items-center gap-3 text-xs text-stone-400 pt-2">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>SSL Encrypted Checkout</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Verified Hosts</span>
              </div>
            </div>
          </div>

          {/* 5 Towns Quicklinks */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">5 Premier Towns</h4>
            <ul className="space-y-2.5 text-xs">
              {TOWNS.map((town) => (
                <li key={town.id}>
                  <button
                    onClick={() => {
                      setSelectedTownFilter(town.id);
                      window.scrollTo({ top: 400, behavior: 'smooth' });
                    }}
                    className="text-stone-400 hover:text-amber-400 transition-colors flex items-center gap-1.5 text-left"
                  >
                    <MapPin className="w-3 h-3 text-amber-500/70" />
                    <span>{town.name}, {town.state}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Stay Categories</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><span className="hover:text-white cursor-pointer">Ski-in Alpine Chalets</span></li>
              <li><span className="hover:text-white cursor-pointer">Oceanfront Waterfront Villas</span></li>
              <li><span className="hover:text-white cursor-pointer">Skyline Luxury Penthouses</span></li>
              <li><span className="hover:text-white cursor-pointer">Historic Southern Manors</span></li>
              <li><span className="hover:text-white cursor-pointer">Architectural Downtown Lofts</span></li>
            </ul>
          </div>

          {/* Architecture & Tech Specs */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Architecture</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>React 19 + Tailwind CSS</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Spring Boot 3.3 (Maven)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>PostgreSQL Relational DB</span>
              </li>
            </ul>
            <button
              onClick={openBackendDocs}
              className="mt-4 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span>Inspect Backend Specs</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Haven Properties Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-stone-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-300 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-stone-300 cursor-pointer">Cancellation Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

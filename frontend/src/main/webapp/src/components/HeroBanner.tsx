import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { TOWNS } from '../data/mockData.ts';
import { TownId, PropertyCategory } from '../types.ts';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  SlidersHorizontal, 
  ShieldCheck, 
  CreditCard, 
  Sparkles,
  Award
} from 'lucide-react';

interface HeroBannerProps {
  onSearch: (params: {
    town: TownId | 'all';
    checkIn: string;
    checkOut: string;
    guests: number;
    category: PropertyCategory | 'all';
  }) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onSearch }) => {
  const { selectedTownFilter, setSelectedTownFilter } = useApp();

  const [town, setTown] = useState<TownId | 'all'>(selectedTownFilter);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [category, setCategory] = useState<PropertyCategory | 'all'>('all');

  // Keep synced with global context
  React.useEffect(() => {
    setTown(selectedTownFilter);
  }, [selectedTownFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedTownFilter(town);
    onSearch({ town, checkIn, checkOut, guests, category });
  };

  return (
    <div className="relative bg-stone-950 text-white overflow-hidden">
      {/* Background Graphic Overlay */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Instant Reservation & Secure Checkout</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-tight">
            Reserve Premier Stays in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">5 Distinct Towns</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-stone-300 max-w-2xl leading-relaxed">
            Handcrafted chalets in Aspen, oceanfront villas in Miami, live-music lofts in Austin, cliffside sanctuaries in Seattle, and historic French Quarter manors in Charleston. Instant confirmation with complete payment security.
          </p>
        </div>

        {/* Floating Search & Booking Controller Bar */}
        <div className="mt-8 bg-stone-900/90 backdrop-blur-xl border border-stone-700/80 rounded-2xl p-3 sm:p-4 shadow-2xl">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Town Selector */}
            <div className="p-2.5 bg-stone-800/80 rounded-xl border border-stone-700/60 focus-within:border-amber-400 transition-colors">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-400 mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Destination</span>
              </label>
              <select
                id="search-town-select"
                value={town}
                onChange={(e) => setTown(e.target.value as TownId | 'all')}
                className="w-full bg-transparent text-sm font-semibold text-white outline-none cursor-pointer"
              >
                <option value="all" className="bg-stone-900 text-white">All 5 Towns</option>
                <option value="aspen" className="bg-stone-900 text-white">Aspen, CO (Ski & Alpine)</option>
                <option value="miami" className="bg-stone-900 text-white">Miami, FL (Ocean & Beach)</option>
                <option value="austin" className="bg-stone-900 text-white">Austin, TX (Lake & SoCo)</option>
                <option value="seattle" className="bg-stone-900 text-white">Seattle, WA (Waterfront & Sound)</option>
                <option value="charleston" className="bg-stone-900 text-white">Charleston, SC (Historic Manor)</option>
              </select>
            </div>

            {/* Dates Picker */}
            <div className="p-2.5 bg-stone-800/80 rounded-xl border border-stone-700/60 focus-within:border-amber-400 transition-colors">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-400 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Check-in Date</span>
              </label>
              <input
                id="search-checkin-date"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={new Date().toISOString().slice(0, 10)}
                className="w-full bg-transparent text-sm font-medium text-white outline-none cursor-pointer"
              />
            </div>

            {/* Check-out Date */}
            <div className="p-2.5 bg-stone-800/80 rounded-xl border border-stone-700/60 focus-within:border-amber-400 transition-colors">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-400 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Check-out Date</span>
              </label>
              <input
                id="search-checkout-date"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || new Date().toISOString().slice(0, 10)}
                className="w-full bg-transparent text-sm font-medium text-white outline-none cursor-pointer"
              />
            </div>

            {/* Guests & Category */}
            <div className="p-2.5 bg-stone-800/80 rounded-xl border border-stone-700/60 focus-within:border-amber-400 transition-colors">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-400 mb-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span>Guests & Type</span>
              </label>
              <div className="flex items-center gap-2">
                <select
                  id="search-guests-select"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-white outline-none cursor-pointer"
                >
                  <option value={1} className="bg-stone-900 text-white">1 Guest</option>
                  <option value={2} className="bg-stone-900 text-white">2 Guests</option>
                  <option value={4} className="bg-stone-900 text-white">4 Guests</option>
                  <option value={6} className="bg-stone-900 text-white">6+ Guests</option>
                  <option value={8} className="bg-stone-900 text-white">8+ Guests</option>
                </select>
                <span className="text-stone-600">|</span>
                <select
                  id="search-category-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PropertyCategory | 'all')}
                  className="bg-transparent text-xs text-stone-300 outline-none cursor-pointer truncate"
                >
                  <option value="all" className="bg-stone-900 text-white">All Types</option>
                  <option value="chalet" className="bg-stone-900 text-white">Chalet</option>
                  <option value="villa" className="bg-stone-900 text-white">Villa</option>
                  <option value="penthouse" className="bg-stone-900 text-white">Penthouse</option>
                  <option value="beachfront" className="bg-stone-900 text-white">Beachfront</option>
                  <option value="loft" className="bg-stone-900 text-white">Loft</option>
                  <option value="manor" className="bg-stone-900 text-white">Manor</option>
                </select>
              </div>
            </div>

            {/* Search CTA */}
            <div className="flex items-center">
              <button
                id="search-properties-submit-btn"
                type="submit"
                className="w-full h-full min-h-[48px] bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-600/30 hover:shadow-amber-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
                <span>Search Stays</span>
              </button>
            </div>
          </form>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-stone-300">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">100% Verified Properties</div>
              <div className="text-[10px] text-stone-400">Strict quality audit & inspection</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">Instant Payment & Booking</div>
              <div className="text-[10px] text-stone-400">Card, Bank, Apple Pay & Mobile</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">Superhost Experience</div>
              <div className="text-[10px] text-stone-400">Dedicated local concierge</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">Zero Booking Surcharges</div>
              <div className="text-[10px] text-stone-400">Transparent itemized pricing</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

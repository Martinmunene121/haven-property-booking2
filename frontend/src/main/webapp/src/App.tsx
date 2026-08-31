import React, { useState, useMemo } from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { PROPERTIES, TOWNS, AVAILABLE_AMENITIES } from './data/mockData.ts';
import { TownId, PropertyCategory, Property } from './types.ts';
import { Navbar } from './components/Navbar.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { TownFilter } from './components/TownFilter.tsx';
import { PropertyCard } from './components/PropertyCard.tsx';
import { PropertyDetailModal } from './components/PropertyDetailModal.tsx';
import { BookingModal } from './components/BookingModal.tsx';
import { MyBookingsModal } from './components/MyBookingsModal.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { BackendDocsModal } from './components/BackendDocsModal.tsx';
import { Footer } from './components/Footer.tsx';
import { 
  SlidersHorizontal, 
  Sparkles, 
  MapPin, 
  Star, 
  RotateCcw, 
  Building, 
  Check, 
  Grid, 
  Filter, 
  ShieldCheck,
  CalendarCheck
} from 'lucide-react';

const MainLandingPage: React.FC = () => {
  const { selectedTownFilter, setSelectedTownFilter, openAuthModal, isAuthenticated, user, openMyBookings } = useApp();

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | 'all'>('all');
  const [priceRange, setPriceRange] = useState<number>(1200);
  const [minBedrooms, setMinBedrooms] = useState<number | 'any'>('any');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'reviews'>('recommended');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  // Active Town Object
  const currentTown = useMemo(() => {
    if (selectedTownFilter === 'all') return null;
    return TOWNS.find((t) => t.id === selectedTownFilter) || null;
  }, [selectedTownFilter]);

  // Handle search from Hero Banner
  const handleHeroSearch = (params: {
    town: TownId | 'all';
    checkIn: string;
    checkOut: string;
    guests: number;
    category: PropertyCategory | 'all';
  }) => {
    setSelectedTownFilter(params.town);
    if (params.category !== 'all') {
      setSelectedCategory(params.category);
    }
    // Scroll down to properties section
    const el = document.getElementById('properties-explore-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleAmenityFilter = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceRange(1200);
    setMinBedrooms('any');
    setSelectedAmenities([]);
    setSearchQuery('');
    setSortBy('recommended');
    setSelectedTownFilter('all');
  };

  // Filtered and Sorted Properties
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      // Town filter
      if (selectedTownFilter !== 'all' && property.townId !== selectedTownFilter) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && property.category !== selectedCategory) {
        return false;
      }

      // Max price
      if (property.pricePerNight > priceRange) {
        return false;
      }

      // Minimum bedrooms
      if (minBedrooms !== 'any' && property.bedrooms < Number(minBedrooms)) {
        return false;
      }

      // Amenities filter
      if (selectedAmenities.length > 0) {
        const hasAll = selectedAmenities.every((a) => property.amenities.includes(a));
        if (!hasAll) return false;
      }

      // Text search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = property.title.toLowerCase().includes(q);
        const matchTown = property.townName.toLowerCase().includes(q);
        const matchDesc = property.description.toLowerCase().includes(q);
        const matchLocation = property.location.toLowerCase().includes(q);
        if (!matchTitle && !matchTown && !matchDesc && !matchLocation) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
      // Recommended: featured first, then rating
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating;
    });
  }, [selectedTownFilter, selectedCategory, priceRange, minBedrooms, selectedAmenities, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* Top Navigation */}
      <Navbar />

      {/* Hero Banner with Search */}
      <HeroBanner onSearch={handleHeroSearch} />

      {/* 5 Towns Pill Selector */}
      <TownFilter />

      {/* Active Town Spotlight Banner if a specific town is selected */}
      {currentTown && (
        <div className="bg-stone-900 border-b border-stone-800 text-white py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-lg shrink-0">
                  <img src={currentTown.coverImage} alt={currentTown.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold text-xs uppercase tracking-widest flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {currentTown.name}, {currentTown.state}
                    </span>
                    <span className="text-[11px] bg-stone-800 px-2 py-0.5 rounded text-stone-300">
                      Average ~${currentTown.averagePrice}/night
                    </span>
                  </div>
                  <h2 className="text-xl font-serif font-bold text-white mt-0.5">
                    {currentTown.tagline}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedTownFilter('all')}
                  className="px-3.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold rounded-lg border border-stone-700 transition-colors cursor-pointer"
                >
                  Clear Town Filter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Properties Section */}
      <main id="properties-explore-section" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Filter Controls Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs mb-8">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Search Input & Category Pills */}
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <input
                id="search-filter-text"
                type="text"
                placeholder="Search by keywords, villa name, amenities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3.5 py-2 text-xs border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none w-full sm:w-64 bg-stone-50"
              />

              {/* Category Badges */}
              <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                {(['all', 'chalet', 'villa', 'penthouse', 'beachfront', 'loft', 'manor'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-stone-900 text-white font-bold shadow-xs'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting & Filter toggle */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-500 font-medium hidden sm:inline">Sort:</span>
                <select
                  id="sort-by-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 text-xs font-semibold border border-stone-300 rounded-xl bg-white text-stone-800 outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  <option value="recommended">Featured & Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Guest Rating</option>
                  <option value="reviews">Most Reviewed</option>
                </select>
              </div>

              <button
                id="toggle-advanced-filters-btn"
                onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer ${
                  isFilterPanelOpen || selectedAmenities.length > 0 || minBedrooms !== 'any'
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
                {(selectedAmenities.length > 0 || minBedrooms !== 'any') && (
                  <span className="w-4 h-4 bg-amber-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {selectedAmenities.length + (minBedrooms !== 'any' ? 1 : 0)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Collapsible Advanced Filters Drawer */}
          {isFilterPanelOpen && (
            <div className="mt-5 pt-5 border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              {/* Max Price Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-stone-800">Max Nightly Price</label>
                  <span className="font-mono text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Up to ${priceRange}/night
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={1200}
                  step={50}
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-400 mt-1 font-mono">
                  <span>$200/n</span>
                  <span>$600/n</span>
                  <span>$1,200/n+</span>
                </div>
              </div>

              {/* Bedrooms filter */}
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-2">Minimum Bedrooms</label>
                <div className="flex gap-2">
                  {['any', 1, 2, 3, 4].map((bed) => (
                    <button
                      key={bed}
                      onClick={() => setMinBedrooms(bed as any)}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        minBedrooms === bed
                          ? 'bg-stone-900 border-stone-900 text-white'
                          : 'border-stone-200 text-stone-700 hover:bg-stone-100 bg-stone-50'
                      }`}
                    >
                      {bed === 'any' ? 'Any' : `${bed}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset Filters CTA */}
              <div className="flex flex-col justify-end">
                <button
                  onClick={resetFilters}
                  className="py-2 px-3 border border-stone-300 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>

              {/* Amenities Grid */}
              <div className="md:col-span-3 pt-2">
                <label className="block text-xs font-bold text-stone-800 mb-2">Amenities & Perks</label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_AMENITIES.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        onClick={() => toggleAmenityFilter(amenity)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-600 border-amber-600 text-white font-semibold shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        <span>{amenity}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
              {selectedTownFilter === 'all' ? 'All Verified Stays' : `${currentTown?.name} Collection`}
            </h2>
            <span className="px-2.5 py-0.5 bg-stone-200 text-stone-800 rounded-full text-xs font-bold font-mono">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'Stay' : 'Stays'}
            </span>
          </div>

          <div className="text-xs text-stone-500 hidden sm:flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Instant booking & client payment escrow</span>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 shadow-xs p-6 space-y-4">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
              <Building className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-serif font-bold text-stone-800">No properties matched your criteria</h3>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Try adjusting your price range, removing amenity filters, or choosing "All 5 Towns" to explore available luxury stays.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow-md cursor-pointer transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}

        {/* Client Guarantee & Booking Banner */}
        <div className="mt-16 bg-gradient-to-r from-stone-900 via-stone-850 to-amber-950 text-white rounded-3xl p-8 sm:p-12 border border-stone-800 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-400/30 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Haven Client Assurance</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Instant Booking Confirmation & 100% Payment Protection
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Every stay across Aspen, Miami, Austin, Seattle, and Charleston includes direct host communication, verified smart lock access codes, zero hidden processing fees, and 24/7 dedicated guest support.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {!isAuthenticated ? (
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Create Client Account
                </button>
              ) : (
                <button
                  onClick={openMyBookings}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>View My Booked Properties</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <AuthModal />
      <PropertyDetailModal />
      <BookingModal />
      <MyBookingsModal />
      <BackendDocsModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLandingPage />
    </AppProvider>
  );
}

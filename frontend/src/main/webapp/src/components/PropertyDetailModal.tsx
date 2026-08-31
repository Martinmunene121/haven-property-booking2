import React, { useState } from 'react';
import { Property } from '../types.ts';
import { useApp } from '../context/AppContext.tsx';
import { 
  X, 
  Star, 
  MapPin, 
  Bed, 
  Bath, 
  Users, 
  Maximize2, 
  ShieldCheck, 
  Check, 
  Heart, 
  Share2, 
  Calendar, 
  CreditCard,
  Sparkles,
  Info,
  Clock
} from 'lucide-react';

export const PropertyDetailModal: React.FC = () => {
  const { selectedProperty, closePropertyDetail, openBookingModal, isFavorite, toggleFavorite } = useApp();
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [nightsCount, setNightsCount] = useState(3);
  const [guestCount, setGuestCount] = useState(2);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!selectedProperty) return null;

  const favorite = isFavorite(selectedProperty.id);

  const basePrice = selectedProperty.pricePerNight * nightsCount;
  const serviceFee = Math.round((basePrice * selectedProperty.serviceFeePercent) / 100);
  const totalCost = basePrice + selectedProperty.cleaningFee + serviceFee;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div 
        id="property-detail-modal"
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-stone-200"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-stone-50/80 sticky top-0 z-20 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-amber-100 text-amber-900 border border-amber-300/60 rounded-full text-xs font-bold uppercase tracking-wider">
              {selectedProperty.category}
            </span>
            <span className="text-xs font-semibold text-stone-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              {selectedProperty.townName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 text-stone-600 hover:text-stone-900 bg-white border border-stone-200 rounded-lg text-xs font-medium flex items-center gap-1.5 hover:bg-stone-100 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={() => toggleFavorite(selectedProperty.id)}
              className={`p-2 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                favorite
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-current text-rose-500' : ''}`} />
              <span>{favorite ? 'Saved' : 'Save'}</span>
            </button>

            <button
              id="close-property-detail-btn"
              onClick={closePropertyDetail}
              className="p-2 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-6 space-y-8">
          {/* Title & Location Header */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              {selectedProperty.title}
            </h1>
            <p className="text-sm text-stone-600 mt-1 flex items-center gap-2">
              <span className="font-semibold text-stone-800">{selectedProperty.location}</span>
              <span>•</span>
              <span className="text-stone-500">{selectedProperty.address}</span>
            </p>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-2xl overflow-hidden bg-stone-100">
            <div className="md:col-span-2 aspect-[16/10] md:aspect-auto overflow-hidden relative">
              <img
                src={selectedProperty.images[activeImageIndex] || selectedProperty.images[0]}
                alt={selectedProperty.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>
            <div className="grid grid-cols-3 md:grid-cols-1 gap-2 p-2 bg-stone-100">
              {selectedProperty.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative rounded-lg overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-amber-500 shadow-md ring-2 ring-amber-500/30' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Key Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-stone-50 rounded-xl border border-stone-200 text-stone-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                <Bed className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-stone-500">Bedrooms</div>
                <div className="text-sm font-bold">{selectedProperty.bedrooms} Suites</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                <Bath className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-stone-500">Bathrooms</div>
                <div className="text-sm font-bold">{selectedProperty.bathrooms} Baths</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-stone-500">Capacity</div>
                <div className="text-sm font-bold">Up to {selectedProperty.maxGuests} Guests</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                <Maximize2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-stone-500">Area</div>
                <div className="text-sm font-bold">{selectedProperty.squareFeet} Sq Ft</div>
              </div>
            </div>
          </div>

          {/* Main Body Grid: Details (Left) + Booking Sticky Sidebar (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left 2 Cols: Description, Amenities, Host, Reviews */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900 mb-2">About This Property</h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {selectedProperty.description}
                </p>
              </div>

              {/* Host Profile */}
              <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedProperty.host.avatar}
                    alt={selectedProperty.host.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-400/80 shadow-xs"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-stone-900 text-sm">Hosted by {selectedProperty.host.name}</span>
                      {selectedProperty.host.verified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>
                    <p className="text-xs text-stone-500">
                      Hosting since {selectedProperty.host.joinedYear} • Response rate {selectedProperty.host.responseRate}
                    </p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 text-amber-800 text-xs font-semibold rounded-full border border-amber-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    Verified Haven Host
                  </span>
                </div>
              </div>

              {/* Amenities Grid */}
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900 mb-3">Amenities & Features</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedProperty.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-stone-50 border border-stone-200/80 rounded-xl text-xs font-medium text-stone-800 flex items-center gap-2"
                    >
                      <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* House Rules */}
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-stone-600" />
                  <span>Stay Policies & Guidelines</span>
                </h3>
                <div className="space-y-2 text-xs text-stone-600">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                    <span>Check-in after 3:00 PM • Check-out before 11:00 AM</span>
                  </div>
                  {selectedProperty.rules.map((rule, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews Section */}
              {selectedProperty.reviews.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                      <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                      <span>Guest Reviews ({selectedProperty.reviews.length})</span>
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {selectedProperty.reviews.map((rev) => (
                      <div key={rev.id} className="p-4 bg-stone-50 border border-stone-200 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <img src={rev.avatar} alt={rev.author} className="w-8 h-8 rounded-full" />
                            <div>
                              <div className="text-xs font-bold text-stone-800">{rev.author}</div>
                              <div className="text-[10px] text-stone-400">{rev.date}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-stone-600 italic">"{rev.comment}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Pricing & Direct Booking Calculator Card */}
            <div className="bg-stone-900 text-white p-6 rounded-2xl border border-stone-800 shadow-xl space-y-5 sticky top-20">
              <div className="flex items-baseline justify-between border-b border-stone-800 pb-4">
                <div>
                  <span className="text-2xl font-bold font-serif text-amber-400">
                    ${selectedProperty.pricePerNight}
                  </span>
                  <span className="text-xs text-stone-400 ml-1">/ night</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-stone-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold">{selectedProperty.rating.toFixed(2)}</span>
                </div>
              </div>

              {/* Nights & Guests selectors */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Duration of Stay
                  </label>
                  <select
                    value={nightsCount}
                    onChange={(e) => setNightsCount(Number(e.target.value))}
                    className="w-full p-2.5 bg-stone-800 border border-stone-700 rounded-lg text-xs font-medium text-white outline-none cursor-pointer"
                  >
                    <option value={2}>2 Nights Stay</option>
                    <option value={3}>3 Nights Stay</option>
                    <option value={4}>4 Nights Stay</option>
                    <option value={7}>7 Nights (1 Week - 10% Off)</option>
                    <option value={14}>14 Nights (2 Weeks)</option>
                    <option value={30}>30 Nights (Monthly Stay)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Number of Guests
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full p-2.5 bg-stone-800 border border-stone-700 rounded-lg text-xs font-medium text-white outline-none cursor-pointer"
                  >
                    {[...Array(selectedProperty.maxGuests)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i === 0 ? 'Guest' : 'Guests'} (Max {selectedProperty.maxGuests})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pt-3 border-t border-stone-800 text-xs text-stone-300">
                <div className="flex justify-between">
                  <span>${selectedProperty.pricePerNight} × {nightsCount} nights</span>
                  <span className="font-mono text-white">${basePrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cleaning & Sanitation Fee</span>
                  <span className="font-mono text-white">${selectedProperty.cleaningFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Haven Concierge Service Fee ({selectedProperty.serviceFeePercent}%)</span>
                  <span className="font-mono text-white">${serviceFee}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-800 font-bold text-sm text-white">
                  <span>Estimated Total</span>
                  <span className="text-amber-400 font-mono text-base">${totalCost}</span>
                </div>
              </div>

              {/* Book & Pay CTA */}
              <button
                id="modal-proceed-booking-btn"
                onClick={() => openBookingModal(selectedProperty)}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>Reserve & Pay Now</span>
              </button>

              <div className="text-[11px] text-stone-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Secure SSL checkout with instant receipt</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

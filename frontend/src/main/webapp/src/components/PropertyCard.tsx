import React, { useState } from 'react';
import { Property } from '../types.ts';
import { useApp } from '../context/AppContext.tsx';
import { 
  Star, 
  Heart, 
  Bed, 
  Bath, 
  Users, 
  Maximize2, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight,
  MapPin,
  Sparkles,
  CreditCard
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const { isFavorite, toggleFavorite, openPropertyDetail, openBookingModal } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const favorite = isFavorite(property.id);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(property.id);
  };

  return (
    <div 
      id={`property-card-${property.id}`}
      onClick={() => openPropertyDetail(property)}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image Gallery Header */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={property.images[currentImageIndex] || property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay for badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 pointer-events-auto">
            {property.isSuperhost && (
              <span className="px-2.5 py-1 bg-stone-900/90 backdrop-blur-md text-amber-400 border border-amber-400/30 text-[10px] font-bold rounded-full flex items-center gap-1 shadow-md">
                <Sparkles className="w-3 h-3" />
                <span>Superhost</span>
              </span>
            )}
            <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-stone-800 text-[10px] font-semibold uppercase tracking-wider rounded-full shadow-md">
              {property.category}
            </span>
          </div>

          <button
            id={`property-fav-btn-${property.id}`}
            onClick={handleFavoriteClick}
            className={`p-2 rounded-full backdrop-blur-md transition-all pointer-events-auto cursor-pointer ${
              favorite
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-black/40 text-white hover:bg-black/60 hover:scale-110'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Navigation Arrows for Multiple Images */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 pointer-events-none">
              {property.images.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-white w-4' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Location pill */}
        <div className="absolute bottom-2 left-3 text-white text-xs font-medium flex items-center gap-1 drop-shadow-md pointer-events-none">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>{property.townName}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating and Reviews */}
          <div className="flex items-center justify-between mb-1.5">
            <div className="text-xs font-medium text-stone-500 flex items-center gap-1">
              <span>{property.location}</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-stone-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>{property.rating.toFixed(2)}</span>
              <span className="text-stone-400 font-normal">({property.reviewsCount})</span>
            </div>
          </div>

          {/* Title & Tagline */}
          <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
            {property.tagline}
          </p>

          {/* Specs Bar */}
          <div className="grid grid-cols-4 gap-1 py-3 my-3 border-y border-stone-100 text-stone-600 text-xs">
            <div className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5 text-stone-400" />
              <span>{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5 text-stone-400" />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-stone-400" />
              <span>{property.maxGuests} Guests</span>
            </div>
            <div className="flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-stone-400" />
              <span>{property.squareFeet} sqft</span>
            </div>
          </div>

          {/* Amenities Pills (Top 3) */}
          <div className="flex flex-wrap gap-1 mb-4">
            {property.amenities.slice(0, 3).map((amenity, idx) => (
              <span
                key={idx}
                className="text-[11px] px-2 py-0.5 bg-stone-100 text-stone-700 rounded-md font-medium"
              >
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-[11px] px-1.5 py-0.5 bg-stone-50 text-stone-400 rounded-md">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold font-serif text-stone-900">
                ${property.pricePerNight}
              </span>
              <span className="text-xs text-stone-500 font-normal">/ night</span>
            </div>
            <span className="text-[10px] text-stone-400 block">
              +${property.cleaningFee} clean fee
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id={`book-now-btn-${property.id}`}
              onClick={(e) => {
                e.stopPropagation();
                openBookingModal(property);
              }}
              className="px-4 py-2 bg-stone-900 hover:bg-amber-600 text-white font-medium text-xs rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Book & Pay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

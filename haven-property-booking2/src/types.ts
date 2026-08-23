export type TownId = 'aspen' | 'miami' | 'austin' | 'seattle' | 'charleston';

export interface Town {
  id: TownId;
  name: string;
  state: string;
  country: string;
  tagline: string;
  coverImage: string;
  propertyCount: number;
  averagePrice: number;
}

export type PropertyCategory = 'villa' | 'chalet' | 'penthouse' | 'loft' | 'manor' | 'beachfront';

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  category: 'comfort' | 'view' | 'tech' | 'leisure';
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Property {
  id: string;
  title: string;
  tagline: string;
  description: string;
  townId: TownId;
  townName: string;
  location: string;
  address: string;
  category: PropertyCategory;
  pricePerNight: number;
  cleaningFee: number;
  serviceFeePercent: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  squareFeet: number;
  images: string[];
  featured: boolean;
  isSuperhost: boolean;
  rating: number;
  reviewsCount: number;
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    joinedYear: string;
    responseRate: string;
    verified: boolean;
  };
  rules: string[];
  reviews: Review[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'client' | 'host' | 'admin';
  avatar?: string;
  memberSince: string;
}

export type PaymentMethod = 'card' | 'bank_transfer' | 'apple_pay' | 'mobile_money';

export interface BookingAddon {
  id: string;
  name: string;
  price: number;
  description: string;
  selected: boolean;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  townName: string;
  location: string;
  userId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestsCount: number;
  pricePerNight: number;
  baseTotal: number;
  cleaningFee: number;
  serviceFee: number;
  addonsTotal: number;
  discountTotal: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  bookingStatus: 'confirmed' | 'cancelled' | 'completed';
  transactionId: string;
  createdAt: string;
  addons: string[];
  accessCode: string;
}

export interface FilterOptions {
  town: TownId | 'all';
  category: PropertyCategory | 'all';
  minPrice: number;
  maxPrice: number;
  bedrooms: number | 'any';
  bathrooms: number | 'any';
  searchQuery: string;
  selectedAmenities: string[];
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'popular';
}

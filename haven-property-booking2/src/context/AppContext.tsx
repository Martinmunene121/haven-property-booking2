import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Booking, Property, TownId } from '../types';
import { PROPERTIES } from '../data/mockData';

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, name?: string, phone?: string) => void;
  register: (name: string, email: string, phone?: string) => void;
  logout: () => void;
  
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'transactionId' | 'accessCode' | 'paymentStatus' | 'bookingStatus'>) => Booking;
  cancelBooking: (bookingId: string) => void;
  
  favorites: string[];
  toggleFavorite: (propertyId: string) => void;
  isFavorite: (propertyId: string) => boolean;

  // Modals
  authModalOpen: boolean;
  authModalTab: 'login' | 'register';
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;

  selectedProperty: Property | null;
  openPropertyDetail: (property: Property) => void;
  closePropertyDetail: () => void;

  bookingModalProperty: Property | null;
  openBookingModal: (property: Property) => void;
  closeBookingModal: () => void;

  myBookingsOpen: boolean;
  openMyBookings: () => void;
  closeMyBookings: () => void;

  backendDocsOpen: boolean;
  openBackendDocs: () => void;
  closeBackendDocs: () => void;

  selectedTownFilter: TownId | 'all';
  setSelectedTownFilter: (town: TownId | 'all') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_USER = 'haven_user';
const STORAGE_KEY_BOOKINGS = 'haven_bookings';
const STORAGE_KEY_FAVORITES = 'haven_favorites';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // User state
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    // Default initial mock user for instant testing convenience or null
    return {
      id: 'usr_default_01',
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@example.com',
      phone: '+1 (555) 234-8901',
      role: 'client',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      memberSince: 'March 2024',
    };
  });

  // Bookings state
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BOOKINGS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    // Seed one sample confirmed booking so client can inspect their dashboard immediately
    const sampleProperty = PROPERTIES[0];
    return [
      {
        id: 'HVN-2026-8942',
        propertyId: sampleProperty.id,
        propertyTitle: sampleProperty.title,
        propertyImage: sampleProperty.images[0],
        townName: sampleProperty.townName,
        location: sampleProperty.location,
        userId: 'usr_default_01',
        guestName: 'Sarah Jenkins',
        guestEmail: 'sarah.jenkins@example.com',
        guestPhone: '+1 (555) 234-8901',
        checkIn: '2026-09-10',
        checkOut: '2026-09-14',
        nights: 4,
        guestsCount: 4,
        pricePerNight: sampleProperty.pricePerNight,
        baseTotal: sampleProperty.pricePerNight * 4,
        cleaningFee: sampleProperty.cleaningFee,
        serviceFee: Math.round((sampleProperty.pricePerNight * 4 * sampleProperty.serviceFeePercent) / 100),
        addonsTotal: 180,
        discountTotal: 0,
        grandTotal: sampleProperty.pricePerNight * 4 + sampleProperty.cleaningFee + Math.round((sampleProperty.pricePerNight * 4 * sampleProperty.serviceFeePercent) / 100) + 180,
        paymentMethod: 'card',
        paymentStatus: 'paid',
        bookingStatus: 'confirmed',
        transactionId: 'TXN-98421890-ST',
        createdAt: '2026-08-20',
        addons: ['Private Chef Dining Experience'],
        accessCode: 'KEY-4921',
      },
    ];
  });

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FAVORITES);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return ['asp-01', 'mia-01'];
  });

  // Navigation / Modal States
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookingModalProperty, setBookingModalProperty] = useState<Property | null>(null);
  const [myBookingsOpen, setMyBookingsOpen] = useState<boolean>(false);
  const [backendDocsOpen, setBackendDocsOpen] = useState<boolean>(false);
  const [selectedTownFilter, setSelectedTownFilter] = useState<TownId | 'all'>('all');

  // Persistence
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  const login = (email: string, name?: string, phone?: string) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: name || (email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1)),
      email,
      phone: phone || '+1 (555) 019-2834',
      role: 'client',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      memberSince: 'August 2026',
    };
    setUser(newUser);
    setAuthModalOpen(false);
  };

  const register = (name: string, email: string, phone?: string) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      phone: phone || '+1 (555) 019-2834',
      role: 'client',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      memberSince: 'August 2026',
    };
    setUser(newUser);
    setAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'transactionId' | 'accessCode' | 'paymentStatus' | 'bookingStatus'>): Booking => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toISOString().slice(0, 10);
    const newBooking: Booking = {
      ...bookingData,
      id: `HVN-${new Date().getFullYear()}-${randomSuffix}`,
      createdAt: dateStr,
      transactionId: `TXN-${Date.now()}-PST`,
      accessCode: `KEY-${Math.floor(1000 + Math.random() * 9000)}`,
      paymentStatus: 'paid',
      bookingStatus: 'confirmed',
    };

    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, bookingStatus: 'cancelled' as const, paymentStatus: 'refunded' as const } : b
      )
    );
  };

  const toggleFavorite = (propertyId: string) => {
    setFavorites((prev) =>
      prev.includes(propertyId) ? prev.filter((id) => id !== propertyId) : [...prev, propertyId]
    );
  };

  const isFavorite = (propertyId: string) => favorites.includes(propertyId);

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  const openPropertyDetail = (property: Property) => setSelectedProperty(property);
  const closePropertyDetail = () => setSelectedProperty(null);

  const openBookingModal = (property: Property) => {
    setSelectedProperty(null);
    setBookingModalProperty(property);
  };
  const closeBookingModal = () => setBookingModalProperty(null);

  const openMyBookings = () => setMyBookingsOpen(true);
  const closeMyBookings = () => setMyBookingsOpen(false);

  const openBackendDocs = () => setBackendDocsOpen(true);
  const closeBackendDocs = () => setBackendDocsOpen(false);

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        bookings,
        addBooking,
        cancelBooking,
        favorites,
        toggleFavorite,
        isFavorite,
        authModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        selectedProperty,
        openPropertyDetail,
        closePropertyDetail,
        bookingModalProperty,
        openBookingModal,
        closeBookingModal,
        myBookingsOpen,
        openMyBookings,
        closeMyBookings,
        backendDocsOpen,
        openBackendDocs,
        closeBackendDocs,
        selectedTownFilter,
        setSelectedTownFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

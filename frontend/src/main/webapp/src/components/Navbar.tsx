import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { TOWNS } from '../data/mockData.ts';
import { TownId } from '../types.ts';
import { 
  Building2, 
  MapPin, 
  CalendarCheck, 
  User as UserIcon, 
  LogOut, 
  Database, 
  Menu, 
  X, 
  Heart,
  ChevronDown,
  Sparkles,
  Shield
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    user, 
    isAuthenticated, 
    logout, 
    openAuthModal, 
    bookings, 
    openMyBookings, 
    openBackendDocs,
    selectedTownFilter,
    setSelectedTownFilter
  } = useApp();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeBookingsCount = bookings.filter(b => b.bookingStatus === 'confirmed').length;

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <button 
              id="brand-logo-btn"
              onClick={() => { setSelectedTownFilter('all'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3 group text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-xl font-bold font-serif tracking-wider text-white flex items-center gap-1.5">
                  HAVEN <span className="text-amber-400 font-sans text-xs uppercase tracking-widest px-1.5 py-0.5 bg-amber-400/10 border border-amber-400/20 rounded">LUXURY</span>
                </span>
                <span className="block text-[11px] text-stone-400 font-sans tracking-tight">
                  Premier Property & Holiday Stays
                </span>
              </div>
            </button>

            {/* 5 Towns Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-stone-800/80 p-1.5 rounded-full border border-stone-700/60">
              <button
                id="nav-town-all"
                onClick={() => setSelectedTownFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedTownFilter === 'all'
                    ? 'bg-amber-500 text-stone-950 font-semibold shadow-xs'
                    : 'text-stone-300 hover:text-white hover:bg-stone-700/50'
                }`}
              >
                All 5 Towns
              </button>
              {TOWNS.map((town) => (
                <button
                  key={town.id}
                  id={`nav-town-${town.id}`}
                  onClick={() => setSelectedTownFilter(town.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                    selectedTownFilter === town.id
                      ? 'bg-amber-500 text-stone-950 font-semibold shadow-xs'
                      : 'text-stone-300 hover:text-white hover:bg-stone-700/50'
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{town.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-3">
            {/* Backend Architecture & Postgres Specs Button */}
            <button
              id="open-backend-specs-btn"
              onClick={openBackendDocs}
              className="px-3 py-2 bg-stone-800 hover:bg-stone-750 text-stone-300 hover:text-amber-400 text-xs font-medium rounded-lg border border-stone-700 flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              title="View Spring Boot, Maven & PostgreSQL specifications"
            >
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span>Spring Boot / Postgres Architecture</span>
            </button>

            {/* My Bookings Button */}
            <button
              id="nav-my-bookings-btn"
              onClick={openMyBookings}
              className="relative px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium rounded-lg border border-stone-700 flex items-center gap-2 transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-amber-400" />
              <span>My Bookings</span>
              {activeBookingsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 text-[11px] font-bold flex items-center justify-center">
                  {activeBookingsCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Action */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 bg-stone-800 hover:bg-stone-750 rounded-full border border-stone-700 transition-all cursor-pointer"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-amber-500/50"
                  />
                  <div className="text-left hidden xl:block">
                    <span className="block text-xs font-semibold text-stone-200 truncate max-w-[120px]">
                      {user.name}
                    </span>
                    <span className="block text-[10px] text-amber-400">Verified Client</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {userMenuOpen && (
                  <div 
                    id="user-dropdown-menu"
                    className="absolute right-0 mt-2 w-56 bg-stone-900 border border-stone-700 rounded-xl shadow-2xl py-2 z-50 animate-fadeIn text-stone-200"
                  >
                    <div className="px-4 py-2 border-b border-stone-800">
                      <p className="text-xs font-bold text-white">{user.name}</p>
                      <p className="text-[11px] text-stone-400 truncate">{user.email}</p>
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800">
                        <Shield className="w-3 h-3" /> Account Active
                      </span>
                    </div>

                    <button
                      onClick={() => { openMyBookings(); setUserMenuOpen(false); }}
                      className="w-full px-4 py-2.5 text-xs text-left hover:bg-stone-800 flex items-center gap-2.5 text-stone-300 hover:text-white"
                    >
                      <CalendarCheck className="w-4 h-4 text-amber-400" />
                      <span>Booked Properties ({bookings.length})</span>
                    </button>

                    <button
                      onClick={() => { openBackendDocs(); setUserMenuOpen(false); }}
                      className="w-full px-4 py-2.5 text-xs text-left hover:bg-stone-800 flex items-center gap-2.5 text-stone-300 hover:text-white"
                    >
                      <Database className="w-4 h-4 text-amber-400" />
                      <span>Spring Boot API Spec</span>
                    </button>

                    <div className="border-t border-stone-800 my-1"></div>

                    <button
                      id="logout-btn"
                      onClick={() => { logout(); setUserMenuOpen(false); }}
                      className="w-full px-4 py-2.5 text-xs text-left hover:bg-red-950/40 text-red-400 flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  id="nav-login-btn"
                  onClick={() => openAuthModal('login')}
                  className="px-4 py-2 text-xs font-medium text-stone-200 hover:text-white hover:bg-stone-800 rounded-lg transition-all cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  id="nav-register-btn"
                  onClick={() => openAuthModal('register')}
                  className="px-4 py-2 text-xs font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 rounded-lg shadow-md hover:shadow-amber-500/20 transition-all cursor-pointer"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={openMyBookings}
              className="p-2 text-stone-300 hover:text-white bg-stone-800 rounded-lg relative"
            >
              <CalendarCheck className="w-5 h-5" />
              {activeBookingsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-stone-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {activeBookingsCount}
                </span>
              )}
            </button>

            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-white bg-stone-800 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-900 border-b border-stone-800 px-4 pt-2 pb-6 space-y-4 animate-fadeIn">
          <div className="text-xs font-semibold uppercase text-stone-500 tracking-wider">
            Explore 5 Towns
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setSelectedTownFilter('all'); setMobileMenuOpen(false); }}
              className={`p-2 rounded-lg text-xs font-medium text-left ${
                selectedTownFilter === 'all' ? 'bg-amber-500 text-stone-950 font-bold' : 'bg-stone-800 text-stone-300'
              }`}
            >
              All 5 Towns
            </button>
            {TOWNS.map((town) => (
              <button
                key={town.id}
                onClick={() => { setSelectedTownFilter(town.id); setMobileMenuOpen(false); }}
                className={`p-2 rounded-lg text-xs font-medium text-left flex items-center justify-between ${
                  selectedTownFilter === town.id ? 'bg-amber-500 text-stone-950 font-bold' : 'bg-stone-800 text-stone-300'
                }`}
              >
                <span>{town.name}</span>
                <span className="text-[10px] opacity-75">{town.propertyCount}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-stone-800 flex flex-col gap-2">
            <button
              onClick={() => { openBackendDocs(); setMobileMenuOpen(false); }}
              className="w-full py-2.5 bg-stone-800 text-stone-200 text-xs font-medium rounded-lg flex items-center justify-center gap-2"
            >
              <Database className="w-4 h-4 text-amber-400" />
              <span>Spring Boot / PostgreSQL Reference</span>
            </button>

            {isAuthenticated && user ? (
              <div className="p-3 bg-stone-800/80 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                  <div>
                    <div className="text-xs font-semibold text-white">{user.name}</div>
                    <div className="text-[10px] text-stone-400">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="p-2 text-red-400 hover:bg-red-950/40 rounded-lg"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { openAuthModal('login'); setMobileMenuOpen(false); }}
                  className="py-2.5 bg-stone-800 text-stone-200 text-xs font-medium rounded-lg text-center"
                >
                  Sign In
                </button>
                <button
                  onClick={() => { openAuthModal('register'); setMobileMenuOpen(false); }}
                  className="py-2.5 bg-amber-500 text-stone-950 font-semibold text-xs rounded-lg text-center"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { 
  X, 
  CalendarCheck, 
  MapPin, 
  Key, 
  Printer, 
  AlertCircle, 
  CheckCircle2, 
  Trash2, 
  Sparkles,
  ExternalLink,
  Calendar,
  Clock,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

export const MyBookingsModal: React.FC = () => {
  const { myBookingsOpen, closeMyBookings, bookings, cancelBooking, user } = useApp();
  const [selectedBookingForDetails, setSelectedBookingForDetails] = useState<string | null>(null);

  if (!myBookingsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div 
        id="my-bookings-modal-container"
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-stone-200"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-stone-900 text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-white">Client Reservations & Bookings</h2>
              <p className="text-xs text-stone-400">
                {user ? `Managed by ${user.name} (${user.email})` : 'Active stays & invoices'}
              </p>
            </div>
          </div>

          <button
            id="close-my-bookings-btn"
            onClick={closeMyBookings}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {bookings.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-serif font-bold text-stone-800">No Reservations Found</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                You have not booked any properties yet. Explore our 5 destination towns and book an extraordinary stay!
              </p>
              <button
                onClick={closeMyBookings}
                className="px-5 py-2.5 bg-stone-900 text-white font-semibold text-xs rounded-xl hover:bg-amber-600 transition-colors"
              >
                Browse 5 Towns
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => {
                const isCancelled = booking.bookingStatus === 'cancelled';
                return (
                  <div
                    key={booking.id}
                    className={`rounded-2xl border p-5 transition-all ${
                      isCancelled
                        ? 'bg-stone-50/80 border-stone-200 opacity-75'
                        : 'bg-white border-stone-200 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={booking.propertyImage}
                          alt={booking.propertyTitle}
                          className="w-20 h-16 rounded-xl object-cover border border-stone-200"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              isCancelled
                                ? 'bg-red-100 text-red-800 border border-red-200'
                                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            }`}>
                              {booking.bookingStatus}
                            </span>
                            <span className="font-mono text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              {booking.id}
                            </span>
                          </div>
                          <h4 className="font-serif font-bold text-stone-900 text-base mt-1">
                            {booking.propertyTitle}
                          </h4>
                          <p className="text-xs text-stone-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-amber-600" />
                            {booking.townName} ({booking.location})
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-stone-400 block uppercase font-semibold">Total Paid</span>
                        <span className="font-mono text-xl font-bold text-stone-900">
                          ${booking.grandTotal}
                        </span>
                        <span className="text-[10px] text-emerald-700 block font-medium flex items-center justify-end gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Paid via {booking.paymentMethod.replace('_', ' ').toUpperCase()}</span>
                        </span>
                      </div>
                    </div>

                    {/* Booking Details Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 text-xs border-b border-stone-100">
                      <div>
                        <span className="text-stone-400 text-[10px] block">Dates</span>
                        <span className="font-semibold text-stone-800">{booking.checkIn} → {booking.checkOut} ({booking.nights}n)</span>
                      </div>
                      <div>
                        <span className="text-stone-400 text-[10px] block">Guests</span>
                        <span className="font-semibold text-stone-800">{booking.guestsCount} Guests</span>
                      </div>
                      <div>
                        <span className="text-stone-400 text-[10px] block">Keyless Smart Lock</span>
                        <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          {booking.accessCode}
                        </span>
                      </div>
                      <div>
                        <span className="text-stone-400 text-[10px] block">Booked On</span>
                        <span className="font-semibold text-stone-800">{booking.createdAt}</span>
                      </div>
                    </div>

                    {/* Addons if any */}
                    {booking.addons && booking.addons.length > 0 && (
                      <div className="py-2 text-xs flex items-center gap-2 text-stone-600">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        <span className="font-semibold text-stone-700">Included Extras:</span>
                        <span>{booking.addons.join(', ')}</span>
                      </div>
                    )}

                    {/* Actions Bar */}
                    <div className="pt-3 flex items-center justify-between">
                      <div className="text-[11px] text-stone-500">
                        TXN Ref: <span className="font-mono">{booking.transactionId}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => window.print()}
                          className="px-3 py-1.5 border border-stone-300 rounded-lg text-xs font-semibold text-stone-700 hover:bg-stone-50 flex items-center gap-1.5 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print Invoice</span>
                        </button>

                        {!isCancelled && (
                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to cancel booking ${booking.id}? Full refund will be initiated to your payment method.`)) {
                                cancelBooking(booking.id);
                              }
                            }}
                            className="px-3 py-1.5 border border-red-200 bg-red-50 hover:bg-red-100 rounded-lg text-xs font-semibold text-red-700 flex items-center gap-1.5 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Cancel Booking</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

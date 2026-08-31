import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { SAMPLE_ADDONS } from '../data/mockData.ts';
import { PaymentMethod, BookingAddon } from '../types.ts';
import confetti from 'canvas-confetti';
import { 
  X, 
  CreditCard, 
  Calendar, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Lock, 
  Building, 
  Smartphone, 
  Check, 
  Printer, 
  Download,
  QrCode,
  Tag,
  Clock,
  Phone,
  Mail,
  User as UserIcon
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { bookingModalProperty, closeBookingModal, user, addBooking, openMyBookings } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Booking Parameters
  const [checkIn, setCheckIn] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  });
  const [checkOut, setCheckOut] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 11);
    return d.toISOString().slice(0, 10);
  });
  const [guestsCount, setGuestsCount] = useState(2);
  const [addons, setAddons] = useState<BookingAddon[]>(SAMPLE_ADDONS);

  // Guest Details
  const [guestName, setGuestName] = useState(user?.name || '');
  const [guestEmail, setGuestEmail] = useState(user?.email || '');
  const [guestPhone, setGuestPhone] = useState(user?.phone || '+1 (555) 234-8901');
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment Details
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardHolder, setCardHolder] = useState(user?.name || 'SARAH JENKINS');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('892');
  
  // Mobile Money fields
  const [mobileProvider, setMobileProvider] = useState('mpesa');
  const [mobilePhone, setMobilePhone] = useState(user?.phone || '+254 712 345678');

  // Coupon code
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');

  // Confirmed booking state
  const [confirmedBookingResult, setConfirmedBookingResult] = useState<any>(null);

  if (!bookingModalProperty) return null;

  // Calculate nights
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const diffTime = Math.max(checkOutDate.getTime() - checkInDate.getTime(), 86400000);
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Calculate financial totals
  const baseTotal = bookingModalProperty.pricePerNight * nights;
  const cleaningFee = bookingModalProperty.cleaningFee;
  const serviceFee = Math.round((baseTotal * bookingModalProperty.serviceFeePercent) / 100);
  
  const selectedAddons = addons.filter(a => a.selected);
  const addonsTotal = selectedAddons.reduce((acc, curr) => acc + curr.price, 0);

  const subtotal = baseTotal + cleaningFee + serviceFee + addonsTotal;
  const discountTotal = Math.round((subtotal * discountPercent) / 100);
  const grandTotal = Math.max(0, subtotal - discountTotal);

  const toggleAddon = (addonId: string) => {
    setAddons(prev => prev.map(a => a.id === addonId ? { ...a, selected: !a.selected } : a));
  };

  const applyCoupon = () => {
    setCouponError('');
    if (couponCode.trim().toUpperCase() === 'HAVEN10') {
      setDiscountPercent(10);
    } else if (couponCode.trim().toUpperCase() === 'VIP20') {
      setDiscountPercent(20);
    } else {
      setCouponError('Invalid coupon. Try "HAVEN10" for 10% discount');
    }
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) {
      alert('Please fill in your name and email address.');
      return;
    }
    setStep(3);
  };

  const handleExecutePayment = () => {
    setStep(4); // Processing step

    setTimeout(() => {
      // Create confirmed booking
      const newBooking = addBooking({
        propertyId: bookingModalProperty.id,
        propertyTitle: bookingModalProperty.title,
        propertyImage: bookingModalProperty.images[0],
        townName: bookingModalProperty.townName,
        location: bookingModalProperty.location,
        userId: user?.id || 'guest_client',
        guestName,
        guestEmail,
        guestPhone,
        checkIn,
        checkOut,
        nights,
        guestsCount,
        pricePerNight: bookingModalProperty.pricePerNight,
        baseTotal,
        cleaningFee,
        serviceFee,
        addonsTotal,
        discountTotal,
        grandTotal,
        paymentMethod,
        addons: selectedAddons.map(a => a.name),
      });

      setConfirmedBookingResult(newBooking);
      setStep(5); // Success step

      // Trigger celebration confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#d97706', '#10b981', '#3b82f6'],
      });
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div 
        id="booking-checkout-modal"
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col border border-stone-200"
      >
        {/* Header with Steps */}
        <div className="bg-stone-900 text-white p-5 border-b border-stone-800 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-white">
                {step === 5 ? 'Booking Confirmed & Paid!' : 'Reserve & Book Property'}
              </h2>
              <p className="text-xs text-stone-400">
                {bookingModalProperty.title} • {bookingModalProperty.townName}
              </p>
            </div>
          </div>

          {/* Stepper (Steps 1 to 3) */}
          {step <= 3 && (
            <div className="hidden sm:flex items-center gap-2 text-xs">
              <span className={`px-2.5 py-1 rounded-full font-semibold ${step === 1 ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                1. Dates & Extras
              </span>
              <span className="text-stone-600">→</span>
              <span className={`px-2.5 py-1 rounded-full font-semibold ${step === 2 ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                2. Guest Details
              </span>
              <span className="text-stone-600">→</span>
              <span className={`px-2.5 py-1 rounded-full font-semibold ${step === 3 ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                3. Payment
              </span>
            </div>
          )}

          <button
            id="close-booking-modal-btn"
            onClick={closeBookingModal}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Container */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1">
          {/* STEP 1: DATES, GUESTS & ADDONS */}
          {step === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 columns: Configuration */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-base font-bold font-serif text-stone-900 mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span>Select Dates & Guest Count</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Check-in</label>
                      <input
                        type="date"
                        value={checkIn}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full p-2.5 text-xs font-medium border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Check-out</label>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full p-2.5 text-xs font-medium border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Guests</label>
                      <select
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Number(e.target.value))}
                        className="w-full p-2.5 text-xs font-medium border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none bg-white"
                      >
                        {[...Array(bookingModalProperty.maxGuests)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span>Total stay calculated: <strong>{nights} nights</strong> at ${bookingModalProperty.pricePerNight}/night</span>
                  </p>
                </div>

                {/* Optional Addons */}
                <div>
                  <h3 className="text-base font-bold font-serif text-stone-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Enhance Your Stay (Optional Add-ons)</span>
                  </h3>
                  <div className="space-y-2.5">
                    {addons.map((addon) => (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          addon.selected
                            ? 'border-amber-500 bg-amber-50/60 ring-1 ring-amber-500/30'
                            : 'border-stone-200 hover:border-stone-300 bg-stone-50/50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                            addon.selected ? 'bg-amber-600 border-amber-600 text-white' : 'border-stone-300 bg-white'
                          }`}>
                            {addon.selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-stone-900">{addon.name}</div>
                            <div className="text-[11px] text-stone-500">{addon.description}</div>
                          </div>
                        </div>
                        <div className="text-right pl-3 shrink-0">
                          <span className="text-xs font-bold text-stone-900">+${addon.price}</span>
                          <span className="block text-[10px] text-stone-400">one-time</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right column: Summary Card */}
              <div className="bg-stone-900 text-white p-5 rounded-xl border border-stone-800 flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/9] rounded-lg overflow-hidden mb-3">
                    <img src={bookingModalProperty.images[0]} alt="Property" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-serif font-bold text-white text-sm line-clamp-1">{bookingModalProperty.title}</h4>
                  <p className="text-xs text-stone-400 mb-3">{bookingModalProperty.townName}</p>

                  {/* Financial Breakdown */}
                  <div className="space-y-2 text-xs text-stone-300 border-t border-stone-800 pt-3">
                    <div className="flex justify-between">
                      <span>${bookingModalProperty.pricePerNight} × {nights} nights</span>
                      <span className="font-mono text-white">${baseTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cleaning Fee</span>
                      <span className="font-mono text-white">${cleaningFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service Fee ({bookingModalProperty.serviceFeePercent}%)</span>
                      <span className="font-mono text-white">${serviceFee}</span>
                    </div>
                    {addonsTotal > 0 && (
                      <div className="flex justify-between text-amber-300">
                        <span>Selected Extras ({selectedAddons.length})</span>
                        <span className="font-mono">+${addonsTotal}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-stone-800 pt-2 font-bold text-white text-sm">
                      <span>Total Amount</span>
                      <span className="text-amber-400 font-mono text-base">${subtotal}</span>
                    </div>
                  </div>
                </div>

                <button
                  id="step1-next-btn"
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full mt-4 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Continue to Guest Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: GUEST DETAILS */}
          {step === 2 && (
            <form onSubmit={handleProceedToPayment} className="max-w-2xl mx-auto space-y-5">
              <div className="text-center mb-6">
                <h3 className="text-lg font-serif font-bold text-stone-900">Who is staying at this property?</h3>
                <p className="text-xs text-stone-500">Provide contact details for the primary booking reservation</p>
              </div>

              <div className="space-y-4 bg-stone-50 p-6 rounded-xl border border-stone-200">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Full Legal Name</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-xs font-medium border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="sarah@example.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-xs font-medium border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Mobile Phone</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 234-8901"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-xs font-medium border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Special Requests & Notes for Host (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Late arrival around 8 PM, extra hypoallergenic pillows..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full p-2.5 text-xs border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 bg-white resize-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-xs font-medium text-stone-600 hover:text-stone-900 flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dates</span>
                </button>

                <button
                  id="step2-next-btn"
                  type="submit"
                  className="px-6 py-2.5 bg-stone-900 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: PAYMENT METHOD & CHECKOUT */}
          {step === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 7 cols: Payment Options */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-base font-bold font-serif text-stone-900 mb-1">Select Payment Method</h3>
                  <p className="text-xs text-stone-500">All transactions are encrypted with 256-bit SSL protocols.</p>
                </div>

                {/* Method Tabs */}
                <div className="grid grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mobile_money')}
                    className={`p-2.5 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'mobile_money'
                        ? 'border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Mobile Money</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank_transfer')}
                    className={`p-2.5 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'bank_transfer'
                        ? 'border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Bank Wire</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple_pay')}
                    className={`p-2.5 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'apple_pay'
                        ? 'border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Apple / G-Pay</span>
                  </button>
                </div>

                {/* Card Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-3 bg-stone-50 p-4 rounded-xl border border-stone-200">
                    {/* Visual Card simulation */}
                    <div className="bg-gradient-to-tr from-stone-900 via-stone-800 to-amber-950 text-white p-4 rounded-xl shadow-lg relative overflow-hidden">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">HAVEN PLATINUM VOYAGE</span>
                        <CreditCard className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="font-mono text-sm tracking-widest mb-3">{cardNumber}</div>
                      <div className="flex justify-between items-end text-[10px] text-stone-300 uppercase">
                        <div>
                          <span className="block text-[8px] text-stone-400">Cardholder</span>
                          <span className="font-bold text-white">{cardHolder || 'GUEST'}</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-stone-400">Expires</span>
                          <span className="font-bold text-white">{cardExpiry}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Card Number</label>
                      <input
                        id="payment-card-number"
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        className="w-full p-2.5 text-xs font-mono border border-stone-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">Expires (MM/YY)</label>
                        <input
                          id="payment-card-expiry"
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full p-2.5 text-xs font-mono border border-stone-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">Security Code (CVV)</label>
                        <input
                          id="payment-card-cvv"
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="CVV"
                          className="w-full p-2.5 text-xs font-mono border border-stone-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Mobile Money Form */}
                {paymentMethod === 'mobile_money' && (
                  <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                      <Smartphone className="w-4 h-4 text-emerald-700" />
                      <span>Instant Mobile Money (M-Pesa / Airtel / Global Wallets)</span>
                    </div>
                    <p className="text-xs text-stone-600">
                      An instant STK Push authorization prompt will be dispatched to your phone number for secure PIN approval.
                    </p>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Mobile Phone Number</label>
                      <input
                        type="tel"
                        value={mobilePhone}
                        onChange={(e) => setMobilePhone(e.target.value)}
                        placeholder="+254 700 000 000"
                        className="w-full p-2.5 text-xs font-medium border border-stone-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                )}

                {/* Bank Wire Option */}
                {paymentMethod === 'bank_transfer' && (
                  <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 space-y-2 text-xs text-stone-700">
                    <div className="font-bold text-blue-900 flex items-center gap-2">
                      <Building className="w-4 h-4 text-blue-700" />
                      <span>Direct Electronic Bank Wire</span>
                    </div>
                    <p>Instant virtual escrow routing code will be generated upon checkout.</p>
                    <div className="p-2.5 bg-white rounded border border-blue-100 font-mono text-[11px]">
                      Bank: Haven Escrow Trust NA<br />
                      Routing: 021000021 • Account: 84920492810
                    </div>
                  </div>
                )}

                {/* Apple / Google Pay */}
                {paymentMethod === 'apple_pay' && (
                  <div className="p-4 bg-stone-100 rounded-xl border border-stone-200 text-center space-y-2">
                    <p className="text-xs text-stone-600">One-touch biometric payment via Apple Pay or Google Pay.</p>
                    <button
                      type="button"
                      onClick={handleExecutePayment}
                      className="w-full py-3 bg-black text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer hover:bg-stone-800"
                    >
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Pay ${grandTotal} with Express Pay</span>
                    </button>
                  </div>
                )}

                {/* Coupon Code Section */}
                <div className="pt-2">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                      <input
                        id="coupon-code-input"
                        type="text"
                        placeholder="Coupon Code (e.g. HAVEN10)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 text-xs font-mono uppercase border border-stone-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="px-3.5 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {discountPercent > 0 && (
                    <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Coupon applied! {discountPercent}% discount activated.</span>
                    </p>
                  )}
                  {couponError && (
                    <p className="text-xs text-red-500 mt-1">{couponError}</p>
                  )}
                </div>
              </div>

              {/* Right 5 cols: Itemized Invoice & Pay Action */}
              <div className="lg:col-span-5 bg-stone-900 text-white p-5 rounded-xl border border-stone-800 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif font-bold text-white text-sm border-b border-stone-800 pb-2 mb-3">
                    Reservation Invoice
                  </h4>

                  <div className="space-y-2 text-xs text-stone-300">
                    <div className="flex justify-between">
                      <span>Stay ({nights} nights)</span>
                      <span className="font-mono text-white">${baseTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cleaning Fee</span>
                      <span className="font-mono text-white">${cleaningFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service Fee</span>
                      <span className="font-mono text-white">${serviceFee}</span>
                    </div>
                    {addonsTotal > 0 && (
                      <div className="flex justify-between text-amber-300">
                        <span>Extras</span>
                        <span className="font-mono">+${addonsTotal}</span>
                      </div>
                    )}
                    {discountTotal > 0 && (
                      <div className="flex justify-between text-emerald-400 font-bold">
                        <span>Special Discount</span>
                        <span className="font-mono">-${discountTotal}</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-stone-800 flex justify-between font-bold text-white text-base">
                      <span>Grand Total</span>
                      <span className="text-amber-400 font-mono text-lg">${grandTotal}</span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-stone-800/80 rounded-lg text-[11px] text-stone-300 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-stone-400">Guest:</span>
                      <span className="font-semibold text-white">{guestName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Dates:</span>
                      <span>{checkIn} to {checkOut}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    id="execute-payment-btn"
                    type="button"
                    onClick={handleExecutePayment}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Pay ${grandTotal} & Confirm Booking</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full py-1 text-center text-xs text-stone-400 hover:text-stone-200 cursor-pointer"
                  >
                    ← Edit Guest Info
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: PROCESSING STATE */}
          {step === 4 && (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mx-auto" />
              <h3 className="text-lg font-serif font-bold text-stone-900">
                Authorizing Transaction...
              </h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Communicating with payment gateway, verifying availability, and generating digital property access codes.
              </p>
            </div>
          )}

          {/* STEP 5: SUCCESSFUL VOUCHER & RECEIPT */}
          {step === 5 && confirmedBookingResult && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 bg-emerald-100 border border-emerald-300 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900">Payment & Reservation Complete!</h3>
                <p className="text-xs text-stone-500">
                  Confirmation voucher dispatched to <strong>{confirmedBookingResult.guestEmail}</strong>
                </p>
              </div>

              {/* Printable Voucher Card */}
              <div className="bg-gradient-to-b from-stone-900 to-stone-950 text-white rounded-2xl p-6 border border-stone-800 shadow-xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-stone-800 pb-4 gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
                      HAVEN LUXURY VOUCHER
                    </span>
                    <h4 className="text-lg font-bold font-serif text-white">{confirmedBookingResult.propertyTitle}</h4>
                    <p className="text-xs text-stone-400">{confirmedBookingResult.townName}</p>
                  </div>
                  <div className="text-right sm:text-right">
                    <span className="text-[10px] text-stone-400 block uppercase">Booking Code</span>
                    <span className="font-mono text-base font-bold text-amber-400 bg-amber-950/60 border border-amber-500/40 px-2 py-0.5 rounded">
                      {confirmedBookingResult.id}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-b border-stone-800 text-xs">
                  <div>
                    <span className="text-stone-400 block text-[10px]">Guest</span>
                    <span className="font-bold text-white">{confirmedBookingResult.guestName}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px]">Check-In</span>
                    <span className="font-bold text-white">{confirmedBookingResult.checkIn}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px]">Check-Out</span>
                    <span className="font-bold text-white">{confirmedBookingResult.checkOut}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px]">Keyless Access</span>
                    <span className="font-mono font-bold text-emerald-400">{confirmedBookingResult.accessCode}</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white p-1 rounded-lg text-stone-950 flex items-center justify-center">
                      <QrCode className="w-10 h-10" />
                    </div>
                    <div className="text-[11px] text-stone-400">
                      <div>Paid: <strong className="text-white font-mono">${confirmedBookingResult.grandTotal}</strong></div>
                      <div>TXN: {confirmedBookingResult.transactionId}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.print()}
                      className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Voucher</span>
                    </button>
                    <button
                      onClick={() => {
                        closeBookingModal();
                        openMyBookings();
                      }}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <span>View in My Bookings</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

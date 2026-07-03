import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Scissors, Calendar, Clock, MapPin, CheckCircle, Sparkles } from 'lucide-react';

export const CustomFittingBooking: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [fittingType, setFittingType] = useState<'instore' | 'home' | 'virtual'>('instore');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00 AM');
  const [notes, setNotes] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please enter your full name and telephone/WhatsApp contact.');
      return;
    }
    setBookingConfirmed(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="custom-fitting" className="py-16 sm:py-20 bg-amber-900 text-white relative overflow-hidden">
      {/* Background motif */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-800/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Description */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-800 text-amber-200 text-xs font-bold">
              <Scissors className="w-3.5 h-3.5 text-amber-400" />
              <span>BESPOKE KAMPALA TAILORING</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Flawless Fit. <br />
              Tailored Exactly to Your Body.
            </h2>

            <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
              Why settle for off-the-rack standard fits when local boutiques in Kampala like Namatono provide dedicated custom fitting services? Whether you need a waist nip on a casual sundress or a full bespoke Kitenge ceremony outfit, our tailors on Dungri Rd ensure you look breathtaking.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-800 rounded-lg text-amber-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base">In-Store Dungri Rd Session</h4>
                  <p className="text-xs text-amber-200">Step into our private fitting suites. Feel the fabrics and get pinned by master seamstresses.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-800 rounded-lg text-amber-300 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base">Rapid 48-Hour Turnaround</h4>
                  <p className="text-xs text-amber-200">Need an urgent outfit for a weekend Kwanjula or cocktail dinner? We offer expedited alteration services.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Box */}
          <div className="lg:col-span-7 bg-[#FAF8F5] text-stone-900 p-6 sm:p-8 rounded-3xl shadow-2xl border border-amber-900/10">
            {bookingConfirmed ? (
              <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Fitting Appointment Requested!
                </h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto">
                  Thank you, <strong className="text-stone-900">{name}</strong>! We have received your request for a <strong className="text-amber-900">{fittingType === 'instore' ? 'Dungri Rd In-Store' : fittingType === 'home' ? 'Kampala VIP Home' : 'Virtual'} Fitting Session</strong>.
                </p>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 max-w-sm mx-auto text-left text-xs space-y-1">
                  <p><strong>Contact Tel:</strong> {phone}</p>
                  <p><strong>Preferred Time Slot:</strong> {date || 'Next Available Day'} at {time}</p>
                </div>
                <p className="text-xs text-stone-500">
                  Our head tailor will call or WhatsApp you shortly from <strong>+256 708 292391</strong> to confirm exact room availability!
                </p>
                <button
                  onClick={() => setBookingConfirmed(false)}
                  className="mt-4 px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-stone-200 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-stone-900">
                    Book Your Fitting Session
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    No upfront payment required. Reserve your spot with our stylists today.
                  </p>
                </div>

                {/* Fitting Type Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                    Select Location / Type:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setFittingType('instore')}
                      className={`p-3 rounded-xl border text-center text-xs font-bold transition ${
                        fittingType === 'instore'
                          ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      📍 Dungri Rd Store
                    </button>
                    <button
                      type="button"
                      onClick={() => setFittingType('home')}
                      className={`p-3 rounded-xl border text-center text-xs font-bold transition ${
                        fittingType === 'home'
                          ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      🚗 Kampala VIP Home
                    </button>
                    <button
                      type="button"
                      onClick={() => setFittingType('virtual')}
                      className={`p-3 rounded-xl border text-center text-xs font-bold transition ${
                        fittingType === 'virtual'
                          ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      📱 Virtual Consult
                    </button>
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Grace Nakato"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-3 bg-white border border-stone-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0770 123456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-white border border-stone-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-900"
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Preferred Date</label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute right-3 top-3.5 text-stone-400" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full p-3 bg-white border border-stone-300 rounded-xl text-sm font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Preferred Time Slot</label>
                    <div className="relative">
                      <Clock className="w-4 h-4 absolute right-3 top-3.5 text-stone-400" />
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full p-3 bg-white border border-stone-300 rounded-xl text-sm font-medium"
                      >
                        <option value="9:30 AM">Morning (9:30 AM - 11:30 AM)</option>
                        <option value="1:00 PM">Midday (1:00 PM - 3:00 PM)</option>
                        <option value="4:30 PM">Late Afternoon (4:30 PM - 6:30 PM)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Outfit or Measurement Details (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Need a custom peplum Ankara set for a Kwanjula ceremony next Saturday..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-900"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-amber-900 hover:bg-amber-800 text-white rounded-xl font-bold text-base shadow-lg transition flex items-center justify-center gap-2"
                >
                  <Scissors className="w-5 h-5 text-amber-300" />
                  <span>Confirm Fitting Reservation</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { MapPin, Clock, Navigation, Car, Footprints, Bike, Phone, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';

export const StorefrontInfo: React.FC = () => {
  const [startPoint, setStartPoint] = useState<string>('Acacia Mall / Kisementi');
  const [travelMode, setTravelMode] = useState<'driving' | 'boda' | 'walking'>('boda');

  const KAMPALA_ROUTES: Record<string, {
    driving: { time: string; distance: string; route: string; tips: string };
    boda: { time: string; distance: string; route: string; tips: string };
    walking: { time: string; distance: string; route: string; tips: string };
  }> = {
    'Acacia Mall / Kisementi': {
      driving: { time: '12 mins', distance: '3.8 km', route: 'Via Kira Rd onto Dungri Rd corridor', tips: 'Ample street parking available directly in front of the Namatono Fashions storefront.' },
      boda: { time: '7 mins', distance: '3.5 km', route: 'Quick Boda bypass through Kira Rd traffic lights straight to Dungri Rd', tips: 'Fastest option during evening Kampala rush hours.' },
      walking: { time: '38 mins', distance: '3.1 km', route: 'Scenic walk down Kira Rd sidewalks directly connecting to Dungri Rd', tips: 'Comfortable morning or late afternoon stroll.' }
    },
    'Kampala Road / City Centre (Post Office)': {
      driving: { time: '18 mins', distance: '5.2 km', route: 'Via Jinja Rd / Wampewo Ave heading toward Dungri Rd', tips: 'Avoid peak 5:30 PM CBD congestion by taking the Wampewo roundabout.' },
      boda: { time: '10 mins', distance: '4.8 km', route: 'Direct city centre Boda express route via Yusuf Lule Rd', tips: 'Safe ride; tell driver "Dungri Rd Boutique near the junction".' },
      walking: { time: '55 mins', distance: '4.6 km', route: 'Walk up Yusuf Lule Rd to Kira Rd junction and turn onto Dungri Rd', tips: 'Recommended only if you enjoy extended urban walks.' }
    },
    'Wandegeya / Makerere University': {
      driving: { time: '14 mins', distance: '4.1 km', route: 'Via Bombo Rd / Haji Musa Kasule Rd leading to Dungri Rd connection', tips: 'Smooth route mid-day.' },
      boda: { time: '8 mins', distance: '3.9 km', route: 'Direct student/campus Boda route', tips: 'Very popular with university students checking new Ankara arrivals.' },
      walking: { time: '42 mins', distance: '3.6 km', route: 'Walk via Mulago hill slope down towards Dungri Rd', tips: 'Slight incline on return.' }
    },
    'Kololo / Nakasero Residential': {
      driving: { time: '8 mins', distance: '2.4 km', route: 'Via Upper Kololo Terrace straight into Dungri Rd sector', tips: 'Quick 5-minute drive from most embassies and hotels.' },
      boda: { time: '5 mins', distance: '2.2 km', route: 'Quick neighbourhood Boda hop', tips: 'Ideal if you want to drop off fabric for urgent measurement.' },
      walking: { time: '25 mins', distance: '2.0 km', route: 'Pleasant shaded residential walk', tips: 'Flat paved walkways along most of the route.' }
    },
    'Ntinda / Bukoto': {
      driving: { time: '15 mins', distance: '4.5 km', route: 'Via Ntinda-Stretcher Rd straight connecting to Dungri Rd', tips: 'Smooth road with clear road signs.' },
      boda: { time: '9 mins', distance: '4.2 km', route: 'Express Bukoto traffic light bypass', tips: 'Reliable route 7 days a week.' },
      walking: { time: '48 mins', distance: '4.0 km', route: 'Walk along Bukoto road toward Dungri Rd', tips: 'Wear comfortable walking shoes.' }
    }
  };

  const currentRoute = KAMPALA_ROUTES[startPoint][travelMode];

  return (
    <section id="storefront" className="py-16 sm:py-20 bg-amber-900/5 border-y border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200/80 text-amber-950 text-xs font-bold mb-3">
            <MapPin className="w-3.5 h-3.5 text-amber-900" />
            <span>VISIT OUR BOUTIQUE IN KAMPALA</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            Dungri Rd Storefront & Operating Hours
          </h2>
          <p className="text-stone-600 mt-3 text-sm sm:text-base">
            Prefer in-store shopping and touching the fabrics? Come feel the quality, try on your favorite casual wear or elegant outfits, and get expert custom fittings right at our Dungri Rd boutique in Kampala.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Box: Hours & Store Info */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-stone-200 space-y-6">
            <div className="flex items-start justify-between pb-4 border-b border-stone-100">
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900">Namatono Fashions & Collections</h3>
                <p className="text-sm text-stone-500 mt-0.5">Physical Retail Boutique & Tailoring Studio</p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                Walk-Ins Welcome
              </span>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-amber-100 rounded-xl text-amber-900 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Exact Location</p>
                <p className="font-bold text-stone-900 text-base">Dungri Rd, Kampala, Uganda</p>
                <p className="text-xs text-stone-600 mt-0.5">Accessible from central Kampala corridors with secure customer parking.</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-amber-100 rounded-xl text-amber-900 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Direct Telephone & WhatsApp</p>
                <a href="tel:+256708292391" className="font-bold text-amber-900 text-lg hover:underline block">
                  +256 708 292391
                </a>
                <p className="text-xs text-stone-600 mt-0.5">Call anytime to verify exact stock, hold an outfit, or book a private fitting room.</p>
              </div>
            </div>

            {/* Operating Hours Table */}
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/80 space-y-2.5">
              <div className="flex items-center gap-2 pb-2 border-b border-stone-200">
                <Clock className="w-4 h-4 text-amber-800" />
                <span className="font-bold text-stone-900 text-sm">Exact Operating Hours (EAT)</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-stone-600 font-medium">Monday – Friday:</span>
                <span className="font-bold text-stone-900">8:30 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-stone-600 font-medium">Saturday:</span>
                <span className="font-bold text-stone-900">9:00 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-stone-600 font-medium">Sunday & Public Holidays:</span>
                <span className="font-bold text-amber-800">10:00 AM – 4:30 PM</span>
              </div>
            </div>

            {/* Quick Actions inside box */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="tel:+256708292391"
                className="py-3 px-4 bg-amber-900 hover:bg-amber-800 text-white rounded-xl text-center text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Phone className="w-4 h-4" />
                Call +256 708 292391
              </a>
              <a
                href="https://wa.me/256708292391?text=Hello%20Namatono%20Fashions,%20I%20am%20planning%20to%20visit%20your%20Dungri%20Rd%20store%20today!"
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-center text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                WhatsApp Store
              </a>
            </div>

          </div>

          {/* Right Box: Interactive Directions Widget */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-stone-200">
            <div className="flex items-center gap-2.5 pb-4 border-b border-stone-100">
              <div className="p-2 bg-amber-900 text-white rounded-lg">
                <Navigation className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Interactive Directions & Route Calculator
                </h3>
                <p className="text-xs text-stone-500">
                  Select your starting location in Kampala and choose how you'd like to travel to Dungri Rd.
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                  1. Choose Your Starting Point in Kampala:
                </label>
                <select
                  value={startPoint}
                  onChange={(e) => setStartPoint(e.target.value)}
                  className="w-full p-3.5 bg-stone-50 border border-stone-300 rounded-xl text-sm font-bold text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-amber-900"
                >
                  {Object.keys(KAMPALA_ROUTES).map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                  2. Choose Travel Mode:
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setTravelMode('boda')}
                    className={`py-3 px-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition ${
                      travelMode === 'boda'
                        ? 'bg-amber-900 text-white border-amber-900 shadow-md font-bold'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    <Bike className="w-5 h-5" />
                    <span className="text-xs">Boda Boda (Fastest)</span>
                  </button>

                  <button
                    onClick={() => setTravelMode('driving')}
                    className={`py-3 px-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition ${
                      travelMode === 'driving'
                        ? 'bg-amber-900 text-white border-amber-900 shadow-md font-bold'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    <Car className="w-5 h-5" />
                    <span className="text-xs">Driving / Uber</span>
                  </button>

                  <button
                    onClick={() => setTravelMode('walking')}
                    className={`py-3 px-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition ${
                      travelMode === 'walking'
                        ? 'bg-amber-900 text-white border-amber-900 shadow-md font-bold'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    <Footprints className="w-5 h-5" />
                    <span className="text-xs">Walking</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Route Output Card */}
            <div className="mt-6 p-5 bg-gradient-to-r from-amber-50 to-stone-50 rounded-xl border border-amber-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-200/80">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 uppercase">Estimated Travel Time:</span>
                  <span className="px-3 py-1 bg-amber-900 text-white text-sm font-extrabold rounded-lg">
                    {currentRoute.time}
                  </span>
                </div>
                <div className="text-xs font-bold text-stone-600">
                  Approx. Distance: <span className="text-stone-900">{currentRoute.distance}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-stone-800">
                    <strong>Suggested Route:</strong> {currentRoute.route}
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-stone-700">
                    <strong>Local Tip:</strong> {currentRoute.tips}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=Dungri+Rd+Kampala+Uganda`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-center text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  Open in Live Google Maps
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

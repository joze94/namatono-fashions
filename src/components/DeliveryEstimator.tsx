import React, { useState } from 'react';
import { Truck, MapPin, ShieldCheck, Clock, PackageCheck } from 'lucide-react';
import { formatUGX } from '../data/products';

interface DeliveryZone {
  name: string;
  districts: string;
  cost: number;
  timeframe: string;
  method: string;
  note: string;
}

export const DeliveryEstimator: React.FC = () => {
  const ZONES: DeliveryZone[] = [
    {
      name: 'Zone 1: Dungri Rd Store Pickup',
      districts: 'Namatono Boutique Storefront, Dungri Rd, Kampala',
      cost: 0,
      timeframe: 'Ready in 30 mins (or immediately for ready rack)',
      method: 'Walk-In Store Pickup',
      note: 'Try on the garment in our fitting rooms before taking it home.'
    },
    {
      name: 'Zone 2: Kampala Central & Surrounds',
      districts: 'Kololo, Nakasero, Bukoto, Ntinda, Wandegeya, Makindye, Naguru, Bugolobi',
      cost: 7000,
      timeframe: '45 – 90 Minutes (Same Day)',
      method: 'Safe Verified Boda Boda Express Dispatch',
      note: 'Driver waits up to 10 mins while you inspect the garment package.'
    },
    {
      name: 'Zone 3: Greater Kampala Metro',
      districts: 'Entebbe, Wakiso, Mukono, Kira, Nansana, Gayaza, Kajjansi',
      cost: 15000,
      timeframe: 'Same Day Afternoon or Next Morning',
      method: 'Dedicated Regional Courier / Station Wagon Dispatch',
      note: 'Secure weather-proof garment garment bag packaging.'
    },
    {
      name: 'Zone 4: Upcountry Uganda & Island-Wide',
      districts: 'Jinja, Mbarara, Gulu, Mbale, Fort Portal, Kalangala Islands, Masaka',
      cost: 25000,
      timeframe: '24 – 48 Hours',
      method: 'Express VIP Coach Courier & Island Ferry Connect',
      note: 'Tracking receipt sent via WhatsApp immediately upon dispatch.'
    },
    {
      name: 'Zone 5: East Africa Regional Hubs',
      districts: 'Nairobi (Kenya), Kigali (Rwanda), Dar es Salaam / Arusha (Tanzania)',
      cost: 65000,
      timeframe: '2 – 4 Working Days',
      method: 'Regional Air / Overland Logistics',
      note: 'Customs declaration handled seamlessly by our shipping team.'
    }
  ];

  const [selectedZoneIndex, setSelectedZoneIndex] = useState<number>(1);
  const activeZone = ZONES[selectedZoneIndex];

  return (
    <section id="delivery" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-stone-200">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3">
          <Truck className="w-3.5 h-3.5" />
          <span>INSTANT KAMPALA & REGIONAL SHIPPING</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
          Kampala, Island-Wide & Regional Delivery
        </h2>
        <p className="text-stone-600 mt-3 text-sm sm:text-base">
          Local boutiques in Kampala like Namatono Fashions ensure your outfit arrives crisp and ready to wear. Calculate your delivery fee and timeframe below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Selector List */}
        <div className="lg:col-span-5 space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
            Choose Your Destination Zone:
          </label>
          {ZONES.map((zone, idx) => (
            <button
              key={zone.name}
              onClick={() => setSelectedZoneIndex(idx)}
              className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                selectedZoneIndex === idx
                  ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                  : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-200'
              }`}
            >
              <div>
                <p className="font-bold text-sm">{zone.name}</p>
                <p className={`text-xs mt-0.5 line-clamp-1 ${selectedZoneIndex === idx ? 'text-amber-200' : 'text-stone-500'}`}>
                  {zone.districts}
                </p>
              </div>
              <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                selectedZoneIndex === idx ? 'bg-amber-800 text-amber-100' : 'bg-stone-100 text-stone-900'
              }`}>
                {zone.cost === 0 ? 'FREE' : formatUGX(zone.cost)}
              </span>
            </button>
          ))}
        </div>

        {/* Right: Detailed Summary Box */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-stone-200 space-y-6">
          <div className="flex items-start justify-between pb-4 border-b border-stone-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Selected Delivery Plan</span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">{activeZone.name}</h3>
            </div>
            <span className="px-3 py-1.5 bg-amber-900 text-white font-extrabold text-sm rounded-xl">
              {activeZone.cost === 0 ? 'FREE PICKUP' : formatUGX(activeZone.cost)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80">
              <div className="flex items-center gap-2 text-stone-500 text-xs font-bold uppercase mb-1">
                <Clock className="w-4 h-4 text-amber-800" /> Estimated Timeframe
              </div>
              <p className="font-bold text-stone-900 text-base">{activeZone.timeframe}</p>
            </div>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80">
              <div className="flex items-center gap-2 text-stone-500 text-xs font-bold uppercase mb-1">
                <PackageCheck className="w-4 h-4 text-emerald-600" /> Transport Mode
              </div>
              <p className="font-bold text-stone-900 text-base">{activeZone.method}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Coverage Areas Included:</h4>
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-amber-900 shrink-0 mt-0.5" />
              <p className="text-sm font-medium text-stone-800">{activeZone.districts}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 pt-2 text-xs text-stone-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span><strong>Logistics Guarantee:</strong> {activeZone.note} If you have special access instructions (gate code, office reception), let our dispatchers know via WhatsApp!</span>
          </div>

          <div className="pt-2">
            <a
              href={`https://wa.me/256708292391?text=Hello%20Namatono%20Fashions,%20I%20want%20to%20order%20an%20outfit%20with%20delivery%20to:%20${encodeURIComponent(activeZone.name)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Schedule Delivery via WhatsApp (+256 708 292391)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

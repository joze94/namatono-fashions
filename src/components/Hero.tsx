import React from 'react';
import { ShoppingBag, Sparkles, MapPin, Phone, MessageCircle, Scissors, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onOpenStyleFinder: () => void;
  onOpenBooking: () => void;
  onOpenDirections: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExplore,
  onOpenStyleFinder,
  onOpenBooking,
  onOpenDirections
}) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-amber-900/10 via-[#FAF8F5] to-[#FAF8F5] pt-6 pb-12 sm:pb-16 lg:pb-20">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Location & Contact Tag */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 bg-amber-100/90 border border-amber-300 text-amber-950 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-800"></span>
              </span>
              <span>Dungri Rd, Kampala • Local Boutique & Custom Studio</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-extrabold text-stone-900 leading-[1.15] tracking-tight">
              Curated Elegance & <br />
              <span className="bg-gradient-to-r from-amber-800 via-amber-900 to-amber-700 bg-clip-text text-transparent">
                Vibrant Women's Fashion
              </span>
              <br />
              Designed for Kampala.
            </h1>

            {/* Subtitle */}
            <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Step into <strong className="text-stone-900">Namatono Fashions and Collections</strong>. We specialize in trendy women's apparel—offering a handpicked selection of casual everyday wear, elegant red-carpet outfits, modern African print ensembles, and seasonal collections to fit a variety of budgets.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onExplore}
                className="w-full sm:w-auto px-7 py-4 bg-amber-900 hover:bg-amber-800 text-white rounded-xl font-bold shadow-lg shadow-amber-900/25 hover:shadow-xl transition flex items-center justify-center gap-2 group text-base"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition" />
                <span>Shop Catalogue</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={onOpenStyleFinder}
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-amber-50 text-amber-950 border-2 border-amber-300 rounded-xl font-bold shadow-sm hover:shadow-md transition flex items-center justify-center gap-2 text-base"
              >
                <Sparkles className="w-5 h-5 text-amber-700 animate-pulse" />
                <span>Find Your Exact Outfit Style</span>
              </button>
            </div>

            {/* Direct Contact Banner */}
            <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-stone-600">
              <div className="flex items-center gap-1.5 font-medium">
                <Phone className="w-4 h-4 text-amber-800" />
                <span>Instant Stock Check:</span>
                <a href="tel:+256708292391" className="font-bold text-stone-900 underline hover:text-amber-900">
                  +256 708 292391
                </a>
              </div>
              <span className="hidden sm:inline text-stone-300">|</span>
              <button 
                onClick={onOpenDirections}
                className="flex items-center gap-1 font-bold text-amber-900 hover:text-amber-700 underline"
              >
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>Get Walking / Driving Directions to Dungri Rd</span>
              </button>
            </div>

            {/* Feature Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-200/80 shadow-2xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <Scissors className="w-5 h-5 text-amber-800 mb-1" />
                <span className="text-xs font-bold text-stone-900">Custom Fitting</span>
                <span className="text-[10px] text-stone-500">Expert tailors in-store</span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-200/80 shadow-2xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <Truck className="w-5 h-5 text-emerald-700 mb-1" />
                <span className="text-xs font-bold text-stone-900">Kampala & Regional</span>
                <span className="text-[10px] text-stone-500">Fast Boda & Courier</span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-200/80 shadow-2xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <ShieldCheck className="w-5 h-5 text-amber-800 mb-1" />
                <span className="text-xs font-bold text-stone-900">All Budgets</span>
                <span className="text-[10px] text-stone-500">From &lt;80k to Luxe</span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-200/80 shadow-2xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <MessageCircle className="w-5 h-5 text-emerald-600 mb-1" />
                <span className="text-xs font-bold text-stone-900">Live WhatsApp</span>
                <span className="text-[10px] text-stone-500">Direct personal stylist</span>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Image Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Showcase Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-4/5">
                <img 
                  src="https://images.pexels.com/photos/34841883/pexels-photo-34841883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800" 
                  alt="Namatono Fashions Dungri Rd Boutique Showcase" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block px-2.5 py-0.5 bg-amber-600 rounded text-[11px] font-bold uppercase tracking-wider mb-1">
                    Featured Collection
                  </span>
                  <p className="font-serif text-lg font-bold">In-Store Shopping & Custom Styling</p>
                  <p className="text-xs text-amber-200">Visit us at Dungri Rd, Kampala</p>
                </div>
              </div>

              {/* Floating Thumbnail Card 1 */}
              <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white p-3 rounded-xl shadow-xl border border-stone-200 flex items-center gap-3 max-w-xs animate-float">
                <img 
                  src="https://images.pexels.com/photos/37550211/pexels-photo-37550211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=150&w=150" 
                  alt="African Wear" 
                  className="w-14 h-14 rounded-lg object-cover shadow-xs shrink-0"
                />
                <div>
                  <p className="text-xs font-bold text-stone-900">African Wear & Ankara</p>
                  <p className="text-[11px] text-amber-800 font-semibold">UGX 145,000</p>
                  <span className="inline-flex items-center text-[10px] text-emerald-700 font-bold">
                    ✓ Custom fitting available
                  </span>
                </div>
              </div>

              {/* Floating CTA Badge Top Right */}
              <div className="absolute -top-4 -right-4 bg-stone-900 text-white p-3.5 rounded-xl shadow-xl border border-stone-700 text-center max-w-[150px]">
                <p className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">Quick Contact</p>
                <p className="text-xs font-bold mt-0.5">+256 708 292391</p>
                <button 
                  onClick={onOpenBooking}
                  className="mt-1.5 w-full bg-amber-700 hover:bg-amber-600 text-white text-[10px] font-bold py-1 px-2 rounded transition"
                >
                  Book Tailor
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

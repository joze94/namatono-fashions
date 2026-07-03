import React from 'react';
import { Phone, MapPin, MessageCircle, Clock, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-800 text-amber-100 flex items-center justify-center font-serif text-lg font-bold">
                NF
              </div>
              <div>
                <span className="font-serif text-xl font-bold text-white block">
                  Namatono Fashions
                </span>
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">
                  & Collections • Kampala
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Your premier local women's clothing and apparel boutique located on Dungri Rd in Kampala. Specially curated casual everyday fits, elegant outfits, modern Kitenge wax prints, and seasonal collections to fit a variety of budgets.
            </p>

            <div className="pt-2">
              <a
                href="https://wa.me/256708292391"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-xs font-bold transition shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Stylist (+256 708 292391)</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">
              Explore Store
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#catalogue" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Shop All Collections
                </a>
              </li>
              <li>
                <a href="#storefront" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" /> Dungri Rd Storefront & Hours
                </a>
              </li>
              <li>
                <a href="#custom-fitting" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> Book Custom Tailoring
                </a>
              </li>
              <li>
                <a href="#delivery" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> Kampala & Island Delivery Fee Calculator
                </a>
              </li>
              <li>
                <a href="#designers" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Kampala Fashion Boutiques Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Summary */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">
              Store & Customer Care
            </h4>
            
            <div className="bg-stone-800/60 p-4 rounded-2xl border border-stone-700/80 space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Physical Storefront:</strong> Dungri Rd, Kampala, Uganda (Easily accessible with visitor parking).</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Direct Telephone / Stock Check:</strong> <a href="tel:+256708292391" className="text-white font-bold underline hover:text-amber-400">+256 708 292391</a></span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Operating Hours:</strong> Mon–Sat: 8:30 AM – 7:00 PM | Sunday: 10:00 AM – 4:30 PM (EAT).</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Namatono Fashions and Collections. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-stone-400">
              Designed with <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> for women's fashion in Kampala
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

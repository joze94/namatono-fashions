import React from 'react';
import { SIMILAR_BOUTIQUES_GUIDE, KAMAPALA_FASHION_TIPS } from '../data/boutiquesGuide';
import { Sparkles, Compass, CheckCircle, Info } from 'lucide-react';

export const KampalaDesignersGuide: React.FC = () => {
  return (
    <section id="designers" className="py-16 sm:py-20 bg-stone-100/70 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-900/10 text-amber-900 text-xs font-bold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>KAMPALA WOMEN'S FASHION SPOTLIGHT</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            Exploring Kampala's Fashion Boutiques & Designers
          </h2>
          <p className="text-stone-600 mt-3 text-sm sm:text-base">
            Looking for similar women's fashion boutiques or designers around Kampala? Uganda's capital is a thriving hub of creativity. Here is a curated guide to the city's fashion ecosystem and how Namatono fits into your wardrobe journey.
          </p>
        </div>

        {/* Boutiques Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIMILAR_BOUTIQUES_GUIDE.map((boutique, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">
                  <span>{boutique.neighborhood}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {boutique.name}
                </h3>
                <p className="text-xs font-semibold text-stone-500 mt-1">
                  Specialty: <span className="text-stone-800">{boutique.specialty}</span>
                </p>
                <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                  Price Tier: {boutique.priceRange}
                </p>
                <p className="text-stone-600 text-xs mt-3 leading-relaxed">
                  {boutique.highlights}
                </p>
              </div>

              {/* Namatono comparison card */}
              <div className="mt-5 p-3.5 bg-amber-50/80 rounded-xl border border-amber-200/80 text-xs text-stone-800">
                <p className="font-bold text-amber-950 flex items-center gap-1 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-800" />
                  Why Choose Namatono for This Need?
                </p>
                <p className="text-stone-700">{boutique.comparisonToNamatono}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Kampala Style Guide Tips Banner */}
        <div className="mt-12 bg-stone-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 space-y-3">
              <span className="px-3 py-1 bg-amber-800 text-amber-200 text-xs font-bold rounded-full inline-block">
                LOCAL ADVICE
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                Tips for Shopping Kampala Boutiques
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm">
                Whether visiting us on Dungri Rd or exploring Kisementi and Kololo, keep these 3 insider styling tips in mind.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {KAMAPALA_FASHION_TIPS.map((tip, i) => (
                <div key={i} className="bg-stone-800/80 p-5 rounded-2xl border border-stone-700 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-amber-400 text-sm">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>{tip.title}</span>
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed">{tip.description}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Help prompt block */}
        <div className="mt-8 p-6 bg-white rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-100 rounded-xl text-amber-900 shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-base">Looking for a specific fabric or custom designer piece?</h4>
              <p className="text-xs text-stone-600">Reach out to our Dungri Rd storefront directly via WhatsApp or phone call at +256 708 292391.</p>
            </div>
          </div>
          <a
            href="tel:+256708292391"
            className="px-6 py-3 bg-amber-900 hover:bg-amber-800 text-white font-bold rounded-xl text-xs transition shrink-0 shadow-sm"
          >
            Call Boutique (+256 708 292391)
          </a>
        </div>

      </div>
    </section>
  );
};

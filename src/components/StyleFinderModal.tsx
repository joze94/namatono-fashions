import React, { useState } from 'react';
import { Product, PRODUCTS, formatUGX } from '../data/products';
import { X, Sparkles, ShoppingBag, ArrowRight, ArrowLeft, RotateCcw, CheckCircle } from 'lucide-react';

interface StyleFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const StyleFinderModal: React.FC<StyleFinderModalProps> = ({
  isOpen,
  onClose,
  onAddToCart
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('African Wear');
  const [selectedBudget, setSelectedBudget] = useState<string>('Mid-Range (80k - 180k UGX)');
  const [selectedFit, setSelectedFit] = useState<'standard' | 'custom'>('custom');

  const step1Options = [
    { label: 'African Wear', desc: 'Vibrant Ankara, Kitenge peplums, and Gomesi fusion fits.' },
    { label: 'Casual Dresses', desc: 'Lightweight sundresses, floral tiers, and brunch essentials.' },
    { label: 'Party & Evening', desc: 'Show-stopping satin wrap gowns, sequins, and cocktail elegance.' },
    { label: 'Workwear & Chic', desc: 'Sharp corporate executive midi dresses and suit separates.' },
  ];

  const step2Options = [
    { label: 'Budget Friendly (< 80k UGX)', desc: 'Accessible, stylish daily staples starting under 80,000 UGX.' },
    { label: 'Mid-Range (80k - 180k UGX)', desc: 'Our most popular curated collections & 2-piece sets.' },
    { label: 'Luxe & Bespoke (180k+ UGX)', desc: 'Premium luxury silks, hand-stitched details, and signature designs.' },
  ];

  // Match logic
  const recommendations = PRODUCTS.filter((item) => {
    const catMatch = item.category === selectedCategory;
    return catMatch;
  });

  const handleReset = () => {
    setStep(1);
    setSelectedCategory('African Wear');
    setSelectedBudget('Mid-Range (80k - 180k UGX)');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="bg-[#FAF8F5] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-amber-900/20 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-amber-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 bg-amber-800 hover:bg-amber-700 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Styling Wizard</span>
          </div>
          <h3 className="font-serif text-2xl font-bold">
            Find Your Exact Outfit Style
          </h3>
          <p className="text-amber-100 text-xs mt-1">
            Answer 3 quick questions and let our Namatono virtual stylist match you with the perfect look.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-stone-200">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-amber-900 font-bold' : 'text-stone-400'}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-amber-900 text-white' : 'bg-stone-200 text-stone-600'}`}>1</span>
              <span className="text-xs sm:text-sm">Occasion</span>
            </div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-amber-900 font-bold' : 'text-stone-400'}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-amber-900 text-white' : 'bg-stone-200 text-stone-600'}`}>2</span>
              <span className="text-xs sm:text-sm">Budget Range</span>
            </div>
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-amber-900 font-bold' : 'text-stone-400'}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-amber-900 text-white' : 'bg-stone-200 text-stone-600'}`}>3</span>
              <span className="text-xs sm:text-sm">Fit Preference</span>
            </div>
          </div>

          {/* STEP 1: Occasion */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h4 className="font-serif text-xl font-bold text-stone-900">
                1. What specific outfit style or occasion are you looking for?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {step1Options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => setSelectedCategory(opt.label)}
                    className={`p-4 rounded-2xl border text-left transition ${
                      selectedCategory === opt.label
                        ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                        : 'bg-white hover:bg-stone-100 text-stone-800 border-stone-300'
                    }`}
                  >
                    <p className="font-bold text-sm">{opt.label}</p>
                    <p className={`text-xs mt-1 ${selectedCategory === opt.label ? 'text-amber-100' : 'text-stone-500'}`}>
                      {opt.desc}
                    </p>
                  </button>
                ))}
              </div>
              <div className="pt-6 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-amber-900 hover:bg-amber-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-md transition"
                >
                  <span>Next: Select Budget</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Budget */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h4 className="font-serif text-xl font-bold text-stone-900">
                2. What is your preferred budget tier?
              </h4>
              <div className="space-y-3 mt-4">
                {step2Options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => setSelectedBudget(opt.label)}
                    className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                      selectedBudget === opt.label
                        ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                        : 'bg-white hover:bg-stone-100 text-stone-800 border-stone-300'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-sm">{opt.label}</p>
                      <p className={`text-xs mt-1 ${selectedBudget === opt.label ? 'text-amber-100' : 'text-stone-500'}`}>
                        {opt.desc}
                      </p>
                    </div>
                    {selectedBudget === opt.label && <CheckCircle className="w-5 h-5 text-amber-300 shrink-0" />}
                  </button>
                ))}
              </div>
              <div className="pt-6 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl font-bold text-sm flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-amber-900 hover:bg-amber-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-md"
                >
                  <span>Next: Fit Choice</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Fit Preference */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h4 className="font-serif text-xl font-bold text-stone-900">
                3. Do you prefer ready-to-wear sizing or bespoke custom tailoring?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <button
                  onClick={() => setSelectedFit('standard')}
                  className={`p-5 rounded-2xl border text-left transition ${
                    selectedFit === 'standard'
                      ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                      : 'bg-white hover:bg-stone-100 text-stone-800 border-stone-300'
                  }`}
                >
                  <p className="font-bold text-base">👗 Ready-To-Wear Sizing</p>
                  <p className={`text-xs mt-1.5 ${selectedFit === 'standard' ? 'text-amber-100' : 'text-stone-500'}`}>
                    UK 8 to 18 ready in-store for immediate pickup or same-day Boda delivery in Kampala.
                  </p>
                </button>

                <button
                  onClick={() => setSelectedFit('custom')}
                  className={`p-5 rounded-2xl border text-left transition ${
                    selectedFit === 'custom'
                      ? 'bg-amber-900 text-white border-amber-900 shadow-md'
                      : 'bg-white hover:bg-stone-100 text-stone-800 border-stone-300'
                  }`}
                >
                  <p className="font-bold text-base">✂️ Custom Fitting & Tailoring</p>
                  <p className={`text-xs mt-1.5 ${selectedFit === 'custom' ? 'text-amber-100' : 'text-stone-500'}`}>
                    Expert waist/hem alterations or full bespoke measurement session at our Dungri Rd studio.
                  </p>
                </button>
              </div>

              <div className="pt-6 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl font-bold text-sm flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="px-7 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>See My Stylist Recommendations!</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Results */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-amber-900 uppercase">Your Personalized Match Criteria:</p>
                  <p className="text-sm font-bold text-stone-900 mt-0.5">
                    {selectedCategory} • {selectedFit === 'custom' ? 'Custom Tailoring Preferred' : 'Ready-to-Wear'}
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-xs font-bold text-amber-800 hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Start Over
                </button>
              </div>

              <h4 className="font-serif text-lg font-bold text-stone-900">
                Top Handpicked Pieces for You:
              </h4>

              <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                {recommendations.length > 0 ? (
                  recommendations.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-serif font-bold text-stone-900 text-base">{item.name}</p>
                          <p className="text-xs font-bold text-amber-800 mt-0.5">{formatUGX(item.price)}</p>
                          <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">{item.description}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          onAddToCart(item);
                          onClose();
                        }}
                        className="px-4 py-2.5 bg-amber-900 hover:bg-amber-800 text-white text-xs font-bold rounded-xl shadow-sm shrink-0 flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-center py-6 text-sm text-stone-500">
                    We have bespoke tailoring available for your exact specifications! Call us directly at +256 708 292391.
                  </p>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold"
                >
                  Done & Continue Shopping
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

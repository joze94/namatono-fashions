import React, { useState } from 'react';
import { Product, formatUGX } from '../data/products';
import { X, ShoppingBag, MessageCircle, Scissors, Check, ShieldCheck, Truck } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedSize: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="bg-[#FAF8F5] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 hover:bg-white text-stone-700 rounded-full shadow-md transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Image Showcase */}
          <div className="md:col-span-6 relative bg-stone-200 aspect-3/4 md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-amber-900 text-white text-xs font-bold rounded-lg shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Product Specs & Controls */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6 max-h-[85vh] overflow-y-auto">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">
                <span>{product.category}</span>
                <span className="text-stone-500">{product.budgetTier}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-bold text-2xl text-stone-900">
                  {formatUGX(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-stone-400 line-through">
                    {formatUGX(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-stone-600 text-sm mt-4 leading-relaxed">
                {product.description}
              </p>

              {/* Features list */}
              <div className="mt-5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Garment Features & Craftsmanship:
                </p>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size Selector */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-700">
                    Select Your Size:
                  </label>
                  {product.isCustomizable && (
                    <span className="text-[11px] text-amber-800 font-bold flex items-center gap-1">
                      <Scissors className="w-3.5 h-3.5" /> Custom Tailored Available
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                        selectedSize === size
                          ? 'bg-amber-900 text-white border-amber-900 shadow-sm'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions & WhatsApp verification */}
            <div className="pt-4 border-t border-stone-200 space-y-3">
              <button
                onClick={handleAdd}
                disabled={added}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-900 hover:bg-amber-800 text-white'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added Size {selectedSize} to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add Size {selectedSize} to Cart</span>
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/256708292391?text=Hello%20Namatono%20Fashions,%20I%20am%20interested%20in%20the%20${encodeURIComponent(product.name)}%20(Size:%20${selectedSize}).%20Is%20it%20available%20for%20pickup/delivery?`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Ask Question / Check Stock via WhatsApp (+256 708 292391)
              </a>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-500 pt-1 text-center">
                <span className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-800" /> Dungri Rd Store Pickup
                </span>
                <span className="flex items-center justify-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-600" /> Kampala Boda Delivery
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

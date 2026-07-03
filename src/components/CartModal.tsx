import React, { useState } from 'react';
import { Product, formatUGX } from '../data/products';
import { X, Trash2, ShoppingBag, MessageCircle, CheckCircle, Truck, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'kampala_boda' | 'upcountry'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = deliveryMethod === 'pickup' ? 0 : deliveryMethod === 'kampala_boda' ? 7000 : 20000;
  const total = subtotal + deliveryFee;

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;
    const itemsList = cartItems
      .map((item, idx) => `${idx + 1}. ${item.product.name} (Size: ${item.size}, Qty: ${item.quantity}) - ${formatUGX(item.product.price * item.quantity)}`)
      .join('\n');

    const delText = deliveryMethod === 'pickup'
      ? 'Store Pickup at Dungri Rd, Kampala (Free)'
      : deliveryMethod === 'kampala_boda'
      ? 'Kampala Boda Delivery (+UGX 7,000)'
      : 'Upcountry/Regional Express (+UGX 20,000)';

    const message = `Hello Namatono Fashions & Collections!\nI would like to place an order:\n\n${itemsList}\n\nSubtotal: ${formatUGX(subtotal)}\nDelivery Plan: ${delText}\nGrand Total: ${formatUGX(total)}\n\nCustomer Name: ${customerName || 'Customer'}\nPhone: ${customerPhone || 'N/A'}\n\nPlease confirm stock availability!`;

    window.open(`https://wa.me/256708292391?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleInstantCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setOrderComplete(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="bg-[#FAF8F5] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-amber-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-amber-300" />
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">Your Shopping Cart</h3>
              <p className="text-xs text-amber-200">Namatono Fashions & Collections • Dungri Rd</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-amber-800 hover:bg-amber-700 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {orderComplete ? (
            <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                Order Reserved Successfully!
              </h3>
              <p className="text-stone-600 text-sm max-w-md mx-auto">
                Thank you for shopping with Namatono Fashions! Your order total of <strong className="text-amber-900">{formatUGX(total)}</strong> has been reserved.
              </p>
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-left text-xs space-y-1.5 max-w-sm mx-auto">
                <p><strong>Fulfillment Method:</strong> {deliveryMethod === 'pickup' ? 'Dungri Rd Store Pickup' : deliveryMethod === 'kampala_boda' ? 'Kampala Boda Dispatch' : 'Upcountry Courier'}</p>
                <p><strong>Direct Helpline:</strong> +256 708 292391</p>
              </div>
              <p className="text-xs text-stone-500">
                Our customer care team will call or send a WhatsApp confirmation message to confirm delivery instructions.
              </p>
              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={() => {
                    onClearCart();
                    setOrderComplete(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold"
                >
                  Return to Catalogue
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-serif text-xl font-bold text-stone-700">Your bag is currently empty</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore our curated African Ankara, casual sundresses, or evening gowns and add your favorite sizes.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 bg-amber-900 text-white rounded-xl text-xs font-bold"
              >
                Browse Outfits
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Items List */}
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="p-3 bg-white rounded-2xl border border-stone-200 flex items-center justify-between gap-3 shadow-2xs"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-14 h-16 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <p className="font-serif font-bold text-stone-900 text-sm truncate">{item.product.name}</p>
                      <p className="text-xs text-stone-500">Size: <strong className="text-stone-800">{item.size}</strong></p>
                      <p className="text-xs font-bold text-amber-800 mt-0.5">{formatUGX(item.product.price)}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50 text-xs font-bold">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                          className="px-2 py-1 hover:bg-stone-200 transition"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-1 text-stone-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                          className="px-2 py-1 hover:bg-stone-200 transition"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Option Selection */}
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                  Select Fulfillment Plan:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition flex flex-col items-center gap-1 ${
                      deliveryMethod === 'pickup'
                        ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                        : 'bg-white text-stone-700 border-stone-300'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Store Pickup (Free)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('kampala_boda')}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition flex flex-col items-center gap-1 ${
                      deliveryMethod === 'kampala_boda'
                        ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                        : 'bg-white text-stone-700 border-stone-300'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Kampala Boda (+7k)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('upcountry')}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition flex flex-col items-center gap-1 ${
                      deliveryMethod === 'upcountry'
                        ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                        : 'bg-white text-stone-700 border-stone-300'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Upcountry (+20k)</span>
                  </button>
                </div>
              </div>

              {/* Customer Contact */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">Your Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">WhatsApp Phone</label>
                  <input
                    type="tel"
                    placeholder="e.g. 0708 292391"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              {/* Order Summary Totals */}
              <div className="bg-stone-100 p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal:</span>
                  <span className="font-bold text-stone-900">{formatUGX(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Delivery Fee:</span>
                  <span className="font-bold text-stone-900">{deliveryFee === 0 ? 'FREE' : formatUGX(deliveryFee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-300 text-sm font-extrabold text-stone-900">
                  <span>Grand Total:</span>
                  <span className="text-amber-900 text-base">{formatUGX(total)}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order via WhatsApp</span>
                </button>

                <form onSubmit={handleInstantCheckout} className="w-full">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-amber-900 hover:bg-amber-800 text-white rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-md"
                  >
                    <CheckCircle className="w-4 h-4 text-amber-300" />
                    <span>Confirm Order Reservation</span>
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};

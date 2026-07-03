import React, { useState } from 'react';
import { Phone, MessageCircle, ShoppingBag, MapPin, Sparkles, Scissors, Compass, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenStyleFinder: () => void;
  onOpenBooking: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenStyleFinder,
  onOpenBooking,
  activeSection,
  setActiveSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'catalogue', label: 'Shop Collection', icon: ShoppingBag },
    { id: 'storefront', label: 'Dungri Rd Store & Hours', icon: MapPin },
    { id: 'delivery', label: 'Regional Delivery', icon: Compass },
    { id: 'designers', label: 'Kampala Fashion Guide', icon: Sparkles },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-amber-900/10 shadow-xs transition-all">
      {/* Top Banner */}
      <div className="bg-amber-900 text-amber-100 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-700 text-white animate-pulse">
              ● STORE OPEN TODAY
            </span>
            <span>📍 Dungri Rd, Kampala | Walk-in Shopping & Custom Fitting Available</span>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <a 
              href="tel:+256708292391" 
              className="flex items-center gap-1.5 hover:text-white transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: +256 708 292391</span>
            </a>
            <a 
              href="https://wa.me/256708292391?text=Hello%20Namatono%20Fashions,%20I%20would%20like%20to%20check%20stock%20and%20prices%20for%20your%20collection!" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-0.5 rounded-full transition shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            onClick={() => {
              setActiveSection('hero');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-11 h-11 rounded-full bg-amber-900 text-amber-100 flex items-center justify-center font-serif text-xl font-bold shadow-md group-hover:bg-amber-800 transition">
              NF
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 block group-hover:text-amber-900 transition">
                Namatono Fashions
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-amber-800 uppercase block">
                & Collections • Kampala
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeSection === link.id
                      ? 'bg-amber-900/10 text-amber-950 font-semibold'
                      : 'text-stone-600 hover:text-amber-900 hover:bg-stone-200/50'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-800" />
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenStyleFinder}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-amber-100/80 hover:bg-amber-200 text-amber-950 rounded-lg text-xs font-semibold transition border border-amber-300 shadow-xs"
              title="Help me find specific outfit styles!"
            >
              <Sparkles className="w-4 h-4 text-amber-800 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Style Finder Quiz</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded-lg text-xs font-semibold transition shadow-xs"
            >
              <Scissors className="w-3.5 h-3.5 text-amber-400" />
              <span>Book Fitting</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-amber-900 hover:bg-amber-800 text-white rounded-xl transition shadow-md flex items-center gap-2"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FAF8F5]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-700 hover:text-amber-900 focus:outline-hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-stone-200">
            <button
              onClick={() => {
                onOpenStyleFinder();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-amber-100 text-amber-950 rounded-lg text-xs font-bold border border-amber-300"
            >
              <Sparkles className="w-4 h-4 text-amber-800" />
              Style Finder Quiz
            </button>
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-stone-900 text-white rounded-lg text-xs font-bold"
            >
              <Scissors className="w-4 h-4 text-amber-400" />
              Book Fitting
            </button>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-amber-900/10 text-left transition"
                >
                  <Icon className="w-5 h-5 text-amber-800" />
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
            <a
              href="tel:+256708292391"
              className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-900 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-amber-800" />
              Direct Store Call: +256 708 292391
            </a>
            <a
              href="https://wa.me/256708292391"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              Check Stock & Prices on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

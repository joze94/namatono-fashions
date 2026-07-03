import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorefrontInfo } from './components/StorefrontInfo';
import { Catalogue } from './components/Catalogue';
import { CustomFittingBooking } from './components/CustomFittingBooking';
import { DeliveryEstimator } from './components/DeliveryEstimator';
import { KampalaDesignersGuide } from './components/KampalaDesignersGuide';
import { Footer } from './components/Footer';
import { StyleFinderModal } from './components/StyleFinderModal';
import { QuickViewModal } from './components/QuickViewModal';
import { CartModal, CartItem } from './components/CartModal';
import { Product } from './data/products';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Modals state
  const [isStyleFinderOpen, setIsStyleFinderOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleAddToCart = (product: Product, size: string = product.sizes[0] || 'Free Size') => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col font-sans">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenStyleFinder={() => setIsStyleFinderOpen(true)}
        onOpenBooking={() => scrollToSection('custom-fitting')}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="flex-1">
        <Hero
          onExplore={() => scrollToSection('catalogue')}
          onOpenStyleFinder={() => setIsStyleFinderOpen(true)}
          onOpenBooking={() => scrollToSection('custom-fitting')}
          onOpenDirections={() => scrollToSection('storefront')}
        />

        <StorefrontInfo />

        <Catalogue
          onAddToCart={(product) => handleAddToCart(product)}
          onOpenQuickView={(product) => setQuickViewProduct(product)}
          onOpenStyleFinder={() => setIsStyleFinderOpen(true)}
        />

        <CustomFittingBooking />

        <DeliveryEstimator />

        <KampalaDesignersGuide />
      </main>

      <Footer />

      {/* Modals */}
      <StyleFinderModal
        isOpen={isStyleFinderOpen}
        onClose={() => setIsStyleFinderOpen(false)}
        onAddToCart={(p) => handleAddToCart(p)}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, size) => handleAddToCart(p, size)}
      />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;

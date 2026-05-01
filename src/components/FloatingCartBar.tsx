import { ShoppingCart, X, ChevronRight } from 'lucide-react';
import { useBookingCart } from '../context/BookingCartContext';

export default function FloatingCartBar() {
  const { selectedCount, totalPrice, clearCart } = useBookingCart();

  if (selectedCount === 0) return null;

  const scrollToCheckout = () => {
    document.querySelector('#checkout')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-ink border-t-4 border-safety-orange shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingCart className="w-6 h-6 text-white" />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-safety-orange rounded-full text-white text-xs font-black flex items-center justify-center">
                {selectedCount}
              </span>
            </div>
            <div>
              <div className="text-white font-bold text-sm">
                {selectedCount} service{selectedCount !== 1 ? 's' : ''} selected
              </div>
              <div className="text-slate-400 text-xs">
                Total: <span className="text-white font-bold">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={clearCart}
              className="flex items-center gap-1.5 px-3 py-2 text-slate-300 hover:text-white hover:bg-white/10 rounded text-sm font-semibold transition-all"
              aria-label="Clear cart"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Clear</span>
            </button>
            <button
              onClick={scrollToCheckout}
              className="flex items-center gap-2 px-5 py-2.5 bg-safety-orange hover:bg-orange-hover text-white font-bold text-sm rounded-lg tracking-wide transition-colors shadow-lg"
            >
              Continue to Booking
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

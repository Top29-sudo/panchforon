import { useCart } from '../context/CartContext';
import { Page } from '../types';

interface CartDrawerProps {
  onNavigate: (page: Page) => void;
}

const DELIVERY_FEE = 40;

export default function CartDrawer({ onNavigate }: CartDrawerProps) {
  const { items, isOpen, closeCart, updateQty, removeItem, total, clearCart } = useCart();

  if (!isOpen) return null;

  const grandTotal = total + (items.length > 0 ? DELIVERY_FEE : 0);

  const handleCheckout = () => {
    closeCart();
    onNavigate('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-rice/80 z-50 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-rice z-50 flex flex-col border-l border-charcoal/10 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-charcoal/10">
          <div>
            <h2 className="font-serif text-3xl text-charcoal">Your Order</h2>
          </div>
          <button
            onClick={closeCart}
            className="text-charcoal hover:text-terracotta-700 transition-colors font-serif text-xl"
            aria-label="Close cart"
          >
            [✕]
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <p className="font-serif text-2xl text-charcoal/60">Cart is empty.</p>
              <button
                onClick={() => { closeCart(); onNavigate('menu'); }}
                className="font-sans text-sm tracking-widest uppercase text-charcoal border-b border-charcoal pb-1 hover:text-terracotta-700 hover:border-terracotta-700 transition-colors mt-4"
              >
                View Menu
              </button>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map(item => (
                <li key={item.id} className="flex gap-6 border-b border-charcoal/10 pb-6 last:border-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover grayscale-[20%] flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <div>
                      <p className="font-serif text-xl text-charcoal truncate">{item.name}</p>
                      <p className="font-sans text-sm tracking-widest uppercase text-charcoal/50 mt-1">{item.bengaliName}</p>
                    </div>
                    <div className="flex items-end justify-between mt-4">
                      <div className="flex items-center gap-3 border border-charcoal/20 px-2 py-1">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="text-charcoal hover:text-terracotta-700 transition-colors font-sans text-xs"
                        >
                          [—]
                        </button>
                        <span className="font-sans text-xs text-charcoal w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="text-charcoal hover:text-terracotta-700 transition-colors font-sans text-xs"
                        >
                          [+]
                        </button>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-serif text-lg text-charcoal">
                          ₹{item.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="font-sans text-sm tracking-widest uppercase text-charcoal/40 hover:text-terracotta-700 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-charcoal/10 p-8 space-y-6 bg-charcoal/5">
            {/* Summary */}
            <div className="space-y-3 font-sans text-sm tracking-widest uppercase">
              <div className="flex justify-between text-charcoal/60">
                <span>Subtotal</span>
                <span className="font-serif text-lg normal-case text-charcoal/80">₹{total}</span>
              </div>
              <div className="flex justify-between text-charcoal/60">
                <span>Delivery</span>
                <span className="font-serif text-lg normal-case text-charcoal/80">₹{DELIVERY_FEE}</span>
              </div>
              <div className="flex justify-between text-charcoal pt-4 border-t border-charcoal/10">
                <span className="font-semibold">Total</span>
                <span className="font-serif text-2xl normal-case text-terracotta-800">₹{grandTotal}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button 
                onClick={handleCheckout}
                className="w-full bg-charcoal text-rice font-sans text-sm tracking-widest uppercase py-4 transition-all duration-300 hover:bg-terracotta-800"
              >
                Proceed to Checkout
              </button>
              <button
                onClick={clearCart}
                className="w-full font-sans text-sm tracking-widest uppercase text-charcoal/40 hover:text-charcoal transition-colors pb-1 text-center"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

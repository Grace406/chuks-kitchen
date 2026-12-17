import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatNaira } from '../data/menu';

export default function CartDrawer() {
  const {
    cartItems,
    itemCount,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    user,
    setCheckoutPendingSignIn,
  } = useApp();

  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [orderSimulated, setOrderSimulated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) {
      setShowAuthPrompt(false);
      setOrderSimulated(false);
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (!user) {
      setShowAuthPrompt(true);
      return;
    }
    setOrderSimulated(true);
  };

  const handleGoToSignIn = () => {
    setCheckoutPendingSignIn(true);
    setShowAuthPrompt(false);
    setIsCartOpen(false);
    navigate('/sign-in');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 id="cart-drawer-title" className="text-lg font-bold text-[#1F2937]">
              Your Order ({itemCount})
            </h2>
            {user && (
              <p className="text-xs text-[#6B7280]">Signed in as {user.displayName}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="rounded-lg px-2.5 py-1 text-sm font-semibold text-[#6B7280] hover:bg-gray-100 hover:text-[#1F2937]"
          >
            Close ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {orderSimulated ? (
            <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center">
              <p className="text-base font-bold text-[#1F2937]">
                Demo Checkout Preview Complete
              </p>
              <p className="mt-2 text-sm text-[#3B4758]">
                Thanks, <span className="font-semibold">{user?.displayName}</span>! Your{' '}
                {itemCount} {itemCount === 1 ? 'item' : 'items'} totalling{' '}
                <span className="font-semibold text-[#FF7A18]">{formatNaira(subtotal)}</span>{' '}
                are ready. Real payments and kitchen dispatch are outside this frontend preview.
              </p>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setOrderSimulated(false);
                  setIsCartOpen(false);
                }}
                className="mt-4 w-full rounded-[10px] bg-[#FF7A18] py-2.5 text-sm font-semibold text-white hover:bg-[#e56a0e]"
              >
                Clear Cart &amp; Continue Browsing
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="text-base font-semibold text-[#1F2937]">Your cart is empty</p>
              <p className="mt-1 text-sm text-[#6B7280]">
                Browse Chef&apos;s Specials and add authentic Nigerian dishes to start your order.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/home');
                }}
                className="mt-5 rounded-[10px] bg-[#FF7A18] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e56a0e]"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-gray-100">
              {cartItems.map((item) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width="72"
                    height="72"
                    className="h-[72px] w-[72px] shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#1F2937]">{item.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="text-xs font-medium text-[#6B7280] hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6B7280]">
                      {formatNaira(item.price)} each
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 text-sm font-bold text-[#1F2937] hover:border-[#FF7A18]"
                        >
                          −
                        </button>
                        <span className="min-w-5 text-center text-sm font-semibold text-[#1F2937]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 text-sm font-bold text-[#1F2937] hover:border-[#FF7A18]"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#FF7A18]">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Summary & Checkout Prompt */}
        {cartItems.length > 0 && !orderSimulated && (
          <div className="border-t border-gray-200 bg-[#F9FAFB] px-5 py-4">
            {showAuthPrompt ? (
              <div className="rounded-xl border border-[#FFD6B8] bg-[#FFF8F3] p-4">
                <h3 className="text-sm font-bold text-[#1F2937]">
                  Sign in to complete your order
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#3B4758]">
                  You can browse and build your cart as a guest, but checkout requires signing in
                  or creating an account. Your cart items will be saved.
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleGoToSignIn}
                    className="w-full rounded-[10px] bg-[#FF7A18] py-2.5 text-sm font-semibold text-white hover:bg-[#e56a0e]"
                  >
                    Sign In or Create Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAuthPrompt(false)}
                    className="w-full rounded-[10px] border border-gray-300 bg-white py-2 text-xs font-semibold text-[#3B4758] hover:bg-gray-50"
                  >
                    Keep Browsing
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-1 flex items-center justify-between text-sm text-[#3B4758]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1F2937]">{formatNaira(subtotal)}</span>
                </div>
                <div className="mb-3 flex items-center justify-between text-xs text-[#6B7280]">
                  <span>Delivery</span>
                  <span>Calculated at live checkout</span>
                </div>
                <div className="mb-4 flex items-center justify-between border-t border-gray-200 pt-2 text-base font-bold text-[#1F2937]">
                  <span>Total</span>
                  <span className="text-[#FF7A18]">{formatNaira(subtotal)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-[10px] border border-gray-300 bg-white px-4 py-3 text-xs font-semibold text-[#3B4758] hover:bg-gray-50"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="flex-1 rounded-[10px] bg-[#FF7A18] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e56a0e]"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

function extractFirstName(identifier, name = '') {
  const trimmedName = name.trim();
  if (trimmedName) {
    const firstWord = trimmedName.split(/\s+/)[0];
    if (/[a-zA-Z]/.test(firstWord)) {
      return firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
    }
  }

  // Phone-only identifiers (no '@') have no recognizable name
  if (!identifier.includes('@')) {
    return null;
  }

  const localPart = identifier.split('@')[0];
  const alphaSegment = localPart
    .split(/[._\-\d]+/)
    .find((part) => /[a-zA-Z]/.test(part));

  if (!alphaSegment) {
    return null;
  }

  return alphaSegment.charAt(0).toUpperCase() + alphaSegment.slice(1).toLowerCase();
}

export function AppProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [checkoutPendingSignIn, setCheckoutPendingSignIn] = useState(false);

  const addToCart = (dish) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          alt: dish.alt,
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const signIn = (identifier, name = '') => {
    const firstName = extractFirstName(identifier, name);
    setUser({
      identifier,
      firstName,
      displayName: firstName || identifier,
    });
  };

  const signOut = () => {
    setUser(null);
  };

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = {
    cartItems,
    itemCount,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    user,
    signIn,
    signOut,
    checkoutPendingSignIn,
    setCheckoutPendingSignIn,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}

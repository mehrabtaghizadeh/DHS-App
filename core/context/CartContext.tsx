import React, { createContext, useContext, useMemo, useState } from "react";

type CartItem = {
  productId: string;
  name: string;
  price: number;
  qty: number;
  image?: any;
  unit?: string;
};

type CartContextType = {
  items: Record<string, CartItem>;
  addItem: (product: any) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, CartItem>>({});

  const addItem = (product: any) => {
    setItems((prev) => ({
      ...prev,
      [product.id]: {
        productId: product.id,
        name: product.productName || product.name,
        price: product.price,
        qty: 1,
        image: product.image,
        unit: product.unit || product.packName,
      },
    }));
  };

  const updateQty = (id: string, qty: number) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id].qty = qty;
      return next;
    });
  };

  const clearCart = () => {
    setItems({});
  };

  const totalItems = useMemo(
    () => Object.values(items).reduce((s, i) => s + i.qty, 0),
    [items]
  );

  const totalPrice = useMemo(
    () =>
      Object.values(items).reduce(
        (s, i) => s + i.qty * i.price,
        0
      ),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

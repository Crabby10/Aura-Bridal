"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface TailoringMeasurements {
  neck?: number;
  chest?: number;
  waist?: number;
  sleeveLength?: number;
  shoulder?: number;
  height?: string;
  notes?: string;
}

export interface TailoringCustomization {
  enabled: boolean;
  fabric: string;
  measurements: TailoringMeasurements;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  size: string;
  quantity: number;
  tailoring?: TailoringCustomization;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: string;
  image: string;
  images: string[];
  description: string;
  details: string[];
  fabrics: string[];
  sizes: string[];
  inStock: boolean;
  tag?: string;
}

interface Coupon {
  code: string;
  discountPercent: number;
  minSpend: number;
}

interface CartContextType {
  cart: CartItem[];
  wishlist: Product[];
  coupon: Coupon | null;
  couponError: string | null;
  addToCart: (product: Product | CartItem, size: string, quantity: number, tailoring?: TailoringCustomization) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  cartTotal: number;
  cartSubtotal: number;
  discountAmount: number;
  taxAmount: number;
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const AVAILABLE_COUPONS: Coupon[] = [
  { code: "ROYALWELCOME", discountPercent: 10, minSpend: 0 },
  { code: "AURABRIDAL20", discountPercent: 20, minSpend: 500 },
  { code: "FESTIVE50", discountPercent: 15, minSpend: 200 },
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Load cart and wishlist from localStorage on client-side render
  useEffect(() => {
    setIsMounted(true);
    const storedCart = localStorage.getItem("aura_bridal_cart");
    const storedWishlist = localStorage.getItem("aura_bridal_wishlist");
    const storedCoupon = localStorage.getItem("aura_bridal_coupon");

    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error(e);
      }
    }
    if (storedWishlist) {
      try {
        setWishlist(JSON.parse(storedWishlist));
      } catch (e) {
        console.error(e);
      }
    }
    if (storedCoupon) {
      try {
        setCoupon(JSON.parse(storedCoupon));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save cart and wishlist to localStorage
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("aura_bridal_cart", JSON.stringify(cart));
    }
  }, [cart, isMounted]);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("aura_bridal_wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, isMounted]);

  useEffect(() => {
    if (isMounted) {
      if (coupon) {
        localStorage.setItem("aura_bridal_coupon", JSON.stringify(coupon));
      } else {
        localStorage.removeItem("aura_bridal_coupon");
      }
    }
  }, [coupon, isMounted]);

  const addToCart = (
    product: Product | CartItem,
    size: string,
    quantity: number,
    tailoring?: TailoringCustomization
  ) => {
    setCart((prevCart) => {
      // Create a unique identifier based on ID, size, and tailoring choices
      const tailoringKey = tailoring?.enabled
        ? `${tailoring.fabric}-${JSON.stringify(tailoring.measurements)}`
        : "standard";
      const itemKey = `${product.id}-${size}-${tailoringKey}`;

      // Check if an exact match exists in cart
      const existingItemIndex = prevCart.findIndex((item) => {
        const itemTailoringKey = item.tailoring?.enabled
          ? `${item.tailoring.fabric}-${JSON.stringify(item.tailoring.measurements)}`
          : "standard";
        const currentItemKey = `${item.id}-${item.size}-${itemTailoringKey}`;
        return currentItemKey === itemKey;
      });

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        return [
          ...prevCart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            size,
            quantity,
            tailoring,
          },
        ];
      }
    });
  };

  const removeFromCart = (itemId: string) => {
    // Note: itemId here is item.id + size + tailoring signature or we can filter by exact item reference
    setCart((prevCart) => prevCart.filter((item, index) => {
      const tailoringKey = item.tailoring?.enabled
        ? `${item.tailoring.fabric}-${JSON.stringify(item.tailoring.measurements)}`
        : "standard";
      const currentItemSignature = `${item.id}-${item.size}-${tailoringKey}-${index}`;
      return currentItemSignature !== itemId && `${item.id}-${item.size}-${tailoringKey}` !== itemId;
    }));
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => {
        const tailoringKey = item.tailoring?.enabled
          ? `${item.tailoring.fabric}-${JSON.stringify(item.tailoring.measurements)}`
          : "standard";
        const signature = `${item.id}-${item.size}-${tailoringKey}`;
        if (signature === itemId) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const applyCoupon = (code: string) => {
    const foundCoupon = AVAILABLE_COUPONS.find(
      (c) => c.code.toUpperCase() === code.trim().toUpperCase()
    );

    if (!foundCoupon) {
      setCouponError("Invalid coupon code.");
      return false;
    }

    if (cartSubtotal < foundCoupon.minSpend) {
      setCouponError(`Min spend for this coupon is $${foundCoupon.minSpend}.`);
      return false;
    }

    setCoupon(foundCoupon);
    setCouponError(null);
    return true;
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponError(null);
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = coupon ? (cartSubtotal * coupon.discountPercent) / 100 : 0;
  const taxAmount = (cartSubtotal - discountAmount) * 0.05; // 5% mock tax
  const finalTotal = cartSubtotal - discountAmount + taxAmount;

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        coupon,
        couponError,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        isInWishlist,
        applyCoupon,
        removeCoupon,
        clearCart,
        cartTotal: finalTotal,
        cartSubtotal,
        discountAmount,
        taxAmount,
        finalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

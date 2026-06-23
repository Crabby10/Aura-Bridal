"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Trash2, Scissors, Sparkles, ArrowRight, ShoppingBag, 
  Tag, X, ChevronRight, Gift 
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function CartPage() {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    coupon, 
    couponError, 
    applyCoupon, 
    removeCoupon,
    cartSubtotal,
    discountAmount,
    taxAmount,
    finalTotal 
  } = useCart();

  const [couponCode, setCouponCode] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCoupon(couponCode.trim());
      setCouponCode("");
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory pb-24 min-h-screen">
        {/* Banner Section */}
        <section className="relative py-12 bg-black flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10 text-white">
            <h1 className="font-cormorant text-3xl sm:text-4xl font-bold tracking-widest uppercase text-gold-gradient">
              Your Atelier Cart
            </h1>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white border border-gold/15 rounded max-w-2xl mx-auto shadow-sm">
              <ShoppingBag size={48} className="text-black/15 mx-auto mb-4" />
              <h3 className="font-cormorant text-2xl font-bold uppercase text-burgundy mb-2">
                Your Cart is Empty
              </h3>
              <p className="text-xs text-black/55 max-w-sm mx-auto leading-relaxed mb-8">
                You haven&apos;t added any wedding attire or accessories to your cart yet. Explore our royal collections to get started.
              </p>
              <Link
                href="/shop"
                className="px-8 py-4 bg-gold hover:bg-champagne text-black text-xs uppercase tracking-widest font-semibold rounded shadow transition-all active:scale-95"
              >
                Shop Collections
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Left Column: Items list */}
              <div className="lg:col-span-2 space-y-6">
                {cart.map((item, index) => {
                  const tailoringSignature = item.tailoring?.enabled
                    ? `${item.tailoring.fabric}-${JSON.stringify(item.tailoring.measurements)}`
                    : "standard";
                  // Unique signature inside client-context array maps to item.id + size + tailoringSignature
                  const itemCartId = `${item.id}-${item.size}-${tailoringSignature}`;

                  return (
                    <div
                      key={itemCartId + "-" + index}
                      className="bg-white border border-gold/15 rounded p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm gold-border"
                    >
                      {/* Image and Details */}
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <div className="relative w-20 h-24 rounded overflow-hidden shrink-0 border border-black/5">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="text-[8px] text-gold uppercase tracking-widest font-bold block mb-0.5">
                            {item.category}
                          </span>
                          <h3 className="font-cormorant text-sm sm:text-base font-bold tracking-wide uppercase text-burgundy line-clamp-1">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap gap-2 text-[10px] text-black/50 font-poppins mt-1">
                            <span>Size: <strong>{item.size}</strong></span>
                            {item.tailoring?.enabled && (
                              <span className="text-gold font-semibold uppercase flex items-center gap-0.5">
                                <Scissors size={10} /> Bespoke Tailored
                              </span>
                            )}
                          </div>

                          {/* Bespoke measurements drop list */}
                          {item.tailoring?.enabled && (
                            <div className="mt-2 bg-gold/5 border border-gold/10 p-2 rounded max-w-xs text-[9px] text-black/60 font-poppins">
                              <p className="font-semibold uppercase text-burgundy mb-1">
                                Fabric: {item.tailoring.fabric}
                              </p>
                              <div className="grid grid-cols-3 gap-x-3 gap-y-0.5">
                                <span>Ch: {item.tailoring.measurements.chest}&quot;</span>
                                <span>Wa: {item.tailoring.measurements.waist}&quot;</span>
                                <span>Nk: {item.tailoring.measurements.neck}&quot;</span>
                                <span>Sl: {item.tailoring.measurements.sleeveLength}&quot;</span>
                                <span>Sh: {item.tailoring.measurements.shoulder}&quot;</span>
                                <span>Ht: {item.tailoring.measurements.height}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Quantity & Math */}
                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t border-black/5 pt-4 sm:pt-0 sm:border-none">
                        {/* Quantity selector */}
                        <div className="flex items-center border border-black/10 rounded">
                          <button
                            onClick={() => updateCartQuantity(itemCartId, item.quantity - 1)}
                            className="px-2.5 py-1 text-xs font-semibold hover:bg-black/5"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(itemCartId, item.quantity + 1)}
                            className="px-2.5 py-1 text-xs font-semibold hover:bg-black/5"
                          >
                            +
                          </button>
                        </div>

                        {/* Price & Delete */}
                        <div className="flex items-center gap-4 text-right">
                          <div>
                            <span className="text-xs font-semibold text-black block">
                              ${item.price * item.quantity}.00
                            </span>
                            {item.quantity > 1 && (
                              <span className="text-[9px] text-black/40 block">
                                (${item.price}.00 each)
                              </span>
                            )}
                          </div>
                          
                          <button
                            onClick={() => removeFromCart(itemCartId)}
                            className="text-black/35 hover:text-ruby transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Calculations */}
              <div className="space-y-6">
                
                {/* Coupon Code Section */}
                <div className="bg-white border border-gold/15 rounded p-6 shadow-sm">
                  <h3 className="font-cormorant text-md font-bold tracking-wider text-burgundy uppercase flex items-center gap-2 mb-4">
                    <Tag size={16} /> Promotional Coupon
                  </h3>

                  {coupon ? (
                    <div className="flex items-center justify-between bg-gold/5 border border-gold/30 rounded p-3 text-xs">
                      <span className="font-semibold text-burgundy flex items-center gap-1.5">
                        <Gift size={14} className="text-gold" /> {coupon.code} Applied ({coupon.discountPercent}% Off)
                      </span>
                      <button
                        onClick={removeCoupon}
                        className="text-black/50 hover:text-black"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="ROYALWELCOME"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="border border-black/10 rounded px-3 py-2 text-xs w-full bg-ivory/30 outline-none focus:border-gold"
                      />
                      <button
                        type="submit"
                        className="bg-burgundy text-white hover:bg-maroon text-[10px] font-bold uppercase tracking-widest px-4 rounded transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}

                  {couponError && (
                    <p className="text-[10px] text-ruby font-semibold mt-2">{couponError}</p>
                  )}

                  {/* Suggest available codes */}
                  {!coupon && (
                    <div className="mt-4 pt-3 border-t border-black/5 text-[9px] text-black/50 font-poppins">
                      <p className="font-semibold uppercase tracking-wider mb-1 text-black/60">Available Offers:</p>
                      <ul className="space-y-1">
                        <li>- <strong className="text-burgundy">ROYALWELCOME</strong>: 10% Off flat rate</li>
                        <li>- <strong className="text-burgundy">AURABRIDAL20</strong>: 20% Off orders above $500</li>
                      </ul>
                    </div>
                  )}
                </div>

                {/* Subtotals Summary box */}
                <div className="bg-white border border-gold/15 rounded p-6 shadow-sm space-y-4">
                  <h3 className="font-cormorant text-md font-bold tracking-wider text-burgundy uppercase pb-3 border-b border-black/5">
                    Order Summary
                  </h3>

                  <div className="space-y-2.5 text-xs font-poppins text-black/70">
                    <div className="flex justify-between">
                      <span>Bag Subtotal</span>
                      <span className="font-semibold text-black">${cartSubtotal}.00</span>
                    </div>

                    {coupon && (
                      <div className="flex justify-between text-emerald">
                        <span>Atelier Discount</span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Atelier Tax (5% VAT)</span>
                      <span>+${taxAmount.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Shipping &amp; Insurance</span>
                      <span className="text-emerald font-semibold uppercase tracking-wide">Complimentary</span>
                    </div>
                  </div>

                  <div className="border-t border-black/5 pt-4 flex justify-between items-center text-sm font-semibold">
                    <span className="font-cormorant text-base font-bold tracking-wider text-burgundy">Estimated Total</span>
                    <span className="text-black font-poppins">${finalTotal.toFixed(2)}</span>
                  </div>

                  <Link
                    href="/checkout"
                    className="w-full py-4 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded flex items-center justify-center gap-2 transition-all duration-300 shadow active:scale-95 text-center"
                  >
                    Proceed to Checkout <ArrowRight size={14} />
                  </Link>

                  <div className="text-center mt-3">
                    <Link href="/shop" className="text-[10px] text-gold uppercase tracking-widest font-bold hover:text-burgundy transition-colors">
                      Continue Shopping
                    </Link>
                  </div>
                </div>

              </div>

            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

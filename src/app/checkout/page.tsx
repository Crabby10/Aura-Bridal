"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  CreditCard, ShieldCheck, Download, Calendar, Ticket, CheckCircle2, 
  Loader2, Sparkles, ArrowLeft, Scissors 
} from "lucide-react";
import confetti from "canvas-confetti";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function CheckoutPage() {
  const router = useRouter();
  const { 
    cart, 
    cartTotal, 
    cartSubtotal, 
    discountAmount, 
    taxAmount, 
    coupon, 
    clearCart 
  } = useCart();

  // Form States
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("India");

  const [paymentMethod, setPaymentMethod] = useState("stripe");
  
  // Checkout Process States
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Redirect if cart is empty and checkout hasn't completed
  useEffect(() => {
    if (cart.length === 0 && !isSuccess) {
      router.push("/cart");
    }
  }, [cart, isSuccess, router]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !address || !city || !zip) return;

    setIsProcessing(true);

    // Simulate Payment Gateway call (Stripe/Razorpay)
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      const generatedOrderId = `AB-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedOrderId);

      // Save order details to local storage for User Dashboard Order History
      const orderDetails = {
        orderId: generatedOrderId,
        date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
        items: cart.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          image: item.image,
          category: item.category,
          tailoring: item.tailoring
        })),
        shipping: {
          name: `${firstName} ${lastName}`,
          email,
          phone,
          address: `${address}, ${city}, ${zip}, ${country}`
        },
        payment: {
          method: paymentMethod.toUpperCase(),
          total: cartTotal
        },
        status: "Atelier Processing"
      };

      const existingOrders = JSON.parse(localStorage.getItem("aura_bridal_orders") || "[]");
      localStorage.setItem("aura_bridal_orders", JSON.stringify([orderDetails, ...existingOrders]));

      // Clear the Cart State
      clearCart();

      // Trigger Confetti Celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 3000);
  };

  const handleDownloadInvoice = () => {
    // Simulated invoice file download
    const invoiceContent = `
========================================
AURA BRIDAL - LUXURY COUTURE INVOICE
========================================
Order ID: ${orderId}
Date: ${new Date().toLocaleDateString()}
Customer: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Address: ${address}, ${city}, ${zip}, ${country}
----------------------------------------
ITEMS SUMMARY:
Subtotal: $${cartSubtotal.toFixed(2)}
Discount: -$${discountAmount.toFixed(2)}
Atelier Tax (5% VAT): $${taxAmount.toFixed(2)}
Estimated Total: $${cartTotal.toFixed(2)}
----------------------------------------
Payment Gateway: ${paymentMethod.toUpperCase()} (SECURE PAID)
Thank you for celebrating in Royal Style.
========================================
    `;

    const blob = new Blob([invoiceContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isSuccess) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-ivory pt-28 pb-20 flex items-center justify-center">
          <div className="max-w-2xl w-full mx-4 bg-white border border-gold/25 rounded p-8 sm:p-12 shadow-lg text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />
            
            <div className="w-20 h-20 rounded-full bg-emerald/10 border border-emerald text-emerald flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={44} />
            </div>

            <span className="text-[10px] text-gold uppercase tracking-[0.4em] font-bold block mb-1">
              Order Confirmed
            </span>
            <h1 className="font-cormorant text-3xl sm:text-4xl font-bold tracking-widest text-burgundy uppercase mb-4">
              Thank You For Your Order
            </h1>
            
            <div className="bg-gold/5 border border-gold/20 rounded p-4 max-w-sm mx-auto mb-8 font-poppins text-xs space-y-1">
              <p className="text-black/60">Your luxury order ID is:</p>
              <p className="font-bold text-sm text-burgundy tracking-widest">{orderId}</p>
              <p className="text-black/40 text-[10px] mt-1">A confirmation email has been dispatched to {email}.</p>
            </div>

            <p className="text-xs text-black/60 tracking-wider font-light leading-relaxed max-w-md mx-auto mb-10 font-poppins">
              Your bespoke attire is now queued in our royal tailoring atelier. Master tailors are initiating the fabric selections and pattern sketches.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownloadInvoice}
                className="px-6 py-3.5 border border-gold text-gold hover:bg-gold/5 text-xs uppercase tracking-widest font-semibold rounded flex items-center justify-center gap-2 transition-all duration-300"
              >
                <Download size={14} /> Download Digital Invoice
              </button>
              
              <Link
                href="/dashboard?tab=tracking"
                className="px-8 py-3.5 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300 text-center"
              >
                Track Order Status
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-black/5">
              <Link href="/shop" className="text-[10px] text-gold uppercase tracking-widest font-bold hover:text-burgundy transition-colors">
                Return to Shop
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory pb-24 min-h-screen relative">
        
        {/* Loading Spinner during checkout */}
        {isProcessing && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-white">
            <Loader2 size={48} className="animate-spin text-gold mb-4" />
            <h3 className="font-cormorant text-2xl font-bold tracking-widest text-gold-gradient uppercase mb-2">
              Processing Secure Payment
            </h3>
            <p className="text-xs text-white/50 tracking-wider font-poppins">
              Connecting to high-encryption gateway. Please do not refresh.
            </p>
          </div>
        )}

        {/* Banner Section */}
        <section className="relative py-12 bg-black flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10 text-white">
            <h1 className="font-cormorant text-3xl sm:text-4xl font-bold tracking-widest uppercase text-gold-gradient">
              Secure Checkout
            </h1>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Column: Shipping details and Payments */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Shipping Address Box */}
              <div className="bg-white border border-gold/15 rounded p-6 sm:p-10 shadow-sm">
                <h2 className="font-cormorant text-lg sm:text-xl font-bold tracking-wider text-burgundy uppercase mb-6 pb-2 border-b border-black/5">
                  1. Shipping &amp; Atelier Contact
                </h2>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">First Name</label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">Last Name</label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">Delivery Address</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      placeholder="Street address, Apartment, Suite"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col col-span-2">
                      <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">City</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">ZIP Code</label>
                      <input
                        type="text"
                        required
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        className="border border-black/10 rounded px-3 py-2 text-xs bg-ivory/20 focus:border-gold outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">Country</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="border border-black/10 rounded px-3 py-2 text-xs bg-white focus:border-gold outline-none"
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United Arab Emirates">United Arab Emirates</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment Gateways Option */}
              <div className="bg-white border border-gold/15 rounded p-6 sm:p-10 shadow-sm">
                <h2 className="font-cormorant text-lg sm:text-xl font-bold tracking-wider text-burgundy uppercase mb-6 pb-2 border-b border-black/5">
                  2. Secure Payment Gateway
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Stripe option */}
                  <div
                    onClick={() => setPaymentMethod("stripe")}
                    className={`cursor-pointer border rounded p-5 flex items-start gap-4 transition-all ${
                      paymentMethod === "stripe"
                        ? "border-gold bg-gold/5 scale-102"
                        : "border-black/10 hover:border-gold/50"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={paymentMethod === "stripe"}
                      onChange={() => setPaymentMethod("stripe")}
                      className="mt-1 accent-burgundy"
                    />
                    <div>
                      <h4 className="font-semibold text-xs uppercase tracking-wider text-burgundy flex items-center gap-1.5">
                        <CreditCard size={14} /> Stripe Gateway
                      </h4>
                      <p className="text-[9px] text-black/45 mt-1 leading-relaxed">
                        Secure credit/debit card checkout. Supporting Visa, Mastercard, AMEX, Apple Pay.
                      </p>
                    </div>
                  </div>

                  {/* Razorpay option */}
                  <div
                    onClick={() => setPaymentMethod("razorpay")}
                    className={`cursor-pointer border rounded p-5 flex items-start gap-4 transition-all ${
                      paymentMethod === "razorpay"
                        ? "border-gold bg-gold/5 scale-102"
                        : "border-black/10 hover:border-gold/50"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={paymentMethod === "razorpay"}
                      onChange={() => setPaymentMethod("razorpay")}
                      className="mt-1 accent-burgundy"
                    />
                    <div>
                      <h4 className="font-semibold text-xs uppercase tracking-wider text-burgundy flex items-center gap-1.5">
                        <ShieldCheck size={14} /> Razorpay Gateway
                      </h4>
                      <p className="text-[9px] text-black/45 mt-1 leading-relaxed">
                        Supporting UPI (GPay, PhonePe), NetBanking, and Indian card setups.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2.5 text-[9px] text-black/50 font-poppins">
                  <ShieldCheck size={14} className="text-emerald" />
                  <span>Your connection is encrypted with standard AES-256 luxury banking protocols.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Mini-Cart and CTA */}
            <div className="bg-white border border-gold/15 rounded p-6 shadow-sm space-y-6">
              <h3 className="font-cormorant text-md font-bold tracking-wider text-burgundy uppercase pb-3 border-b border-black/5">
                Couture Bag
              </h3>

              {/* Items scroll */}
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {cart.map((item, index) => (
                  <div key={index} className="flex gap-3 items-center justify-between">
                    <div className="flex gap-2 items-center">
                      <div className="relative w-10 h-12 rounded overflow-hidden border">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-[10px] max-w-[8rem] font-poppins">
                        <span className="font-semibold truncate block uppercase text-burgundy">{item.name}</span>
                        <span className="text-black/40 block">Qty: {item.quantity} | Size: {item.size}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-black">${item.price * item.quantity}.00</span>
                  </div>
                ))}
              </div>

              {/* Calc breakdown */}
              <div className="border-t border-black/5 pt-4 space-y-2 text-xs font-poppins text-black/70">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span>${cartSubtotal}.00</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-emerald">
                    <span>Discount ({coupon.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>VAT (5%)</span>
                  <span>+${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-black border-t border-black/5 pt-2 text-sm">
                  <span>Estimated Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded shadow transition-all duration-300 active:scale-95 text-center flex items-center justify-center gap-1.5"
              >
                Place Secure Order &amp; Pay
              </button>

              <div className="text-center">
                <Link
                  href="/cart"
                  className="inline-flex items-center gap-1 text-[9px] text-black/50 hover:text-black uppercase tracking-widest font-bold transition-colors"
                >
                  <ArrowLeft size={10} /> Back to Cart
                </Link>
              </div>
            </div>

          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}

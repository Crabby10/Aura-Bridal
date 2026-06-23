"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  User, ShoppingBag, Heart, Truck, Download, Scissors, 
  MapPin, Settings, AlertCircle, CheckCircle2, ChevronRight, LogOut 
} from "lucide-react";
import { useCart, Product } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
  category: string;
  tailoring?: any;
}

interface Order {
  orderId: string;
  date: string;
  items: OrderItem[];
  shipping: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  payment: {
    method: string;
    total: number;
  };
  status: string;
}

function DashboardContent() {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Dashboard Tabs: profile, orders, tracking, wishlist
  const [activeTab, setActiveTab] = useState("profile");
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<Order | null>(null);

  // Read orders from localStorage on mount
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }

    const storedOrders = localStorage.getItem("aura_bridal_orders");
    if (storedOrders) {
      try {
        const parsedOrders = JSON.parse(storedOrders) as Order[];
        
        // Filter orders to only show the ones belonging to the logged in user
        if (user) {
          const userOrders = parsedOrders.filter(
            (o) => o.shipping.email.trim().toLowerCase() === user.email.trim().toLowerCase()
          );
          setOrders(userOrders);
          if (userOrders.length > 0) {
            setSelectedTrackingOrder(userOrders[0]);
          }
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [searchParams, user]);

  const handleDownloadInvoice = (order: Order) => {
    const invoiceContent = `
========================================
AURA BRIDAL - LUXURY COUTURE INVOICE
========================================
Order ID: ${order.orderId}
Date: ${order.date}
Customer: ${order.shipping.name}
Email: ${order.shipping.email}
Phone: ${order.shipping.phone}
Address: ${order.shipping.address}
----------------------------------------
ITEMS SUMMARY:
${order.items.map(item => `- ${item.name} (${item.size}) x${item.quantity} - $${item.price * item.quantity}.00`).join("\n")}
----------------------------------------
Total Paid: $${order.payment.total.toFixed(2)}
Payment Gateway: ${order.payment.method} (SECURE PAID)
Thank you for celebrating in Royal Style.
========================================
    `;

    const blob = new Blob([invoiceContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${order.orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-ivory pt-36 pb-20 flex items-center justify-center">
          <div className="max-w-md w-full mx-4 bg-white border border-gold/25 rounded p-8 shadow-lg text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold text-burgundy flex items-center justify-center mx-auto mb-4">
              <User size={28} />
            </div>
            <h2 className="font-cormorant text-2xl font-bold uppercase text-burgundy mb-2">Atelier Portal Restrained</h2>
            <p className="text-xs text-black/60 tracking-wider mb-6 font-poppins font-light leading-relaxed">
              Please sign in to view your orders, sizing profiles, and track custom tailoring configurations.
            </p>
            <Link
              href="/login"
              className="w-full inline-block py-3.5 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded shadow transition-all duration-300 active:scale-95 text-center"
            >
              Sign In to Atelier
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const trackingSteps = [
    { name: "Order Placed", desc: "Configuration approved in atelier", status: "complete" },
    { name: "Fabric Selection", desc: "Allocating premium silks & velvets", status: "complete" },
    { name: "Handcrafting & Embroidery", desc: "Karigars working on gold embroidery", status: "active" },
    { name: "Quality Assessment", desc: "Measurement validations & lining fits", status: "pending" },
    { name: "Insured Transit", desc: "Dispatched via luxury carrier", status: "pending" }
  ];

  const patronInitials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "AP";

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory pb-24 min-h-screen">
        
        {/* Banner Section */}
        <section className="relative py-12 bg-black flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10 text-white">
            <span className="text-[10px] text-gold uppercase tracking-[0.4em] font-semibold block mb-1">
              Atelier Portal
            </span>
            <h1 className="font-cormorant text-3xl sm:text-4xl font-bold tracking-widest uppercase text-gold-gradient">
              Your Couture Dashboard
            </h1>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
          </div>
        </section>

        {/* Content Portal */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* Sidebar Controls */}
            <aside className="bg-white border border-gold/15 rounded p-6 shadow-sm space-y-2">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-black/5">
                <div className="w-12 h-12 bg-burgundy rounded-full flex items-center justify-center text-gold font-cormorant text-xl font-bold border border-gold/40 shrink-0">
                  {patronInitials}
                </div>
                <div>
                  <h4 className="font-cormorant text-base font-bold text-burgundy uppercase leading-none mb-1 line-clamp-1">
                    {user?.name}
                  </h4>
                  <span className="text-[9px] text-black/40 font-poppins uppercase tracking-widest font-semibold">
                    {user?.role === "admin" ? "Master Karigar" : "Atelier Patron"}
                  </span>
                </div>
              </div>

              {[
                { key: "profile", label: "My Profile", icon: User },
                { key: "orders", label: "Order History", icon: ShoppingBag },
                { key: "tracking", label: "Couture Tracking", icon: Truck },
                { key: "wishlist", label: "My Wishlist", icon: Heart }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded text-xs uppercase tracking-widest font-semibold transition-all ${
                    activeTab === tab.key
                      ? "bg-burgundy text-white font-bold"
                      : "text-black/60 hover:bg-gold/10 hover:text-black"
                  }`}
                >
                  <tab.icon size={14} /> {tab.label}
                </button>
              ))}

              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded text-xs uppercase tracking-widest font-semibold text-ruby hover:bg-ruby/10 transition-all mt-4 border border-dashed border-ruby/20"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </aside>

            {/* Main Details Panel */}
            <div className="lg:col-span-3">
              
              {/* Tab 1: Profile */}
              {activeTab === "profile" && (
                <div className="bg-white border border-gold/15 rounded p-6 sm:p-10 shadow-sm space-y-8">
                  <div>
                    <h3 className="font-cormorant text-xl font-bold uppercase tracking-wider text-burgundy mb-2 pb-2 border-b border-black/5">
                      Atelier Profile Detail
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-poppins mt-4">
                      <div>
                        <span className="text-black/45 block mb-1">Patron Name</span>
                        <strong className="text-black text-sm">{user?.name}</strong>
                      </div>
                      <div>
                        <span className="text-black/45 block mb-1">Email Coordinates</span>
                        <strong className="text-black text-sm">{user?.email}</strong>
                      </div>
                      <div>
                        <span className="text-black/45 block mb-1">Contact Phone</span>
                        <strong className="text-black text-sm">+91 98765 43210</strong>
                      </div>
                      <div>
                        <span className="text-black/45 block mb-1">Atelier Tier</span>
                        <strong className="text-gold font-bold text-sm tracking-widest uppercase">
                          {user?.role === "admin" ? "Master Atelier Admin" : "Royal Gold Patron"}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {user?.role !== "admin" && (
                    <div>
                      <h3 className="font-cormorant text-xl font-bold uppercase tracking-wider text-burgundy mb-2 pb-2 border-b border-black/5">
                        Bespoke Sizing Profile
                      </h3>
                      <p className="text-[10px] text-black/50 leading-relaxed font-light mb-4">
                        These measurements are applied by default when placing bespoke tailoring custom attire configurations.
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gold/5 p-4 rounded border border-gold/15 text-xs font-poppins">
                        <div>
                          <span className="text-black/45 block mb-0.5">Chest</span>
                          <strong className="text-black">40 inches</strong>
                        </div>
                        <div>
                          <span className="text-black/45 block mb-0.5">Waist</span>
                          <strong className="text-black">34 inches</strong>
                        </div>
                        <div>
                          <span className="text-black/45 block mb-0.5">Neck</span>
                          <strong className="text-black">15 inches</strong>
                        </div>
                        <div>
                          <span className="text-black/45 block mb-0.5">Height Profile</span>
                          <strong className="text-black">5 feet 10 inches</strong>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Orders */}
              {activeTab === "orders" && (
                <div className="bg-white border border-gold/15 rounded p-6 sm:p-10 shadow-sm space-y-6">
                  <h3 className="font-cormorant text-xl font-bold uppercase tracking-wider text-burgundy mb-2 pb-2 border-b border-black/5">
                    Order History
                  </h3>

                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingBag size={32} className="text-black/15 mx-auto mb-3" />
                      <p className="text-xs text-black/50">You haven&apos;t placed any orders with Aura Bridal yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order) => (
                        <div key={order.orderId} className="border border-gold/15 rounded p-5 space-y-4">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-black/5 pb-3">
                            <div>
                              <span className="text-[10px] text-black/40 font-poppins block">Order Date: {order.date}</span>
                              <strong className="text-xs uppercase text-burgundy font-poppins">Order ID: {order.orderId}</strong>
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] bg-gold/10 text-burgundy border border-gold/30 rounded-full px-3 py-1 font-bold uppercase tracking-wider">
                                {order.status}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-3 justify-between">
                                <div className="flex gap-2.5 items-center">
                                  <div className="relative w-8 h-10 rounded overflow-hidden border shrink-0">
                                    <Image
                                      src={item.image}
                                      alt={item.name}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="text-[10px] font-poppins">
                                    <span className="font-semibold text-black block uppercase truncate max-w-[12rem]">{item.name}</span>
                                    <span className="text-black/40 block">Qty: {item.quantity} | Size: {item.size}</span>
                                  </div>
                                </div>
                                <span className="text-[10px] font-semibold text-black">${item.price * item.quantity}.00</span>
                              </div>
                            ))}
                          </div>

                          <div className="border-t border-black/5 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="text-xs font-poppins">
                              <span className="text-black/45">Total Paid: </span>
                              <strong className="text-black">${order.payment.total.toFixed(2)}</strong>
                            </div>
                            <div className="flex gap-3 w-full sm:w-auto">
                              <button
                                onClick={() => handleDownloadInvoice(order)}
                                className="flex-1 sm:flex-none px-4 py-2 border border-gold/50 text-gold hover:bg-gold/5 text-[9px] uppercase tracking-widest font-semibold rounded flex items-center justify-center gap-1 transition-all"
                              >
                                <Download size={12} /> Invoice
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedTrackingOrder(order);
                                  setActiveTab("tracking");
                                }}
                                className="flex-1 sm:flex-none px-4 py-2 bg-burgundy hover:bg-maroon text-white text-[9px] uppercase tracking-widest font-semibold rounded transition-colors"
                              >
                                Track Attire
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Tracking */}
              {activeTab === "tracking" && (
                <div className="bg-white border border-gold/15 rounded p-6 sm:p-10 shadow-sm space-y-6">
                  <h3 className="font-cormorant text-xl font-bold uppercase tracking-wider text-burgundy mb-2 pb-2 border-b border-black/5">
                    Atelier Tracking Status
                  </h3>

                  {selectedTrackingOrder ? (
                    <div className="space-y-8">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-gold/5 p-4 rounded border border-gold/15 text-xs font-poppins">
                        <div>
                          <span className="text-black/50 block">Currently Tracking:</span>
                          <strong className="text-burgundy uppercase text-sm font-bold tracking-wider">{selectedTrackingOrder.orderId}</strong>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="text-black/50 block">Current Atelier Phase:</span>
                          <strong className="text-gold uppercase tracking-wider">{selectedTrackingOrder.status}</strong>
                        </div>
                      </div>

                      {/* Visual Timeline based on status */}
                      <div className="space-y-6 pl-4 relative before:absolute before:top-2 before:left-[11px] before:w-[2px] before:h-[80%] before:bg-black/10">
                        {trackingSteps.map((step, idx) => {
                          // Determine status logic dynamically based on selectedTrackingOrder.status
                          let isStepComplete = false;
                          let isStepActive = false;

                          const statusHierarchy = [
                            "Order Placed",
                            "Fabric Selection",
                            "Handcrafting & Embroidery",
                            "Quality Assessment",
                            "Insured Transit",
                            "Delivered"
                          ];

                          const currentStatusIdx = statusHierarchy.indexOf(selectedTrackingOrder.status);
                          const stepStatusIdx = statusHierarchy.indexOf(step.name);

                          if (stepStatusIdx < currentStatusIdx) {
                            isStepComplete = true;
                          } else if (stepStatusIdx === currentStatusIdx) {
                            isStepActive = true;
                          }

                          return (
                            <div key={idx} className="flex gap-4 items-start relative">
                              {/* Bullet */}
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center border font-poppins text-[10px] font-semibold z-10 shrink-0 ${
                                isStepComplete
                                  ? "bg-emerald text-white border-emerald"
                                  : isStepActive
                                  ? "bg-gold text-black border-gold animate-pulse font-bold"
                                  : "bg-white text-black/30 border-black/15"
                              }`}>
                                {isStepComplete ? <CheckCircle2 size={12} /> : idx + 1}
                              </div>

                              {/* Label content */}
                              <div className="font-poppins">
                                <h4 className={`text-xs font-semibold uppercase tracking-wider ${
                                  isStepComplete
                                    ? "text-black"
                                    : isStepActive
                                    ? "text-burgundy font-bold"
                                    : "text-black/40"
                                }`}>
                                  {step.name}
                                </h4>
                                <p className="text-[10px] text-black/50 tracking-wide mt-0.5">{step.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Other orders tracking option */}
                      {orders.length > 1 && (
                        <div className="pt-6 border-t border-black/5">
                          <label className="text-[10px] text-black/50 uppercase tracking-widest font-bold block mb-2">Track another order</label>
                          <div className="flex gap-2">
                            {orders.map((o) => (
                              <button
                                key={o.orderId}
                                onClick={() => setSelectedTrackingOrder(o)}
                                className={`px-4 py-2 rounded text-[10px] uppercase font-bold tracking-wider border transition-all ${
                                  selectedTrackingOrder.orderId === o.orderId
                                    ? "bg-gold text-black border-gold"
                                    : "border-black/10 hover:border-gold"
                                }`}
                              >
                                {o.orderId}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Truck size={32} className="text-black/15 mx-auto mb-3" />
                      <p className="text-xs text-black/50">You don&apos;t have any active orders under tailoring assembly.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Wishlist */}
              {activeTab === "wishlist" && (
                <div className="bg-white border border-gold/15 rounded p-6 sm:p-10 shadow-sm space-y-6">
                  <h3 className="font-cormorant text-xl font-bold uppercase tracking-wider text-burgundy mb-2 pb-2 border-b border-black/5">
                    My Wishlist
                  </h3>

                  {wishlist.length === 0 ? (
                    <div className="text-center py-12">
                      <Heart size={32} className="text-black/15 mx-auto mb-3" />
                      <p className="text-xs text-black/50">Your luxury wishlist is currently empty.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {wishlist.map((item) => (
                        <div key={item.id} className="border border-gold/15 rounded overflow-hidden flex flex-col justify-between gold-border p-4 bg-ivory/20">
                          <div className="flex gap-3">
                            <div className="relative w-16 h-20 rounded overflow-hidden border shrink-0 bg-black/5">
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
                              <h4 className="font-cormorant text-xs sm:text-sm font-bold uppercase text-burgundy line-clamp-2">
                                {item.name}
                              </h4>
                              <span className="text-xs font-semibold text-black block mt-1">${item.price}.00</span>
                            </div>
                          </div>

                          <div className="border-t border-black/5 pt-3 mt-4 flex items-center justify-between gap-4">
                            <button
                              onClick={() => toggleWishlist(item)}
                              className="text-[9px] uppercase tracking-widest font-bold text-black/40 hover:text-ruby transition-colors"
                            >
                              Remove
                            </button>
                            <button
                              onClick={() => {
                                addToCart(item, "M", 1);
                                toggleWishlist(item); // Remove from wishlist after adding to cart
                              }}
                              className="px-4 py-2 bg-burgundy hover:bg-maroon text-white text-[9px] uppercase tracking-widest font-semibold rounded flex items-center gap-1 transition-colors"
                            >
                              <ShoppingBag size={10} /> Add to Cart
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold" />
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}

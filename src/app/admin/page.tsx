"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  BarChart3, ShoppingBag, Users, Scissors, DollarSign, 
  Settings, Award, RefreshCw, Eye, Check, AlertCircle, LogOut 
} from "lucide-react";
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

export default function AdminPanel() {
  const { user, isAuthenticated, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Stats
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalBespokeOrders, setTotalBespokeOrders] = useState(0);
  const [averageOrderValue, setAverageOrderValue] = useState(0);

  // Load orders
  useEffect(() => {
    // Only load if authorized
    if (!isAuthenticated || user?.role !== "admin") return;

    const storedOrders = localStorage.getItem("aura_bridal_orders");
    if (storedOrders) {
      try {
        const parsedOrders = JSON.parse(storedOrders) as Order[];
        setOrders(parsedOrders);

        // Calc statistics
        const revenue = parsedOrders.reduce((sum, o) => sum + o.payment.total, 0);
        setTotalRevenue(revenue);

        const bespokeCount = parsedOrders.filter(o => 
          o.items.some(item => item.tailoring?.enabled)
        ).length;
        setTotalBespokeOrders(bespokeCount);

        const aov = parsedOrders.length > 0 ? revenue / parsedOrders.length : 0;
        setAverageOrderValue(aov);

        if (parsedOrders.length > 0) {
          setSelectedOrder(parsedOrders[0]);
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Set mock initial orders if empty, to look like a premium real admin panel
      const mockOrders: Order[] = [
        {
          orderId: "AB-874312",
          date: "June 18, 2026",
          items: [
            {
              name: "Royal Maroon Velvet Zardozi Sherwani",
              price: 1899,
              quantity: 1,
              size: "Custom",
              image: "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
              category: "Sherwani",
              tailoring: {
                enabled: true,
                fabric: "Royal Micro-Velvet",
                measurements: { neck: 15, chest: 40, waist: 34, sleeveLength: 25, shoulder: 18, height: "5'10\"" }
              }
            }
          ],
          shipping: {
            name: "Jappanjot Singh",
            email: "jappan@luxurypatron.com",
            phone: "+91 98765 43210",
            address: "Palace Mansion, Chanakyapuri, New Delhi, 110021, India"
          },
          payment: { method: "STRIPE", total: 1993.95 },
          status: "Handcrafting & Embroidery"
        },
        {
          orderId: "AB-543189",
          date: "June 20, 2026",
          items: [
            {
              name: "Classic Jodhpur Velvet Bandhgala Suit",
              price: 1299,
              quantity: 1,
              size: "L",
              image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=800&auto=format&fit=crop&q=80",
              category: "Bandhgala Suits"
            }
          ],
          shipping: {
            name: "Devendra Verma",
            email: "devendra@corporate.com",
            phone: "+91 99999 88888",
            address: "Colaba Boulevard, Cuffe Parade, Mumbai, 400005, India"
          },
          payment: { method: "RAZORPAY", total: 1363.95 },
          status: "Order Placed"
        }
      ];
      localStorage.setItem("aura_bridal_orders", JSON.stringify(mockOrders));
      setOrders(mockOrders);
      setTotalRevenue(3357.90);
      setTotalBespokeOrders(1);
      setAverageOrderValue(1678.95);
      setSelectedOrder(mockOrders[0]);
    }
  }, [isAuthenticated, user]);

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    const updated = orders.map((o) => {
      if (o.orderId === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    setOrders(updated);
    localStorage.setItem("aura_bridal_orders", JSON.stringify(updated));
    
    const matched = updated.find(o => o.orderId === orderId);
    if (matched) setSelectedOrder(matched);
  };

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-ivory pt-36 pb-20 flex items-center justify-center">
          <div className="max-w-md w-full mx-4 bg-white border border-gold/25 rounded p-8 shadow-lg text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />
            <div className="w-16 h-16 rounded-full bg-ruby/10 border border-ruby/30 text-ruby flex items-center justify-center mx-auto mb-4 animate-pulse">
              <AlertCircle size={28} />
            </div>
            <h2 className="font-cormorant text-2xl font-bold uppercase text-burgundy mb-2">Atelier Admin Lock</h2>
            <p className="text-xs text-black/60 tracking-wider mb-6 font-poppins font-light leading-relaxed font-poppins">
              Access is strictly restricted to Master Karigars and design administrators. Please authenticate using admin credentials.
            </p>
            <Link
              href="/login"
              className="w-full inline-block py-3.5 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded shadow transition-all duration-300 active:scale-95 text-center"
            >
              Sign In as Admin
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const statusPhases = [
    "Order Placed",
    "Fabric Selection",
    "Handcrafting & Embroidery",
    "Quality Assessment",
    "Insured Transit",
    "Delivered"
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory pb-24 min-h-screen">
        {/* Banner Section */}
        <section className="relative py-12 bg-black flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10 text-white">
            <span className="text-[10px] text-gold uppercase tracking-[0.4em] font-semibold block mb-1">
              Atelier Management
            </span>
            <h1 className="font-cormorant text-3xl sm:text-4xl font-bold tracking-widest uppercase text-gold-gradient">
              Atelier Admin Console
            </h1>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
          </div>
        </section>

        {/* Console Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          
          {/* Admin Header with Logout option */}
          <div className="flex justify-between items-center bg-white border border-gold/15 p-4 rounded shadow-sm">
            <div className="text-xs font-poppins">
              <span>Log in session: </span>
              <strong className="text-burgundy">{user.name}</strong>
            </div>
            <button
              onClick={() => {
                logout();
                window.location.href = "/";
              }}
              className="px-4 py-2 bg-ruby text-white text-[9px] uppercase tracking-widest font-semibold rounded hover:bg-red-800 transition-colors flex items-center gap-1.5"
            >
              <LogOut size={12} /> Sign Out Admin
            </button>
          </div>

          {/* Analytics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Total Revenue", val: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: "text-emerald" },
              { label: "Total Orders", val: orders.length, icon: ShoppingBag, color: "text-burgundy" },
              { label: "Custom Bespoke Orders", val: totalBespokeOrders, icon: Scissors, color: "text-gold" },
              { label: "Avg Order Value (AOV)", val: `$${averageOrderValue.toFixed(2)}`, icon: BarChart3, color: "text-blue-600" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white border border-gold/15 rounded p-6 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-black/45 uppercase tracking-wider font-semibold font-poppins">{stat.label}</span>
                  <p className="text-xl font-bold text-black font-poppins">{stat.val}</p>
                </div>
                <div className={`w-10 h-10 rounded bg-black/5 flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Orders Management Table */}
            <div className="lg:col-span-2 bg-white border border-gold/15 rounded p-6 shadow-sm">
              <h3 className="font-cormorant text-xl font-bold uppercase tracking-wider text-burgundy mb-6 pb-2 border-b border-black/5">
                Atelier Order Dashboard
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-poppins">
                  <thead>
                    <tr className="border-b border-black/10 text-black/50 uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Order ID</th>
                      <th className="pb-3 font-semibold">Customer</th>
                      <th className="pb-3 font-semibold">Total Paid</th>
                      <th className="pb-3 font-semibold">Status</th>
                      <th className="pb-3 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {orders.map((o) => (
                      <tr key={o.orderId} className={`hover:bg-gold/5 transition-colors ${
                        selectedOrder?.orderId === o.orderId ? "bg-gold/5" : ""
                      }`}>
                        <td className="py-4 font-semibold text-burgundy">{o.orderId}</td>
                        <td className="py-4">{o.shipping.name}</td>
                        <td className="py-4 font-semibold">${o.payment.total.toFixed(2)}</td>
                        <td className="py-4">
                          <span className="text-[9px] font-bold uppercase text-gold bg-gold/10 px-2 py-0.5 rounded">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            onClick={() => setSelectedOrder(o)}
                            className="p-1 text-black/50 hover:text-gold transition-colors inline-flex items-center gap-1 uppercase text-[8px] font-bold tracking-wider"
                          >
                            <Eye size={12} /> Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Order Detailed Inspector Panel */}
            <div className="space-y-6">
              {selectedOrder ? (
                <div className="bg-white border border-gold/25 rounded p-6 shadow-sm space-y-6">
                  <div className="border-b border-black/5 pb-3 flex justify-between items-center">
                    <h3 className="font-cormorant text-md font-bold tracking-wider text-burgundy uppercase">
                      Inspect: {selectedOrder.orderId}
                    </h3>
                    <span className="text-[9px] text-black/40 font-poppins">{selectedOrder.date}</span>
                  </div>

                  {/* Customer shipping details info */}
                  <div className="space-y-2 text-xs font-poppins">
                    <p className="font-semibold text-burgundy uppercase text-[10px] tracking-wider">Patron Coordinates</p>
                    <ul className="space-y-1 font-light text-black/75">
                      <li><strong>Name:</strong> {selectedOrder.shipping.name}</li>
                      <li><strong>Email:</strong> {selectedOrder.shipping.email}</li>
                      <li><strong>Phone:</strong> {selectedOrder.shipping.phone}</li>
                      <li><strong>Delivery:</strong> {selectedOrder.shipping.address}</li>
                    </ul>
                  </div>

                  {/* Items breakdown list */}
                  <div className="space-y-3 pt-3 border-t border-black/5">
                    <p className="font-semibold text-burgundy uppercase text-[10px] tracking-wider">Configured Attires</p>
                    <div className="space-y-2.5">
                      {selectedOrder.items.map((item, idx) => (
                        <div key={idx} className="flex gap-2 items-start justify-between text-xs font-poppins">
                          <div>
                            <span className="font-medium text-black uppercase block">{item.name}</span>
                            <span className="text-[9px] text-black/40 block">Qty: {item.quantity} | Size: {item.size}</span>
                            {item.tailoring?.enabled && (
                              <span className="text-[8px] text-gold uppercase tracking-wider font-bold block mt-0.5">
                                Fabric: {item.tailoring.fabric}
                              </span>
                            )}
                          </div>
                          <span className="font-semibold text-black">${item.price * item.quantity}.00</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Status Changer select dropdown */}
                  <div className="space-y-3 pt-3 border-t border-black/5">
                    <label className="font-semibold text-burgundy uppercase text-[10px] tracking-wider block">
                      Modify Atelier Assembly State
                    </label>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => handleUpdateStatus(selectedOrder.orderId, e.target.value)}
                      className="bg-ivory border border-black/10 rounded px-2.5 py-2 text-xs w-full focus:border-gold outline-none cursor-pointer font-poppins"
                    >
                      {statusPhases.map((phase) => (
                        <option key={phase} value={phase}>
                          {phase}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-gold/15 rounded p-6 shadow-sm text-center py-10">
                  <AlertCircle size={32} className="text-black/15 mx-auto mb-2" />
                  <p className="text-xs text-black/50">Select an order from the list to inspect tailoring properties.</p>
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

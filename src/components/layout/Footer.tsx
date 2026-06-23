"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Scissors, Phone, Mail, MapPin, Send, Check } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-gold/20 relative overflow-hidden">
      {/* Palace BG Pattern Overlay */}
      <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-gold/15 pb-12 mb-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-md text-center lg:text-left">
            <h3 className="font-cormorant text-2xl text-gold-gradient font-bold tracking-widest uppercase mb-2">
              Join the Inner Circle
            </h3>
            <p className="text-xs text-white/60 tracking-wider leading-relaxed">
              Subscribe to receive exclusive access to private collection previews, seasonal trunk shows, and wedding fashion insights.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md flex items-stretch border border-gold/30 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent text-white px-4 py-3 text-xs w-full outline-none placeholder-white/30 font-poppins"
              required
            />
            <button
              type="submit"
              className="bg-gold hover:bg-champagne text-black font-semibold text-xs uppercase tracking-widest px-6 flex items-center gap-2 transition-all duration-300 active:scale-95"
            >
              {subscribed ? (
                <>
                  <Check size={14} /> Joined
                </>
              ) : (
                <>
                  <Send size={12} /> Subscribe
                </>
              )}
            </button>
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div>
            <span className="font-cormorant text-xl tracking-[0.2em] text-gold-gradient font-bold block mb-4">
              AURA BRIDAL
            </span>
            <p className="text-xs text-white/50 leading-relaxed tracking-wider mb-6 font-poppins font-light">
              Crafting timeless royalty for brides and grooms since 2011. Every thread spun at Aura Bridal represents centuries-old Indian heritage synthesized with modern luxury silhouettes.
            </p>
            <div className="space-y-3">
              <Link
                href="/#custom-tailoring"
                className="inline-flex items-center gap-2 text-xs text-gold border border-gold/30 hover:border-gold hover:bg-gold/5 px-4 py-2.5 rounded tracking-widest uppercase font-semibold transition-all duration-300"
              >
                <Scissors size={12} />
                Bespoke Tailoring
              </Link>
            </div>
          </div>

          {/* Couture Collections */}
          <div>
            <h4 className="font-cormorant text-sm uppercase tracking-[0.2em] text-gold font-bold mb-5">
              Collections
            </h4>
            <ul className="space-y-3 font-poppins text-xs font-light text-white/60 tracking-wider">
              <li>
                <Link href="/shop?category=Sherwani" className="hover:text-gold transition-colors duration-300">
                  Groom&apos;s Sherwanis
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Bridal Lehenga" className="hover:text-gold transition-colors duration-300">
                  Bridal Lehengas
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Indo-Western Outfits" className="hover:text-gold transition-colors duration-300">
                  Indo-Western Suits
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Wedding Suits" className="hover:text-gold transition-colors duration-300">
                  Reception Coats &amp; Tuxedos
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Accessories" className="hover:text-gold transition-colors duration-300">
                  Heritage Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Premium Services */}
          <div>
            <h4 className="font-cormorant text-sm uppercase tracking-[0.2em] text-gold font-bold mb-5">
              Couture Services
            </h4>
            <ul className="space-y-3 font-poppins text-xs font-light text-white/60 tracking-wider">
              <li>
                <span className="hover:text-gold cursor-pointer transition-colors duration-300">
                  Bespoke Consultation
                </span>
              </li>
              <li>
                <span className="hover:text-gold cursor-pointer transition-colors duration-300">
                  Virtual Measurement Assist
                </span>
              </li>
              <li>
                <span className="hover:text-gold cursor-pointer transition-colors duration-300">
                  Fabric Swatch Delivery
                </span>
              </li>
              <li>
                <Link href="/dashboard?tab=tracking" className="hover:text-gold transition-colors duration-300">
                  Order Atelier Tracking
                </Link>
              </li>
              <li>
                <span className="hover:text-gold cursor-pointer transition-colors duration-300">
                  Private Showroom Booking
                </span>
              </li>
            </ul>
          </div>

          {/* Flagship Showrooms */}
          <div>
            <h4 className="font-cormorant text-sm uppercase tracking-[0.2em] text-gold font-bold mb-5">
              Flagship Showrooms
            </h4>
            <ul className="space-y-4 font-poppins text-xs font-light text-white/60 tracking-wider">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>New Delhi Atelier:</strong>
                  <br />
                  Chanakyapuri Palace Walk, Block-C, New Delhi, India
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>Mumbai Salon:</strong>
                  <br />
                  Colaba Causeway Boulevard, Taj Mansion, Mumbai, India
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-gold shrink-0 mt-0.5" />
                <span>+91 11 4050 9999</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="text-gold shrink-0 mt-0.5" />
                <span>atelier@aurabridal.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gold/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/40 tracking-wider font-poppins">
            &copy; {new Date().getFullYear()} Aura Bridal Luxury Couture Private Limited. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-[10px] text-white/50 tracking-widest uppercase">
            <span className="hover:text-gold cursor-pointer transition-colors duration-300">Privacy Policy</span>
            <span className="hover:text-gold cursor-pointer transition-colors duration-300">Terms of Couture</span>
            <span className="hover:text-gold cursor-pointer transition-colors duration-300">Artisanal Guild</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

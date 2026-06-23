"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Heart, User, Search, Menu, X, Scissors } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const Navbar: React.FC = () => {
  const { cart, wishlist } = useCart();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Change background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop Collections", path: "/shop" },
    { name: "Custom Tailoring", path: "/#custom-tailoring" },
    { name: "Track Order", path: "/dashboard?tab=tracking" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-burgundy/95 backdrop-blur-md border-b border-gold/20 py-3 shadow-lg"
            : "bg-gradient-to-b from-black/60 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden text-white hover:text-gold transition-colors duration-300"
              aria-label="Open mobile menu"
            >
              <Menu size={24} />
            </button>

            {/* Brand Logo */}
            <Link href="/" className="flex flex-col items-center select-none group">
              <span
                className={`font-cormorant text-2xl sm:text-3xl font-bold tracking-[0.25em] text-gold-gradient transition-all duration-300 group-hover:scale-105`}
              >
                AURA BRIDAL
              </span>
              <span className="text-[7px] sm:text-[9px] font-inter tracking-[0.35em] text-champagne/80 font-medium">
                THE ROYAL WEDDING COUTURE
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative font-poppins text-xs uppercase tracking-widest transition-colors duration-300 hover:text-gold ${
                    pathname === link.path ? "text-gold" : "text-white"
                  }`}
                >
                  {link.name}
                  {pathname === link.path && (
                    <span className="absolute -bottom-1.5 left-0 w-full h-[1px] bg-gold" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Quick Actions (Search, Wishlist, Cart, Dashboard) */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-white hover:text-gold transition-colors duration-300 p-1"
                aria-label="Open Search"
              >
                <Search size={18} />
              </button>

              {/* Wishlist Link */}
              <Link
                href="/dashboard?tab=wishlist"
                className="text-white hover:text-gold transition-colors duration-300 relative p-1"
                aria-label="View Wishlist"
              >
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-black font-semibold text-[8px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Link */}
              <Link
                href="/cart"
                className="text-white hover:text-gold transition-colors duration-300 relative p-1"
                aria-label="View Cart"
              >
                <ShoppingBag size={18} />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-maroon border border-gold text-white font-semibold text-[8px] w-4 h-4 rounded-full flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </Link>

              {/* User Account Link */}
              <Link
                href="/dashboard"
                className="text-white hover:text-gold transition-colors duration-300 p-1"
                aria-label="User Dashboard"
              >
                <User size={18} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Overlay and Menu) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Sliding Menu Panel */}
        <div
          className={`absolute top-0 left-0 w-80 h-full bg-burgundy border-r border-gold/20 p-6 flex flex-col justify-between transition-transform duration-500 ease-out ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-gold/15">
              <span className="font-cormorant text-xl tracking-[0.15em] text-gold-gradient font-bold">
                AURA BRIDAL
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-gold transition-colors duration-300"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mt-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block font-poppins text-sm uppercase tracking-widest py-1 border-b border-transparent transition-all duration-300 hover:text-gold hover:border-gold/30 ${
                    pathname === link.path ? "text-gold font-medium" : "text-white/95"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-gold/15">
            <Link
              href="/#custom-tailoring"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-gold text-black font-semibold text-xs uppercase tracking-widest rounded transition-all duration-300 hover:bg-champagne"
            >
              <Scissors size={14} />
              Bespoke Tailoring
            </Link>
            <p className="text-[10px] text-white/40 text-center mt-4 tracking-wider">
              Where Tradition Meets Timeless Elegance
            </p>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 flex items-center justify-center ${
          isSearchOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
          onClick={() => setIsSearchOpen(false)}
        />

        <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col items-center">
          <button
            onClick={() => setIsSearchOpen(false)}
            className="absolute -top-16 right-4 text-white hover:text-gold transition-colors duration-300"
            aria-label="Close search overlay"
          >
            <X size={32} />
          </button>

          <h2 className="font-cormorant text-2xl sm:text-3xl text-gold-gradient font-bold tracking-widest mb-6 text-center">
            SEARCH THE COUTURE COLLECTION
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsSearchOpen(false);
              // Navigate to shop with search parameter
              window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
            }}
            className="w-full flex items-center border-b-2 border-gold/60 py-2"
          >
            <input
              type="text"
              placeholder="Search for Sherwanis, Lehengas, Tuxedos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-white font-cormorant text-xl sm:text-2xl placeholder-white/30 border-none outline-none focus:ring-0 py-1"
              autoFocus={isSearchOpen}
            />
            <button
              type="submit"
              className="text-white hover:text-gold transition-colors duration-300 p-2"
            >
              <Search size={24} />
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <span className="text-[10px] text-white/50 tracking-wider font-semibold uppercase mr-2 mt-1">Suggested:</span>
            {["Sherwani", "Bridal Lehenga", "Tuxedo", "Mojaris", "Bandhgala"].map((term) => (
              <button
                key={term}
                onClick={() => {
                  setSearchQuery(term);
                  window.location.href = `/shop?search=${encodeURIComponent(term)}`;
                  setIsSearchOpen(false);
                }}
                className="text-[10px] text-champagne/80 border border-gold/30 hover:border-gold hover:text-gold rounded px-3 py-1 uppercase tracking-wider transition-colors duration-300"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;

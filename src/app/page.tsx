"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Scissors, ArrowRight, Star, ShoppingBag, Heart, Sparkles, 
  ChevronLeft, ChevronRight, X, ShieldCheck, Ruler, Award 
} from "lucide-react";
import { useCart, Product, TailoringMeasurements, TailoringCustomization } from "@/context/CartContext";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Quick View State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewSize, setQuickViewSize] = useState("M");
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [isQuickViewTailoring, setIsQuickViewTailoring] = useState(false);
  const [quickViewFabric, setQuickViewFabric] = useState("");
  const [quickViewMeasurements, setQuickViewMeasurements] = useState<TailoringMeasurements>({
    neck: 15, chest: 40, waist: 34, sleeveLength: 25, shoulder: 18, height: "5'10\"", notes: ""
  });

  // Slider State for New Arrivals
  const [arrivalIndex, setArrivalIndex] = useState(0);
  const newArrivals = PRODUCTS.slice(0, 5);

  // Custom Tailoring Wizard State
  const [tailorStep, setTailorStep] = useState(1);
  const [tailorType, setTailorType] = useState("Sherwani");
  const [tailorFabric, setTailorFabric] = useState("Royal Micro-Velvet");
  const [tailorMeasurements, setTailorMeasurements] = useState<TailoringMeasurements>({
    neck: 15, chest: 40, waist: 34, sleeveLength: 25, shoulder: 18, height: "5'10\"", notes: ""
  });
  const [tailorSuccess, setTailorSuccess] = useState(false);

  // Canvas Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      alpha: number;
      fadeSpeed: number;
    }> = [];

    const createParticle = () => {
      return {
        x: Math.random() * width,
        y: height + Math.random() * 50,
        size: Math.random() * 2.5 + 0.5,
        speedY: -(Math.random() * 1.2 + 0.3),
        speedX: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.7 + 0.3,
        fadeSpeed: Math.random() * 0.005 + 0.002,
      };
    };

    // Populate initial particles
    for (let i = 0; i < 60; i++) {
      const p = createParticle();
      p.y = Math.random() * height; // Distribute across screen initially
      particles.push(p);
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & Update
      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.alpha -= p.fadeSpeed;

        if (p.alpha <= 0 || p.y < 0) {
          particles[idx] = createParticle();
        }

        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Set default fabric when a product is opened in quick view
  useEffect(() => {
    if (selectedProduct) {
      setQuickViewFabric(selectedProduct.fabrics[0] || "");
      setQuickViewSize(selectedProduct.sizes[0] || "M");
      setQuickViewQty(1);
      setIsQuickViewTailoring(false);
    }
  }, [selectedProduct]);

  // Handle Quick View Add to Cart
  const handleQuickViewAdd = () => {
    if (!selectedProduct) return;
    const tailoring: TailoringCustomization = {
      enabled: isQuickViewTailoring,
      fabric: quickViewFabric,
      measurements: quickViewMeasurements,
    };
    addToCart(selectedProduct, quickViewSize, quickViewQty, tailoring);
    setSelectedProduct(null);
  };

  // Add Tailored Outfit to Cart
  const handleTailorSubmit = () => {
    // Find a match or create a virtual product
    const matchingProduct = PRODUCTS.find(
      (p) => p.category.toLowerCase() === tailorType.toLowerCase()
    ) || PRODUCTS[0];

    const virtualProduct: Product = {
      ...matchingProduct,
      id: `bespoke-${tailorType.toLowerCase()}-${Date.now()}`,
      name: `Bespoke Tailored ${tailorType}`,
      price: tailorType.toLowerCase().includes("lehenga") ? 2299 : 1499, // Tailoring premium price
      image: matchingProduct.image,
    };

    const tailoring: TailoringCustomization = {
      enabled: true,
      fabric: tailorFabric,
      measurements: tailorMeasurements,
    };

    addToCart(virtualProduct, "Custom", 1, tailoring);
    setTailorSuccess(true);
    setTimeout(() => {
      setTailorSuccess(false);
      setTailorStep(1);
    }, 4000);
  };

  const handleNextArrival = () => {
    setArrivalIndex((prev) => (prev + 1) % newArrivals.length);
  };

  const handlePrevArrival = () => {
    setArrivalIndex((prev) => (prev - 1 + newArrivals.length) % newArrivals.length);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-ivory">
        {/* HERO SECTION */}
        <section className="relative h-screen bg-black flex items-center justify-center overflow-hidden">
          {/* Parallax Background Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 z-10 opacity-70 pointer-events-none" />

          {/* Luxury Backdrop Image & Video */}
          <div className="absolute inset-0 w-full h-full z-0 opacity-40">
            <Image
              src="https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=1920&auto=format&fit=crop&q=80"
              alt="Luxury Groom & Bride Attire"
              fill
              priority
              className="object-cover object-center scale-105 select-none"
            />
            <video
              src="/hero-video.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover object-center scale-105 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
            {/* Elegant Silk Shade overlay */}
            <div className="absolute inset-0 silk-overlay" />
          </div>

          {/* Hero Content */}
          <div className="relative z-20 max-w-5xl mx-auto px-4 text-center text-white flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mb-3"
            >
              <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold sm:text-sm flex items-center justify-center gap-2">
                <Sparkles size={16} className="text-gold animate-pulse" />
                Where Tradition Meets Timeless Elegance
                <Sparkles size={16} className="text-gold animate-pulse" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-bold tracking-widest leading-tight text-gold-gradient uppercase mb-6"
            >
              Celebrate Your Wedding <br className="hidden sm:inline" /> in Royal Style
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="max-w-2xl text-xs sm:text-sm md:text-base font-light tracking-wide text-champagne/80 font-poppins leading-relaxed mb-10"
            >
              Exclusive Sherwanis, Kurta Pajamas, Jodhpur Suits &amp; Bridal Couture crafted for your special day. Designed with heritage craftsmanship and hand-woven details.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link
                href="/shop"
                className="px-8 py-4 bg-gold hover:bg-champagne text-black text-xs uppercase tracking-widest font-semibold rounded shadow-lg transition-all duration-300 transform active:scale-95 text-center"
              >
                Shop Collection
              </Link>
              <Link
                href="#custom-tailoring"
                className="px-8 py-4 border border-gold text-gold hover:bg-gold/10 text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300 text-center"
              >
                Book Atelier Consultation
              </Link>
            </motion.div>
          </div>

          {/* Floating Royal Arch Decoration motif at bottom */}
          <div className="absolute bottom-0 left-0 w-full z-20 flex justify-center pointer-events-none opacity-20">
            <div className="w-40 h-20 border-t-2 border-r-2 border-l-2 border-gold rounded-t-full" />
          </div>
        </section>

        {/* FEATURED CATEGORIES */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs text-gold uppercase tracking-[0.3em] font-semibold block mb-2">Heritage Design</span>
            <h2 className="font-cormorant text-3xl sm:text-5xl font-semibold tracking-wider text-burgundy uppercase">
              Curated Royal Collections
            </h2>
            <div className="w-24 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Sherwani Collection",
                image: "/sherwani-collection.jpg",
                desc: "Regal silhouettes embroidered with tilla and zardozi thread.",
                path: "/shop?category=Sherwani"
              },
              {
                title: "Bridal Lehenga Couture",
                image: "/lehenga-collection.jpg",
                desc: "Crimson silks and tissue fabrics hand-woven by local artisans.",
                path: "/shop?category=Bridal Lehenga"
              },
              {
                title: "Indo-Western Suits",
                image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&auto=format&fit=crop&q=80",
                desc: "Contemporary cuts matching modern wedding sensibilities.",
                path: "/shop?category=Indo-Western Outfits"
              },
              {
                title: "Kurta Pajama Sets",
                image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
                desc: "Jacquards and cotton-silks ideal for Haldi & Festive setups.",
                path: "/shop?category=Kurta Pajama"
              },
              {
                title: "Wedding & Reception Suits",
                image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80",
                desc: "Merino wool tuxedos and structured bandhgalas.",
                path: "/shop?category=Wedding Suits"
              },
              {
                title: "Heritage Accessories",
                image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80",
                desc: "Kundan necklaces, silk pagris, and zardozi juttis.",
                path: "/shop?category=Accessories"
              }
            ].map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative h-96 overflow-hidden rounded shadow-md gold-border bg-black"
              >
                <div className="absolute inset-0 w-full h-full opacity-75 transition-transform duration-700 ease-out group-hover:scale-110">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                {/* Card Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="font-cormorant text-2xl text-white font-semibold tracking-wide uppercase mb-2 group-hover:text-gold transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-champagne/80 tracking-wider font-light leading-relaxed mb-4 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    {cat.desc}
                  </p>
                  <Link
                    href={cat.path}
                    className="inline-flex items-center gap-2 text-xs text-gold uppercase tracking-widest font-semibold w-fit pb-1 border-b border-gold/30 hover:border-gold transition-all duration-300"
                  >
                    Explore Collection <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* NEW ARRIVALS & QUICK VIEW */}
        <section className="py-24 bg-maroon text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-palace-pattern opacity-5" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-4">
              <div>
                <span className="text-xs text-gold uppercase tracking-[0.3em] font-semibold block mb-2">Fresh off the loom</span>
                <h2 className="font-cormorant text-3xl sm:text-5xl font-semibold tracking-wider text-gold-gradient uppercase">
                  New Arrivals
                </h2>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePrevArrival}
                  className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-300 active:scale-95"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNextArrival}
                  className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-300 active:scale-95"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Slider Product Card (GSAP & Framer animate integration) */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={arrivalIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-black/35 backdrop-blur-md rounded border border-gold/15 p-6 sm:p-10 lg:p-16"
                >
                  {/* Left Column: Image with Magnifier/Glow effects */}
                  <div className="relative h-[30rem] w-full rounded overflow-hidden shadow-lg border border-gold/20">
                    <Image
                      src={newArrivals[arrivalIndex].image}
                      alt={newArrivals[arrivalIndex].name}
                      fill
                      className="object-cover object-center"
                    />
                    {newArrivals[arrivalIndex].tag && (
                      <span className="absolute top-4 left-4 bg-gold text-black text-[9px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded shadow">
                        {newArrivals[arrivalIndex].tag}
                      </span>
                    )}
                  </div>

                  {/* Right Column: Details */}
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-1 text-gold mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" className="text-gold" />
                      ))}
                      <span className="text-[10px] text-white/50 tracking-wider ml-2">
                        ({newArrivals[arrivalIndex].reviewCount} reviews)
                      </span>
                    </div>

                    <h3 className="font-cormorant text-2xl sm:text-4xl font-bold tracking-widest uppercase mb-4 text-gold-gradient">
                      {newArrivals[arrivalIndex].name}
                    </h3>

                    <p className="text-lg text-white font-medium mb-6">
                      ${newArrivals[arrivalIndex].price}.00 USD
                    </p>

                    <p className="text-xs text-white/70 tracking-wide font-light leading-relaxed font-poppins mb-8">
                      {newArrivals[arrivalIndex].description}
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">Custom Fabric:</span>
                        <div className="flex gap-2">
                          {newArrivals[arrivalIndex].fabrics.slice(0, 2).map((fab) => (
                            <span key={fab} className="text-[10px] bg-white/10 text-white rounded px-2.5 py-1 border border-white/10 uppercase tracking-wide">
                              {fab}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">Available Sizes:</span>
                        <div className="flex gap-1.5">
                          {newArrivals[arrivalIndex].sizes.map((size) => (
                            <span key={size} className="text-[10px] font-semibold text-white/80 border border-white/15 w-6 h-6 rounded flex items-center justify-center">
                              {size}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => setSelectedProduct(newArrivals[arrivalIndex])}
                        className="px-8 py-3.5 bg-gold text-black hover:bg-champagne text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300 text-center active:scale-95 flex-1 sm:flex-initial"
                      >
                        Atelier Quick View
                      </button>
                      <button
                        onClick={() => {
                          const isWish = isInWishlist(newArrivals[arrivalIndex].id);
                          toggleWishlist(newArrivals[arrivalIndex]);
                        }}
                        className={`px-8 py-3.5 border flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300 text-center flex-1 sm:flex-initial ${
                          isInWishlist(newArrivals[arrivalIndex].id)
                            ? "border-gold text-gold bg-gold/10"
                            : "border-white/30 text-white hover:bg-white/5"
                        }`}
                      >
                        <Heart size={14} fill={isInWishlist(newArrivals[arrivalIndex].id) ? "currentColor" : "none"} />
                        Wishlist
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* PARALLAX COLLECTIONS */}
        <section className="relative py-28 bg-black overflow-hidden">
          {/* Subtle parallax texture or grids can render */}
          <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Groom's Pride */}
              <div className="relative h-[32rem] group overflow-hidden rounded gold-border">
                <Image
                  src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1000&auto=format&fit=crop&q=80"
                  alt="Groom Collection"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <span className="text-[10px] text-gold uppercase tracking-[0.35em] font-semibold mb-2">The Groom Collection</span>
                  <h3 className="font-cormorant text-3xl text-white font-bold tracking-widest uppercase mb-4">
                    Stately Bandhgalas &amp; Sherwanis
                  </h3>
                  <Link
                    href="/shop?category=Sherwani"
                    className="px-6 py-3 bg-white text-black hover:bg-gold hover:text-black text-[10px] font-semibold uppercase tracking-widest w-fit rounded transition-all duration-300"
                  >
                    View Royal Attire
                  </Link>
                </div>
              </div>

              {/* Bride's Pride */}
              <div className="relative h-[32rem] group overflow-hidden rounded gold-border">
                <Image
                  src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1000&auto=format&fit=crop&q=80"
                  alt="Bride Collection"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <span className="text-[10px] text-gold uppercase tracking-[0.35em] font-semibold mb-2">The Bridal Collection</span>
                  <h3 className="font-cormorant text-3xl text-white font-bold tracking-widest uppercase mb-4">
                    Heritage Lehengas &amp; Silk Dupattas
                  </h3>
                  <Link
                    href="/shop?category=Bridal Lehenga"
                    className="px-6 py-3 bg-white text-black hover:bg-gold hover:text-black text-[10px] font-semibold uppercase tracking-widest w-fit rounded transition-all duration-300"
                  >
                    View Bridal Couture
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CUSTOM TAILORING INTERACTIVE WIZARD */}
        <section id="custom-tailoring" className="py-24 bg-ivory text-black scroll-mt-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-gold uppercase tracking-[0.3em] font-semibold block mb-2">Bespoke Atelier</span>
              <h2 className="font-cormorant text-3xl sm:text-5xl font-semibold tracking-wider text-burgundy uppercase">
                Custom Tailoring Experience
              </h2>
              <p className="text-xs text-black/60 tracking-wider font-poppins mt-2">
                Order custom designs tailored to your exact measurements, built from finest royal fabrics.
              </p>
              <div className="w-24 h-[1px] bg-gold mx-auto mt-4" />
            </div>

            <div className="bg-white rounded border border-gold/25 gold-glow p-8 md:p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />

              {/* Progress Timeline bar */}
              <div className="flex justify-between items-center mb-10 relative">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gold/30 -translate-y-1/2 z-0" />
                <div
                  className="absolute top-1/2 left-0 h-[1.5px] bg-gold -translate-y-1/2 z-0 transition-all duration-500"
                  style={{ width: `${((tailorStep - 1) / 3) * 100}%` }}
                />

                {[
                  { step: 1, label: "Attire Type", icon: Scissors },
                  { step: 2, label: "Select Fabric", icon: Ruler },
                  { step: 3, label: "Measurements", icon: Award },
                  { step: 4, label: "Final Review", icon: ShieldCheck }
                ].map((s) => (
                  <button
                    key={s.step}
                    disabled={s.step > tailorStep && !tailorSuccess}
                    onClick={() => setTailorStep(s.step)}
                    className="relative z-10 flex flex-col items-center gap-1 group"
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center border font-poppins text-xs font-semibold transition-all duration-500 ${
                        tailorStep >= s.step
                          ? "bg-gold text-black border-gold scale-105"
                          : "bg-white text-black/40 border-black/15"
                      }`}
                    >
                      <s.icon size={14} />
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest font-semibold hidden sm:inline transition-colors duration-300 ${
                      tailorStep >= s.step ? "text-burgundy" : "text-black/40"
                    }`}>
                      {s.label}
                    </span>
                  </button>
                ))}
              </div>

              {tailorSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald/10 border border-emerald text-emerald flex items-center justify-center mb-4">
                    <ShieldCheck size={36} />
                  </div>
                  <h3 className="font-cormorant text-2xl sm:text-3xl text-burgundy font-bold tracking-widest uppercase mb-2">
                    Couture Request Received
                  </h3>
                  <p className="text-xs text-black/60 tracking-wider font-poppins max-w-md mx-auto leading-relaxed">
                    Your bespoke tailoring configuration has been successfully saved and added to your Cart. Our master tailor (Karigar) will contact you for a virtual validation consultation.
                  </p>
                </motion.div>
              ) : (
                <div className="min-h-[16rem]">
                  {/* Step 1 Content: Outfit Type */}
                  {tailorStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                      {["Sherwani", "Bridal Lehenga", "Indo-Western"].map((type) => (
                        <div
                          key={type}
                          onClick={() => setTailorType(type)}
                          className={`cursor-pointer rounded border p-6 flex flex-col items-center justify-center transition-all duration-300 ${
                            tailorType === type
                              ? "border-gold bg-gold/5 scale-105"
                              : "border-black/10 hover:border-gold/50"
                          }`}
                        >
                          <Scissors size={24} className="text-gold mb-3" />
                          <h4 className="font-cormorant text-lg font-bold tracking-wider uppercase mb-1">
                            {type}
                          </h4>
                          <p className="text-[10px] text-black/45 tracking-wide text-center">
                            Hand-embroidered luxury fit.
                          </p>
                        </div>
                      ))}
                      <div className="col-span-1 sm:col-span-3 flex justify-end mt-8">
                        <button
                          onClick={() => setTailorStep(2)}
                          className="px-6 py-3 bg-burgundy text-white hover:bg-maroon text-xs uppercase tracking-widest font-semibold rounded flex items-center gap-2 transition-all duration-300"
                        >
                          Continue to Fabrics <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2 Content: Fabrics */}
                  {tailorStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                      {[
                        { name: "Royal Micro-Velvet", type: "Thick & Luxurious" },
                        { name: "Banarasi Raw Silk", type: "Handloom Brocade" },
                        { name: "Pure Silk Jamawar", type: "Soft Metallic Luster" }
                      ].map((fab) => (
                        <div
                          key={fab.name}
                          onClick={() => setTailorFabric(fab.name)}
                          className={`cursor-pointer rounded border p-6 flex flex-col items-center justify-center transition-all duration-300 ${
                            tailorFabric === fab.name
                              ? "border-gold bg-gold/5 scale-105"
                              : "border-black/10 hover:border-gold/50"
                          }`}
                        >
                          <div className="w-10 h-10 rounded bg-black/5 flex items-center justify-center font-cormorant text-gold font-bold mb-3">
                            S
                          </div>
                          <h4 className="font-cormorant text-md font-bold tracking-wider uppercase mb-1">
                            {fab.name}
                          </h4>
                          <p className="text-[10px] text-black/45 tracking-wide text-center">
                            {fab.type}
                          </p>
                        </div>
                      ))}
                      <div className="col-span-1 sm:col-span-3 flex justify-between mt-8">
                        <button
                          onClick={() => setTailorStep(1)}
                          className="px-6 py-3 border border-black/20 text-black/60 hover:text-black text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => setTailorStep(3)}
                          className="px-6 py-3 bg-burgundy text-white hover:bg-maroon text-xs uppercase tracking-widest font-semibold rounded flex items-center gap-2 transition-all duration-300"
                        >
                          Continue to Measurements <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3 Content: Measurements */}
                  {tailorStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                          { key: "chest", label: "Chest (inches)" },
                          { key: "waist", label: "Waist (inches)" },
                          { key: "neck", label: "Neck (inches)" },
                          { key: "sleeveLength", label: "Sleeve Length (inches)" },
                          { key: "shoulder", label: "Shoulder (inches)" }
                        ].map((field) => (
                          <div key={field.key} className="flex flex-col">
                            <label className="text-[10px] text-black/50 uppercase tracking-widest font-bold mb-2">
                              {field.label}
                            </label>
                            <input
                              type="number"
                              value={(tailorMeasurements as any)[field.key] || ""}
                              onChange={(e) =>
                                setTailorMeasurements({
                                  ...tailorMeasurements,
                                  [field.key]: parseFloat(e.target.value) || 0
                                })
                              }
                              className="border border-black/10 rounded px-3 py-2 text-xs focus:border-gold outline-none font-poppins"
                            />
                          </div>
                        ))}
                        <div className="flex flex-col">
                          <label className="text-[10px] text-black/50 uppercase tracking-widest font-bold mb-2">
                            Height (e.g. 5&apos;11&quot;)
                          </label>
                          <input
                            type="text"
                            value={tailorMeasurements.height || ""}
                            onChange={(e) =>
                              setTailorMeasurements({
                                ...tailorMeasurements,
                                height: e.target.value
                              })
                            }
                            placeholder="5ft 11in"
                            className="border border-black/10 rounded px-3 py-2 text-xs focus:border-gold outline-none font-poppins"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col mt-4">
                        <label className="text-[10px] text-black/50 uppercase tracking-widest font-bold mb-2">
                          Special Atelier embroidery or detail requests
                        </label>
                        <textarea
                          rows={2}
                          value={tailorMeasurements.notes || ""}
                          onChange={(e) =>
                            setTailorMeasurements({
                              ...tailorMeasurements,
                              notes: e.target.value
                            })
                          }
                          className="border border-black/10 rounded px-3 py-2 text-xs focus:border-gold outline-none font-poppins resize-none"
                          placeholder="Example: Keep sleeves slightly loose, matching stole width should be 18 inches."
                        />
                      </div>

                      <div className="flex justify-between mt-8">
                        <button
                          onClick={() => setTailorStep(2)}
                          className="px-6 py-3 border border-black/20 text-black/60 hover:text-black text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => setTailorStep(4)}
                          className="px-6 py-3 bg-burgundy text-white hover:bg-maroon text-xs uppercase tracking-widest font-semibold rounded flex items-center gap-2 transition-all duration-300"
                        >
                          Review Bespoke Request <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4 Content: Final Review */}
                  {tailorStep === 4 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="border border-gold/25 rounded p-6 bg-gold/5 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-cormorant text-md font-bold tracking-wider text-burgundy uppercase mb-3">
                            Configuration Summary
                          </h4>
                          <ul className="space-y-2 font-poppins text-xs">
                            <li>
                              <strong className="text-black/50">Attire Type:</strong> {tailorType}
                            </li>
                            <li>
                              <strong className="text-black/50">Fabric:</strong> {tailorFabric}
                            </li>
                            <li>
                              <strong className="text-black/50">Estimated Atelier time:</strong> 4-6 weeks
                            </li>
                            <li>
                              <strong className="text-black/50">Estimated Base Price:</strong> {tailorType.toLowerCase().includes("lehenga") ? "$2,299" : "$1,499"}
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-cormorant text-md font-bold tracking-wider text-burgundy uppercase mb-3">
                            Measurements Profile
                          </h4>
                          <ul className="space-y-1.5 font-poppins text-xs grid grid-cols-2 gap-1.5">
                            <li><strong className="text-black/50">Chest:</strong> {tailorMeasurements.chest} in</li>
                            <li><strong className="text-black/50">Waist:</strong> {tailorMeasurements.waist} in</li>
                            <li><strong className="text-black/50">Neck:</strong> {tailorMeasurements.neck} in</li>
                            <li><strong className="text-black/50">Sleeve:</strong> {tailorMeasurements.sleeveLength} in</li>
                            <li><strong className="text-black/50">Shoulder:</strong> {tailorMeasurements.shoulder} in</li>
                            <li><strong className="text-black/50">Height:</strong> {tailorMeasurements.height}</li>
                          </ul>
                          {tailorMeasurements.notes && (
                            <p className="text-[10px] text-black/50 italic mt-3">
                              &ldquo;{tailorMeasurements.notes}&rdquo;
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between mt-8">
                        <button
                          onClick={() => setTailorStep(3)}
                          className="px-6 py-3 border border-black/20 text-black/60 hover:text-black text-xs uppercase tracking-widest font-semibold rounded transition-all duration-300"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleTailorSubmit}
                          className="px-8 py-3.5 bg-gold text-black hover:bg-champagne text-xs uppercase tracking-widest font-bold rounded shadow transition-all duration-300 active:scale-95 flex items-center gap-2"
                        >
                          <ShoppingBag size={14} /> Add Tailored Attire to Cart
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-burgundy text-white relative">
          <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs text-gold uppercase tracking-[0.3em] font-semibold block mb-2">Testimonials</span>
              <h2 className="font-cormorant text-3xl sm:text-5xl font-semibold tracking-wider text-gold-gradient uppercase">
                Reviews from Royal Celebrations
              </h2>
              <div className="w-24 h-[1px] bg-gold mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "Aura Bridal turned my wedding day into an absolute royal affair. The Custom Zardozi Sherwani fitted like a second skin, and the fabric depth is unmatched.",
                  author: "Ranveer Singh",
                  role: "Groom (December 2025)",
                  rating: 5
                },
                {
                  quote: "The bridal lehenga was a masterclass in hand-loomed gold work. I had virtual consultation calls with the master tailor who customized the flare exactly how I wanted.",
                  author: "Aditi Rao",
                  role: "Bride (January 2026)",
                  rating: 5
                },
                {
                  quote: "From order placement to invoice download and delivery tracking, the luxury service was seamless. The velvet fabric weight and finish represents true Indian craft.",
                  author: "Vikram Malhotra",
                  role: "Groom (March 2026)",
                  rating: 5
                }
              ].map((t, idx) => (
                <div key={idx} className="bg-black/30 border border-gold/15 p-8 rounded flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 text-gold mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-xs text-champagne/85 leading-relaxed tracking-wider font-light italic font-poppins mb-6">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div>
                    <h4 className="font-cormorant text-md font-bold tracking-wider uppercase text-gold">
                      {t.author}
                    </h4>
                    <span className="text-[10px] text-white/50 uppercase tracking-widest">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INSTAGRAM GALLERY MASONRY */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs text-gold uppercase tracking-[0.3em] font-semibold block mb-2">#AuraAtelier</span>
            <h2 className="font-cormorant text-3xl sm:text-5xl font-semibold tracking-wider text-burgundy uppercase">
              Instagram Atelier Gallery
            </h2>
            <div className="w-24 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1583830461628-d5a2d04a6015?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?w=800&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&auto=format&fit=crop&q=80"
            ].map((img, idx) => (
              <div key={idx} className="group relative h-64 md:h-80 overflow-hidden rounded gold-border bg-black">
                <Image
                  src={img}
                  alt={`Wedding shoot ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-[10px] text-gold border border-gold/40 rounded px-4 py-2 uppercase tracking-widest font-semibold font-poppins">
                    View Post
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* QUICK VIEW MODAL COMPONENT */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedProduct(null)}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-4xl bg-white text-black rounded shadow-2xl border border-gold/30 flex flex-col md:flex-row overflow-hidden max-h-[90vh] md:max-h-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-black/50 hover:text-black z-20 transition-colors"
              >
                <X size={24} />
              </button>

              {/* Image Side */}
              <div className="relative w-full md:w-1/2 h-72 md:h-[32rem]">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* Info Side */}
              <div className="w-full md:w-1/2 p-6 md:p-10 overflow-y-auto max-h-[60vh] md:max-h-[32rem] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-gold uppercase tracking-[0.25em] font-bold block mb-1">
                    {selectedProduct.category}
                  </span>
                  <h3 className="font-cormorant text-xl sm:text-2xl font-bold tracking-wider uppercase mb-2 text-burgundy">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm font-semibold text-black mb-4">
                    ${selectedProduct.price}.00 USD
                  </p>

                  <p className="text-xs text-black/70 tracking-wide font-light leading-relaxed font-poppins mb-6">
                    {selectedProduct.description}
                  </p>

                  {/* Standard sizing vs Custom Tailoring options */}
                  <div className="space-y-4 mb-6">
                    <div className="flex gap-4 border-b border-black/10 pb-2">
                      <button
                        onClick={() => setIsQuickViewTailoring(false)}
                        className={`text-[10px] uppercase tracking-widest font-bold pb-1 transition-all ${
                          !isQuickViewTailoring
                            ? "border-b border-gold text-burgundy"
                            : "text-black/40 hover:text-black"
                        }`}
                      >
                        Standard Size
                      </button>
                      <button
                        onClick={() => setIsQuickViewTailoring(true)}
                        className={`text-[10px] uppercase tracking-widest font-bold pb-1 transition-all flex items-center gap-1 ${
                          isQuickViewTailoring
                            ? "border-b border-gold text-burgundy"
                            : "text-black/40 hover:text-black"
                        }`}
                      >
                        <Scissors size={10} /> Custom Tailoring
                      </button>
                    </div>

                    {!isQuickViewTailoring ? (
                      <div>
                        <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold block mb-2">
                          Select Size
                        </label>
                        <div className="flex gap-1.5">
                          {selectedProduct.sizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => setQuickViewSize(size)}
                              className={`w-8 h-8 rounded text-[10px] font-bold border transition-all ${
                                quickViewSize === size
                                  ? "bg-burgundy text-white border-burgundy scale-105"
                                  : "border-black/10 hover:border-gold"
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4 bg-gold/5 p-4 rounded border border-gold/15">
                        <div className="flex flex-col">
                          <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5">
                            Tailor Fabric Choice
                          </label>
                          <select
                            value={quickViewFabric}
                            onChange={(e) => setQuickViewFabric(e.target.value)}
                            className="bg-white border border-black/15 text-xs rounded px-2.5 py-1.5 outline-none font-poppins focus:border-gold"
                          >
                            {selectedProduct.fabrics.map((f) => (
                              <option key={f} value={f}>
                                {f}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { key: "chest", label: "Chest (in)" },
                            { key: "waist", label: "Waist (in)" }
                          ].map((f) => (
                            <div key={f.key} className="flex flex-col">
                              <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1">
                                {f.label}
                              </label>
                              <input
                                type="number"
                                value={(quickViewMeasurements as any)[f.key] || ""}
                                onChange={(e) =>
                                  setQuickViewMeasurements({
                                    ...quickViewMeasurements,
                                    [f.key]: parseFloat(e.target.value) || 0
                                  })
                                }
                                className="border border-black/15 bg-white text-xs rounded px-2 py-1 outline-none focus:border-gold"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <span className="text-[9px] text-black/50 uppercase tracking-widest font-bold">
                        Quantity
                      </span>
                      <div className="flex items-center border border-black/10 rounded">
                        <button
                          onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                          className="px-2.5 py-1 text-sm font-semibold hover:bg-black/5"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-semibold">{quickViewQty}</span>
                        <button
                          onClick={() => setQuickViewQty((q) => q + 1)}
                          className="px-2.5 py-1 text-sm font-semibold hover:bg-black/5"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-black/10">
                  <button
                    onClick={handleQuickViewAdd}
                    className="flex-1 py-3.5 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded transition-all duration-300 active:scale-95 text-center"
                  >
                    Add to Couture Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}

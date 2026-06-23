"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  Heart, Star, ShoppingBag, Scissors, Ruler, Truck, ShieldCheck, 
  RotateCcw, Sparkles, ArrowLeft, MessageSquare, Plus, Minus
} from "lucide-react";
import { useCart, Product, TailoringCustomization, TailoringMeasurements } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const productId = params?.id as string;
  const product = PRODUCTS.find((p) => p.id === productId);

  // States
  const [activeImage, setActiveImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isTailoringEnabled, setIsTailoringEnabled] = useState(false);
  const [selectedFabric, setSelectedFabric] = useState("");
  const [measurements, setMeasurements] = useState<TailoringMeasurements>({
    neck: 15, chest: 40, waist: 34, sleeveLength: 25, shoulder: 18, height: "5'10\"", notes: ""
  });
  
  // Tabs: details, sizeGuide, shipping
  const [activeTab, setActiveTab] = useState("details");
  
  // 360 Viewer State
  const [is360Mode, setIs360Mode] = useState(false);
  const [rotationFrame, setRotationFrame] = useState(0);

  // Initialize product-specific defaults
  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setSelectedFabric(product.fabrics[0] || "");
      setSelectedSize(product.sizes[0] || "M");
      setQuantity(1);
      setIsTailoringEnabled(false);
    }
  }, [product]);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-ivory flex flex-col items-center justify-center pt-24 text-center">
          <h2 className="font-cormorant text-3xl font-bold uppercase text-burgundy mb-4">
            Attire Not Found
          </h2>
          <p className="text-xs text-black/50 mb-6">
            The requested designer attire could not be located in our atelier catalog.
          </p>
          <Link
            href="/shop"
            className="px-6 py-3 bg-burgundy text-white hover:bg-maroon text-xs uppercase tracking-widest font-semibold rounded transition-colors"
          >
            Return to Shop
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    const tailoring: TailoringCustomization = {
      enabled: isTailoringEnabled,
      fabric: selectedFabric,
      measurements: measurements,
    };
    addToCart(product, isTailoringEnabled ? "Custom" : selectedSize, quantity, tailoring);
    
    // Quick redirect to cart for conversion flow
    router.push("/cart");
  };

  // Get related products (same category, excluding current product)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  // Handle 360 Drag rotation simulation
  const handle360Rotation = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRotationFrame(parseInt(e.target.value));
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory pb-24">
        {/* Navigation Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-black/50 hover:text-gold transition-colors"
          >
            <ArrowLeft size={12} /> Back to collections
          </Link>
        </div>

        {/* Product Details Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column: Visual Showcase */}
            <div className="space-y-6">
              {/* Main Image View or 360 View */}
              <div className="relative h-[32rem] sm:h-[40rem] w-full rounded overflow-hidden bg-black/5 border border-gold/20 shadow-sm">
                {!is360Mode ? (
                  <>
                    <Image
                      src={activeImage || product.image}
                      alt={product.name}
                      fill
                      priority
                      className="object-cover object-center transition-all duration-300"
                    />
                    {product.tag && (
                      <span className="absolute top-4 left-4 bg-maroon border border-gold/30 text-white text-[8px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded">
                        {product.tag}
                      </span>
                    )}
                  </>
                ) : (
                  // Mock 360 Viewer using frame rotation shift
                  <div className="absolute inset-0 bg-black flex flex-col justify-between items-center p-6 text-white">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-bold">
                      Drag Slider to Rotate 360°
                    </span>
                    
                    {/* Simulated rotation angles by rotating the image div subtly or shifting filters */}
                    <div 
                      className="relative w-full h-[28rem] transition-all duration-300"
                      style={{ 
                        transform: `rotateY(${rotationFrame * 18}deg)`, 
                        perspective: "1000px" 
                      }}
                    >
                      <Image
                        src={product.images[rotationFrame % product.images.length] || product.image}
                        alt="360 view"
                        fill
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="w-full max-w-xs flex flex-col items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="20"
                        value={rotationFrame}
                        onChange={handle360Rotation}
                        className="w-full accent-gold cursor-ew-resize"
                      />
                      <button
                        onClick={() => setIs360Mode(false)}
                        className="text-[9px] uppercase tracking-widest text-white/50 hover:text-white mt-1 border border-white/10 rounded px-3 py-1"
                      >
                        Exit 360 Mode
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {!is360Mode && (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-24 h-24 rounded overflow-hidden border shrink-0 bg-black/5 transition-all ${
                        activeImage === img ? "border-gold scale-105" : "border-black/10 hover:border-gold/50"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} angle ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                  
                  {/* Toggle 360 thumbnail */}
                  <button
                    onClick={() => setIs360Mode(true)}
                    className="w-24 h-24 rounded border border-dashed border-gold/40 hover:border-gold bg-gold/5 flex flex-col items-center justify-center shrink-0 transition-colors text-burgundy"
                  >
                    <RotateCcw size={20} className="mb-1" />
                    <span className="text-[8px] uppercase tracking-wider font-semibold">360° View</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Order Configuration */}
            <div className="bg-white border border-gold/20 rounded p-6 sm:p-10 shadow-sm">
              <span className="text-[10px] text-gold uppercase tracking-[0.25em] font-bold block mb-1">
                {product.category}
              </span>
              <h1 className="font-cormorant text-2xl sm:text-3xl font-bold tracking-wider uppercase mb-2 text-burgundy leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-1.5 text-gold mb-4 border-b border-black/5 pb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[10px] text-black/50 font-semibold uppercase tracking-wider ml-1.5">
                  ({product.reviewCount} Reviews)
                </span>
              </div>

              {/* Price */}
              <p className="text-xl font-semibold text-black font-poppins mb-6">
                ${product.price}.00 USD
              </p>

              {/* Tab Selector */}
              <div className="flex gap-4 border-b border-black/10 pb-2 mb-6">
                {[
                  { key: "details", label: "Details" },
                  { key: "customizing", label: "Custom Tailoring" },
                  { key: "care", label: "Atelier Shipping" }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setActiveTab(tab.key);
                      if (tab.key === "customizing") {
                        setIsTailoringEnabled(true);
                      } else if (tab.key === "details") {
                        setIsTailoringEnabled(false);
                      }
                    }}
                    className={`text-[10px] uppercase tracking-widest font-bold pb-1 transition-all ${
                      activeTab === tab.key
                        ? "border-b border-gold text-burgundy"
                        : "text-black/40 hover:text-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="min-h-[12rem] mb-6">
                {activeTab === "details" && (
                  <div className="space-y-4 font-poppins text-xs text-black/70 leading-relaxed font-light">
                    <p>{product.description}</p>
                    <ul className="space-y-2 list-disc pl-4 mt-2">
                      {product.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "customizing" && (
                  <div className="space-y-6">
                    <p className="text-xs text-black/60 leading-relaxed font-light">
                      Configure your master craftsmanship. Select your custom fabric preference and fill in measurements.
                    </p>
                    
                    <div className="space-y-4 bg-gold/5 border border-gold/15 p-4 rounded">
                      <div className="flex flex-col">
                        <label className="text-[9px] text-black/60 uppercase tracking-widest font-bold mb-1.5">
                          Atelier Fabric Selection
                        </label>
                        <select
                          value={selectedFabric}
                          onChange={(e) => setSelectedFabric(e.target.value)}
                          className="bg-white border border-black/10 rounded px-2.5 py-1.5 text-xs focus:border-gold outline-none"
                        >
                          {product.fabrics.map((f) => (
                            <option key={f} value={f}>
                              {f}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {[
                          { key: "chest", label: "Chest (in)" },
                          { key: "waist", label: "Waist (in)" },
                          { key: "neck", label: "Neck (in)" },
                          { key: "sleeveLength", label: "Sleeve (in)" },
                          { key: "shoulder", label: "Shoulder (in)" }
                        ].map((m) => (
                          <div key={m.key} className="flex flex-col">
                            <label className="text-[9px] text-black/60 uppercase tracking-widest font-bold mb-1">
                              {m.label}
                            </label>
                            <input
                              type="number"
                              value={(measurements as any)[m.key] || ""}
                              onChange={(e) =>
                                setMeasurements({
                                  ...measurements,
                                  [m.key]: parseFloat(e.target.value) || 0
                                })
                              }
                              className="bg-white border border-black/10 rounded px-2 py-1 text-xs outline-none focus:border-gold"
                            />
                          </div>
                        ))}
                        <div className="flex flex-col">
                          <label className="text-[9px] text-black/60 uppercase tracking-widest font-bold mb-1">
                            Height Profile
                          </label>
                          <input
                            type="text"
                            value={measurements.height || ""}
                            onChange={(e) =>
                              setMeasurements({
                                ...measurements,
                                height: e.target.value
                              })
                            }
                            placeholder="5ft 10in"
                            className="bg-white border border-black/10 rounded px-2 py-1 text-xs outline-none focus:border-gold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "care" && (
                  <div className="space-y-4 text-xs font-poppins text-black/70 font-light">
                    <div className="flex items-start gap-3">
                      <Truck size={16} className="text-gold shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-black font-medium">Bespoke Atelier Crafting</strong>
                        <p className="mt-0.5">As each wedding attire is customized, order processing and crafting require 4 to 6 weeks.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck size={16} className="text-gold shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-black font-medium">Secure Worldwide Shipping</strong>
                        <p className="mt-0.5">Complimentary insured luxury shipping across India, UK, USA, and GCC countries.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Standard Sizes Panel (Only visible if Custom Tailoring is disabled) */}
              {!isTailoringEnabled && (
                <div className="mb-6 border-t border-black/5 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold">
                      Standard Size
                    </label>
                    <button className="text-[9px] text-gold uppercase tracking-widest font-bold flex items-center gap-1">
                      <Ruler size={10} /> Size Chart
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-9 h-9 rounded text-[10px] font-bold border transition-all ${
                          selectedSize === size
                            ? "bg-burgundy text-white border-burgundy scale-105"
                            : "border-black/10 hover:border-gold"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Add to Cart Actions */}
              <div className="border-t border-black/5 pt-6 flex flex-col sm:flex-row items-center gap-4 mt-6">
                <div className="flex items-center border border-black/10 rounded shrink-0">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-sm font-semibold hover:bg-black/5 transition-colors"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="px-4 text-xs font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-sm font-semibold hover:bg-black/5 transition-colors"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded shadow transition-all duration-300 active:scale-95 text-center flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} /> Add to Couture Cart
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-12 h-12 rounded border flex items-center justify-center transition-colors shrink-0 ${
                    isInWishlist(product.id)
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-black/10 text-black/50 hover:border-gold hover:text-black"
                  }`}
                  aria-label="Add to Wishlist"
                >
                  <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 border-t border-gold/15 pt-16">
            <h2 className="font-cormorant text-2xl sm:text-3xl font-bold tracking-wider text-burgundy uppercase mb-10 text-center">
              Complete the Royal Look
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <div key={p.id} className="bg-white rounded border border-gold/20 shadow-sm overflow-hidden flex flex-col justify-between gold-border">
                  <div className="relative h-72 w-full">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-[8px] text-gold uppercase tracking-widest font-bold block mb-1">
                        {p.category}
                      </span>
                      <h3 className="font-cormorant text-sm font-bold tracking-wide uppercase text-burgundy truncate">
                        {p.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between border-t border-black/5 pt-3 mt-3">
                      <span className="text-xs font-semibold text-black">${p.price}.00</span>
                      <Link
                        href={`/product/${p.id}`}
                        className="text-[8px] text-burgundy hover:text-gold uppercase tracking-widest font-bold flex items-center gap-0.5"
                      >
                        View Attire <ArrowLeft size={10} className="rotate-180" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

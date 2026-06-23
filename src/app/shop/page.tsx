"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Filter, Heart, Star, Grid, List, ChevronDown, X, ShoppingBag, Scissors, ArrowRight
} from "lucide-react";
import { useCart, Product, TailoringCustomization, TailoringMeasurements } from "@/context/CartContext";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

function ShopContent() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const searchParams = useSearchParams();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Quick View State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewSize, setQuickViewSize] = useState("M");
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [isQuickViewTailoring, setIsQuickViewTailoring] = useState(false);
  const [quickViewFabric, setQuickViewFabric] = useState("");
  const [quickViewMeasurements, setQuickViewMeasurements] = useState<TailoringMeasurements>({
    neck: 15, chest: 40, waist: 34, sleeveLength: 25, shoulder: 18, height: "5'10\"", notes: ""
  });

  // Extract query parameters from URL
  useEffect(() => {
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    if (search) setSearchQuery(search);
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  // Set default fabric when a product is opened in quick view
  useEffect(() => {
    if (selectedProduct) {
      setQuickViewFabric(selectedProduct.fabrics[0] || "");
      setQuickViewSize(selectedProduct.sizes[0] || "M");
      setQuickViewQty(1);
      setIsQuickViewTailoring(false);
    }
  }, [selectedProduct]);

  // Filter items logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesPrice = product.price <= maxPrice;
    const matchesSize =
      selectedSizes.length === 0 ||
      product.sizes.some((size) => selectedSizes.includes(size));

    return matchesSearch && matchesCategory && matchesPrice && matchesSize;
  });

  // Sort items logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0; // Default Featured (natural database order)
  });

  const toggleSizeFilter = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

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

  const sizesOptions = ["S", "M", "L", "XL", "XXL"];

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory">
        {/* Banner Section */}
        <section className="relative py-16 bg-black flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10 text-white">
            <span className="text-[10px] text-gold uppercase tracking-[0.4em] font-semibold block mb-2">
              Browse the Atelier
            </span>
            <h1 className="font-cormorant text-4xl sm:text-5xl font-bold tracking-widest uppercase text-gold-gradient">
              Atelier Collections
            </h1>
            <div className="w-16 h-[1px] bg-gold mx-auto mt-3" />
          </div>
        </section>

        {/* Catalog Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Desktop Filters Panel */}
            <aside className="hidden lg:block w-64 shrink-0 bg-white border border-gold/20 rounded p-6 shadow-sm sticky top-28">
              <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-6">
                <span className="font-cormorant text-lg font-bold tracking-wider text-burgundy uppercase flex items-center gap-2">
                  <Filter size={16} /> Filters
                </span>
                <button 
                  onClick={() => {
                    setSelectedCategory("All");
                    setMaxPrice(3000);
                    setSelectedSizes([]);
                    setSearchQuery("");
                  }}
                  className="text-[10px] uppercase text-black/50 hover:text-gold tracking-widest font-semibold"
                >
                  Clear All
                </button>
              </div>

              {/* Search input inside filters */}
              <div className="mb-6">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/60 mb-2">Search Catalog</h4>
                <input
                  type="text"
                  placeholder="Type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-ivory/50 border border-black/10 rounded px-3 py-2 text-xs outline-none focus:border-gold"
                />
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/60 mb-3">Categories</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className={`block text-xs text-left tracking-wide w-full py-1 hover:text-gold transition-colors ${
                      selectedCategory === "All" ? "text-gold font-semibold" : "text-black/70"
                    }`}
                  >
                    All Collections
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`block text-xs text-left tracking-wide w-full py-1 hover:text-gold transition-colors ${
                        selectedCategory === cat ? "text-gold font-semibold" : "text-black/70"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/60 mb-3">
                  Max Price: ${maxPrice}
                </h4>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-burgundy cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-black/40 font-semibold mt-1">
                  <span>$100</span>
                  <span>$3,000</span>
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/60 mb-3">Sizes</h4>
                <div className="flex flex-wrap gap-2">
                  {sizesOptions.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSizeFilter(size)}
                      className={`w-8 h-8 rounded text-[10px] font-bold border transition-all ${
                        selectedSizes.includes(size)
                          ? "bg-burgundy text-white border-burgundy"
                          : "border-black/10 hover:border-gold"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Catalog Grid Area */}
            <div className="flex-1 w-full">
              {/* Toolbar */}
              <div className="bg-white border border-gold/20 rounded p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                <p className="text-xs text-black/60 font-poppins">
                  Showing <strong className="text-black">{sortedProducts.length}</strong> items of the Couture catalog
                </p>

                <div className="flex items-center gap-3">
                  {/* Mobile filter trigger */}
                  <button
                    onClick={() => setIsFilterDrawerOpen(true)}
                    className="lg:hidden flex items-center gap-2 border border-black/10 hover:border-gold rounded px-4 py-2 text-xs uppercase tracking-widest font-semibold transition-all"
                  >
                    <Filter size={14} /> Filter
                  </button>

                  {/* Sort Select */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase text-black/50 tracking-widest font-bold">Sort By</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-ivory border border-black/10 rounded text-xs px-2.5 py-1.5 outline-none font-poppins focus:border-gold cursor-pointer"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              {sortedProducts.length === 0 ? (
                <div className="text-center py-20 bg-white border border-gold/15 rounded">
                  <ShoppingBag size={48} className="text-black/20 mx-auto mb-4" />
                  <h3 className="font-cormorant text-2xl font-bold uppercase text-burgundy mb-2">No Products Found</h3>
                  <p className="text-xs text-black/50 max-w-sm mx-auto">
                    We couldn&apos;t find any items matching your selected filters. Try broadening your criteria.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                  {sortedProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="group bg-white rounded border border-gold/20 shadow-sm overflow-hidden flex flex-col justify-between gold-border"
                    >
                      {/* Image container */}
                      <div className="relative h-80 w-full bg-black/5 overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Wishlist toggle badge */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border shadow-sm transition-all duration-300 ${
                            isInWishlist(product.id)
                              ? "bg-gold text-black border-gold scale-105"
                              : "bg-white text-black/50 border-black/10 hover:text-black hover:border-gold"
                          }`}
                          aria-label="Add to Wishlist"
                        >
                          <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                        </button>

                        {/* Tag */}
                        {product.tag && (
                          <span className="absolute top-4 left-4 bg-maroon border border-gold/30 text-white text-[8px] uppercase tracking-widest font-semibold px-2 py-1 rounded">
                            {product.tag}
                          </span>
                        )}

                        {/* Quick View Button on Hover */}
                        <div className="absolute bottom-4 left-0 w-full flex justify-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => setSelectedProduct(product)}
                            className="w-full bg-white/95 hover:bg-gold text-black font-semibold text-[10px] uppercase tracking-widest py-3 rounded shadow transition-all duration-300 flex items-center justify-center gap-1.5"
                          >
                            <Scissors size={12} /> Quick View
                          </button>
                        </div>
                      </div>

                      {/* Product details */}
                      <div className="p-5 flex flex-col flex-1 justify-between">
                        <div>
                          <span className="text-[9px] text-gold uppercase tracking-widest font-bold block mb-1">
                            {product.category}
                          </span>
                          <Link href={`/product/${product.id}`} className="block">
                            <h3 className="font-cormorant text-md font-bold tracking-wide uppercase text-burgundy hover:text-gold transition-colors duration-300 line-clamp-1">
                              {product.name}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-1 text-gold mt-1.5 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                              />
                            ))}
                            <span className="text-[9px] text-black/40 font-semibold ml-1">
                              ({product.reviewCount})
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-black/5 mt-4">
                          <span className="text-sm font-semibold text-black font-poppins">
                            ${product.price}.00
                          </span>
                          <Link
                            href={`/product/${product.id}`}
                            className="text-[9px] text-burgundy hover:text-gold uppercase tracking-widest font-bold flex items-center gap-1 transition-colors"
                          >
                            View Attire <ArrowRight size={10} />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </section>
      </main>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsFilterDrawerOpen(false)}
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute top-0 left-0 w-80 h-full bg-white p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-6">
                  <span className="font-cormorant text-lg font-bold tracking-wider text-burgundy uppercase flex items-center gap-2">
                    <Filter size={16} /> Filters
                  </span>
                  <button
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="text-black/50 hover:text-black"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Category Filters */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/50 mb-3">Categories</h4>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-2">
                    <button
                      onClick={() => {
                        setSelectedCategory("All");
                        setIsFilterDrawerOpen(false);
                      }}
                      className={`block text-xs text-left w-full py-1.5 border-b border-black/5 ${
                        selectedCategory === "All" ? "text-gold font-bold" : "text-black/75"
                      }`}
                    >
                      All Collections
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setIsFilterDrawerOpen(false);
                        }}
                        className={`block text-xs text-left w-full py-1.5 border-b border-black/5 ${
                          selectedCategory === cat ? "text-gold font-bold" : "text-black/75"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Price Slider */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/50 mb-3">
                    Max Price: ${maxPrice}
                  </h4>
                  <input
                    type="range"
                    min="100"
                    max="3000"
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full accent-burgundy cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-black/40 font-semibold mt-1">
                    <span>$100</span>
                    <span>$3,000</span>
                  </div>
                </div>

                {/* Mobile Size filter */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-black/50 mb-3">Sizes</h4>
                  <div className="flex flex-wrap gap-2">
                    {sizesOptions.map((size) => (
                      <button
                        key={size}
                        onClick={() => toggleSizeFilter(size)}
                        className={`w-8 h-8 rounded text-[10px] font-bold border transition-all ${
                          selectedSizes.includes(size)
                            ? "bg-burgundy text-white border-burgundy"
                            : "border-black/10 hover:border-gold"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setMaxPrice(3000);
                    setSelectedSizes([]);
                    setSearchQuery("");
                    setIsFilterDrawerOpen(false);
                  }}
                  className="w-full py-3 border border-black/25 text-black font-semibold text-xs uppercase tracking-widest rounded text-center hover:bg-black/5 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold" />
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}

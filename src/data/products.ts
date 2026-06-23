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

export const PRODUCTS: Product[] = [
  {
    id: "royal-maroon-sherwani",
    name: "Royal Maroon Velvet Zardozi Sherwani",
    price: 1899,
    rating: 4.9,
    reviewCount: 42,
    category: "Sherwani",
    image: "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80"
    ],
    description: "An epitome of royal craftsmanship, this Sherwani is tailored in premium deep velvet, adorned with hand-woven zardozi embroidery in traditional gold thread. Features a structured bandhgala collar and custom gold-enameled buttons.",
    details: [
      "Fabric: Royal Micro-Velvet",
      "Embroidery: Hand-crafted gold zardozi & dabka",
      "Set includes: Sherwani, Churidar Pajama, Coordinating Stole",
      "Dry clean only"
    ],
    fabrics: ["Royal Micro-Velvet", "Banarasi Raw Silk", "Premium Brocade"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tag: "Groom's Signature"
  },
  {
    id: "crimson-zardozi-lehenga",
    name: "Crimson Heritage Zardozi Bridal Lehenga",
    price: 2499,
    rating: 5.0,
    reviewCount: 56,
    category: "Bridal Lehenga",
    image: "/lehenga-collection.jpg",
    images: [
      "/lehenga-collection.jpg",
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Designed for the ultimate royal bride, this heritage crimson silk lehenga features intricate gold tilla and zardozi work detailing the architectural motifs of historic Rajasthan palaces. Paired with a matching choli and double net dupatta.",
    details: [
      "Fabric: Heritage Raw Silk & Premium Net",
      "Embroidery: Antique Gold Zardozi, Tilla & Pearls",
      "Set includes: Lehenga, Blouse, 2 Dupattas",
      "Customizable border widths and patterns"
    ],
    fabrics: ["Heritage Raw Silk", "Banarasi Katan Silk", "Pure Velvet"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    tag: "Bridal Bestseller"
  },
  {
    id: "ivory-gold-sherwani",
    name: "Ivory & Champagne Banarasi Brocade Sherwani",
    price: 1599,
    rating: 4.8,
    reviewCount: 31,
    category: "Sherwani",
    image: "/sherwani-collection.jpg",
    images: [
      "/sherwani-collection.jpg",
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80"
    ],
    description: "A contemporary classic, this ivory sherwani is hand-loomed in pure Banarasi silk brocade, presenting a subtle metallic sheen. Ideal for daytime ceremonies and grand receptions.",
    details: [
      "Fabric: Banarasi Brocade & Silk Dupion Lining",
      "Embroidery: Tone-on-tone resham and cutdana highlights",
      "Set includes: Sherwani coat, Silk Pajama, Inner kurta",
      "Dry clean only"
    ],
    fabrics: ["Banarasi Brocade", "Raw Silk", "Premium Linen Silk"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tag: "Groom's Choice"
  },
  {
    id: "emerald-asymmetrical-indowestern",
    name: "Emerald Green Asymmetrical Indo-Western",
    price: 999,
    rating: 4.7,
    reviewCount: 28,
    category: "Indo-Western Outfits",
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Perfect for sangeet or engagement ceremonies, this ensemble redefines wedding couture with an asymmetrical layered wrap hem, drape detailing, and delicate metallic embroidery on one shoulder.",
    details: [
      "Fabric: Premium Italian Crepe & Raw Silk",
      "Embroidery: Delicate metallic thread and bugle beads",
      "Set includes: Indo-Western Jacket & Slim-fit trousers",
      "Dry clean only"
    ],
    fabrics: ["Italian Crepe", "Banarasi Raw Silk", "Premium Velvet"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tag: "Trending Now"
  },
  {
    id: "champagne-kurta-pajama",
    name: "Champagne Jacquard Silk Kurta Pajama",
    price: 499,
    rating: 4.6,
    reviewCount: 19,
    category: "Kurta Pajama",
    image: "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&auto=format&fit=crop&q=80"
    ],
    description: "An elegant solution for haldi, festive family gatherings, or supporting groomsmen. Made of premium silk jacquard with a subtle self-pattern, structured collar, and side slit slits.",
    details: [
      "Fabric: Pure Silk Jacquard",
      "Set includes: Kurta and Pajama pants",
      "Comfortable breathable inner lining",
      "Machine washable on delicate cycle"
    ],
    fabrics: ["Silk Jacquard", "Khadi Silk", "Premium Linen"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tag: "Festive Essential"
  },
  {
    id: "royal-bandhgala-suit",
    name: "Classic Jodhpur Velvet Bandhgala Suit",
    price: 1299,
    rating: 4.9,
    reviewCount: 35,
    category: "Bandhgala Suits",
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Exude stately grace at your wedding reception. This classic Jodhpur-style Bandhgala suit is structured from double-weave velvet, showcasing a crisp band collar, hand-finished piping, and customized metal brass buttons.",
    details: [
      "Fabric: Heavyweight Double-Weave Velvet",
      "Styling: Crisp bandhgala collar, chest pocket, twin vents",
      "Set includes: Jodhpur jacket and slim trousers",
      "Dry clean only"
    ],
    fabrics: ["Heavyweight Velvet", "Italian Wool Blend", "Pure Raw Silk"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tag: "Reception Special"
  },
  {
    id: "classic-wedding-tuxedo",
    name: "Royal Midnight Blue Tuxedo Suit",
    price: 1199,
    rating: 4.8,
    reviewCount: 22,
    category: "Wedding Suits",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"
    ],
    description: "A tailored wedding suit featuring a modern slim fit silhouette, peak lapels in premium black silk satin, and standard trousers with coordinating satin side stripe. Designed for reception galas.",
    details: [
      "Fabric: Super 120s Italian Merino Wool & Silk Satin",
      "Set includes: Tuxedo Jacket, Waistcoat, and Trousers",
      "Features: One-button closure, peak lapels",
      "Dry clean only"
    ],
    fabrics: ["Italian Merino Wool", "Premium Velvet", "Silk Jacquard"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tag: "Classic Elegance"
  },
  {
    id: "ivory-champagne-lehenga",
    name: "Ivory & Champagne Gold Silk Lehenga",
    price: 2199,
    rating: 4.9,
    reviewCount: 47,
    category: "Reception Wear",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80"
    ],
    description: "A stunning choice for the modern reception. Designed in champagne gold and ivory raw silk, featuring cascading floral panels, hand embroidered with shimmering sequins, cutdana, and delicate pearls.",
    details: [
      "Fabric: Premium Raw Silk & Organdy Net",
      "Embroidery: Shimmering sequins, micro-pearls, cutdana",
      "Set includes: Lehenga, Blouse, Single heavy Dupatta",
      "Dry clean only"
    ],
    fabrics: ["Premium Raw Silk", "Organza", "French Tulle"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    tag: "Modern Bride"
  },
  {
    id: "royal-kundan-necklace",
    name: "Royal Kundan & Emerald Groom's Necklace",
    price: 349,
    rating: 4.7,
    reviewCount: 15,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80"
    ],
    description: "A multi-layered royal neckpiece featuring hand-set kundan glass stones, linked with gold-polished beads and culminating in rich emerald green droplets. Adds an authentic royal finish to any Groom's Sherwani.",
    details: [
      "Material: Brass alloy base, 24k Gold polished",
      "Stones: Hand-cut Kundan stones & faux Emerald beads",
      "Adjustable chord closure fits all neck sizes"
    ],
    fabrics: ["Metal Polish: 24k Gold", "Stones: Royal Kundan & Emeralds"],
    sizes: ["One Size"],
    inStock: true,
    tag: "Heritage Craft"
  },
  {
    id: "gold-embroidered-mojaris",
    name: "Embellished Velvet Wedding Mojaris",
    price: 199,
    rating: 4.6,
    reviewCount: 23,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1726053303844-338275c94294?w=800&auto=format&fit=crop&q=80", // Ornate white and gold traditional shoes
    images: [
      "https://images.unsplash.com/photo-1726053303844-338275c94294?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Complete your wedding attire with traditional Punjabi juttis / Mojaris. Handcrafted in dark velvet with gold resham embroidery and padded insoles for maximum comfort during long wedding rituals.",
    details: [
      "Upper: Embroidered Micro-Velvet",
      "Sole: Genuine leather with double cushioning",
      "Handcrafted by local artisans"
    ],
    fabrics: ["Micro-Velvet & Leather"],
    sizes: ["7", "8", "9", "10", "11"],
    inStock: true,
    tag: "Essential Finish"
  }
];

export const CATEGORIES = [
  "Sherwani",
  "Kurta Pajama",
  "Coat Pant",
  "Indo-Western Outfits",
  "Bandhgala Suits",
  "Wedding Suits",
  "Bridal Lehenga",
  "Reception Wear",
  "Accessories"
];

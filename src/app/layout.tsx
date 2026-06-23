import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Poppins, Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { Chatbot } from "@/components/ui/Chatbot";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aura Bridal | Luxury Indian Wedding Attire & Bridal Couture",
  description: "Explore Aura Bridal - Where Tradition Meets Timeless Elegance. Exclusive Sherwanis, Kurta Pajamas, Indo-Western suits, Bridal Lehengas, and Bespoke Custom Tailoring Services.",
  keywords: "Sherwani, Bridal Lehenga, Kurta Pajama, Indo Western, Indian Wedding Attire, Bespoke Tailoring, Luxury Wedding Fashion",
  openGraph: {
    title: "Aura Bridal | Luxury Indian Wedding Attire",
    description: "Explore exclusive Sherwanis, Bridal Lehengas, Indo-Western suits, and custom tailoring services crafted for your special day.",
    type: "website",
    locale: "en_IN",
    siteName: "Aura Bridal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-black font-sans selection:bg-gold selection:text-black overflow-x-hidden">
        <AuthProvider>
          <CartProvider>
            {children}
            <Chatbot />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

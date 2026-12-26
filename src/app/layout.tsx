import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ÉLIXIR — The Art of Scent",
  description:
    "More than a fragrance. An identity. Explore our architectural collection of extraits de parfum crafted in Grasse.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-[#050505] text-[#f4f1ea] selection:bg-[#c9a96e]/30 selection:text-[#f4f1ea]">
        <div className="grain-overlay" aria-hidden="true" />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

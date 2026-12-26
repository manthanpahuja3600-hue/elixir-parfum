"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Our Story", href: "#story" },
  { label: "Discover", href: "#notes" },
];

export default function Navbar() {
  const { totalItems, openBag } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#f4f1ea]/10 bg-[#050505]/78 backdrop-blur-xl py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 text-[#f4f1ea] transition-opacity hover:opacity-80"
          >
            <span className="h-2 w-2 rotate-45 border border-[#c9a96e]" />
            <span className="font-serif-display text-2xl tracking-[0.26em] font-light">
              ÉLIXIR
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.24em] text-[#f4f1ea]/72 transition-colors hover:text-[#c9a96e]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openBag}
              className="group relative flex items-center gap-2 rounded-full border border-[#f4f1ea]/16 bg-[#f4f1ea]/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#f4f1ea] backdrop-blur-md transition-all hover:border-[#c9a96e]/60"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#c9a96e] transition-transform group-hover:scale-105" />
              <span className="hidden sm:inline">Bag</span>
              <span className="ml-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c9a96e] px-1 text-[9px] font-semibold text-[#050505]">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/16 text-[#f4f1ea] md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-[#050505]/96 backdrop-blur-2xl p-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif-display text-2xl tracking-[0.26em]">ÉLIXIR</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f1ea]/20"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-16 flex flex-col gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif-display text-4xl font-light tracking-wide text-[#f4f1ea]/90 transition-colors hover:text-[#c9a96e]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="mt-auto text-[11px] uppercase tracking-[0.26em] text-[#f4f1ea]/40">
              Paris · Grasse · The Art of Scent
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

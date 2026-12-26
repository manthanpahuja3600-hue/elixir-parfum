"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#f4f1ea]/10 bg-[#050505] pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 border border-[#c9a96e]" />
              <span className="font-serif-display text-2xl font-light tracking-[0.28em]">
                ÉLIXIR
              </span>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#f4f1ea]/55">
              Receive private invitations to numbered harvests, atelier releases,
              and olfactory essays from Grasse.
            </p>
            {subscribed ? (
              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-[#c9a96e]">
                Welcome to the Maison.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-5 flex max-w-sm items-center border-b border-[#f4f1ea]/22 pb-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent text-xs text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-[#c9a96e] hover:text-[#e2c896]"
                >
                  Join
                  <ArrowRight className="h-3 w-3" />
                </button>
              </form>
            )}
          </div>

          {/* Columns */}
          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#c9a96e]">
              Collection
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#f4f1ea]/60">
              <li><a href="#collection" className="hover:text-[#f4f1ea]">NOIR</a></li>
              <li><a href="#collection" className="hover:text-[#f4f1ea]">ÉCLAT</a></li>
              <li><a href="#collection" className="hover:text-[#f4f1ea]">OUD ROYALE</a></li>
              <li><a href="#collection" className="hover:text-[#f4f1ea]">VELVET</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#c9a96e]">
              Client Care
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#f4f1ea]/60">
              <li><a href="#story" className="hover:text-[#f4f1ea]">Customer Support</a></li>
              <li><a href="#collection" className="hover:text-[#f4f1ea]">Shipping & Returns</a></li>
              <li><a href="#notes" className="hover:text-[#f4f1ea]">Discovery Service</a></li>
              <li><a href="#home" className="hover:text-[#f4f1ea]">Boutique Locator</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#c9a96e]">
              Social
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#f4f1ea]/60">
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#f4f1ea]">Instagram</a></li>
              <li><a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#f4f1ea]">Pinterest</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#f4f1ea]">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#f4f1ea]/8 pt-8 text-[10px] uppercase tracking-[0.22em] text-[#f4f1ea]/40 sm:flex-row">
          <p>© {new Date().getFullYear()} ÉLIXIR Parfums Paris. All rights reserved.</p>
          <p>Paris · Grasse · Tokyo · New York</p>
        </div>
      </div>
    </footer>
  );
}

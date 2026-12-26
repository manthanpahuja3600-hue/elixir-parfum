"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Move3D } from "lucide-react";
import PerfumeScene from "@/components/three/PerfumeScene";
import { FRAGRANCES } from "@/data/fragrances";

export default function HeroSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeFragrance = FRAGRANCES[selectedIdx];

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050505] pt-24 pb-10"
    >
      {/* Atmospheric smoke & champagne radial glows */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(201,169,110,0.14) 0%, rgba(122,68,18,0.06) 28%, rgba(5,5,5,0) 68%)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[130px]"
        style={{ background: activeFragrance.liquidColor }}
        aria-hidden="true"
      />

      {/* Giant central 3D perfume bottle stage */}
      <div className="pointer-events-auto absolute inset-x-0 top-14 bottom-[22%] z-10 sm:top-16 sm:bottom-[20%]">
        <PerfumeScene
          fragrance={activeFragrance}
          cameraPosition={[0, 0.12, 6.1]}
          fov={32}
          scale={0.92}
          autoRotateSpeed={0.2}
          interactive
          showSparkles
        />
      </div>

      {/* Subtle bottom scrim so headline and CTAs remain razor-sharp */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[52%]"
        style={{
          background:
            "linear-gradient(to top, #050505 32%, rgba(5,5,5,0.72) 66%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle top eyebrow */}
      <div className="pointer-events-none relative z-20 mx-auto mt-6 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] uppercase tracking-[0.38em] text-[#c9a96e]"
        >
          ÉLIXIR · The Art of Scent
        </motion.p>
      </div>

      {/* Main editorial typography + CTAs floating over lower third */}
      <div className="relative z-20 mx-auto mt-auto flex w-full max-w-6xl flex-col items-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none font-serif-display text-4xl font-light leading-[0.98] tracking-[0.02em] text-[#f4f1ea] sm:text-6xl md:text-[74px]"
        >
          MORE THAN A FRAGRANCE.
          <br />
          <span className="italic text-[#e2c896]">AN IDENTITY.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none mt-5 max-w-xl text-sm font-light tracking-wide text-[#f4f1ea]/70 sm:text-base"
        >
          Discover the art of leaving an unforgettable impression.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#collection"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em]"
          >
            Discover the Collection
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#experience"
            className="btn-ghost inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em]"
          >
            Explore the Scent
          </a>
        </motion.div>

        {/* Bottom bar: fragrance switcher + 3D rotate hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="mt-10 flex w-full flex-col items-center justify-between gap-4 border-t border-[#f4f1ea]/10 pt-5 sm:flex-row"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            {FRAGRANCES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] transition-all ${
                  idx === selectedIdx
                    ? "border border-[#c9a96e]/70 bg-[#c9a96e]/14 text-[#e2c896]"
                    : "border border-transparent text-[#f4f1ea]/48 hover:text-[#f4f1ea]/80"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#a8adb5]/70">
            <Move3D className="h-3.5 w-3.5 text-[#c9a96e]" />
            <span>Drag to rotate in 3D</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

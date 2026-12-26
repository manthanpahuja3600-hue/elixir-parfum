"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import PerfumeScene from "@/components/three/PerfumeScene";
import { FRAGRANCES } from "@/data/fragrances";
import { useCart } from "@/context/CartContext";

export default function CollectionSection() {
  const { openProduct, addToBag } = useCart();

  return (
    <section
      id="collection"
      className="relative w-full bg-[#050505] py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#f4f1ea]/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#c9a96e]">
              The Signature Quartet
            </p>
            <h2 className="mt-4 font-serif-display text-4xl font-light text-[#f4f1ea] sm:text-6xl">
              Four Signatures.
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#f4f1ea]/62">
            Each flacon is composed as a distinct olfactory architecture—available
            in 50ml and 100ml extrait de parfum.
          </p>
        </div>

        {/* 2x2 luxury gallery */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {FRAGRANCES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#f4f1ea]/10 bg-[#080809] transition-colors duration-500 hover:border-[#c9a96e]/38"
            >
              {/* 3D Bottle Preview */}
              <div className="relative h-[340px] w-full overflow-hidden sm:h-[380px]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-45"
                  style={{
                    background: `radial-gradient(circle at 50% 52%, ${item.liquidColor} 0%, transparent 66%)`,
                  }}
                />
                <PerfumeScene
                  fragrance={item}
                  cameraPosition={[0, 0.15, 5.4]}
                  fov={33}
                  scale={0.96}
                  autoRotateSpeed={0.28}
                  interactive
                  showSparkles={false}
                />
                <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-2 rounded-full border border-[#f4f1ea]/12 bg-[#050505]/65 px-3 py-1 backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: item.accentColor }}
                  />
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#f4f1ea]/75">
                    {item.family}
                  </span>
                </div>
                <span className="pointer-events-none absolute right-6 top-6 font-serif-display text-lg text-[#f4f1ea]/75">
                  ${item.prices["100ml"]}
                </span>
              </div>

              {/* Info & Actions */}
              <div className="flex flex-1 flex-col justify-between border-t border-[#f4f1ea]/8 p-7 sm:p-8">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif-display text-3xl font-light tracking-[0.06em] text-[#f4f1ea]">
                      {item.name}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#c9a96e]">
                      {item.concentration}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-light text-[#f4f1ea]/68">
                    {item.tagline}
                  </p>
                  <p className="mt-4 text-[11px] leading-relaxed text-[#a8adb5]/72">
                    {[...item.notes.top.slice(0, 1), ...item.notes.heart.slice(0, 1), ...item.notes.base.slice(0, 1)].join("  ·  ")}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openProduct(item.id)}
                    className="btn-ghost inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[10px] uppercase tracking-[0.22em]"
                  >
                    View Fragrance
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => addToBag(item.id, "100ml", 1)}
                    className="btn-gold inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[10px] font-medium uppercase tracking-[0.22em]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

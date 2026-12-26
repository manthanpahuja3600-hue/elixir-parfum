"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import PerfumeScene from "@/components/three/PerfumeScene";
import { BottleSize, useCart } from "@/context/CartContext";

export default function ProductDetailModal() {
  const { activeProduct, closeProduct, addToBag } = useCart();
  const [size, setSize] = useState<BottleSize>("100ml");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSize("100ml");
    setQty(1);
  }, [activeProduct]);

  return (
    <AnimatePresence>
      {activeProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProduct}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]/82 p-4 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#f4f1ea]/14 bg-[#09090a] shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeProduct}
              className="absolute right-5 top-5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/18 bg-[#050505]/70 text-[#f4f1ea] hover:border-[#c9a96e]"
              aria-label="Close product detail"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left 3D bottle view */}
            <div className="relative h-[340px] bg-[#060607] md:col-span-6 md:h-auto md:min-h-[540px]">
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${activeProduct.liquidColor} 0%, transparent 65%)`,
                }}
              />
              <PerfumeScene
                fragrance={activeProduct}
                cameraPosition={[0, 0.15, 5.1]}
                scale={1.04}
                autoRotateSpeed={0.25}
                interactive
                showSparkles
              />
            </div>

            {/* Right details */}
            <div className="flex flex-col justify-between p-7 sm:p-10 md:col-span-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#c9a96e]">
                  {activeProduct.family} · {activeProduct.concentration}
                </p>
                <h3 className="mt-3 font-serif-display text-4xl font-light text-[#f4f1ea] sm:text-5xl">
                  {activeProduct.name}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#a8adb5]/70">
                  Composed by {activeProduct.perfumer}
                </p>
                <p className="mt-5 text-sm font-light leading-relaxed text-[#f4f1ea]/72">
                  {activeProduct.description}
                </p>

                {/* Olfactory pyramid */}
                <div className="mt-6 space-y-2.5 border-y border-[#f4f1ea]/10 py-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="uppercase tracking-[0.2em] text-[#c9a96e]">Top</span>
                    <span className="text-right text-[#f4f1ea]/78">
                      {activeProduct.notes.top.join(", ")}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="uppercase tracking-[0.2em] text-[#c9a96e]">Heart</span>
                    <span className="text-right text-[#f4f1ea]/78">
                      {activeProduct.notes.heart.join(", ")}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="uppercase tracking-[0.2em] text-[#c9a96e]">Base</span>
                    <span className="text-right text-[#f4f1ea]/78">
                      {activeProduct.notes.base.join(", ")}
                    </span>
                  </div>
                </div>

                {/* Size selection */}
                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#f4f1ea]/55">
                    Select Flacon Size
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {(["50ml", "100ml"] as BottleSize[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs transition-all ${
                          size === s
                            ? "border-[#c9a96e] bg-[#c9a96e]/12 text-[#f4f1ea]"
                            : "border-[#f4f1ea]/14 text-[#f4f1ea]/60 hover:border-[#f4f1ea]/30"
                        }`}
                      >
                        <span className="tracking-[0.12em] uppercase">{s}</span>
                        <span className="font-serif-display text-lg">
                          ${activeProduct.prices[s]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity & Add to bag */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center rounded-full border border-[#f4f1ea]/16 bg-[#050505] px-2">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[#f4f1ea]/70 hover:text-[#f4f1ea]"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="p-2.5 text-[#f4f1ea]/70 hover:text-[#f4f1ea]"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToBag(activeProduct.id, size, qty)}
                  className="btn-gold flex-1 rounded-full py-3.5 text-[11px] font-medium uppercase tracking-[0.22em]"
                >
                  Add to Bag — ${activeProduct.prices[size] * qty}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

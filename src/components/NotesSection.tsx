"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NotesScene from "@/components/three/NotesScene";
import { INGREDIENT_NOTES } from "@/data/fragrances";

export default function NotesSection() {
  const [selectedId, setSelectedId] = useState(INGREDIENT_NOTES[0].id);
  const activeNote =
    INGREDIENT_NOTES.find((n) => n.id === selectedId) ?? INGREDIENT_NOTES[0];

  return (
    <section
      id="notes"
      className="relative w-full overflow-hidden bg-[#050505] py-28 md:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(201,169,110,0.09) 0%, rgba(5,5,5,0) 64%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] uppercase tracking-[0.36em] text-[#c9a96e]">
            Olfactory Architecture
          </p>
          <h2 className="mt-4 font-serif-display text-4xl font-light text-[#f4f1ea] sm:text-6xl">
            Rare Notes, Suspended in Time.
          </h2>
          <p className="mt-4 text-sm font-light text-[#f4f1ea]/64 sm:text-base">
            Select any floating botanical below to reveal its origin, tier, and
            aromatic signature.
          </p>
        </div>

        {/* Interactive 3D Floating Ingredients */}
        <div className="relative mt-8">
          <NotesScene selectedId={selectedId} onSelect={setSelectedId} />
        </div>

        {/* Note selector pills */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
          {INGREDIENT_NOTES.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setSelectedId(note.id)}
              className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition-all ${
                note.id === selectedId
                  ? "border-[#c9a96e] bg-[#c9a96e]/16 text-[#e2c896]"
                  : "border-[#f4f1ea]/14 text-[#f4f1ea]/58 hover:border-[#c9a96e]/40 hover:text-[#f4f1ea]"
              }`}
            >
              {note.name}
            </button>
          ))}
        </div>

        {/* Selected note editorial card + raw material photo */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#f4f1ea]/10 bg-[#080809]/80 p-6 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNote.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-[#c9a96e]/40 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#c9a96e]">
                    {activeNote.tier}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#a8adb5]/70">
                    {activeNote.origin}
                  </span>
                </div>
                <h3 className="mt-5 font-serif-display text-4xl font-light text-[#f4f1ea] sm:text-5xl">
                  {activeNote.name}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.26em] text-[#e2c896]/80">
                  {activeNote.facet}
                </p>
                <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#f4f1ea]/70 sm:text-base">
                  {activeNote.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="md:col-span-5">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-[#f4f1ea]/10 bg-[#050505]/70 p-6">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#c9a96e]">
                Extraction Profile
              </p>
              <div className="mt-5 space-y-4">
                {[
                  { label: "Top Accord", val: "Cold-pressed · First 15 min", active: activeNote.tier === "Top Note" },
                  { label: "Heart Accord", val: "Enfleurage · 1–6 hours", active: activeNote.tier === "Heart Note" },
                  { label: "Base Accord", val: "Aged resin · 6–14+ hours", active: activeNote.tier === "Base Note" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={`rounded-xl border px-4 py-3 transition-colors ${
                      row.active
                        ? "border-[#c9a96e]/55 bg-[#c9a96e]/10"
                        : "border-[#f4f1ea]/8 bg-[#f4f1ea]/[0.02]"
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#f4f1ea]/80">
                      {row.label}
                    </p>
                    <p className="mt-1 text-xs font-light text-[#a8adb5]/70">
                      {row.val}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

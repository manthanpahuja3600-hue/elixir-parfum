"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PerfumeScene from "@/components/three/PerfumeScene";
import { BOTTLE_HOTSPOTS, FRAGRANCES } from "@/data/fragrances";
import { useCart } from "@/context/CartContext";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    eyebrow: "01 · Silhouette",
    title: "Sculpted in optical crystal.",
    body: "Every plane catches light differently—beveled shoulders, weighted 14mm base, and crisp architectural symmetry inspired by brutalist Parisian monoliths.",
  },
  {
    eyebrow: "02 · Engineering",
    title: "Precision down to the mist.",
    body: "A CNC-milled champagne gold magnetic cap crowns a 12-micron micro-atomizer engineered for a whisper-quiet, enveloping cloud.",
  },
  {
    eyebrow: "03 · Alchemy",
    title: "Ninety days in darkness.",
    body: "Pure 32% extrait de parfum rests in dark amphorae until every citrus spark, floral absolute, and smoked resin fuses into one seamless signature.",
  },
];

export default function InteractiveExplorer() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>("cap");
  const { openProduct } = useCart();

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const chapterIndex = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
  const currentChapter = CHAPTERS[chapterIndex];
  const capLift = Math.max(0, Math.min(1, (progress - 0.25) / 0.35)) * (progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.25) : 1);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative h-[260vh] w-full bg-[#050505]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Soft background spotlight */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 60% 50%, rgba(201,169,110,0.12) 0%, rgba(5,5,5,0) 60%)",
          }}
        />

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:px-10">
          {/* Left editorial scroll narrative */}
          <div className="z-20 md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#c9a96e]">
              Interactive 3D Study
            </p>
            <div className="mt-6 min-h-[210px]">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#a8adb5]/70">
                {currentChapter.eyebrow}
              </p>
              <h2 className="mt-3 font-serif-display text-4xl font-light leading-[1.05] text-[#f4f1ea] sm:text-5xl">
                {currentChapter.title}
              </h2>
              <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-[#f4f1ea]/68 sm:text-base">
                {currentChapter.body}
              </p>
            </div>

            {/* Hotspot quick selector */}
            <div className="mt-8 flex flex-wrap gap-2">
              {BOTTLE_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() =>
                    setActiveHotspot((prev) => (prev === spot.id ? null : spot.id))
                  }
                  className={`rounded-full border px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-all ${
                    activeHotspot === spot.id
                      ? "border-[#c9a96e] bg-[#c9a96e]/16 text-[#e2c896]"
                      : "border-[#f4f1ea]/14 text-[#f4f1ea]/55 hover:border-[#c9a96e]/40 hover:text-[#f4f1ea]"
                  }`}
                >
                  {spot.title.split(" ").slice(-1)[0]}
                </button>
              ))}
            </div>

            {/* Minimal scroll progress bar */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[1px] w-40 overflow-hidden bg-[#f4f1ea]/15">
                <div
                  className="h-full bg-[#c9a96e] transition-[width] duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => openProduct("noir")}
                className="text-[10px] uppercase tracking-[0.24em] text-[#c9a96e] hover:text-[#e2c896]"
              >
                Inspect NOIR
              </button>
            </div>
          </div>

          {/* Right interactive 3D bottle with scroll rotation + hotspots */}
          <div className="relative h-[440px] w-full md:col-span-7 md:h-[680px]">
            <PerfumeScene
              fragrance={FRAGRANCES[0]}
              cameraPosition={[0, 0.2, 5.1]}
              fov={34}
              scale={1.08}
              scrollProgress={progress}
              capLift={capLift}
              interactive
              showHotspots
              activeHotspot={activeHotspot}
              onSelectHotspot={setActiveHotspot}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

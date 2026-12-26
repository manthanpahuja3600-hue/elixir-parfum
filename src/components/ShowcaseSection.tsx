"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PerfumeScene from "@/components/three/PerfumeScene";
import { FRAGRANCES } from "@/data/fragrances";
import { useCart } from "@/context/CartContext";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseSection() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const { addToBag } = useCart();
  const oud = FRAGRANCES[2]; // OUD ROYALE

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => setProgress(self.progress),
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative h-[200vh] w-full bg-[#050505]">
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(212,178,116,0.16) 0%, rgba(5,5,5,0) 62%)",
          }}
        />

        {/* Monumental subtle backdrop word */}
        <p className="pointer-events-none absolute select-none font-serif-display text-[18vw] font-light leading-none tracking-[0.18em] text-[#f4f1ea]/[0.03]">
          ÉLIXIR
        </p>

        {/* Full-screen dramatic 3D bottle */}
        <div className="relative z-10 h-[56vh] w-full max-w-4xl sm:h-[64vh]">
          <PerfumeScene
            fragrance={oud}
            cameraPosition={[0, 0.1, 4.9 - progress * 0.45]}
            fov={33}
            scale={1.12}
            scrollProgress={progress}
            interactive={false}
            showSparkles
          />
        </div>

        <div className="relative z-20 -mt-4 text-center">
          <p className="text-[11px] uppercase tracking-[0.36em] text-[#c9a96e]">
            Limited Reserve · OUD ROYALE
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-light text-[#f4f1ea] sm:text-6xl md:text-7xl">
            CRAFTED TO BE REMEMBERED.
          </h2>
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => addToBag("oud-royale", "100ml", 1)}
              className="btn-gold rounded-full px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em]"
            >
              Acquire Oud Royale — $480
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

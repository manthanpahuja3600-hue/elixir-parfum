"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PerfumeScene from "@/components/three/PerfumeScene";
import { FRAGRANCES } from "@/data/fragrances";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "32%", label: "Pure Extrait Concentration" },
  { value: "90", label: "Days Cold Maceration" },
  { value: "14h+", label: "Skin Longevity" },
  { value: "1,200", label: "Annual Reserve Flacons" },
];

export default function BrandStorySection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-story-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          }
        );
      });

      gsap.to("[data-parallax]", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#050505] py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Manifesto headline */}
        <div data-story-reveal className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] uppercase tracking-[0.36em] text-[#c9a96e]">
            Our Philosophy
          </p>
          <h2 className="mt-5 font-serif-display text-4xl font-light leading-[1.04] text-[#f4f1ea] sm:text-6xl md:text-7xl">
            A SCENT THAT SPEAKS
            <br />
            <span className="italic text-[#e2c896]">BEFORE YOU DO.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-sm font-light leading-relaxed text-[#f4f1ea]/66 sm:text-base">
            We treat perfumery the way master horologists treat a tourbillon. Raw
            botanical absolutes harvested at peak hour, balanced in silence, and
            poured into architectural crystal designed to be kept for decades.
          </p>
        </div>

        {/* Cinematic wide atelier 3D macro visual */}
        <div
          data-story-reveal
          className="relative mt-20 overflow-hidden rounded-3xl border border-[#f4f1ea]/10 bg-[#080809]"
        >
          <div className="relative h-[360px] w-full overflow-hidden sm:h-[460px] md:h-[520px]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(201,169,110,0.16) 0%, rgba(5,5,5,0) 64%)",
              }}
            />
            <div className="h-full w-full">
              <PerfumeScene
                fragrance={FRAGRANCES[1]}
                cameraPosition={[0.6, 0.35, 3.8]}
                fov={34}
                scale={1.12}
                autoRotateSpeed={0.14}
                interactive
                showSparkles
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/25" />
            <div className="pointer-events-none absolute bottom-8 left-8 right-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a96e]">
                  Atelier Grasse · France
                </p>
                <p className="mt-1 font-serif-display text-2xl font-light text-[#f4f1ea] sm:text-3xl">
                  Distilled by hand. Remembered forever.
                </p>
              </div>
              <p className="max-w-xs text-xs font-light text-[#f4f1ea]/60">
                Every bottle is individually inspected, crimped, and sealed in small
                numbered batches.
              </p>
            </div>
          </div>
        </div>

        {/* Craft split */}
        <div className="mt-28 grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div data-story-reveal className="md:col-span-6">
            <div className="relative h-[380px] overflow-hidden rounded-2xl border border-[#f4f1ea]/10 bg-[#080809] sm:h-[460px]">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(201,169,110,0.14) 0%, transparent 65%)",
                }}
              />
              <PerfumeScene
                fragrance={FRAGRANCES[3]}
                cameraPosition={[-0.45, 0.25, 4.1]}
                fov={32}
                scale={1.1}
                capLift={0.35}
                autoRotateSpeed={0.18}
                interactive
                showSparkles
              />
            </div>
          </div>
          <div data-story-reveal className="md:col-span-6 md:pl-8">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#c9a96e]">
              Rare Raw Materials
            </p>
            <h3 className="mt-4 font-serif-display text-3xl font-light leading-tight text-[#f4f1ea] sm:text-5xl">
              Composed without compromise.
            </h3>
            <p className="mt-5 text-sm font-light leading-relaxed text-[#f4f1ea]/68 sm:text-base">
              From cold-pressed Calabrian bergamot and sunrise Centifolia roses to
              aged Laotian oud heartwood, each ingredient is traced directly to its
              harvest estate. Zero synthetic shortcuts. Zero dilution.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#f4f1ea]/10 pt-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif-display text-3xl font-light text-[#e2c896] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#f4f1ea]/55">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

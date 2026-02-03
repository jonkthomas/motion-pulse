"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { clientLogos } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

function LogoItem({ name, initial }: { name: string; initial: string }) {
  return (
    <div className="flex-shrink-0 mx-4 group">
      <div className="w-32 h-16 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center gap-3 hover:border-[#DC2626]/30 hover:bg-white/[0.05] transition-all duration-300">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#DC2626]/20 to-[#F97316]/10 flex items-center justify-center">
          <span className="text-xs font-bold text-[#F97316]">{initial}</span>
        </div>
        <span className="text-sm font-medium text-white/60 group-hover:text-white/80 transition-colors">
          {name}
        </span>
      </div>
    </div>
  );
}

function InfiniteRow({
  logos,
  direction = "left",
  speed = 30,
}: {
  logos: typeof clientLogos;
  direction?: "left" | "right";
  speed?: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    // Duplicate logos for seamless loop
    const totalWidth = row.scrollWidth / 2;

    const tween = gsap.to(row, {
      x: direction === "left" ? -totalWidth : totalWidth,
      duration: speed,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => {
          const val = parseFloat(x);
          if (direction === "left") {
            return val % totalWidth;
          } else {
            return val >= 0 ? val - totalWidth : val % totalWidth;
          }
        }),
      },
    });

    if (isPaused) {
      tween.pause();
    } else {
      tween.play();
    }

    return () => {
      tween.kill();
    };
  }, [direction, speed, isPaused]);

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Gradient fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0505] to-transparent z-10 pointer-events-none" />

      <div
        ref={rowRef}
        className="flex items-center"
        style={{
          transform:
            direction === "right"
              ? `translateX(-${(logos.length * 160) / 2}px)`
              : undefined,
        }}
      >
        {/* Double the logos for seamless looping */}
        {[...logos, ...logos].map((logo, index) => (
          <LogoItem
            key={`${logo.name}-${index}`}
            name={logo.name}
            initial={logo.initial}
          />
        ))}
      </div>
    </div>
  );
}

export function LogoCarousel() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".logo-carousel-header", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
      },
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: "power3.out",
      immediateRender: false,
    });

    // Rows fade in
    gsap.from(".logo-row", {
      scrollTrigger: {
        trigger: ".logo-rows",
        start: "top 90%",
      },
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
      immediateRender: false,
    });
  }, []);

  // Split logos for two rows
  const firstRowLogos = clientLogos.slice(0, 6);
  const secondRowLogos = clientLogos.slice(6, 12);

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]" />

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-10" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="logo-carousel-header text-center mb-12">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] text-white/60 text-sm font-medium mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Trusted By Industry Leaders
          </motion.span>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            Brands scaling with Motion Pulse see an average 340% improvement in
            ROAS
          </p>
        </div>

        {/* Logo Rows */}
        <div className="logo-rows space-y-6">
          <div className="logo-row">
            <InfiniteRow logos={firstRowLogos} direction="left" speed={35} />
          </div>
          <div className="logo-row">
            <InfiniteRow logos={secondRowLogos} direction="right" speed={40} />
          </div>
        </div>
      </div>
    </section>
  );
}

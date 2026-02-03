"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { processSteps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".process-header", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out",
      immediateRender: false,
    });

    // Steps animation with connected line
    gsap.from(".process-step", {
      scrollTrigger: {
        trigger: ".process-grid",
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      immediateRender: false,
    });

    // Line animation
    gsap.from(".process-line", {
      scrollTrigger: {
        trigger: ".process-grid",
        start: "top 80%",
      },
      scaleX: 0,
      duration: 1.5,
      ease: "power2.out",
      immediateRender: false,
    });

    // Parallax orbs
    gsap.to(".process-orb", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -120,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]" />

      {/* Gradient Orb */}
      <div className="process-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-[#DC2626]/8 via-[#F97316]/5 to-transparent rounded-full blur-[120px]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="process-header text-center max-w-3xl mx-auto mb-20">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#F97316]/10 border border-[#F97316]/20 text-[#FBBF24] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Our Process
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            How We <span className="gradient-text">Amplify Growth</span>
          </h2>
          <p className="text-lg text-white/60">
            A proven 4-step framework that&apos;s generated over $127M in
            revenue for our clients. No guesswork, just results.
          </p>
        </div>

        {/* Process Steps */}
        <div className="process-grid relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="process-line absolute top-[72px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#DC2626] via-[#F97316] to-[#FBBF24] hidden lg:block origin-left" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                className="process-step relative group"
                whileHover={{ y: -8 }}
              >
                {/* Step card */}
                <div className="relative p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-[#DC2626]/30 transition-all duration-500">
                  {/* Hover gradient */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F97316]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">
                    {/* Number badge */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#DC2626]/25">
                      <span className="text-xl font-bold text-white">
                        {step.number}
                      </span>
                    </div>

                    {/* Connector dot for desktop */}
                    <div className="absolute -top-[26px] left-7 w-3 h-3 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F97316] hidden lg:block" />

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

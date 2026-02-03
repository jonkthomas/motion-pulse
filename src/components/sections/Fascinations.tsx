"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { CheckCircle2, Zap, ArrowRight } from "lucide-react";
import { fascinations } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

gsap.registerPlugin(ScrollTrigger);

export function Fascinations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".fascinations-header", {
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

    // Fascination items stagger
    gsap.from(".fascination-item", {
      scrollTrigger: {
        trigger: ".fascinations-grid",
        start: "top 85%",
      },
      opacity: 0,
      x: -30,
      duration: 0.6,
      stagger: {
        amount: 1.5,
        grid: "auto",
        from: "start",
      },
      ease: "power2.out",
      immediateRender: false,
    });

    // CTA animation
    gsap.from(".fascinations-cta", {
      scrollTrigger: {
        trigger: ".fascinations-cta",
        start: "top 90%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      immediateRender: false,
    });

    // Parallax orbs
    gsap.to(".fasc-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -100,
      rotation: 180,
    });

    gsap.to(".fasc-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 150,
      x: -50,
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#120808] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="fasc-orb-1 absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#DC2626]/15 to-transparent rounded-full blur-[100px]" />
        <div className="fasc-orb-2 absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#F97316]/10 to-transparent rounded-full blur-[80px]" />
      </div>

      {/* Animated gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#DC2626]/50 to-transparent" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="fascinations-header text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#F97316] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="w-4 h-4 inline mr-2" />
            What You&apos;ll Discover
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Strategies That{" "}
            <span className="gradient-text">Change Everything</span>
          </h2>
          <p className="text-lg text-white/60">
            Our clients gain access to insights that took us years and millions
            in ad spend to discover. Here&apos;s a taste of what you&apos;ll
            learn:
          </p>
        </div>

        {/* Fascinations Grid */}
        <div className="fascinations-grid grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto mb-16">
          {fascinations.map((fascination, index) => (
            <motion.div
              key={index}
              className="fascination-item group flex items-start gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-[#DC2626]/30 hover:bg-white/[0.04] transition-all duration-300"
              whileHover={{ x: 8 }}
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <p className="text-white/80 leading-relaxed text-sm">
                {fascination}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="fascinations-cta text-center">
          <p className="text-white/60 mb-6 text-lg">
            Ready to implement these strategies for your brand?
          </p>
          <MagneticButton strength={0.4}>
            <Button
              size="lg"
              className="h-14 px-10 text-lg bg-gradient-to-r from-[#DC2626] to-[#F97316] hover:from-[#F97316] hover:to-[#FBBF24] text-white border-0 shadow-lg shadow-[#DC2626]/25 group overflow-hidden shine-effect"
            >
              <span className="relative z-10 flex items-center">
                Get Your Free Strategy Session
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!floatingRef.current) return;
      const xPos = (e.clientX / window.innerWidth - 0.5) * 40;
      const yPos = (e.clientY / window.innerHeight - 0.5) * 40;

      gsap.to(".parallax-slow", {
        x: xPos * 0.5,
        y: yPos * 0.5,
        duration: 2,
        ease: "power2.out",
      });
      gsap.to(".parallax-mid", {
        x: xPos * 0.8,
        y: yPos * 0.8,
        duration: 1.5,
        ease: "power2.out",
      });
      gsap.to(".parallax-fast", {
        x: xPos * 1.2,
        y: yPos * 1.2,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Scroll-linked gradient orbs
    gsap.to(".hero-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
      x: 200,
      y: -150,
      scale: 1.4,
    });

    gsap.to(".hero-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
      x: -150,
      y: 100,
      scale: 0.8,
    });

    gsap.to(".hero-orb-3", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 2,
      },
      x: 100,
      y: 200,
      scale: 1.2,
    });

    // Entrance animations
    tl.from(".hero-badge", {
      opacity: 0,
      y: 30,
      scale: 0.9,
      duration: 0.8,
      ease: "back.out(1.7)",
    })
      .from(
        ".hero-headline-word",
        {
          opacity: 0,
          y: 40,
          rotationX: -20,
          duration: 0.8,
          stagger: 0.08,
          ease: "back.out(1.4)",
        },
        "-=0.4",
      )
      .from(
        ".hero-subhead",
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.5",
      )
      .from(
        ".hero-cta",
        {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.4",
      )
      .from(
        ".hero-stats",
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
        },
        "-=0.3",
      );

    // Floating cards animation
    gsap.to(".floating-card-1", {
      y: -25,
      rotation: 2,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".floating-card-2", {
      y: -20,
      rotation: -2,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.5,
    });

    gsap.to(".floating-card-3", {
      y: -30,
      rotation: 1,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0505] via-[#150808] to-[#0d0606]" />

      {/* Gradient Orbs - Parallax Layer 1 (Slow) */}
      <div className="parallax-slow absolute inset-0 pointer-events-none">
        <div className="hero-orb-1 absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-gradient-to-br from-[#DC2626]/30 via-[#F97316]/20 to-transparent rounded-full blur-[120px]" />
        <div className="hero-orb-2 absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-[#FBBF24]/25 via-[#F97316]/15 to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Grid Pattern - Parallax Layer 2 */}
      <div className="parallax-mid absolute inset-0 grid-pattern opacity-30" />

      {/* Accent Orb - Parallax Layer 3 */}
      <div className="parallax-fast absolute inset-0 pointer-events-none">
        <div className="hero-orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#DC2626]/10 rounded-full blur-[80px]" />
      </div>

      {/* Floating glassmorphism cards */}
      <div
        ref={floatingRef}
        className="absolute inset-0 pointer-events-none hidden lg:block"
      >
        {/* Card 1 - Top Right */}
        <motion.div
          className="floating-card-1 absolute top-32 right-16 xl:right-32 w-64 p-5 rounded-2xl glass shadow-2xl"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-white/50">This Month</p>
              <p className="text-lg font-bold text-white">+340% ROAS</p>
            </div>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#DC2626] to-[#F97316]"
              initial={{ width: "0%" }}
              animate={{ width: "85%" }}
              transition={{ duration: 2, delay: 1.5 }}
            />
          </div>
        </motion.div>

        {/* Card 2 - Left */}
        <motion.div
          className="floating-card-2 absolute top-1/2 left-16 xl:left-24 -translate-y-1/2 w-56 p-4 rounded-2xl glass shadow-2xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-[#FBBF24]" />
            <span className="text-xs text-white/70">Brand Safety</span>
          </div>
          <p className="text-2xl font-bold text-white mb-1">98%</p>
          <p className="text-xs text-white/50">Viewability Score</p>
        </motion.div>

        {/* Card 3 - Bottom Right */}
        <motion.div
          className="floating-card-3 absolute bottom-32 right-24 xl:right-40 w-60 p-4 rounded-2xl glass shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-white/70">Live Campaigns</span>
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <div className="flex -space-x-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-[#DC2626] to-[#FBBF24] border-2 border-[#0a0505] flex items-center justify-center"
              >
                <span className="text-xs font-bold text-white">
                  {["M", "G", "T", "A"][i]}
                </span>
              </div>
            ))}
            <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-[#0a0505] flex items-center justify-center">
              <span className="text-xs text-white/70">+12</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            className="hero-badge inline-flex items-center gap-2 mb-8"
            whileHover={{ scale: 1.05 }}
          >
            <Badge
              variant="outline"
              className="px-4 py-2 bg-white/5 border-[#DC2626]/30 text-white/90 backdrop-blur-sm"
            >
              <Zap className="w-3 h-3 mr-2 text-[#FBBF24]" />
              Digital Media Excellence Since 2019
            </Badge>
          </motion.div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
            <span className="hero-headline-word inline-block text-white">
              Amplifying{" "}
            </span>
            <span className="hero-headline-word inline-block text-white">
              Your{" "}
            </span>
            <br className="hidden sm:block" />
            <span className="hero-headline-word inline-block gradient-text-animated">
              Digital{" "}
            </span>
            <span className="hero-headline-word inline-block gradient-text-animated">
              Presence
            </span>
          </h1>

          {/* Subheadline */}
          <p className="hero-subhead text-lg md:text-xl lg:text-2xl text-white/60 max-w-3xl mx-auto mb-10 leading-relaxed">
            We transform e-commerce brands through precision advertising,
            brand-safe placements, and creative that converts.
            <span className="text-white/90 font-medium">
              {" "}
              Average client sees 340% ROAS increase.
            </span>
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <MagneticButton strength={0.4}>
              <Button
                size="lg"
                className="relative h-14 px-8 text-lg bg-gradient-to-r from-[#DC2626] to-[#F97316] hover:from-[#F97316] hover:to-[#FBBF24] text-white border-0 shadow-lg shadow-[#DC2626]/25 group overflow-hidden shine-effect"
              >
                <span className="relative z-10 flex items-center">
                  Get Free Strategy Call
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </MagneticButton>

            <MagneticButton strength={0.3}>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-sm group"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Case Study
              </Button>
            </MagneticButton>
          </div>

          {/* Trust indicators */}
          <div className="hero-stats flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">
                $127M+
              </p>
              <p className="text-sm text-white/50">Ad Spend Managed</p>
            </div>
            <div className="w-px h-12 bg-white/20 hidden md:block" />
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">340%</p>
              <p className="text-sm text-white/50">Avg ROAS Increase</p>
            </div>
            <div className="w-px h-12 bg-white/20 hidden md:block" />
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">98%</p>
              <p className="text-sm text-white/50">Client Retention</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 bg-white/50 rounded-full"
            animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

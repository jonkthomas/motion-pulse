"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import { Globe, Users, Zap } from "lucide-react";
import { platformReach } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

// Animated number that types out
function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  // Start with final value for SSR, will animate on client
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Track mount state for hydration safety
  useEffect(() => {
    setIsMounted(true);
    // Reset to empty for animation once mounted
    setDisplayValue("");
  }, []);

  // Fallback: show final value after 3 seconds if animation hasn't triggered
  useEffect(() => {
    if (!isMounted) return;

    const fallbackTimeout = setTimeout(() => {
      if (!hasAnimated) {
        setDisplayValue(value);
        setHasAnimated(true);
      }
    }, 3000);

    return () => clearTimeout(fallbackTimeout);
  }, [value, hasAnimated, isMounted]);

  useEffect(() => {
    if (!isInView || hasAnimated || !isMounted) return;

    setHasAnimated(true);
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= value.length) {
        setDisplayValue(value.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [isInView, value, hasAnimated, isMounted]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {isMounted && displayValue.length < value.length && (
        <span className="animate-pulse">|</span>
      )}
    </span>
  );
}

// Platform Icon Component
function PlatformIcon({
  platform,
  gradient,
}: {
  platform: string;
  gradient: string;
}) {
  const icons: Record<string, React.ReactNode> = {
    meta: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.92 3.77-3.92 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
      </svg>
    ),
    google: (
      <svg viewBox="0 0 24 24" className="w-8 h-8">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
    ),
    tiktok: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.04-.1z" />
      </svg>
    ),
    pinterest: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
      </svg>
    ),
    youtube: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  };

  return (
    <div
      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg`}
    >
      {icons[platform] || <Globe className="w-8 h-8" />}
    </div>
  );
}

// Platform Card Component
function PlatformCard({
  platform,
  index,
}: {
  platform: (typeof platformReach)[0];
  index: number;
}) {
  return (
    <motion.div
      className="platform-card group relative p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-[#DC2626]/30 transition-all duration-500 text-center"
      whileHover={{ y: -12, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F97316]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Pulse ring animation on hover */}
      <div className="absolute inset-0 rounded-3xl border-2 border-[#DC2626]/0 group-hover:border-[#DC2626]/20 group-hover:scale-105 transition-all duration-700 pointer-events-none" />

      <div className="relative">
        {/* Platform Icon */}
        <motion.div
          className="mx-auto mb-4"
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
        >
          <PlatformIcon platform={platform.icon} gradient={platform.gradient} />
        </motion.div>

        {/* Platform Name */}
        <h3 className="text-xl font-bold text-white mb-2">{platform.name}</h3>

        {/* User Count */}
        <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] via-[#F97316] to-[#FBBF24] mb-1">
          <AnimatedNumber value={platform.users} />
        </p>

        {/* Description */}
        <p className="text-sm text-white/50">{platform.description}</p>

        {/* Connection line indicator */}
        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-4 bg-gradient-to-b from-[#DC2626]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          initial={{ scaleY: 0 }}
          whileHover={{ scaleY: 1 }}
        />
      </div>
    </motion.div>
  );
}

export function PlatformReach() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".platform-header", {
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

    // Cards stagger
    gsap.from(".platform-card", {
      scrollTrigger: {
        trigger: ".platforms-grid",
        start: "top 85%",
      },
      opacity: 0,
      y: 60,
      scale: 0.9,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      immediateRender: false,
    });

    // Total reach animation
    gsap.from(".total-reach", {
      scrollTrigger: {
        trigger: ".total-reach",
        start: "top 90%",
      },
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      ease: "power3.out",
      immediateRender: false,
    });

    // Parallax orbs
    gsap.to(".platform-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -80,
      x: 40,
    });

    gsap.to(".platform-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 60,
      x: -30,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="platforms"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="platform-orb-1 absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#DC2626]/10 to-transparent rounded-full blur-[100px]" />
        <div className="platform-orb-2 absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#F97316]/10 to-transparent rounded-full blur-[80px]" />
      </div>

      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-15" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="platform-header text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#F97316] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Globe className="w-4 h-4 inline mr-2" />
            Global Reach
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Your Ads, <span className="gradient-text">Everywhere</span>
          </h2>
          <p className="text-lg text-white/60">
            We place your brand in front of the right audiences across every
            major platform. Billions of potential customers, one strategic
            partner.
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="platforms-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto mb-16">
          {platformReach.map((platform, index) => (
            <PlatformCard
              key={platform.name}
              platform={platform}
              index={index}
            />
          ))}
        </div>

        {/* Total Reach Banner */}
        <div className="total-reach max-w-3xl mx-auto">
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#DC2626]/10 via-[#F97316]/5 to-[#FBBF24]/10 border border-white/[0.08] backdrop-blur-sm">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#DC2626]/20 via-[#F97316]/10 to-[#FBBF24]/20 rounded-3xl blur-xl opacity-50" />

            <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center animate-pulse-glow">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-4xl md:text-5xl font-black text-white">
                    11B+
                  </p>
                  <p className="text-white/60">Total Platform Reach</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-16 bg-white/20" />

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F97316] to-[#FBBF24] flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-4xl md:text-5xl font-black text-white">
                    127M+
                  </p>
                  <p className="text-white/60">Impressions Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

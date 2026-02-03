"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Award, Clock, TrendingUp } from "lucide-react";
import { stats } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

function CountUp({
  end,
  suffix = "",
  duration = 2,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  // Fallback: show final value after 3 seconds if animation hasn't triggered
  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      if (!hasAnimated) {
        setCount(end);
        setHasAnimated(true);
      }
    }, 3000);

    return () => clearTimeout(fallbackTimeout);
  }, [end, hasAnimated]);

  useEffect(() => {
    if (!isInView || hasAnimated) return;

    setHasAnimated(true);
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min(
        (currentTime - startTime) / (duration * 1000),
        1,
      );

      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView, hasAnimated]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const iconMap = [TrendingUp, Award, ShieldCheck, Clock];

export function Credibility() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".credibility-header", {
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

    // Stats cards stagger
    gsap.from(".stat-card", {
      scrollTrigger: {
        trigger: ".stats-grid",
        start: "top 85%",
      },
      opacity: 0,
      y: 60,
      scale: 0.95,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      immediateRender: false,
    });

    // Guarantee card
    gsap.from(".guarantee-card", {
      scrollTrigger: {
        trigger: ".guarantee-card",
        start: "top 85%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      immediateRender: false,
    });

    // Floating animation for guarantee card
    gsap.to(".guarantee-card", {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Parallax orbs
    gsap.to(".cred-orb", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -150,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="results"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#120808] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="cred-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#DC2626]/5 via-[#F97316]/5 to-transparent rounded-full blur-[120px]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="credibility-header text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#F97316]/10 border border-[#F97316]/20 text-[#FBBF24] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Proven Results
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Numbers That <span className="gradient-text">Speak Volumes</span>
          </h2>
          <p className="text-lg text-white/60">
            We don&apos;t just make promises. We deliver measurable results that
            transform businesses and exceed expectations.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {stats.map((stat, index) => {
            const IconComponent = iconMap[index];
            return (
              <motion.div
                key={stat.label}
                className="stat-card relative group p-6 md:p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-[#DC2626]/30 transition-all duration-500 text-center"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#DC2626]/10 to-[#F97316]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#DC2626]/20 to-[#F97316]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-[#F97316]" />
                  </div>

                  {/* Value */}
                  <p className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </p>

                  {/* Label */}
                  <p className="text-sm md:text-base text-white/50">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee Card */}
        <div className="guarantee-card max-w-3xl mx-auto">
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-[#DC2626]/10 via-[#F97316]/5 to-[#FBBF24]/5 border border-[#DC2626]/20 backdrop-blur-sm">
            {/* Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#DC2626] via-[#F97316] to-[#FBBF24] rounded-3xl opacity-20 blur-xl" />

            <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Shield Icon */}
              <div className="w-20 h-20 flex-shrink-0 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center animate-pulse-glow">
                <ShieldCheck className="w-10 h-10 text-white" />
              </div>

              {/* Content */}
              <div className="text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Performance Guarantee
                </h3>
                <p className="text-white/70 leading-relaxed">
                  We&apos;re so confident in our ability to deliver results that
                  we offer a
                  <span className="text-[#FBBF24] font-semibold">
                    {" "}
                    90-day performance guarantee
                  </span>
                  . If we don&apos;t hit agreed-upon KPIs, we work for free
                  until we do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

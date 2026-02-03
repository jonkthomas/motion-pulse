"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Quote, Star, TrendingUp } from "lucide-react";
import { whaleTestimonials, schoolTestimonials } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".social-header", {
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

    // Whale testimonials
    gsap.from(".whale-card", {
      scrollTrigger: {
        trigger: ".whale-grid",
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      scale: 0.95,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      immediateRender: false,
    });

    // School testimonials
    gsap.from(".school-card", {
      scrollTrigger: {
        trigger: ".school-grid",
        start: "top 85%",
      },
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: {
        amount: 1.2,
        grid: [4, 3],
        from: "start",
      },
      ease: "power2.out",
      immediateRender: false,
    });

    // Parallax orbs
    gsap.to(".social-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -200,
      x: 100,
    });

    gsap.to(".social-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 150,
      x: -80,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="social-orb-1 absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#DC2626]/10 to-transparent rounded-full blur-[120px]" />
        <div className="social-orb-2 absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-[#F97316]/10 to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-15" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="social-header text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/20 text-[#FBBF24] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Client Success Stories
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Brands That{" "}
            <span className="gradient-text">Trust Motion Pulse</span>
          </h2>
          <p className="text-lg text-white/60">
            From fast-growing DTC brands to established retailers, our clients
            consistently achieve breakthrough results.
          </p>
        </div>

        {/* Whale Testimonials */}
        <div className="whale-grid grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {whaleTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="whale-card group relative p-8 rounded-3xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.08] hover:border-[#DC2626]/30 transition-all duration-500 card-3d"
              whileHover={{ y: -8 }}
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F97316]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Quote icon */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-gradient-to-br from-[#DC2626]/20 to-[#F97316]/10 flex items-center justify-center">
                <Quote className="w-5 h-5 text-[#F97316]" />
              </div>

              <div className="relative">
                {/* Metric badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 mb-6">
                  <TrendingUp className="w-4 h-4 text-[#F97316]" />
                  <span className="text-sm font-medium text-[#FBBF24]">
                    {testimonial.metric}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-white/80 leading-relaxed mb-6 text-lg">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center">
                    <span className="text-lg font-bold text-white">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-white/50">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* School Testimonials */}
        <div className="school-grid grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {schoolTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="school-card group p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-[#F97316]/30 transition-all duration-300"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              {/* Quote */}
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#DC2626]/50 to-[#F97316]/50 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-white/40">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

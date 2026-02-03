"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  Target,
  ShoppingCart,
  Shield,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { services } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  target: Target,
  shoppingCart: ShoppingCart,
  shield: Shield,
  sparkles: Sparkles,
};

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Section header animation
    gsap.from(".services-header", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      duration: 0.8,
      ease: "power3.out",
      immediateRender: false,
    });

    // Cards stagger animation
    gsap.from(".service-card", {
      scrollTrigger: {
        trigger: ".services-grid",
        start: "top 80%",
      },
      opacity: 0,
      y: 80,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      immediateRender: false,
    });

    // Scroll-linked parallax for background elements
    gsap.to(".services-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -100,
      x: 50,
    });

    gsap.to(".services-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 100,
      x: -50,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="services-orb-1 absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#DC2626]/10 to-transparent rounded-full blur-[100px]" />
        <div className="services-orb-2 absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#F97316]/10 to-transparent rounded-full blur-[80px]" />
      </div>

      {/* Dot Pattern */}
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="services-header text-center max-w-3xl mx-auto mb-20">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#F97316] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Our Services
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Everything You Need to{" "}
            <span className="gradient-text">Dominate Digital</span>
          </h2>
          <p className="text-lg text-white/60">
            From precision advertising to brand protection, we provide the full
            stack of services that ambitious e-commerce brands need to scale.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={service.title}
                className="service-card group relative p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-[#DC2626]/30 transition-all duration-500 card-3d"
                whileHover={{ y: -8 }}
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F97316]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Shine effect */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                <div className="relative">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>

                  {/* Number */}
                  <span className="absolute top-0 right-0 text-7xl font-black text-white/[0.02] group-hover:text-[#DC2626]/10 transition-colors duration-500">
                    0{index + 1}
                  </span>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Link */}
                  <motion.a
                    href="#contact"
                    className="inline-flex items-center text-[#F97316] hover:text-[#FBBF24] transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    Learn more
                    <ArrowUpRight className="ml-1 w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

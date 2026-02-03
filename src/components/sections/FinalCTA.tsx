"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MagneticButton } from "@/components/ui/magnetic-button";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  useGSAP(() => {
    // Main content animation
    gsap.from(".cta-content", {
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

    // Form animation
    gsap.from(".cta-form", {
      scrollTrigger: {
        trigger: ".cta-form",
        start: "top 85%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
      immediateRender: false,
    });

    // Benefits stagger
    gsap.from(".cta-benefit", {
      scrollTrigger: {
        trigger: ".cta-benefits",
        start: "top 85%",
      },
      opacity: 0,
      x: -20,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      immediateRender: false,
    });

    // Floating animation for guarantee
    gsap.to(".guarantee-float", {
      y: -8,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Parallax orbs
    gsap.to(".cta-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -100,
      x: 50,
    });

    gsap.to(".cta-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 80,
      x: -30,
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", company: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const benefits = [
    "Free 30-minute strategy session",
    "Custom growth roadmap for your brand",
    "Competitor analysis snapshot",
    "No commitment required",
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#120808] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="cta-orb-1 absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-[#DC2626]/15 to-transparent rounded-full blur-[120px]" />
        <div className="cta-orb-2 absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#F97316]/10 to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#DC2626]/50 to-transparent" />

      <div className="relative container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="cta-content">
              <motion.span
                className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#F97316] text-sm font-medium mb-6"
                whileHover={{ scale: 1.05 }}
              >
                Limited Availability
              </motion.span>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Ready to <span className="gradient-text-animated">Amplify</span>
                <br />
                Your Growth?
              </h2>

              <p className="text-lg text-white/60 mb-8 leading-relaxed">
                Join the waitlist for a free strategy call. We only take on 4
                new clients per month to ensure we can deliver exceptional
                results.
              </p>

              {/* Benefits */}
              <div className="cta-benefits space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="cta-benefit flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-white/80">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Guarantee badge */}
              <div className="guarantee-float inline-flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-[#FBBF24]/20">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FBBF24] to-[#F97316] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    90-Day Guarantee
                  </p>
                  <p className="text-xs text-white/50">
                    Results or we work for free
                  </p>
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="cta-form relative">
              {/* Form glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#DC2626]/20 via-[#F97316]/10 to-[#FBBF24]/20 rounded-[2rem] blur-2xl opacity-50" />

              <div className="relative p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm">
                <AnimatePresence mode="wait">
                  {formState === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">
                        You&apos;re on the list!
                      </h3>
                      <p className="text-white/60">
                        We&apos;ll be in touch within 24 hours to schedule your
                        free strategy call.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-white/70 mb-2"
                        >
                          Full Name
                        </label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="John Smith"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          className="h-12 bg-white/[0.05] border-white/[0.1] text-white placeholder:text-white/30 focus:border-[#DC2626]/50 focus:ring-[#DC2626]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-white/70 mb-2"
                        >
                          Work Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          className="h-12 bg-white/[0.05] border-white/[0.1] text-white placeholder:text-white/30 focus:border-[#DC2626]/50 focus:ring-[#DC2626]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="block text-sm font-medium text-white/70 mb-2"
                        >
                          Company Name
                        </label>
                        <Input
                          id="company"
                          type="text"
                          placeholder="Your Company"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              company: e.target.value,
                            })
                          }
                          required
                          className="h-12 bg-white/[0.05] border-white/[0.1] text-white placeholder:text-white/30 focus:border-[#DC2626]/50 focus:ring-[#DC2626]/20"
                        />
                      </div>

                      {formState === "error" && (
                        <p className="text-red-400 text-sm">
                          Something went wrong. Please try again.
                        </p>
                      )}

                      <MagneticButton strength={0.3} className="w-full">
                        <Button
                          type="submit"
                          disabled={formState === "loading"}
                          className="w-full h-14 text-lg bg-gradient-to-r from-[#DC2626] to-[#F97316] hover:from-[#F97316] hover:to-[#FBBF24] text-white border-0 shadow-lg shadow-[#DC2626]/25 group"
                        >
                          {formState === "loading" ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <>
                              Join the Waitlist
                              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </Button>
                      </MagneticButton>

                      <p className="text-center text-xs text-white/40">
                        By joining, you agree to our{" "}
                        <a
                          href="/privacy"
                          className="text-[#F97316] hover:underline"
                        >
                          Privacy Policy
                        </a>{" "}
                        and{" "}
                        <a
                          href="/terms"
                          className="text-[#F97316] hover:underline"
                        >
                          Terms
                        </a>
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

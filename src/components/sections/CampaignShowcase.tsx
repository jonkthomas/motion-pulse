"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  TrendingUp,
  BarChart3,
  Eye,
  DollarSign,
  Users,
  ArrowUpRight,
  Play,
} from "lucide-react";
import { campaigns } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

// Platform icons as simple components
const PlatformIcon = ({ platform }: { platform: string }) => {
  const iconStyles: Record<string, { bg: string; label: string }> = {
    meta: { bg: "from-[#1877F2] to-[#00C6FF]", label: "M" },
    google: { bg: "from-[#EA4335] to-[#FBBC05]", label: "G" },
    tiktok: { bg: "from-[#00F2EA] to-[#FF0050]", label: "T" },
    instagram: { bg: "from-[#F58529] via-[#DD2A7B] to-[#8134AF]", label: "I" },
    pinterest: { bg: "from-[#E60023] to-[#BD081C]", label: "P" },
    youtube: { bg: "from-[#FF0000] to-[#CC0000]", label: "Y" },
    programmatic: { bg: "from-[#6B7280] to-[#374151]", label: "PR" },
  };

  const style = iconStyles[platform] || iconStyles.programmatic;

  return (
    <div
      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${style.bg} flex items-center justify-center`}
      title={platform.charAt(0).toUpperCase() + platform.slice(1)}
    >
      <span className="text-[10px] font-bold text-white">{style.label}</span>
    </div>
  );
};

// Metric icon mapper
const MetricIcon = ({ icon }: { icon: string }) => {
  const icons: Record<string, React.ReactNode> = {
    trending: <TrendingUp className="w-3 h-3 text-white" />,
    chart: <BarChart3 className="w-3 h-3 text-white" />,
    eye: <Eye className="w-3 h-3 text-white" />,
    dollar: <DollarSign className="w-3 h-3 text-white" />,
    users: <Users className="w-3 h-3 text-white" />,
  };
  return icons[icon] || icons.chart;
};

function CampaignCard({
  campaign,
  index,
}: {
  campaign: (typeof campaigns)[0];
  index: number;
}) {
  return (
    <motion.div
      className="campaign-card group relative rounded-3xl bg-white/[0.02] border border-white/[0.05] overflow-hidden hover:border-[#DC2626]/30 transition-all duration-500"
      whileHover={{ y: -12, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Gradient Thumbnail / Hero Area */}
      <div
        className={`relative h-48 bg-gradient-to-br ${campaign.gradient} overflow-hidden`}
      >
        {/* Animated mesh pattern overlay */}
        <div className="absolute inset-0 opacity-20">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id={`grid-${campaign.id}`}
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100" height="100" fill={`url(#grid-${campaign.id})`} />
          </svg>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/10 blur-xl animate-pulse" />
        <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-black/10 blur-lg" />

        {/* Play button overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors duration-300"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <motion.div
            className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ scale: 1.1 }}
          >
            <Play className="w-6 h-6 text-[#DC2626] ml-1" />
          </motion.div>
        </motion.div>

        {/* Platform badges overlay */}
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {campaign.platforms.map((platform) => (
            <PlatformIcon key={platform} platform={platform} />
          ))}
        </div>

        {/* Campaign number */}
        <div className="absolute top-4 left-4">
          <span className="px-2 py-1 rounded-lg bg-black/30 backdrop-blur-sm text-white/80 text-xs font-medium">
            Campaign #{String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Brand info */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-white transition-colors">
            {campaign.brand}
          </h3>
          <p className="text-sm text-white/50">{campaign.category}</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {campaign.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-center group-hover:border-[#DC2626]/20 transition-colors"
            >
              <div className="w-6 h-6 mx-auto mb-2 rounded-lg bg-gradient-to-br from-[#DC2626]/20 to-[#F97316]/10 flex items-center justify-center">
                <MetricIcon icon={metric.icon} />
              </div>
              <p className="text-lg font-bold text-white">{metric.value}</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-white/60 mb-4 leading-relaxed line-clamp-2">
          {campaign.description}
        </p>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="inline-flex items-center text-[#F97316] hover:text-[#FBBF24] text-sm font-medium transition-colors"
          whileHover={{ x: 4 }}
        >
          View Case Study
          <ArrowUpRight className="ml-1 w-4 h-4" />
        </motion.a>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#F97316]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}

export function CampaignShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".showcase-header", {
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
    gsap.from(".campaign-card", {
      scrollTrigger: {
        trigger: ".campaigns-grid",
        start: "top 80%",
      },
      opacity: 0,
      y: 80,
      scale: 0.95,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      immediateRender: false,
    });

    // Parallax orbs
    gsap.to(".showcase-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -120,
      x: 60,
    });

    gsap.to(".showcase-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 100,
      x: -40,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="campaigns"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="showcase-orb-1 absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#DC2626]/10 to-transparent rounded-full blur-[120px]" />
        <div className="showcase-orb-2 absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#F97316]/10 to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="showcase-header text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#F97316] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Featured Work
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Campaigns That{" "}
            <span className="gradient-text">Move The Needle</span>
          </h2>
          <p className="text-lg text-white/60">
            Real results from real brands. Each campaign represents our
            data-driven approach to scaling e-commerce success.
          </p>
        </div>

        {/* Campaign Grid */}
        <div className="campaigns-grid grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {campaigns.map((campaign, index) => (
            <CampaignCard key={campaign.id} campaign={campaign} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

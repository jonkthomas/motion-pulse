"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import { TrendingUp, ArrowUp, ArrowDown, BarChart3 } from "lucide-react";
import { dashboardMetrics } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

// Animated counter component
function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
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
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// Animated Line Chart Component
function ROASTrendChart() {
  const chartRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const isInView = useInView(chartRef, { once: true, margin: "-50px" });
  const [pathLength, setPathLength] = useState(0);

  const data = dashboardMetrics.roasTrend;
  const maxValue = Math.max(...data.map((d) => d.value));
  const padding = 40;
  const width = 400;
  const height = 200;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Generate path
  const points = data.map((d, i) => ({
    x: padding + (i / (data.length - 1)) * chartWidth,
    y: padding + chartHeight - (d.value / maxValue) * chartHeight,
  }));

  const pathD = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    // Smooth curve
    const prev = points[i - 1];
    const cpX = (prev.x + point.x) / 2;
    return `${acc} C ${cpX} ${prev.y}, ${cpX} ${point.y}, ${point.x} ${point.y}`;
  }, "");

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    if (isInView && pathRef.current && pathLength > 0) {
      gsap.fromTo(
        pathRef.current,
        { strokeDashoffset: pathLength },
        { strokeDashoffset: 0, duration: 2, ease: "power2.out" },
      );
    }
  }, [isInView, pathLength]);

  return (
    <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-lg font-semibold text-white">ROAS Trend</h4>
          <p className="text-sm text-white/50">6-month performance</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
          <ArrowUp className="w-3 h-3 text-green-400" />
          <span className="text-xs font-medium text-green-400">+89%</span>
        </div>
      </div>

      <svg
        ref={chartRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
      >
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <g key={i}>
            <line
              x1={padding}
              y1={padding + chartHeight * ratio}
              x2={padding + chartWidth}
              y2={padding + chartHeight * ratio}
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="4 4"
            />
            <text
              x={padding - 10}
              y={padding + chartHeight * ratio + 4}
              fill="rgba(255,255,255,0.3)"
              fontSize="10"
              textAnchor="end"
            >
              {Math.round(maxValue * (1 - ratio))}%
            </text>
          </g>
        ))}

        {/* Month labels */}
        {data.map((d, i) => (
          <text
            key={d.month}
            x={padding + (i / (data.length - 1)) * chartWidth}
            y={height - 10}
            fill="rgba(255,255,255,0.4)"
            fontSize="10"
            textAnchor="middle"
          >
            {d.month}
          </text>
        ))}

        {/* Gradient fill under line */}
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Area under curve */}
        <path
          d={`${pathD} L ${points[points.length - 1].x} ${padding + chartHeight} L ${padding} ${padding + chartHeight} Z`}
          fill="url(#chartGradient)"
          opacity={isInView ? 1 : 0}
          style={{ transition: "opacity 1s ease-out 1s" }}
        />

        {/* Main line */}
        <path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={pathLength}
          strokeDashoffset={pathLength}
        />

        {/* Line gradient */}
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>

        {/* Data points */}
        {points.map((point, i) => (
          <motion.circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="5"
            fill="#0a0505"
            stroke="#F97316"
            strokeWidth="2"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 1.5 + i * 0.1, duration: 0.3 }}
          />
        ))}
      </svg>
    </div>
  );
}

// Animated Pie/Donut Chart Component
function ChannelBreakdownChart() {
  const chartRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(chartRef, { once: true, margin: "-50px" });
  const data = dashboardMetrics.channelBreakdown;

  const size = 200;
  const strokeWidth = 30;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Calculate segment positions
  let cumulative = 0;
  const segments = data.map((item) => {
    const start = cumulative;
    cumulative += item.percentage;
    return {
      ...item,
      start,
      offset: (start / 100) * circumference,
      length: (item.percentage / 100) * circumference,
    };
  });

  return (
    <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-lg font-semibold text-white">Channel Mix</h4>
          <p className="text-sm text-white/50">Ad spend distribution</p>
        </div>
        <BarChart3 className="w-5 h-5 text-[#F97316]" />
      </div>

      <div className="flex items-center gap-6">
        {/* Donut Chart */}
        <div className="relative">
          <svg
            ref={chartRef}
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="transform -rotate-90"
          >
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth={strokeWidth}
            />

            {/* Segments */}
            {segments.map((segment, i) => (
              <motion.circle
                key={segment.name}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${segment.length} ${circumference - segment.length}`}
                strokeDashoffset={-segment.offset}
                strokeLinecap="round"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={
                  isInView
                    ? {
                        strokeDasharray: `${segment.length} ${circumference - segment.length}`,
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  delay: 0.5 + i * 0.2,
                  ease: "easeOut",
                }}
              />
            ))}
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">
              <CountUp end={127} suffix="M" prefix="$" />
            </span>
            <span className="text-xs text-white/50">Total Spend</span>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-white/70">{item.name}</span>
              <span className="text-sm font-semibold text-white ml-auto">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Key Metric Card
function MetricCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  const isPositive = trend.startsWith("+");

  return (
    <motion.div
      className="metric-card p-5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-[#DC2626]/20 transition-colors"
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <p className="text-sm text-white/50 mb-2">{label}</p>
      <div className="flex items-end justify-between">
        <p className="text-2xl font-bold text-white">{value}</p>
        <div
          className={`flex items-center gap-1 px-2 py-1 rounded-full ${
            isPositive
              ? "bg-green-500/10 text-green-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {isPositive ? (
            <ArrowUp className="w-3 h-3" />
          ) : (
            <ArrowDown className="w-3 h-3" />
          )}
          <span className="text-xs font-medium">{trend}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function MetricsDashboard() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.from(".dashboard-header", {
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

    // Charts animation
    gsap.from(".chart-container", {
      scrollTrigger: {
        trigger: ".charts-grid",
        start: "top 85%",
      },
      opacity: 0,
      y: 60,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      immediateRender: false,
    });

    // Metric cards
    gsap.from(".metric-card", {
      scrollTrigger: {
        trigger: ".metrics-row",
        start: "top 90%",
      },
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      immediateRender: false,
    });

    // Parallax orb
    gsap.to(".dashboard-orb", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -100,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="metrics"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0505] via-[#120808] to-[#0a0505]" />

      {/* Gradient Orb */}
      <div className="dashboard-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#DC2626]/8 via-[#F97316]/5 to-transparent rounded-full blur-[120px]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="dashboard-header text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#F97316]/10 border border-[#F97316]/20 text-[#FBBF24] text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-4 h-4 inline mr-2" />
            Real Results
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Your Growth, <span className="gradient-text">Visualized</span>
          </h2>
          <p className="text-lg text-white/60">
            Transparent reporting and real-time insights. Watch your metrics
            climb as our strategies take effect.
          </p>
        </div>

        {/* Key Metrics Row */}
        <div className="metrics-row grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
          {dashboardMetrics.keyMetrics.map((metric) => (
            <MetricCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              trend={metric.trend}
            />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="charts-grid grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="chart-container">
            <ROASTrendChart />
          </div>
          <div className="chart-container">
            <ChannelBreakdownChart />
          </div>
        </div>
      </div>
    </section>
  );
}

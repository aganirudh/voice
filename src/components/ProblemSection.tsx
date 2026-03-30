"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Clock, TrendingDown, Users } from "lucide-react";

const funnelStages = [
  {
    label: "Total Leads",
    width: 100,
    count: "10,000",
    color: "from-primary to-primary-light",
  },
  {
    label: "Contacted",
    width: 80,
    count: "6,000",
    color: "from-primary/80 to-primary-light/80",
    leak: { text: "Repetitive discovery calls → low efficiency + burnout", icon: AlertTriangle },
  },
  {
    label: "Responded",
    width: 55,
    count: "3,000",
    color: "from-primary/60 to-accent/60",
    leak: { text: "Delayed response → lost high-intent prospects", icon: Clock },
  },
  {
    label: "Qualified",
    width: 30,
    count: "1,200",
    color: "from-accent/60 to-accent/80",
    leak: { text: "No structured qualification → poor lead quality", icon: TrendingDown },
  },
  {
    label: "Sales-Ready",
    width: 15,
    count: "500",
    color: "from-danger/70 to-warning/70",
    leak: { text: "Only 10–15% of leads are truly sales-ready", icon: Users },
  },
];

const painPoints = [
  {
    icon: AlertTriangle,
    title: "Repetitive Calls",
    desc: "SDRs waste hours on repetitive discovery calls, leading to burnout and inconsistent qualification.",
    stat: "60%",
    statLabel: "SDR time on unqualified leads",
  },
  {
    icon: Clock,
    title: "Delayed Response",
    desc: "Slow follow-up means high-intent prospects go cold. Speed-to-lead drops conversion significantly.",
    stat: "5min",
    statLabel: "Response window before leads go cold",
  },
  {
    icon: TrendingDown,
    title: "Low Conversion",
    desc: "Without structured qualification frameworks, teams pass unqualified leads to sales reps.",
    stat: "10-15%",
    statLabel: "Of leads are actually sales-ready",
  },
];

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredLeak, setHoveredLeak] = useState<number | null>(null);
  const [hoveredPain, setHoveredPain] = useState<number | null>(null);

  return (
    <section id="problem" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] rounded-full bg-danger/8 blur-[80px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-danger/10 border border-danger/20 text-danger text-sm font-medium mb-4">
            🎯 The Problem
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Sales Qualification is{" "}
            <span className="bg-gradient-to-r from-danger to-warning bg-clip-text text-transparent">
              Broken
            </span>
          </h2>
          <p className="text-text-muted text-lg max-w-3xl mx-auto">
            The bottleneck isn&apos;t lead generation — it&apos;s lead qualification. SDRs waste 50% of their time on unqualified leads, leading to burnout and lost opportunities.
          </p>
        </motion.div>

        {/* Pain points grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className="group relative"
            >
              <div className="glass rounded-xl p-6 h-full transition-all hover:border-danger/40 hover:glow-primary flex flex-col">
                <div className="w-12 h-12 rounded-lg bg-danger/15 flex items-center justify-center mb-4 group-hover:bg-danger/25 transition-colors">
                  <point.icon className="w-6 h-6 text-danger" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-danger transition-colors">{point.title}</h3>
                <p className="text-text-muted text-sm mb-6 flex-1 leading-relaxed">{point.desc}</p>
                <div className="pt-4 border-t border-border">
                  <div className="text-2xl font-bold text-danger mb-1">{point.stat}</div>
                  <div className="text-xs text-text-dim">{point.statLabel}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Funnel visualization - simplified */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative"
        >
          <div className="glass rounded-xl p-8">
            <h3 className="text-lg font-semibold mb-8">Lead Funnel Leakage</h3>
            <div className="space-y-2">
              {funnelStages.map((stage, i) => (
                <div key={stage.label} className="relative group">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                    className="origin-left"
                    style={{ width: `${stage.width}%` }}
                  >
                    <div
                      className={`bg-gradient-to-r ${stage.color} rounded-lg py-2.5 px-4 flex items-center justify-between text-white text-sm transition-all hover:brightness-110`}
                      onMouseEnter={() => setHoveredLeak(i)}
                      onMouseLeave={() => setHoveredLeak(null)}
                    >
                      <span className="font-medium">{stage.label}</span>
                      <span className="text-white/80 font-mono text-xs">{stage.count}</span>
                    </div>
                  </motion.div>

                  {/* Leak tooltip */}
                  {stage.leak && hoveredLeak === i && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute right-0 top-0 translate-x-[110%] w-56 p-3 glass rounded-lg z-20 pointer-events-none"
                    >
                      <div className="flex items-start gap-2">
                        <stage.leak.icon className="w-4 h-4 text-danger mt-0.5 shrink-0" />
                        <span className="text-xs text-text-muted leading-relaxed">{stage.leak.text}</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Loss percentage */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 }}
              className="mt-8 flex items-center justify-between p-4 rounded-lg bg-danger/5 border border-danger/20"
            >
              <div>
                <div className="text-sm text-text-muted">Leads Lost in Qualification</div>
                <div className="text-3xl font-bold text-danger mt-1">85%</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-text-muted">Only Sales-Ready</div>
                <div className="text-3xl font-bold text-primary mt-1">15%</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

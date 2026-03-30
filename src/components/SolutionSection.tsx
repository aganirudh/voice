"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  ListChecks,
  ShieldCheck,
  BarChart3,
  Zap,
  Brain,
  Target,
  MessageSquare,
} from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "Real-Time Calls",
    desc: "Instantly calls leads the moment they enter the system. No delays, no missed opportunities.",
    highlight: "< 1s response",
    color: "from-primary to-primary-light",
    diff: { old: "Not a script", new: "Reasoning-based agent" },
  },
  {
    icon: ListChecks,
    title: "Structured Qualification",
    desc: "Conducts structured qualification using BANT, MEDDIC, or CHAMP frameworks automatically.",
    highlight: "BANT / MEDDIC",
    color: "from-accent to-accent-light",
    diff: { old: "Not post analysis", new: "Live scoring" },
  },
  {
    icon: ShieldCheck,
    title: "Objection Handling",
    desc: "Handles objections dynamically using predefined responses + LLM-generated intelligent replies.",
    highlight: "Dynamic AI",
    color: "from-success to-[#34d399]",
    diff: { old: "Not static", new: "Adaptive conversation flow" },
  },
  {
    icon: BarChart3,
    title: "Live Lead Scoring",
    desc: "Scores leads in real-time during the conversation. Routes only high-quality prospects to reps.",
    highlight: "Real-time",
    color: "from-warning to-[#fbbf24]",
    diff: { old: "Not manual", new: "Continuous scoring" },
  },
];

const capabilities = [
  { icon: Zap, text: "Calls leads instantly" },
  { icon: ListChecks, text: "Conducts structured qualification (BANT / MEDDIC / CHAMP)" },
  { icon: Brain, text: "Handles objections dynamically" },
  { icon: BarChart3, text: "Scores leads in real time" },
  { icon: Target, text: "Routes only high-quality prospects to human reps" },
];

export default function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solution" ref={ref} className="relative py-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 border border-success/20 text-success text-sm font-medium mb-4">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            AI Voice{" "}
            <span className="bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
              SDR Agent
            </span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            A real-time conversational AI agent that qualifies every lead instantly, consistently, and intelligently.
          </p>
        </motion.div>

        {/* Capability list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-6 mb-12 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-primary-light" />
            <span className="text-sm text-primary-light font-medium">What the AI Agent Does</span>
          </div>
          <div className="space-y-3">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.text}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <cap.icon className="w-4 h-4 text-primary-light" />
                </div>
                <span className="text-text-muted group-hover:text-foreground transition-colors">{cap.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Feature cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 h-full hover:border-primary/30 transition-all hover:scale-[1.02] cursor-default">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${feature.color} text-white`}>
                    {feature.highlight}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-light transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  {feature.desc}
                </p>

                {/* Key Differentiation */}
                <div className="rounded-xl bg-surface/80 p-3 border border-border">
                  <div className="text-xs text-text-dim mb-2 font-medium">Key Differentiation:</div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-dim line-through">{feature.diff.old}</span>
                    <span className="text-primary-light">→</span>
                    <span className="text-xs text-primary-light font-semibold">{feature.diff.new}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

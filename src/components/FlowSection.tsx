"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  UserPlus,
  Phone,
  MessageSquare,
  BarChart3,
  Database,
  UserCheck,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    label: "Lead",
    shortDesc: "Lead enters system",
    fullDesc: "Lead enters the system via form submission, CRM integration, or API webhook. The AI agent is immediately notified.",
    details: [
      "Form / CRM / API integration",
      "Instant trigger on lead capture",
      "Enrichment from existing data",
    ],
    color: "from-primary to-primary-light",
  },
  {
    icon: Phone,
    label: "Call",
    shortDesc: "AI triggers outbound call",
    fullDesc: "AI triggers an outbound call via Amazon Connect within seconds. No human intervention needed.",
    details: [
      "Sub-second call initiation",
      "Amazon Connect telephony",
      "Natural voice synthesis via Polly",
    ],
    color: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    icon: MessageSquare,
    label: "Conversation",
    shortDesc: "Voice → Text → LLM processing",
    fullDesc: "Voice is converted to text in real-time. LLM processes the conversation, asks context-aware questions, and handles objections dynamically.",
    details: [
      "Real-time Speech-to-Text (Transcribe)",
      "LLM-driven conversation (Bedrock)",
      "Dynamic question generation",
      "Objection handling with context",
    ],
    color: "from-accent to-accent-light",
  },
  {
    icon: BarChart3,
    label: "Scoring",
    shortDesc: "Lead scored continuously",
    fullDesc: "Lead is scored continuously throughout the conversation based on BANT/MEDDIC criteria. Score updates in real-time as new information is gathered.",
    details: [
      "Real-time BANT/MEDDIC scoring",
      "Continuous score updates",
      "Multi-dimensional analysis",
      "Budget, Authority, Need, Timeline",
    ],
    color: "from-success to-[#34d399]",
  },
  {
    icon: Database,
    label: "CRM",
    shortDesc: "Final report + routing",
    fullDesc: "Complete qualification report is generated and pushed to CRM. Lead is automatically routed based on score and territory mapping.",
    details: [
      "Automated CRM sync",
      "Full transcript saved",
      "Qualification report generated",
      "Territory-based routing",
    ],
    color: "from-warning to-[#fbbf24]",
  },
  {
    icon: UserCheck,
    label: "Sales Rep",
    shortDesc: "Human takes over",
    fullDesc: "Sales rep receives warm lead with complete context — qualification scores, key insights, and recommended next actions.",
    details: [
      "Pre-qualified warm lead",
      "Full context & transcript",
      "Key insights highlighted",
      "Recommended next action",
    ],
    color: "from-[#f43f5e] to-[#fb7185]",
  },
];

export default function FlowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section id="flow" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium mb-4">
            End-to-End Flow
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            How It{" "}
            <span className="bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Lead → Call → Conversation → Scoring → CRM → Sales Rep
          </p>
        </motion.div>

        {/* Interactive Flow */}
        <div className="relative">
          {/* Desktop: Horizontal steps */}
          <div className="hidden lg:flex items-start justify-between relative">
            {/* Connecting line */}
            <div className="absolute top-10 left-[8%] right-[8%] h-0.5 bg-border z-0">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-primary via-accent to-success origin-left"
              />
              {/* Animated data particles */}
              {isInView && (
                <motion.div
                  animate={{ x: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 2 }}
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary-light shadow-lg shadow-primary/50"
                />
              )}
            </div>

            {steps.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                className="relative flex flex-col items-center w-[16%] z-10"
              >
                {/* Step circle */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveStep(activeStep === i ? null : i)}
                  onMouseEnter={() => setHoveredStep(i)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg cursor-pointer transition-all ${
                    activeStep === i ? "ring-2 ring-white/30 scale-110" : ""
                  }`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                  {(hoveredStep === i || activeStep === i) && (
                    <motion.div
                      layoutId="step-glow"
                      className="absolute inset-0 rounded-2xl"
                      style={{ boxShadow: `0 0 30px rgba(99, 102, 241, 0.5)` }}
                    />
                  )}
                </motion.button>

                {/* Label */}
                <motion.div className="mt-4 text-center">
                  <div className="font-semibold text-sm">{step.label}</div>
                  <div className="text-xs text-text-dim mt-1 max-w-[140px]">{step.shortDesc}</div>
                </motion.div>

                {/* Arrow */}
                {i < steps.length - 1 && (
                  <div className="absolute top-10 -right-4 z-20">
                    <ChevronRight className="w-5 h-5 text-text-dim" />
                  </div>
                )}

                {/* Hover tooltip */}
                <AnimatePresence>
                  {hoveredStep === i && activeStep !== i && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-24 mt-8 w-56 glass rounded-xl p-4 z-30"
                    >
                      <p className="text-sm text-text-muted">{step.fullDesc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Mobile: Vertical steps */}
          <div className="lg:hidden space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              >
                <button
                  onClick={() => setActiveStep(activeStep === i ? null : i)}
                  className={`w-full glass rounded-xl p-4 flex items-center gap-4 transition-all text-left ${
                    activeStep === i ? "border-primary/40 glow-primary" : ""
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{step.label}</div>
                    <div className="text-sm text-text-muted">{step.shortDesc}</div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-text-dim transition-transform ${activeStep === i ? "rotate-90" : ""}`} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Expanded details */}
        <AnimatePresence>
          {activeStep !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 overflow-hidden"
            >
              <div className="glass rounded-2xl p-8 glow-primary">
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${steps[activeStep].color} flex items-center justify-center shrink-0`}>
                    {(() => {
                      const Icon = steps[activeStep].icon;
                      return <Icon className="w-8 h-8 text-white" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{steps[activeStep].label}</h3>
                    <p className="text-text-muted mb-4">{steps[activeStep].fullDesc}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {steps[activeStep].details.map((detail) => (
                        <div key={detail} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-light" />
                          <span className="text-sm text-text-muted">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

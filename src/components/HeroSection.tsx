"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Volume2 } from "lucide-react";

const transcriptLines = [
  { speaker: "AI", text: "Hi Sarah, this is Alex from CloudScale AI. I noticed you recently explored our enterprise analytics platform. Do you have a moment to discuss your data challenges?" },
  { speaker: "Lead", text: "Sure, we've actually been struggling with our current BI tool — it's too slow for real-time analysis." },
  { speaker: "AI", text: "I completely understand. That's a common pain point. What volume of data are you processing daily, and what's your ideal turnaround time for insights?" },
  { speaker: "Lead", text: "We handle about 2TB daily. Ideally, we need insights within minutes, not hours." },
  { speaker: "AI", text: "That's well within our capabilities. Our platform processes up to 5TB with sub-minute latency. What's your current budget allocation for analytics infrastructure?" },
  { speaker: "Lead", text: "We have around $50K annually, but could increase if we see ROI within Q3." },
];

export default function HeroSection() {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [callActive, setCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Waveform bars
  const waveformBars = Array.from({ length: 32 }, (_, i) => i);

  useEffect(() => {
    const timer = setTimeout(() => setCallActive(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!callActive) return;
    const interval = setInterval(() => setCallDuration((d) => d + 1), 1000);
    return () => clearInterval(interval);
  }, [callActive]);

  useEffect(() => {
    if (!callActive || currentLine >= transcriptLines.length) return;

    const line = transcriptLines[currentLine];
    let charIndex = 0;
    setDisplayedText("");
    setIsTyping(true);

    const type = () => {
      if (charIndex < line.text.length) {
        setDisplayedText(line.text.slice(0, charIndex + 1));
        charIndex++;
        timeoutRef.current = setTimeout(type, 25 + Math.random() * 25);
      } else {
        setIsTyping(false);
        timeoutRef.current = setTimeout(() => {
          setCurrentLine((c) => c + 1);
        }, 2000);
      }
    };

    timeoutRef.current = setTimeout(type, 800);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [callActive, currentLine]);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background effects - simplified */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary-light mb-6 font-medium"
          >
            ✨ AI-Powered Sales Qualification
          </motion.div>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="text-foreground">
              Your AI
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
              Voice SDR
            </span>
            <br />
            <span className="text-foreground">
              Qualifies Every Lead
            </span>
          </h1>

          <p className="text-lg text-text-muted max-w-xl mb-10 leading-relaxed">
            A real-time conversational AI agent that calls leads, conducts structured qualification, handles objections, and scores prospects — instantly.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#demo"
              className="group relative px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold overflow-hidden transition-all hover:shadow-xl hover:shadow-primary/40 flex items-center gap-2"
            >
              <span className="relative z-10">Play Live Demo</span>
              <ArrowDown className="w-5 h-5 relative z-10 group-hover:translate-y-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#flow"
              className="px-8 py-4 rounded-lg border border-border text-text-muted hover:text-foreground hover:border-primary/50 transition-all font-medium flex items-center gap-2"
            >
              How It Works
              <ArrowDown className="w-5 h-5" />
            </a>
          </div>

          {/* Key stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: "40%", label: "Higher Conversion" },
              { value: "50%", label: "Less SDR Time" },
              { value: "<1s", label: "Response Time" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="group"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-text-dim mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Interactive Call Interface - Cleaner */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative glass rounded-2xl p-8 glow-primary">
            {/* Call header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${callActive ? "bg-success animate-pulse" : "bg-text-dim"}`} />
                <span className="text-sm text-text-muted font-medium">
                  {callActive ? "Live Call in Progress" : "Ready to Connect"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-text-dim" />
                <span className="text-sm font-mono text-text-muted font-semibold">{formatTime(callDuration)}</span>
              </div>
            </div>

            {/* Waveform - Simplified */}
            <div className="flex items-center justify-center gap-1 h-12 mb-6 rounded-lg bg-surface/30 p-2">
              {waveformBars.slice(4, 28).map((i) => (
                <motion.div
                  key={i}
                  className="w-0.5 rounded-full bg-gradient-to-t from-primary via-primary-light to-accent"
                  animate={
                    callActive && isTyping
                      ? {
                          height: [6, Math.random() * 28 + 10, 6],
                        }
                      : { height: 6 }
                  }
                  transition={{
                    duration: 0.5 + Math.random() * 0.3,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: i * 0.04,
                  }}
                  style={{ minHeight: 6 }}
                />
              ))}
            </div>

            {/* Transcript - Cleaner */}
            <div className="space-y-4 max-h-[320px] overflow-y-auto pr-3">
              {transcriptLines.slice(0, currentLine).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${line.speaker === "AI" ? "" : "flex-row-reverse"}`}
                >
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white text-center leading-none ${
                      line.speaker === "AI"
                        ? "bg-gradient-to-r from-primary to-primary-light"
                        : "bg-gradient-to-r from-accent to-accent-light"
                    }`}
                  >
                    {line.speaker === "AI" ? "AI" : "CX"}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-xl text-sm leading-relaxed max-w-xs ${
                      line.speaker === "AI"
                        ? "bg-primary/10 text-foreground rounded-bl-none"
                        : "bg-accent/10 text-foreground rounded-br-none"
                    }`}
                  >
                    {line.text}
                  </div>
                </motion.div>
              ))}

              {/* Currently typing */}
              {currentLine < transcriptLines.length && callActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`flex gap-3 ${transcriptLines[currentLine].speaker === "AI" ? "" : "flex-row-reverse"}`}
                >
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white text-center leading-none ${
                      transcriptLines[currentLine].speaker === "AI"
                        ? "bg-gradient-to-r from-primary to-primary-light"
                        : "bg-gradient-to-r from-accent to-accent-light"
                    }`}
                  >
                    {transcriptLines[currentLine].speaker === "AI" ? "AI" : "CX"}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-xl text-sm leading-relaxed max-w-xs ${
                      transcriptLines[currentLine].speaker === "AI"
                        ? "bg-primary/10 text-foreground rounded-bl-none"
                        : "bg-accent/10 text-foreground rounded-br-none"
                    }`}
                  >
                    {displayedText}
                    {isTyping && <span className="animate-pulse text-primary-light">_</span>}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Live scoring badge */}
            {callActive && currentLine > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center justify-between px-4 py-3 rounded-lg bg-success/10 border border-success/30"
              >
                <span className="text-sm text-success font-medium">✓ Live Qualification Score</span>
                <span className="text-xl font-bold text-success">
                  {Math.min(20 + currentLine * 15, 85)}/100
                </span>
              </motion.div>
            )}
          </div>

          {/* Floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute -top-3 -right-3 px-4 py-2 rounded-lg glass text-xs text-accent-light font-semibold border border-accent/30"
          >
            BANT Qualified
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 }}
            className="absolute -bottom-3 -left-3 px-4 py-2 rounded-lg glass text-xs text-success font-semibold border border-success/30"
          >
            Real-time Scoring
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
                VoiceAI SDR
              </span>
              <p className="text-xs text-text-dim">AI Lead Qualification Agent</p>
            </div>
          </div>

          {/* CTA */}
          <motion.a
            href="#hero"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center gap-2 shadow-lg shadow-primary/30 hover:shadow-xl"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </motion.a>

          {/* Copyright */}
          <div className="text-sm text-text-dim text-center md:text-right">
            <p>Built by Team Idli Mafia</p>
            <p className="mt-1">© {new Date().getFullYear()} VoiceAI. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

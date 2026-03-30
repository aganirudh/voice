"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MessageCircle, Code } from "lucide-react";

const team = [
  {
    name: "Anirudh Agarwal",
    role: "Co-Founder & AI Engineer",
    bio: "Full-stack engineer with deep expertise in AI/ML systems, cloud architecture, and conversational AI platforms.",
    email: "anirudhagarwal11@gmail.com",
    linkedin: "#",
    github: "#",
    initials: "AA",
    gradient: "from-primary to-accent",
  },
  {
    name: "Devansh Gupta",
    role: "Co-Founder & Product Lead",
    bio: "Product strategist and systems architect focused on building scalable SaaS products with AI-first design.",
    email: "#",
    linkedin: "#",
    github: "#",
    initials: "DG",
    gradient: "from-accent to-success",
  },
];

export default function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium mb-4">
            Team Idli Mafia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Meet the{" "}
            <span className="bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
              Team
            </span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            PS: (3.1) AI Lead Qualification Agent
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.2 }}
              className="group"
            >
              <div className="glass rounded-2xl p-8 text-center h-full hover:border-primary/30 transition-all hover:scale-[1.03]">
                {/* Avatar */}
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold group-hover:scale-110 transition-transform shadow-lg`}>
                  {member.initials}
                </div>

                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary-light text-sm font-medium mb-3">{member.role}</p>
                <p className="text-text-muted text-sm leading-relaxed mb-6">{member.bio}</p>

                {/* Social links */}
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={`mailto:${member.email}`}
                    className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center text-text-dim hover:text-primary-light hover:bg-primary/10 transition-all"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                  <a
                    href={member.linkedin}
                    className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center text-text-dim hover:text-accent-light hover:bg-accent/10 transition-all"
                    aria-label={`Connect ${member.name}`}
                  >
                    <MessageCircle className="w-5 h-5" />
                  </a>
                  <a
                    href={member.github}
                    className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center text-text-dim hover:text-foreground hover:bg-surface-lighter transition-all"
                    aria-label={`Portfolio ${member.name}`}
                  >
                    <Code className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

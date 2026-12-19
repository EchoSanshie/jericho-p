"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useCursorGlow } from "./useCursorGlow";

const FEATURES = [
  {
    icon: "/ic_lightning.webp",
    index: "01",
    label: "Craft",
    title: "Modern UI/UX Layouts",
    detail:
      "Responsive interfaces built with semantic HTML, modern CSS, and a system-first eye for detail.",
  },
  {
    icon: "/ic_briefcase.webp",
    index: "02",
    label: "Build",
    title: "Responsive Architecture",
    detail:
      "Component-driven React and Next.js, written for clean code, accessibility, and speed.",
  },
  {
    icon: "/ic_computer.webp",
    index: "03",
    label: "Create",
    title: "Creative Digital Art",
    detail:
      "Brand visuals and motion that give interfaces personality without losing clarity.",
  },
];

type Feature = (typeof FEATURES)[number];

function FeatureItem({ feature }: { feature: Feature }) {
  const glow = useCursorGlow<HTMLDivElement>();

  return (
    <div
      onMouseMove={glow.onMouseMove}
      onMouseLeave={glow.onMouseLeave}
      className="cursor-glow gold-glow group flex items-start gap-3.5 px-5 py-5 md:px-6 md:py-6"
    >
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--border-color)] bg-[var(--glass-background)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft-bg)] md:h-11 md:w-11">
        <Image
          src={feature.icon}
          alt=""
          aria-hidden="true"
          width={160}
          height={160}
          className="icon-adaptive h-4 w-4 md:h-[18px] md:w-[18px] transition-transform duration-300 group-hover:scale-110"
        />
      </span>

      <div className="min-w-0">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-subtle)]">
          {feature.index} · {feature.label}
        </p>
        <p className="mt-1 text-[13px] font-semibold leading-snug tracking-tight text-[var(--foreground)] md:text-sm">
          {feature.title}
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--muted)] md:text-xs">
          {feature.detail}
        </p>
      </div>
    </div>
  );
}

export default function FeaturePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="feature-panel group/panel relative mt-10 md:mt-16 w-full cursor-default overflow-hidden rounded-2xl border border-[var(--border-color)] card-surface transition-[box-shadow,border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--accent)]/40 sm:rounded-3xl"
    >
      <div className="relative grid grid-cols-1 divide-y divide-[var(--border-color)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {FEATURES.map((feature) => (
          <FeatureItem key={feature.title} feature={feature} />
        ))}
      </div>
    </motion.div>
  );
}

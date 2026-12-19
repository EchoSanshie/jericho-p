import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from "framer-motion";
import type { MouseEvent } from "react";
import { useCursorGlow } from "./useCursorGlow";

export default function ProfileCard() {
  const reduceMotion = useReducedMotion();
  const glow = useCursorGlow<HTMLDivElement>();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [11, -11]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-11, 11]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    glow.onMouseMove(event);

    if (reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const { width, height } = rect;
    const absoluteX = event.clientX - rect.left;
    const absoluteY = event.clientY - rect.top;

    x.set((absoluteX - width / 2) / width);
    y.set((absoluteY - height / 2) / height);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    glow.onMouseLeave(event);
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative w-full max-w-[21rem] sm:max-w-[22rem] mx-auto" style={{ perspective: "1200px" }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="accent-frame group relative w-full gold-glow shadow-[var(--shadow-float)] transition-shadow duration-500 hover:shadow-[var(--shadow-card)]"
      >
        <div className="cursor-glow relative overflow-hidden rounded-[calc(clamp(1.35rem,2.6vw,2rem)-1px)] card-surface p-4 sm:p-5">
          {/* ID header */}
          <div className="relative z-20 flex items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md border border-[var(--border-color)] bg-[var(--accent-soft-bg)]">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <circle cx="8.5" cy="11" r="1.8" />
                  <path d="M5.8 16c.5-1.5 1.5-2.2 2.7-2.2s2.2.7 2.7 2.2M14 10h4M14 13h3" strokeLinecap="round" />
                </svg>
              </span>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Portfolio ID
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-2 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[var(--success)]">
              <span className="status-dot" aria-hidden="true" />
              Open to work
            </span>
          </div>

          {/* Portrait */}
          <div
            className="relative z-20 mt-4 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--glass-background)]"
            style={{ transform: "translateZ(24px)" }}
          >
            <Image
              src="/my-photo.webp"
              alt="Portrait of Jericho James Panganiban"
              width={500}
              height={500}
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 288px, (max-width: 1024px) 360px, 540px"
              className="block h-auto max-h-[15rem] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
              Echo / 2026
            </span>
          </div>

          {/* Identity */}
          <div className="relative z-20 mt-4" style={{ transform: "translateZ(18px)" }}>
            <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
              Jericho James Panganiban
            </h2>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted-subtle)]">
              STI College Lipa · BS Information Technology
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-[var(--color-gold)] px-2.5 py-1 text-[10.5px] font-semibold leading-none text-[var(--gold-contrast)]">
                Front-end Web Developer
              </span>
              <span className="rounded-md border border-[var(--border-color)] bg-[var(--panel)] px-2.5 py-1 text-[10.5px] font-medium leading-none text-[var(--muted)]">
                Mobile · secondary
              </span>
            </div>
          </div>

          {/* Meta */}
          <div className="relative z-20 mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-color)] pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted-subtle)]">
            <div>
              <span className="block text-[8px] text-[var(--muted-subtle)]/70">Availability</span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.08em] text-[var(--foreground)]">
                Remote-ready
              </span>
            </div>
            <div>
              <span className="block text-[8px] text-[var(--muted-subtle)]/70">Focus</span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.08em] text-[var(--foreground)]">
                UI Engineering
              </span>
            </div>
          </div>

          {/* Decorative barcode */}
          <div aria-hidden="true" className="relative z-20 mt-3 flex h-4 items-end gap-[2px] opacity-45">
            {[3, 7, 4, 10, 3, 6, 9, 3, 5, 8, 3, 7, 4, 9, 3, 6, 10, 4, 7, 3, 8, 5, 3, 9, 6, 4, 8, 3].map(
              (height, index) => (
                <span
                  key={index}
                  className="w-[2px] rounded-sm bg-[var(--muted-subtle)]"
                  style={{ height: `${height + 4}px` }}
                />
              ),
            )}
          </div>
        </div>

        {/* Edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[clamp(1.35rem,2.6vw,2rem)] ring-1 ring-inset ring-white/[0.06]"
        />
      </motion.div>
    </div>
  );
}

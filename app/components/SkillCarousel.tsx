"use client";

import { useEffect, useRef } from 'react';
import type { FC } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useAnimationFrame, useReducedMotion, useInView, wrap } from 'framer-motion';

export interface Skill {
  name: string;
  image: string;
}

interface SkillCarouselProps {
  skills: Skill[];
  direction?: 'left' | 'right';
  speed?: number;
  /** Accessible name for the carousel region. */
  label?: string;
}

export const SkillCarousel: FC<SkillCarouselProps> = ({ 
  skills, 
  direction = 'left', 
  speed = 30,
  label,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const setWidth = useRef(0);
  const isDragging = useRef(false);
  const reduceMotion = useReducedMotion();
  const inView = useInView(containerRef, { amount: 0.1 });

  const baseX = useMotionValue(0);
  const baseVelocity = (direction === 'left' ? -50 : 50) * (30 / speed);

  useEffect(() => {
    const updateWidth = () => {
      if (setRef.current) {
        setWidth.current = setRef.current.offsetWidth;
        baseX.set(-setWidth.current); 
      }
    };

    updateWidth();
    
    if (setRef.current) {
      const observer = new ResizeObserver(() => updateWidth());
      observer.observe(setRef.current);
      return () => observer.disconnect();
    }
  }, [baseX]);

  useAnimationFrame((t, delta) => {
    // Pause when offscreen or when the user prefers reduced motion.
    if (setWidth.current === 0 || !inView || reduceMotion) return;

    let currentX = baseX.get();
    if (!isDragging.current) {
      currentX += baseVelocity * (delta / 1000);
    }

    const w = setWidth.current;
    
    const wrappedX = wrap(-w * 2, -w, currentX);
    
    baseX.set(wrappedX);
  });

  const sets = [0, 1, 2, 3];

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={label ? `${label} skills` : "Skill carousel"}
      className="relative flex w-full overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--panel)] py-3 md:py-4 cursor-grab active:cursor-grabbing group"
    >
      <motion.div
        className="flex w-max"
        style={{ x: baseX }}
        drag="x"
        onDragStart={() => { isDragging.current = true; }}
        onDragEnd={() => { isDragging.current = false; }}
      >
        {sets.map((setIndex) => (
          <div 
            key={setIndex} 
            ref={setIndex === 0 ? setRef : null}
            aria-hidden={setIndex === 0 ? undefined : true}
            className="flex gap-3 pr-3 md:gap-4 md:pr-4 lg:gap-5 lg:pr-5 w-max"
          >
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 md:space-x-3 rounded-lg border border-[var(--border-color)] bg-[var(--surface)] px-3 py-2 md:px-5 md:py-2.5 transition-colors hover:bg-[var(--glass)] hover:border-[var(--accent)] min-w-max select-none"
              >
                <Image 
                  src={`/${skill.image}`}
                  alt=""
                  aria-hidden="true"
                  width={144}
                  height={144}
                  className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 object-contain pointer-events-none"
                />
                <span className="text-xs md:text-sm font-medium text-[var(--foreground)] font-mono tracking-wide pointer-events-none">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 md:w-16 bg-gradient-to-r from-[var(--panel)] to-transparent z-10"></div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 md:w-16 bg-gradient-to-l from-[var(--panel)] to-transparent z-10"></div>
    </div>
  );
};

'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Users, Award, Presentation } from 'lucide-react';

interface StatItem {
  icon: React.ElementType;
  /** Numeric target value */
  target: number;
  /** Suffix appended after the number, e.g. "+" */
  suffix: string;
  label: string;
  /** Aria-friendly full value description */
  ariaValue: string;
}

const STATS: StatItem[] = [
  {
    icon: Award,
    target: 5,
    suffix: '',
    label: 'Service Pillars',
    ariaValue: 'Five service pillars',
  },
  {
    icon: Users,
    target: 7,
    suffix: '',
    label: 'Industries We Serve',
    ariaValue: 'Seven industries served',
  },
  {
    icon: Presentation,
    target: 6,
    suffix: '',
    label: 'Flexible Engagement Models',
    ariaValue: 'Six flexible engagement models',
  },
];

/** Easing: ease-out cubic */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface CounterProps {
  target: number;
  suffix: string;
  isVisible: boolean;
  duration?: number;
}

function AnimatedCounter({ target, suffix, isVisible, duration = 1800 }: CounterProps) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Run animation only once per page load
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      setCount(Math.round(easedProgress * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible, target, duration]);

  return (
    <span aria-hidden="true">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Respect reduced-motion preference — show final values immediately
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // fire only once per page load
        }
      },
      { threshold: 0.25 }
    );

    if (prefersReducedMotion) {
      setIsVisible(true); // skip animation, show final numbers right away
    } else {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      aria-label="Company statistics"
      className="relative py-20 sm:py-24 bg-[#08090C] border-t border-white/5 overflow-hidden"
    >
      {/* Subtle ambient amber glow centred behind the row */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 w-full max-w-3xl mx-auto rounded-full bg-amber-500/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Divider rule for visual rhythm (mirrors other sections) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 lg:gap-12">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={[
                  'flex flex-col items-center text-center',
                  // Vertical dividers between items on sm+, suppressed on mobile
                  index < STATS.length - 1
                    ? 'sm:border-r sm:border-white/10'
                    : '',
                ].join(' ')}
              >
                {/* Icon + number row */}
                <div className="flex items-center justify-center gap-3">
                  <Icon
                    className="w-8 h-8 sm:w-9 sm:h-9 text-amber-400 shrink-0"
                    aria-hidden="true"
                  />
                  <p
                    className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 tabular-nums"
                    aria-label={stat.ariaValue}
                  >
                    {/* Accessible: screen reader gets ariaValue; sighted users see animation */}
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      isVisible={isVisible}
                      duration={index === 2 ? 2200 : 1800} // slightly longer for 4500
                    />
                  </p>
                </div>

                {/* Label */}
                <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-neutral-400">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

interface ImpactMetric {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  detail: string;
  accent?: boolean;
}

const metrics: ImpactMetric[] = [
  {
    value: 1.5,
    decimals: 1,
    suffix: "M+",
    label: "Rows Migrated",
    detail: "Legacy SQL Server → PostgreSQL",
    accent: true,
  },
  {
    value: 1935,
    suffix: "",
    label: "Bilingual i18n Keys",
    detail: "EN/ID with automated CI checks",
  },
  {
    value: 166,
    suffix: "+",
    label: "Passing Tests",
    detail: "PHPUnit, Flutter & Vitest suites",
  },
  {
    value: 20,
    suffix: "",
    label: "Page Astro 5 Site",
    detail: "Bilingual shipyard corporate web",
  },
  {
    value: 2,
    suffix: "",
    label: "Live Corporate Sites",
    detail: "Public Tbk & maritime profiles",
    accent: true,
  },
];

function AnimatedNumber({
  end,
  decimals = 0,
  suffix = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState<string>("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const startTime = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const current = eased * end;
            if (decimals > 0) {
              setDisplay(current.toFixed(decimals));
            } else {
              setDisplay(Math.round(current).toLocaleString("en-US"));
            }
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function ByTheNumbers() {
  return (
    <section
      aria-label="Engineering Impact By The Numbers"
      className="relative w-full bg-stone-950 text-white py-16 sm:py-20 px-4 sm:px-8 md:px-14 lg:px-20 overflow-hidden border-y-2 border-stone-900"
    >
      {/* Subtle amber ambient glow */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Eyebrow Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-10 pb-5 border-b border-stone-800">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-amber-400">
            <span>✦</span>
            <span>By The Numbers</span>
          </div>
          <p className="font-mono text-xs text-stone-400">
            Verified production engineering metrics from shipped systems
          </p>
        </div>

        {/* 5-Column Editorial Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {metrics.map((m) => (
            <div
              key={m.label}
              className={`group p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                m.accent
                  ? "bg-amber-500/10 border-amber-500/40 hover:border-amber-400"
                  : "bg-stone-900/70 border-stone-800 hover:border-stone-600"
              }`}
            >
              <p
                className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-none mb-2.5 ${
                  m.accent ? "text-amber-400" : "text-white"
                }`}
              >
                <AnimatedNumber
                  end={m.value}
                  decimals={m.decimals}
                  suffix={m.suffix}
                />
              </p>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-stone-100 mb-1">
                {m.label}
              </p>
              <p className="text-[11px] sm:text-xs text-stone-400 leading-snug">
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

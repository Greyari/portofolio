"use client";

import { useRef, useState } from "react";

/**
 * Editorial "Meet the Engineer" Profile Card (Konsep 1)
 * - 4:5 portrait ratio with boutique stone-900 border & amber hard shadow
 * - Hover Duotone/Analog Monochrome -> True Color reveal
 * - Smooth 3D parallax tilt following cursor movement
 * - Floating studio metadata stickers & highlights
 *
 * NOTE: Untuk mengganti dengan foto asli Anda nanti, cukup replace file:
 *       public/images/profile.png
 */
export default function ProfileShowcase() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const ry = (px - 0.5) * 10; // -5deg .. +5deg
    const rx = (0.5 - py) * 10; // -5deg .. +5deg
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const highlights = [
    { value: "1.5M+", label: "Rows Migrated", sub: "SQL Server → PostgreSQL" },
    { value: "5+", label: "Enterprise Systems", sub: "Maritime & Shipyard" },
    { value: "200+", label: "Automated Tests", sub: "PHPUnit, Flutter & Vitest" },
  ];

  return (
    <section
      id="profile"
      className="relative px-4 sm:px-8 md:px-14 lg:px-20 py-20 sm:py-24 bg-stone-50/70 border-t border-stone-200/80 overflow-hidden"
    >
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT: Editorial 4:5 Portrait Card with 3D Tilt & Hover Color Reveal */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-[360px] sm:max-w-[390px] group"
              style={{ perspective: "1000px" }}
            >
              {/* Floating Sticker: Top-Right Availability */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400 text-stone-950 font-mono text-[11px] font-bold uppercase tracking-wider border-2 border-stone-900 shadow-[3px_3px_0_0_#1c1917] absolute -top-4 -right-4 z-30 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span>Open to Collaborate</span>
              </div>

              {/* Floating Sticker: Top-Left Location */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-stone-800 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border-2 border-stone-900 shadow-[3px_3px_0_0_#f59e0b] absolute -top-3 left-4 sm:-left-4 z-30 -rotate-2 group-hover:rotate-0 transition-transform duration-300">
                <span>📍 Batam, ID • UTC+7</span>
              </div>

              {/* Main 3D-Tilted Portrait Frame */}
              <div
                className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border-2 border-stone-900 bg-stone-200 shadow-[8px_8px_0_0_#f59e0b] transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                }}
              >
                {/* Profile Portrait Image (Warm analog duotone -> crisp true color on hover) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile.jpg"
                  alt="Grey Ari Daniel Simatupang — Full-Stack Developer & System Architect"
                  className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${
                    isHovered
                      ? "grayscale-0 sepia-0 contrast-100 scale-[1.03]"
                      : "grayscale-[75%] sepia-[12%] contrast-[1.05] scale-100"
                  }`}
                />

                {/* Subtle bottom editorial gradient */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent pointer-events-none" />

                {/* Bottom Caption Inside Frame */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 z-20">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-300 font-bold">
                      Lead Engineer
                    </p>
                    <p className="font-display text-lg font-bold text-white leading-tight">
                      Grey Ari Daniel S.
                    </p>
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white border border-white/25">
                    {isHovered ? "COLOR" : "HOVER ME"}
                  </span>
                </div>
              </div>

              {/* Floating Sticker: Bottom-Right Role Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 text-amber-400 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border-2 border-amber-400 shadow-lg absolute -bottom-4 right-3 sm:-right-3 z-30 -rotate-2 group-hover:rotate-0 transition-transform duration-300">
                <span>⚡ Full-Stack &amp; System Architect</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Biography, Philosophy & Key Metrics */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-amber-600 mb-3">
              <span>✦</span>
              <span>Meet The Engineer</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight leading-[1.05] mb-5">
              Building scalable systems from{" "}
              <span className="text-amber-500">shipyard floors</span> to{" "}
              <span className="underline decoration-amber-400 decoration-4 underline-offset-4">
                cloud infrastructure
              </span>
              .
            </h2>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed mb-4">
              Hi, I&apos;m <strong className="text-stone-900">Grey Ari Daniel Simatupang</strong> — a Full-Stack Software Engineer and Informatics Engineering graduate from{" "}
              <strong className="text-stone-900">Politeknik Negeri Batam (GPA 3.81 / 4.00)</strong>. I currently work as a{" "}
              <strong className="text-stone-900">Full-Stack Developer &amp; IT Operations at PT ASL Shipyard Indonesia</strong>, following my software engineering internship at{" "}
              <strong className="text-stone-900">PT Kreatif Sistem Indonesia</strong>.
            </p>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
              Experienced in delivering 5+ maritime enterprise systems (VMS, Crewing, HSE/SRP, Safety Training, Ship Agency), leading 1.5M+ row SQL Server → PostgreSQL migrations, shipping 2 bilingual corporate websites (including a public Tbk company), and managing Docker, Microsoft Azure, and on-site IT infrastructure.
            </p>

            {/* Certifications & Education Credentials Strip */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-stone-300 text-stone-800 font-mono text-[11px] font-semibold">
                🎓 Polibatam • GPA 3.81/4.00
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 font-mono text-[11px] font-semibold">
                🏅 CertNexus Fullstack (CFDA)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-stone-300 text-stone-700 font-mono text-[11px] font-semibold">
                🛡️ KnowBe4 Security Awareness
              </span>
            </div>

            {/* 3 Compact Editorial Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-7">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 sm:p-4 rounded-2xl bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#f59e0b]"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-none mb-1">
                    {item.value}
                  </p>
                  <p className="font-mono text-[10px] sm:text-xs font-bold text-stone-800 uppercase tracking-tight">
                    {item.label}
                  </p>
                  <p className="text-[10px] text-stone-500 mt-0.5 hidden sm:block">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Philosophy Callout + Action Links */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-stone-200">
              <p className="font-mono text-xs text-stone-500 italic">
                &ldquo;Clean architecture, measurable impact, zero shortcuts.&rdquo;
              </p>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="/cv/Grey-Ari-Daniel-Simatupang-CV.pdf"
                  download="Grey-Ari-Daniel-Simatupang-CV.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-400 text-stone-950 border-2 border-stone-900 text-xs font-mono font-bold uppercase tracking-wider hover:bg-stone-900 hover:text-amber-400 transition-colors shadow-2xs"
                >
                  <span>Download CV</span>
                  <span>↓</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-stone-950 transition-colors shadow-xs"
                >
                  <span>Start a Conversation</span>
                  <span>→</span>
                </a>
                <a
                  href="https://github.com/Greyari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-mono font-bold uppercase tracking-wider hover:border-stone-900 transition-colors"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

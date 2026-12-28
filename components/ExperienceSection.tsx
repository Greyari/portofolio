"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  company: string;
  subtitle: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "PT ASL Shipyard Indonesia",
    subtitle: "ASL Marine Batam",
    role: "IT Executive (Full-Stack Developer)",
    period: "Jun 2026 — Present",
    location: "Batam, Indonesia",
    current: true,
    summary:
      "Architecting, migrating, and deploying production enterprise systems for maritime and shipyard operations alongside CI/CD infrastructure and on-site IT operations.",
    highlights: [
      "Engineered VMS Core (Live in Production) and led a 1.5M+ row legacy database migration from SQL Server to PostgreSQL with 1,935 EN/ID i18n keys.",
      "Built and refined Crewing System (RBAC, payroll, PII masking, 166 passing tests), SRP & Safety Training (EXIF GPS & watermark queues, QR verification), and Ship Agency Tariff Engine (Gross Tonnage rules, N+1 elimination).",
      "Built additional internal systems including inventory, asset barcode tracking, yard project monitoring, and a reusable Laravel + React starter template.",
      "Shipped two bilingual maritime corporate websites: PT Capitol Nusantara Indonesia Tbk (cani.cemaraintan.id) and PT Sukses Shipyard Indonesia (20-page Astro 5 site, 28 unit tests).",
      "Configured GitHub Actions CI/CD pipelines for multi-yard on-premises Windows/Apache servers, Docker containers, and Microsoft Azure, plus on-site CCTV/LAN/AV IT support.",
    ],
    stack: [
      "Laravel 13",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Astro 5",
      "Docker",
      "Microsoft Azure",
      "GitHub Actions",
    ],
  },
  {
    company: "PT Kreatif Sistem Indonesia",
    subtitle: "Software House & Digital Solutions",
    role: "Software Developer Intern",
    period: "Aug 2025 — Mar 2026",
    location: "Batam, Indonesia",
    summary:
      "Delivered full-stack backend APIs, modern Next.js interfaces, and automated AI customer support workflows for enterprise and commercial clients.",
    highlights: [
      "Developed the Laravel backend for a cross-platform mobile (Flutter) and web HR Information System (HRIS) covering attendance and payroll, deployed on internal Linux/Lubuntu servers.",
      "Built corporate website backend & UI modules with Next.js and integrated an ultra-low-latency Groq AI chatbot for 24/7 automated customer support on Vercel.",
      "Architected a Laravel Customer Loyalty System with automated tier-based ranking driven by transaction history and queue workers.",
    ],
    stack: ["Laravel", "Next.js", "TypeScript", "Flutter", "Groq AI", "MySQL", "Linux / Lubuntu"],
  },
];

const certifications = [
  {
    title: "Fullstack Developer Associate (CertNexus / Logical Operations)",
    issuer: "CertNexus / Logical Operations",
    date: "Jul 2026",
    badge: "Professional Certification",
    featured: true,
  },
  {
    title: "KnowBe4 Security Awareness Training",
    issuer: "KnowBe4",
    date: "Sep 2026",
    badge: "Security Compliance",
  },
  {
    title: "ID Festival (Domain ID Fest)",
    issuer: "Tech Seminar Participant",
    date: "Nov 2024",
    badge: "Web & Domain Ecosystem",
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 86%",
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative px-4 sm:px-8 md:px-14 lg:px-20 py-24 sm:py-28 bg-stone-50/70 border-b border-stone-200/80 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          ref={headingRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b-2 border-stone-900 opacity-0"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-amber-600 mb-3">
              <span>✦</span>
              <span>Career Journey &amp; Credentials</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold text-stone-900 uppercase tracking-tight leading-[0.95]">
              Experience &amp;
              <br />
              <span className="text-amber-500">Education</span>
            </h2>
          </div>

          <a
            href="/cv/Grey-Ari-Daniel-Simatupang-CV.pdf"
            download="Grey-Ari-Daniel-Simatupang-CV.pdf"
            className="inline-flex items-center gap-2.5 self-start lg:self-auto px-5 py-3 rounded-full bg-stone-900 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-stone-950 transition-colors shadow-[4px_4px_0_0_#f59e0b]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"
              />
            </svg>
            <span>Download Full CV (PDF)</span>
          </a>
        </div>

        {/* PART 1: Work Experience Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-stone-300 space-y-10 mb-16">
          {experiences.map((exp) => (
            <div key={exp.company} className="relative">
              {/* Timeline Node Dot */}
              <div
                className={`absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full border-2 border-stone-900 ${
                  exp.current
                    ? "bg-amber-500 ring-4 ring-amber-200"
                    : "bg-white"
                }`}
              />

              {/* Experience Card */}
              <div className="rounded-3xl bg-white border-2 border-stone-900 p-6 sm:p-8 shadow-[6px_6px_0_0_#1c1917] transition-transform duration-300 hover:-translate-y-0.5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 pb-4 border-b border-stone-200/80">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 font-mono text-[10px] font-bold uppercase tracking-wider border border-stone-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-pulse" />
                          Current Role
                        </span>
                      )}
                      <span className="font-mono text-xs font-semibold text-stone-500">
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm font-bold text-amber-700 mt-1">
                      {exp.company}{" "}
                      <span className="text-stone-400 font-normal">
                        ({exp.subtitle})
                      </span>
                    </p>
                  </div>

                  <span className="inline-flex items-center self-start px-3.5 py-1.5 rounded-full bg-stone-900 text-amber-400 font-mono text-xs font-bold whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-5">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-stone-700 leading-relaxed"
                    >
                      <span className="text-amber-500 font-bold mt-0.5 shrink-0">
                        ✦
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-stone-100">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-stone-100 text-stone-800 border border-stone-200/80 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PART 2: Education & Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Card (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-stone-900 text-white border-2 border-stone-900 p-6 sm:p-8 shadow-[6px_6px_0_0_#f59e0b] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-400">
                  ✦ Education
                </span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-amber-500 text-stone-950 font-extrabold">
                  GPA 3.81 / 4.00
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-1.5">
                Politeknik Negeri Batam
              </h3>
              <p className="font-mono text-xs text-stone-400 mb-4">
                Batam State Polytechnic • Aug 2023 — Aug 2026
              </p>

              <p className="text-stone-200 text-sm sm:text-base font-medium leading-relaxed mb-3">
                Associate Degree (D3) in Informatics Engineering
              </p>
              <p className="text-stone-400 text-xs leading-relaxed mb-5">
                <strong className="text-amber-400 font-mono uppercase text-[10px] tracking-wider">
                  Final Project:
                </strong>{" "}
                Design and Development of an Employee Information System
                (Recruitment and Transfer) for an IT Service Company.
              </p>
            </div>

            <div className="pt-5 border-t border-stone-800">
              <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400 mb-2.5">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Programming Algorithms",
                  "Computer Networks",
                  "Web & Mobile Dev",
                  "Database Systems",
                  "IoT Systems",
                ].map((course) => (
                  <span
                    key={course}
                    className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-stone-800 text-stone-200 border border-stone-700"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Column (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-white border-2 border-stone-900 p-6 sm:p-8 shadow-[6px_6px_0_0_#1c1917] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-600">
                  ✦ Certifications &amp; Credentials
                </span>
                <span className="font-mono text-[11px] text-stone-500">
                  {certifications.length} Verified
                </span>
              </div>

              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className={`p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      cert.featured
                        ? "bg-amber-50/80 border-amber-400"
                        : "bg-stone-50/80 border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <div>
                      <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-white px-2.5 py-0.5 rounded-full border border-amber-200 mb-1.5">
                        {cert.badge}
                      </span>
                      <h4 className="font-display text-lg font-bold text-stone-900 leading-snug">
                        {cert.title}
                      </h4>
                      <p className="font-mono text-xs text-stone-600 mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>

                    <span className="font-mono text-xs font-bold text-stone-800 bg-white px-3 py-1.5 rounded-full border border-stone-300 self-start sm:self-center shrink-0">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

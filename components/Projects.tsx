"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectModal, { ProjectData } from "@/components/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export interface ExtendedProjectData extends ProjectData {
  id: string;
  image: string;
  brushColor: string;
  roleBadge: string;
}

const projects: ExtendedProjectData[] = [
  // ─── GROUP 1: PT ASL SHIPYARD INDONESIA (Jun 2026 – Present) ───────────────
  {
    id: "01",
    title: "VMS Core — Visitor Management",
    roleBadge: "Live in Production",
    desc: "Active multi-yard visitor & vessel crew access control system (Live in Production). Led 1.5M+ row SQL Server → PostgreSQL migration, 1,935 EN/ID i18n keys, continuous-form visitor pass printing, and multi-yard CI/CD.",
    detailedDesc:
      "Enterprise Visitor Management System (VMS Core) engineered and deployed for PT ASL Shipyard Indonesia (ASL Marine Batam). Handles gate check-in/out for visitors and vessel crews, continuous-form visitor pass printing, shift audit trails, streaming PDF/Excel exports, and multi-yard CI/CD via GitHub Actions self-hosted runners.",
    highlights: [
      "Led 1.5M+ row legacy migration (SQL Server → PostgreSQL): ~1.21M historical records, ~147K visitors, ~110K visit logs, and ~18K crew placements",
      "Full bilingual support (EN/ID) with 1,935 i18n keys and automated CI checks (npm run i18n:check)",
      "Streaming PDF & Excel reporting, resolved 1,474-location truncation bug, and automated vessel reclassification",
      "Multi-yard on-premises GitHub Actions CI/CD & Docker containerization architecture",
    ],
    challenge:
      "Migrating 1.5M+ legacy rows with complex relational constraints, crew/vessel unique keys, and zero-downtime multi-yard deployment requirements.",
    solution:
      "Phased migration scripts with strict integrity validation & auto check-out handling, React 19 + TanStack Query + shadcn/Radix frontend, and Laravel 13 + PostgreSQL backend.",
    tags: ["React 19", "TypeScript", "Laravel 13", "PostgreSQL", "Docker", "GitHub Actions"],
    period: "Jun 2026 — Present",
    type: "PT ASL Shipyard",
    featured: true,
    image: "/images/projects/vms-core.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "02",
    title: "Crewing System — Crew Management",
    roleBadge: "Enterprise Internal",
    desc: "Maritime crew management, fleet assignments, attendance, and payroll platform built with Laravel 13 + React 19 featuring RBAC (Admin, Finance, Director), PII masking (NIK/NPWP/BPJS), Azure Blob, and 166 passing tests.",
    detailedDesc:
      "Enterprise maritime crewing platform at PT ASL Shipyard Indonesia featuring role-based access control (Admin, Finance, Director), payroll & attendance workflows, sensitive personal data masking, and filtered assignment CSV exports.",
    highlights: [
      "Maintained 166 passing automated tests with GitHub Actions CI migrated to SQLite in-memory",
      "Multi-tier RBAC (Admin, Finance, Director) & PII masking (NIK, NPWP, BPJS)",
      "Safe vessel deletion guard (blocked while active), crew reactivation, and filtered CSV exports",
      "Docker deployment (nginx + supervisord) with document storage on Azure Blob Storage",
    ],
    challenge:
      "Safeguarding active vessel crew assignment integrity while strictly masking sensitive employee personal data.",
    solution:
      "Laravel Passport OAuth2, Zod + React Hook Form validation, granular RBAC policies, and comprehensive demo seeders.",
    tags: ["Laravel 13", "React 19", "Passport", "Azure Blob", "Docker", "i18next"],
    period: "Jun 2026 — Present",
    type: "PT ASL Shipyard",
    featured: true,
    image: "/images/projects/crewing-system.svg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari",
  },
  {
    id: "03",
    title: "Agency — Ship Tariff & Invoicing",
    roleBadge: "Enterprise Internal",
    desc: "Automated ship agency tariff calculation engine based on Gross Tonnage (Port dues, Pilotage, Light dues, VTS, Escort Tug), quotations, multi-currency dashboard (USD/MYR/SGD), and Docker on Azure App Service.",
    detailedDesc:
      "Ship agency operations platform automating port tariff calculations by vessel Gross Tonnage (including tug + barge combinations) using tiered, block GT, hourly, and custom formulas, with N+1 query elimination and Azure container deployment.",
    highlights: [
      "Automated Gross Tonnage tariff engine for Port dues, Pilotage, Light dues, VTS, and Escort Tug",
      "Operational dashboard tracking vessel calls, issued invoices, and USD/MYR/SGD exchange rates",
      "Performance optimization: eliminated N+1 queries, dead code cleanup, and debugged Azure App Service Docker deployment",
    ],
    challenge:
      "Supporting diverse maritime tariff formulas (block GT, tiered, hourly) while resolving container crash-loops on Azure App Service.",
    solution:
      "Modular tariff rule engine in Laravel 13, eager-loading to eliminate N+1 queries, and hardened Docker entrypoint scripts.",
    tags: ["Laravel 13", "React 19", "React Flow", "Docker", "Azure App Service", "DomPDF"],
    period: "Oct — Dec 2026",
    type: "PT ASL Shipyard",
    featured: true,
    image: "/images/projects/agency-tariff.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },
  {
    id: "04",
    title: "PT Capitol Nusantara Indonesia Tbk",
    roleBadge: "Company Profile • Tbk",
    desc: "Public maritime company profile (IDX: CANI) live at cani.cemaraintan.id — bespoke editorial design, bilingual EN/ID, fleet catalog with PDF specs, Media Center, and investor relations reports.",
    detailedDesc:
      "Ground-up redesign and production build of a publicly listed (Tbk) maritime shipping company's corporate website. Includes bilingual EN/ID support, Media Center (press releases & news), fleet catalog with technical PDF specs, Board profiles, and financial reports.",
    highlights: [
      "Live in production (cani.cemaraintan.id) hosted on Microsoft Azure Static Web Apps",
      "Full bilingual EN/ID experience, Media Center, fleet showcase & Tbk investor relations portal",
      "Responsive WebP image optimization, iPhone mobile navbar polish, SEO sitemap, and 0 oxlint errors",
    ],
    tags: ["React 19", "Vite", "Tailwind v4", "Framer Motion", "Lenis", "Azure SWA"],
    period: "Oct — Dec 2026",
    type: "PT ASL Shipyard",
    featured: true,
    image: "/images/projects/compro-cani.jpg",
    brushColor: "#292524",
    link: "https://cani.cemaraintan.id/",
    github: "https://github.com/Greyari",
  },
  {
    id: "05",
    title: "PT Sukses Shipyard Indonesia",
    roleBadge: "Company Profile • 20 Pages",
    desc: "Transformed a static PDF company profile into a 20-page bilingual (EN/ID) corporate website using Astro 5, GSAP, Three.js, 28 Vitest unit tests, Playwright & Lighthouse CI on Azure SWA.",
    detailedDesc:
      "Multi-page bilingual corporate web platform (20 pages) for a shipyard and precast concrete company, showcasing precast products, ready-mix, shipyard facilities, and 35 completed projects with automated QA.",
    highlights: [
      "20 bilingual pages covering precast, ready-mix, shipyard facilities, and a 35-project portfolio",
      "Automated CI/CD pipeline: 0 astro check errors, 28 Vitest unit tests, Playwright & Lighthouse CI",
      "Cinematic scroll choreography with GSAP, Three.js, and Lenis smooth scrolling",
    ],
    tags: ["Astro 5", "Tailwind CSS", "GSAP", "Three.js", "Vitest", "Azure SWA"],
    period: "Oct — Dec 2026",
    type: "PT ASL Shipyard",
    featured: true,
    image: "/images/projects/compro-ssi.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "06",
    title: "HSE Report / SRP Platform",
    roleBadge: "Enterprise Internal",
    desc: "Safety Reporting Platform supporting anonymous & registered hazard reports with automated EXIF metadata validation (GPS & timestamp), queued image watermarking, and management triage dashboards.",
    detailedDesc:
      "Enterprise Safety Reporting Platform (SRP) built to strengthen workplace safety culture. Validates field evidence authenticity through photo EXIF GPS & timestamp extraction, applies automatic watermarks via background queues, and provides Recharts safety analytics.",
    highlights: [
      "Automated photo evidence validation reading EXIF metadata (GPS coordinates & capture time) via exifr",
      "Asynchronous image watermarking powered by Laravel Queue Workers & Intervention Image",
      "Recharts safety analytics dashboard, DomPDF reports, Azure Blob storage, and custom SRP branding",
    ],
    tags: ["Laravel 13", "React 19", "EXIF GPS", "Recharts", "Azure Blob", "DomPDF"],
    period: "Sep — Nov 2026",
    type: "PT ASL Shipyard",
    featured: true,
    image: "/images/projects/hse-report.jpg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari",
  },
  {
    id: "07",
    title: "Safety Training & Golden Template",
    roleBadge: "Enterprise Standard",
    desc: "Audited and standardized K3 safety training portal using a reusable Laravel + React internal starter kit ('Golden Template'), mobile-first card tables, QR Code verification, Altcha, and 0 vulnerabilities.",
    detailedDesc:
      "Workplace safety training & certification portal audited and standardized against an internal reusable Golden Template architecture, featuring QR Code certificate verification, Altcha bot protection, and responsive mobile card layouts.",
    highlights: [
      "Full UI & architectural standardization using an internal Laravel + React starter kit (Golden Template)",
      "QR Code certification verification, Altcha anti-bot protection, and mobile-first responsive tables",
      "Zero-vulnerability composer audit and comprehensive documentation across both repos",
    ],
    tags: ["Laravel 13", "React 19", "Passport", "QR Code", "Altcha", "shadcn/ui"],
    period: "Oct — Dec 2026",
    type: "PT ASL Shipyard",
    image: "/images/projects/safety-training.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },

  // ─── GROUP 2: PT KREATIF SISTEM INDONESIA (Aug 2025 – Mar 2026, Intern) ────
  {
    id: "08",
    title: "HR Information System (HRIS)",
    roleBadge: "Internship • Backend",
    desc: "Cross-platform mobile & web HRIS backend (Laravel + Flutter) covering employee records, field attendance, and automated payroll, deployed on internal Linux/Lubuntu servers.",
    detailedDesc:
      "Enterprise HRIS solution developed during my internship at PT Kreatif Sistem Indonesia, connecting a Flutter mobile attendance app with a Laravel web admin portal for payroll and HR administration on an internal Linux/Lubuntu server.",
    highlights: [
      "Stateless RESTful API with token authentication syncing real-time Flutter mobile attendance",
      "Automated payroll calculation, shift attendance recaps, and employee lifecycle management",
      "Self-managed deployment and administration on internal Linux / Lubuntu servers",
    ],
    tags: ["Laravel", "Flutter", "MySQL", "Linux / Lubuntu", "REST API"],
    period: "Aug 2025 — Mar 2026",
    type: "PT Kreatif Sistem",
    image: "/images/projects/hris-system.jpg",
    brushColor: "#292524",
    github: "https://github.com/Greyari",
  },
  {
    id: "09",
    title: "Corporate Website & Groq AI",
    roleBadge: "Internship • Full-Stack",
    desc: "Modern corporate web platform built with Next.js and an ultra-low-latency Groq AI chatbot for automated 24/7 customer support, deployed on Vercel.",
    detailedDesc:
      "Built backend API routes and modern frontend UI modules with Next.js, integrating a streaming Groq AI assistant grounded on company services for instant 24/7 visitor support.",
    highlights: [
      "Ultra-low-latency streaming Groq AI integration for automated customer support",
      "Modern Next.js + TypeScript architecture with strong SEO and responsive UX",
      "Edge deployment and caching on Vercel",
    ],
    tags: ["Next.js", "TypeScript", "Groq AI", "Tailwind CSS", "Vercel"],
    period: "Aug 2025 — Mar 2026",
    type: "PT Kreatif Sistem",
    image: "/images/projects/corporate-groq-ai.svg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "10",
    title: "Customer Loyalty System",
    roleBadge: "Internship • Backend",
    desc: "Architected a Laravel backend loyalty engine with automated tier-based ranking from transaction history to boost customer retention and repeat orders.",
    detailedDesc:
      "Backend loyalty engine developed at PT Kreatif Sistem Indonesia that asynchronously scores customer transaction histories via Laravel Queue Workers to trigger automatic tier upgrades (Bronze, Silver, Gold, Platinum).",
    highlights: [
      "Automated point accumulation & tier-based ranking engine driven by transaction history",
      "Asynchronous job processing via Laravel Queue Workers keeping checkout fast",
      "Indexed relational schema designed for customer retention analytics",
    ],
    tags: ["Laravel", "PHP", "MySQL", "Queue Workers", "REST API"],
    period: "Aug 2025 — Mar 2026",
    type: "PT Kreatif Sistem",
    image: "/images/projects/loyalty-system.svg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari",
  },

  // ─── GROUP 3: PERSONAL PROJECTS ────────────────────────────────────────────
  {
    id: "11",
    title: "Personal Finance Tracker",
    roleBadge: "Personal • Mobile App",
    desc: "Cross-platform shared finance mobile app built with Flutter and Firebase Firestore tracking income, expenses, saving goals, and investments — 0 analyzer issues & 32/32 passing unit tests.",
    detailedDesc:
      "Personal mobile app designed for couples to manage shared finances in real time, cleanly separating income, daily spending, saving goals, and investment allocations with transparent net balance calculations.",
    highlights: [
      "Real-time multi-device synchronization powered by Firebase Firestore",
      "Strict cashflow logic: remaining balance = income − expenses − savings − investments",
      "0 flutter analyze issues and 32/32 passing automated unit tests",
    ],
    tags: ["Flutter", "Dart", "Firebase", "Firestore", "Unit Testing"],
    period: "Nov — Dec 2026",
    type: "Personal",
    image: "/images/projects/finance-tracker.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },
  {
    id: "12",
    title: "ChurchStage — Lyrics Presenter",
    roleBadge: "Personal • Desktop App",
    desc: "Free native Windows stage-lyric presentation desktop app in C# .NET 8 WPF (MVVM), LibVLCSharp, and SQLite with motion video backgrounds, text animations, and automatic luma-keying.",
    detailedDesc:
      "Native desktop presentation software engineered as a free alternative to paid subscription tools like ProPresenter. Supports real-time motion video playback via LibVLCSharp, smooth lyric transitions, and automatic luma-keying for black-background lyric videos.",
    highlights: [
      "Built with C# .NET 8 WPF and clean MVVM architecture (CommunityToolkit)",
      "Real-time motion background playback via LibVLCSharp & local SQLite song database",
      "Automatic luma-keying for seamlessly overlaying black-background lyric videos on stage",
    ],
    tags: ["C#", ".NET 8 WPF", "MVVM", "LibVLCSharp", "SQLite"],
    period: "Oct — Dec 2026",
    type: "Personal",
    image: "/images/projects/church-presenter.jpg",
    brushColor: "#292524",
    github: "https://github.com/Greyari/church-presenter",
  },

  // ─── GROUP 4: FREELANCE PROJECTS ───────────────────────────────────────────
  {
    id: "13",
    title: "Abnormality Management App",
    roleBadge: "Freelance • Manufacturing",
    desc: "Manufacturing production line abnormality reporting system built with .NET C# and SQL Server featuring multi-role verification workflows and real-time dashboards.",
    detailedDesc:
      "Industrial manufacturing web application designed to reduce factory downtime through structured multi-role incident escalation from line operators to shift supervisors and plant managers.",
    highlights: [
      "3-tier multi-role verification workflow (Operator → Supervisor → Plant Manager)",
      "Real-time operational dashboards and full audit trails on Microsoft SQL Server",
      "Domain-oriented .NET / ASP.NET C# architecture using repository pattern",
    ],
    tags: [".NET", "ASP.NET", "C#", "SQL Server", "Enterprise"],
    period: "2025",
    type: "Freelance",
    image: "/images/projects/abnormality-app.svg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "14",
    title: "POS & PC Builder System",
    roleBadge: "Freelance • E-Commerce",
    desc: "Full-stack POS and inventory platform featuring an interactive custom PC builder with automatic CPU socket & TDP compatibility validation and Midtrans payment gateway integration.",
    detailedDesc:
      "Retail computer e-commerce and point-of-sale platform featuring real-time verification of CPU sockets, motherboard chipsets, and PSU TDP wattage during custom PC builds, integrated with Midtrans digital payments.",
    highlights: [
      "Real-time hardware compatibility engine validating CPU sockets, form factors, and TDP limits",
      "Secure Midtrans payment gateway & webhook integration",
      "Deployed on Railway with Cloudinary media asset storage",
    ],
    tags: ["Laravel", "MySQL", "Midtrans", "Railway", "Cloudinary"],
    period: "2025",
    type: "Freelance",
    image: "/images/projects/pos-pc-builder.jpg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari",
  },
  {
    id: "15",
    title: "Digital Wedding Invitation",
    roleBadge: "Freelance • Mobile Web",
    desc: "Responsive, mobile-first interactive wedding invitation web app crafted with React, Vite, Tailwind CSS, and Framer Motion — featuring countdowns, maps, and RSVP wishes on Vercel.",
    detailedDesc:
      "Freelance digital wedding invitation prioritizing romantic editorial aesthetics and instant mobile loading performance, built using multi-agent collaboration workflows.",
    highlights: [
      "Editorial mobile-first layout with fluid Framer Motion transitions",
      "Event countdown timer, interactive location maps, photo gallery, and RSVP guestbook",
      "Fast global edge deployment on Vercel",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    period: "Nov — Dec 2026",
    type: "Freelance",
    image: "/images/projects/undangan-digital.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari/e-undangan",
  },

  // ─── GROUP 5: ACADEMIC & IOT ───────────────────────────────────────────────
  {
    id: "16",
    title: "Smart Parking & IoT (Sparking)",
    roleBadge: "Academic • AI & IoT",
    desc: "Real-time parking monitoring platform built with Laravel, YOLOv8, and Raspberry Pi featuring admin camera polygon drawing, Brevo email alerts, Cloudflare tunneling, Railway & Cloudinary.",
    detailedDesc:
      "End-to-end computer vision and IoT platform pairing YOLOv8 on Raspberry Pi edge hardware with a Laravel web dashboard. Admins can draw custom parking slot polygons directly over camera feeds with Brevo notifications and Cloudflare tunneling.",
    highlights: [
      "Real-time YOLOv8 slot occupancy detection + interactive admin polygon drawing tool",
      "Automated Brevo email notifications, Cloudinary image storage, and Cloudflare tunneling",
      "Raspberry Pi edge inference synced with cloud Laravel dashboard on Railway",
    ],
    tags: ["Laravel", "YOLOv8", "Raspberry Pi", "Brevo", "Cloudflare", "Railway"],
    period: "Feb — Jul 2025",
    type: "Academic",
    image: "/images/projects/parking-smart.jpg",
    brushColor: "#292524",
    github: "https://github.com/Greyari",
  },
  {
    id: "17",
    title: "Smart Inventory with RFID",
    roleBadge: "Academic • Hardware IoT",
    desc: "Web inventory platform integrated with physical RFID RC522 readers for automated asset tracking, equipment borrowing workflows, and real-time stock visibility.",
    detailedDesc:
      "Hardware-to-web inventory solution linking RFID readers via a serial port bridge listener to a Laravel API backend for touchless equipment check-in and check-out.",
    tags: ["Laravel", "RFID", "MySQL", "IoT", "ESP32"],
    period: "Aug — Dec 2024",
    type: "Academic",
    image: "/images/projects/smart-rfid.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
];

// ─── Single Two26-Style Portrait Project Card ──────────────────────────────────
function ProjectCard({
  project,
  onOpenModal,
}: {
  project: ExtendedProjectData;
  index?: number;
  onOpenModal: (p: ExtendedProjectData) => void;
}) {
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const brushPathRef = useRef<SVGPathElement>(null);
  const pathLengthRef = useRef<number>(2400);
  const [hovered, setHovered] = useState(false);

  // Initialize SVG brush path strictly hidden so it NEVER appears colored before hover
  useEffect(() => {
    const path = brushPathRef.current;
    if (!path) return;
    const len = path.getTotalLength() || 2400;
    pathLengthRef.current = len;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len,
      strokeWidth: 0,
      opacity: 0,
    });
  }, []);

  const handleMouseEnter = () => {
    setHovered(true);
    const path = brushPathRef.current;
    if (!path) return;
    gsap.killTweensOf(path);
    gsap.to(path, {
      opacity: 1,
      strokeDashoffset: 0,
      strokeWidth: 860,
      duration: 0.95,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    const path = brushPathRef.current;
    if (!path) return;
    const len = pathLengthRef.current;
    gsap.killTweensOf(path);
    gsap.to(path, {
      strokeDashoffset: len,
      strokeWidth: 0,
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
    });
  };

  return (
    <div
      ref={cardWrapRef}
      style={{ perspective: "1200px" }}
      className="group flex flex-col cursor-pointer select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenModal(project)}
    >
      {/* Tall Portrait Image Container (`.project-card-img-wrapper` in Two26) */}
      <div className="relative w-full aspect-[4/5] rounded-[30px] overflow-hidden border-2 border-stone-900 bg-stone-100 shadow-[6px_6px_0_0_#1c1917] transition-all duration-300">
        {/* LAYER 1: Framed Generated Project UI Preview */}
        <div className="absolute inset-0 bg-stone-50 flex flex-col justify-between p-5">
          {/* Subtle architectural blueprint grid */}
          <div className="absolute inset-0 bg-grid-subtle opacity-40 pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold text-stone-800 bg-white px-3 py-1 rounded-full border border-stone-300 shadow-2xs">
              PROJECT /{project.id}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 truncate max-w-[155px]">
              {project.roleBadge}
            </span>
          </div>

          {/* Center UI Mockup Preview Window */}
          <div className="relative z-10 my-auto w-full flex flex-col items-center justify-center py-2">
            <div className="w-full rounded-2xl border-2 border-stone-900 bg-white shadow-[4px_4px_0_0_rgba(28,25,23,0.12)] overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
              {/* Minimal Browser Chrome Bar */}
              <div className="h-6 bg-stone-100 border-b border-stone-200 px-3 flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-stone-300" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-stone-300" />
                <span className="ml-auto font-mono text-[9px] text-stone-500 font-semibold truncate max-w-[140px]">
                  {project.period}
                </span>
              </div>
              {/* Generated UI Visual */}
              <div className="relative w-full aspect-[16/10] bg-stone-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} UI preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Bottom Tech Pills */}
          <div className="relative z-10 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white text-stone-700 border border-stone-300 font-medium"
              >
                {t}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-stone-900 text-amber-400 font-bold">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* LAYER 2: Two26 Studio SVG Brush-Stroke Wipe Layer on Hover */}
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
          fill="none"
        >
          <path
            ref={brushPathRef}
            d="M -60 60 C 120 -20, 280 140, 460 80 C 310 220, 90 200, -60 320 C 140 380, 310 290, 460 440"
            stroke={project.brushColor}
            strokeWidth="0"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
        </svg>

        {/* LAYER 3: Solid Non-Transparent Hover Reveal Card */}
        <div
          style={{
            backgroundColor: project.brushColor,
          }}
          className={`absolute inset-0 z-30 p-7 flex flex-col justify-between transition-all duration-300 ease-out ${
            hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          } ${project.brushColor === "#f59e0b" || project.brushColor === "#d97706" ? "text-stone-950" : "text-white"}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-stone-950 text-amber-400 font-bold border border-white/20 truncate">
              {project.type}
            </span>
            <span className="font-mono text-xs font-semibold opacity-90 shrink-0">{project.period}</span>
          </div>

          <div className="my-auto">
            <p className="font-mono text-[11px] uppercase tracking-widest opacity-80 mb-2 font-bold">
              {project.roleBadge}
            </p>
            <h4 className="font-display text-2xl font-bold leading-snug mb-3">
              {project.title}
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed opacity-95 line-clamp-4">
              {project.desc}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-current/20">
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              View Case Study
            </span>
            <span className="w-8 h-8 rounded-full bg-stone-900 text-amber-400 flex items-center justify-center font-bold shadow-sm">
              ↗
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer (`.project-detail` in Two26 Studio) */}
      <div className="pt-4 px-1 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-stone-900 text-amber-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
            {project.id}
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold text-stone-900 truncate group-hover:text-amber-600 transition-colors">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-amber-600 font-medium truncate">
              {project.type} • {project.tags.slice(0, 2).join(" & ")}
            </p>
          </div>
        </div>

        <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 shadow-xs group-hover:bg-stone-900 group-hover:text-amber-400 group-hover:rotate-45 transition-all duration-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.3} className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─── Main Selected Works Component ────────────────────────────────────────────
export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>("All");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ExtendedProjectData | null>(null);

  const categories = [
    { id: "All", label: "All", count: projects.length },
    {
      id: "PT ASL Shipyard",
      label: "PT ASL Shipyard",
      count: projects.filter((p) => p.type === "PT ASL Shipyard").length,
    },
    {
      id: "PT Kreatif Sistem",
      label: "PT Kreatif Sistem",
      count: projects.filter((p) => p.type === "PT Kreatif Sistem").length,
    },
    {
      id: "Personal",
      label: "Personal",
      count: projects.filter((p) => p.type === "Personal").length,
    },
    {
      id: "Freelance",
      label: "Freelance",
      count: projects.filter((p) => p.type === "Freelance").length,
    },
    {
      id: "Academic",
      label: "Academic",
      count: projects.filter((p) => p.type === "Academic").length,
    },
  ];

  const filteredByCategory =
    filter === "All" ? projects : projects.filter((p) => p.type === filter);
  const visibleProjects =
    showAll || filter !== "All" ? filteredByCategory : filteredByCategory.slice(0, 6);

  // Refresh GSAP ScrollTrigger & Lenis whenever project grid height changes
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
      const lenis = (window as unknown as { __lenis?: { resize?: () => void } }).__lenis;
      lenis?.resize?.();
    }, 80);
    return () => clearTimeout(timer);
  }, [showAll, filter]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative px-4 sm:px-8 md:px-14 lg:px-20 py-28 bg-white overflow-hidden"
    >
      {/* Header (Two26 Studio "FEATURED PROJECTS" + "SELECTED WORKS") */}
      <div ref={headingRef} className="max-w-6xl mx-auto mb-16 text-center opacity-0">
        <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-amber-600 mb-3">
          <span>✦</span>
          <span>Featured Projects &amp; Career Works</span>
        </div>

        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-stone-900 uppercase tracking-tight leading-[0.95] mb-8">
          Selected
          <br />
          <span className="text-amber-500">Works</span>
        </h2>

        {/* Grouped Filter Tabs Matching CV Structure */}
        <div className="inline-flex flex-wrap justify-center gap-1.5 sm:gap-2 p-1.5 rounded-3xl sm:rounded-full bg-stone-100 border border-stone-200/80">
          {categories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => {
                  setFilter(cat.id);
                  if (cat.id === "All") {
                    setShowAll(true);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-stone-900 text-amber-400 font-bold shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    active ? "bg-amber-400/20 text-amber-300" : "bg-stone-200/80 text-stone-500"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Portrait Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {visibleProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>

        {/* Bottom CTA Block */}
        <div className="mt-24 pt-16 border-t border-stone-200/80 text-center relative max-w-4xl mx-auto">
          <div className="relative inline-block mb-10 px-4">
            <span className="hidden sm:inline-block absolute -top-5 left-[8%] -rotate-6 px-3.5 py-1 rounded-full bg-stone-900 text-white font-mono text-xs font-bold shadow-md z-10">
              The plot thickens
            </span>
            <span className="hidden sm:inline-block absolute top-[45%] -right-12 md:-right-20 rotate-6 px-3.5 py-1 rounded-full bg-stone-900 text-amber-400 font-mono text-xs font-bold shadow-md z-10">
              17+ Systems Built
            </span>
            <span className="hidden sm:inline-block absolute -bottom-4 left-[28%] -rotate-3 px-3.5 py-1 rounded-full bg-stone-900 text-white font-mono text-xs font-bold shadow-md z-10">
              Production ready
            </span>

            <h3 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-amber-500 uppercase leading-[1.02] tracking-tight">
              We could keep going,
              <br />
              <span className="text-stone-900">
                {showAll
                  ? "and more are on my GitHub."
                  : `there are ${projects.length} projects in total.`}
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {filter === "All" && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-all shadow-md group cursor-pointer"
              >
                <span>
                  {showAll
                    ? "Show Featured Only (6)"
                    : `View All Projects (${projects.length})`}
                </span>
                <span className="w-8 h-8 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center group-hover:rotate-45 transition-transform">
                  ↗
                </span>
              </button>
            )}

            <a
              href="https://github.com/Greyari"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:border-amber-400 hover:text-amber-600 transition-all"
            >
              <span>GitHub Archive (@Greyari)</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

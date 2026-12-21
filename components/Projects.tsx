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
    desc: "Sistem kontrol akses tamu & kru kapal multi-yard (Live in Production). Migrasi 1,5 juta+ baris data SQL Server → PostgreSQL, 1.935 key i18n EN/ID, cetak visitor pass continuous form, dan CI/CD per yard.",
    detailedDesc:
      "Sistem Visitor Management System (VMS Core) berskala enterprise di PT ASL Shipyard Indonesia (ASL Marine Batam). Mencakup check-in/out tamu dan kru kapal, cetak visitor pass continuous form, audit trail shift, streaming export PDF/Excel, serta pipeline CI/CD GitHub Actions self-hosted runner per yard.",
    highlights: [
      "Migrasi 1,5 juta+ baris data legacy (SQL Server → PostgreSQL): ~1,21 juta riwayat, ~147 ribu visitor, ~110 ribu kunjungan, ~18 ribu data kru",
      "Bilingual EN/ID menyeluruh dengan 1.935 key i18n & otomatis dicek di CI (npm run i18n:check)",
      "Export PDF & Excel streaming, perbaikan limitasi 1.474 lokasi, dan reklasifikasi kapal otomatis",
      "CI/CD GitHub Actions on-prem per yard & perencanaan containerization Docker",
    ],
    challenge:
      "Migrasi 1,5 juta+ baris data legacy dengan relasi kompleks, unique constraint kru/kapal, serta kebutuhan zero-downtime multi-yard.",
    solution:
      "Script migrasi bertahap dengan validasi integritas & auto check-out, React 19 + TanStack Query + shadcn/Radix di frontend, serta Laravel 13 + PostgreSQL di backend.",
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
    title: "Crewing System — Manajemen Kru",
    roleBadge: "Enterprise Internal",
    desc: "Sistem manajemen kru kapal, penugasan armada, kehadiran, dan payroll berbasis Laravel 13 + React 19 dengan RBAC (Admin, Finance, Director), masking PII (NIK/NPWP/BPJS), Azure Blob, dan 166 test lulus.",
    detailedDesc:
      "Platform enterprise manajemen kru kapal di PT ASL Shipyard Indonesia dengan kontrol akses berbasis peran (Admin, Finance, Direktur), modul payroll & absensi, masking data sensitif, serta export CSV penugasan terfilter.",
    highlights: [
      "166 automated test lulus dengan migrasi test CI GitHub Actions ke SQLite in-memory",
      "RBAC bertingkat (Admin, Finance, Director) & masking data pribadi (NIK, NPWP, BPJS)",
      "Proteksi hapus kapal aktif, reaktivasi kru, dan export CSV penugasan dinamis",
      "Deploy Docker (nginx + supervisord) dengan dokumen tersimpan di Azure Blob Storage",
    ],
    challenge:
      "Menjaga integritas data penugasan kru pada kapal aktif sekaligus melindungi data sensitif karyawan sesuai standar keamanan.",
    solution:
      "Laravel Passport OAuth2, validasi Zod + React Hook Form, policy RBAC ketat, dan seeder demo komprehensif.",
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
    desc: "Mesin kalkulasi tarif keagenan kapal otomatis berbasis Gross Tonnage (Port dues, Pilotage, Light dues, VTS, Escort Tug), quotation, dashboard multi-kurs (USD/MYR/SGD), dan deploy Docker di Azure App Service.",
    detailedDesc:
      "Sistem operasional keagenan kapal yang mengotomatisasi perhitungan tarif pelabuhan berdasarkan Gross Tonnage (tug + barge) dengan rumus blok GT, tiered, per jam, dan custom, lengkap dengan eliminasi query N+1.",
    highlights: [
      "Mesin tarif otomatis berbasis Gross Tonnage (Port dues, Pilotage, Light dues, VTS, Escort Tug)",
      "Dashboard operasional baru memantau kunjungan kapal, invoice terbit, dan kurs USD/MYR/SGD",
      "Optimasi kode: eliminasi query N+1, pembersihan dead code, dan debug container Azure App Service",
    ],
    challenge:
      "Menangani variasi rumus tarif pelabuhan yang kompleks serta mengatasi crash-loop container saat deployment Azure App Service.",
    solution:
      "Modular tariff rule engine di Laravel 13, eager-loading untuk menghilangkan N+1 query, dan perbaikan entrypoint Docker.",
    tags: ["Laravel 13", "React 19", "React Flow", "Docker", "Azure App Service", "DomPDF"],
    period: "Okt — Des 2026",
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
    desc: "Website company profile emiten maritim terbuka (IDX: CANI) live di cani.cemaraintan.id — multi-bahasa EN/ID, katalog armada & PDF spesifikasi, Media Center, dan laporan investor Tbk.",
    detailedDesc:
      "Redesign dan pengembangan penuh website korporasi perusahaan pelayaran terbuka (Tbk) dengan tampilan editorial non-template, Media Center, katalog armada lengkap spesifikasi PDF, Dewan Direksi/Komisaris, dan laporan keuangan.",
    highlights: [
      "Live di produksi (cani.cemaraintan.id) pada Microsoft Azure Static Web Apps",
      "Bilingual EN/ID, Media Center, katalog armada & portal hubungan investor Tbk",
      "Optimasi gambar WebP responsif, UX mobile iPhone, SEO sitemap, dan 0 error oxlint",
    ],
    tags: ["React 19", "Vite", "Tailwind v4", "Framer Motion", "Lenis", "Azure SWA"],
    period: "Okt — Des 2026",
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
    desc: "Transformasi company profile PDF menjadi website 20 halaman bilingual (EN/ID) berbasis Astro 5, GSAP, Three.js, 28 unit test Vitest/Playwright/Lighthouse CI, dan auto-deploy Azure SWA.",
    detailedDesc:
      "Website korporasi multi-halaman (20 halaman) dalam 2 bahasa untuk perusahaan galangan kapal dan beton pracetak (precast & ready-mix), menampilkan fasilitas galangan dan 35 portofolio proyek.",
    highlights: [
      "20 halaman bilingual: produk precast, ready-mix, galangan kapal, fasilitas, & 35 proyek",
      "Pipeline CI/CD: astro check 0 error, 28 unit test Vitest, Playwright & Lighthouse CI",
      "Interaksi visual sinematik dengan GSAP, Three.js, dan Lenis smooth scroll",
    ],
    tags: ["Astro 5", "Tailwind CSS", "GSAP", "Three.js", "Vitest", "Azure SWA"],
    period: "Okt — Des 2026",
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
    desc: "Platform pelaporan keselamatan kerja (anonim & terdaftar) dengan validasi bukti foto lewat metadata EXIF (GPS & waktu), watermark otomatis via queue, dan dashboard investigasi manajemen.",
    detailedDesc:
      "Safety Reporting Platform (SRP) untuk pelaporan bahaya anonim/terdaftar dengan verifikasi keaslian foto berbasis metadata EXIF GPS & timestamp, watermarking via queue worker, serta logo SRP & favicon adaptif.",
    highlights: [
      "Validasi bukti foto otomatis membaca metadata EXIF (GPS & waktu pengambilan) via exifr",
      "Pemrosesan watermark otomatis secara asynchronous menggunakan Laravel Queue & Intervention Image",
      "Dashboard analitik Recharts, export DomPDF, serta penyimpanan Azure Blob",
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
    desc: "Audit & standardisasi sistem pelatihan K3 menggunakan starter kit internal Golden Template (Laravel + React), tabel kartu responsif mobile-first, verifikasi QR Code, Altcha, dan 0 kerentanan audit.",
    detailedDesc:
      "Portal manajemen pelatihan keselamatan kerja (K3) yang distandardisasi menggunakan reusable Golden Template internal, dilengkapi verifikasi sertifikat QR Code, proteksi anti-bot Altcha, dan desain perisai K3 custom.",
    highlights: [
      "Standardisasi arsitektur & UI berdasarkan reusable starter kit internal (Golden Template)",
      "Verifikasi sertifikasi QR Code, proteksi Altcha, dan tabel kartu responsif di mobile",
      "Composer audit 0 kerentanan & dokumentasi lengkap kedua repositori",
    ],
    tags: ["Laravel 13", "React 19", "Passport", "QR Code", "Altcha", "shadcn/ui"],
    period: "Okt — Des 2026",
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
    desc: "Backend HRIS cross-platform (Mobile Flutter & Web Laravel) menangani data karyawan, absensi lapangan, dan penggajian otomatis. Di-deploy pada server internal Linux/Lubuntu.",
    detailedDesc:
      "Solusi HRIS enterprise di PT Kreatif Sistem Indonesia yang menghubungkan aplikasi mobile Flutter untuk presensi pegawai dengan portal admin Laravel untuk payroll di server intranet Linux/Lubuntu.",
    highlights: [
      "RESTful API stateless dengan token authentication untuk sinkronisasi absensi mobile Flutter",
      "Otomatisasi kalkulasi payroll, rekap kehadiran, dan manajemen data karyawan",
      "Deploy & administrasi mandiri pada server internal Linux / Lubuntu",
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
    desc: "Website korporasi berbasis Next.js dengan integrasi chatbot Groq AI berlatensi ultra-rendah untuk otomatisasi customer support 24/7, di-deploy pada Vercel.",
    detailedDesc:
      "Pengembangan backend dan modul antarmuka website perusahaan menggunakan Next.js serta integrasi asisten AI berbasis Groq SDK dengan prompt grounding profil perusahaan untuk respons instan 24/7.",
    highlights: [
      "Integrasi streaming API Groq AI dengan latensi ultra-rendah untuk layanan pelanggan otomatis",
      "Arsitektur modern Next.js + TypeScript dengan performa tinggi & SEO optimal",
      "Deploy otomatis dan caching edge network di Vercel",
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
    desc: "Mesin loyalty backend Laravel dengan sistem peringkat tier otomatis berdasarkan riwayat transaksi pelanggan untuk meningkatkan retensi dan repeat order.",
    detailedDesc:
      "Arsitektur backend loyalty engine di PT Kreatif Sistem Indonesia yang memproses skor transaksi pelanggan secara otomatis melalui Laravel Queue Workers untuk menentukan upgrade tier (Bronze, Silver, Gold, Platinum).",
    highlights: [
      "Mesin kalkulasi poin & tier-based ranking otomatis berdasarkan riwayat transaksi",
      "Pemrosesan asynchronous via Laravel Queue Workers agar transaksi kasir tetap cepat",
      "Struktur database relasional terindeks untuk analitik retensi pelanggan",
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
    desc: "Aplikasi mobile Flutter + Firebase Firestore untuk keuangan bersama (pemasukan, pengeluaran, saving goal, investasi) dengan rumus arus kas presisi, 0 analyzer issue & 32/32 test lulus.",
    detailedDesc:
      "Aplikasi mobile lintas platform yang dirancang untuk pencatatan keuangan berdua secara real-time. Memisahkan arus kas pemasukan, pengeluaran, target tabungan (saving goal), dan investasi dengan transparansi sisa saldo.",
    highlights: [
      "Sinkronisasi real-time lintas perangkat menggunakan Firebase Firestore",
      "Logika arus kas bersih: sisa saldo = pemasukan − belanja − tabungan − investasi",
      "flutter analyze 0 issue dan 32/32 automated unit test lulus",
    ],
    tags: ["Flutter", "Dart", "Firebase", "Firestore", "Unit Testing"],
    period: "Nov — Des 2026",
    type: "Personal",
    image: "/images/projects/finance-tracker.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },
  {
    id: "12",
    title: "ChurchStage — Lyrics Presenter",
    roleBadge: "Personal • Desktop App",
    desc: "Software desktop presentasi panggung & lirik gereja berbasis C# .NET 8 WPF + LibVLCSharp + SQLite dengan video background, animasi teks, dan luma-key otomatis sebagai alternatif gratis ProPresenter.",
    detailedDesc:
      "Aplikasi desktop native Windows yang dibangun agar gereja dapat menyajikan lirik lagu dan visual panggung profesional tanpa biaya langganan software berbayar, lengkap dengan pemutaran motion background LibVLCSharp dan luma-key otomatis.",
    highlights: [
      "C# .NET 8 WPF dengan arsitektur bersih MVVM (CommunityToolkit)",
      "Pemutaran video background real-time LibVLCSharp & database lokal SQLite",
      "Luma-key otomatis untuk overlay video lirik berlatar hitam ke layar proyektor",
    ],
    tags: ["C#", ".NET 8 WPF", "MVVM", "LibVLCSharp", "SQLite"],
    period: "Okt — Des 2026",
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
    desc: "Sistem pelaporan abnormalitas lini produksi manufaktur berbasis .NET C# dan SQL Server dengan alur verifikasi multi-role bertingkat dan dashboard real-time.",
    detailedDesc:
      "Aplikasi industri manufaktur untuk memitigasi downtime pabrik dengan alur eskalasi insiden bertingkat mulai dari operator lapangan, supervisor shift, hingga plant manager dengan audit trail penuh.",
    highlights: [
      "Multi-role verification workflow (Operator → Supervisor → Plant Manager)",
      "Dashboard real-time & audit log terindeks pada Microsoft SQL Server",
      "Arsitektur .NET / ASP.NET C# dengan repository pattern yang terstruktur",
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
    desc: "Platform POS & inventory full-stack dengan simulasi rakit PC, logika validasi kompatibilitas komponen otomatis (soket & TDP), serta integrasi Midtrans payment gateway.",
    detailedDesc:
      "Platform e-commerce dan point of sale khusus retail komputer dengan fitur verifikasi soket CPU, motherboard, dan batas daya TDP secara real-time saat pengguna merakit PC custom, terintegrasi pembayaran Midtrans.",
    highlights: [
      "Algoritma validasi kompatibilitas soket CPU, motherboard, dan TDP PSU real-time",
      "Integrasi webhook & pembayaran digital Midtrans Payment Gateway",
      "Deploy di Railway dengan penyimpanan media di Cloudinary",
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
    title: "Undangan Digital Pernikahan",
    roleBadge: "Freelance • Mobile Web",
    desc: "Web undangan pernikahan interaktif mobile-first menggunakan React, Vite, Tailwind CSS, dan Framer Motion — lengkap dengan countdown, peta lokasi, dan RSVP, deploy di Vercel.",
    detailedDesc:
      "Proyek freelance undangan pernikahan digital dengan estetika editorial modern dan performa tinggi di perangkat mobile, dibangun menggunakan alur kerja multi-agent.",
    highlights: [
      "Desain mobile-first dengan transisi halus Framer Motion",
      "Countdown acara, galeri foto, peta lokasi interaktif, dan buku tamu RSVP",
      "Live deployment super cepat di edge network Vercel",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    period: "Nov — Des 2026",
    type: "Freelance",
    image: "/images/projects/undangan-digital.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari/e-undangan",
  },

  // ─── GROUP 5: AKADEMIK & IOT ───────────────────────────────────────────────
  {
    id: "16",
    title: "Smart Parking & IoT (Sparking)",
    roleBadge: "Akademik • AI & IoT",
    desc: "Platform monitoring parkir real-time berbasis Laravel, YOLOv8, dan Raspberry Pi dengan fitur gambar polygon slot admin, notifikasi email Brevo, Cloudflare tunneling, Railway & Cloudinary.",
    detailedDesc:
      "Sistem cerdas end-to-end yang memadukan computer vision YOLOv8 pada Raspberry Pi dengan dashboard web Laravel. Admin dapat menggambar area polygon slot parkir langsung dari feed kamera, dilengkapi notifikasi Brevo dan tunneling Cloudflare.",
    highlights: [
      "Deteksi slot parkir real-time YOLOv8 + fitur admin polygon drawing langsung pada kamera",
      "Notifikasi email otomatis via Brevo, penyimpanan gambar Cloudinary, dan Cloudflare Tunneling",
      "Edge computing di Raspberry Pi terintegrasi ke cloud backend Laravel di Railway",
    ],
    tags: ["Laravel", "YOLOv8", "Raspberry Pi", "Brevo", "Cloudflare", "Railway"],
    period: "Feb — Jul 2025",
    type: "Akademik",
    image: "/images/projects/parking-smart.jpg",
    brushColor: "#292524",
    github: "https://github.com/Greyari",
  },
  {
    id: "17",
    title: "Smart Inventory with RFID",
    roleBadge: "Akademik • Hardware IoT",
    desc: "Sistem inventaris web terhubung perangkat keras pembaca RFID RC522 untuk pelacakan aset otomatis, alur peminjaman barang, dan manajemen data inventaris real-time.",
    detailedDesc:
      "Integrasi hardware pembaca RFID dengan backend web Laravel melalui serial port bridge listener untuk pencatatan otomatis serah-terima alat tanpa input manual serial number.",
    tags: ["Laravel", "RFID", "MySQL", "IoT", "ESP32"],
    period: "Aug — Dec 2024",
    type: "Akademik",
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
              Buka Case Study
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
  const [filter, setFilter] = useState<string>("Semua");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ExtendedProjectData | null>(null);

  const categories = [
    { id: "Semua", label: "Semua", count: projects.length },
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
      id: "Akademik",
      label: "Akademik",
      count: projects.filter((p) => p.type === "Akademik").length,
    },
  ];

  const filteredByCategory =
    filter === "Semua" ? projects : projects.filter((p) => p.type === filter);
  const visibleProjects =
    showAll || filter !== "Semua" ? filteredByCategory : filteredByCategory.slice(0, 6);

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
                  if (cat.id === "Semua") {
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
                  ? "and more are in my GitHub."
                  : `there are ${projects.length} projects in total.`}
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {filter === "Semua" && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-all shadow-md group cursor-pointer"
              >
                <span>
                  {showAll
                    ? "Tampilkan 6 Featured Saja"
                    : `Lihat Semua Project (${projects.length})`}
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

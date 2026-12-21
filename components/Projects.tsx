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
}

const projects: ExtendedProjectData[] = [
  {
    id: "01",
    title: "VMS Core — Visitor Management",
    desc: "Sistem pencatatan tamu & kru kapal enterprise di pos jaga galangan kapal. Migrasi 1,5 juta+ baris data SQL Server → PostgreSQL, 1.935 key i18n EN/ID, cetak visitor pass continuous form, dan CI/CD multi-yard.",
    detailedDesc:
      "Sistem Visitor Management System (VMS Core) berskala enterprise untuk operasional pos jaga galangan kapal. Mencakup check-in/out tamu dan kru kapal, cetak visitor pass pada kertas continuous form, audit trail petugas per shift, export PDF/Excel streaming, serta arsitektur multi-yard via CI/CD GitHub Actions self-hosted runner.",
    highlights: [
      "Migrasi 1,5 juta+ baris data dari VMS lama (SQL Server → PostgreSQL) termasuk ~1,21 juta riwayat data & ~147 ribu visitor",
      "Dukungan penuh 2 bahasa (EN/ID) dengan 1.935 key i18n dan pengecekan otomatis via npm run i18n:check",
      "Export laporan PDF & Excel streaming, perbaikan limitasi 1.474 lokasi, dan reklasifikasi kapal otomatis (barge/tugboat)",
      "Pipeline CI/CD GitHub Actions on-prem per yard & perencanaan containerization Docker",
    ],
    challenge:
      "Migrasi 1,5 juta+ baris data legacy dengan relasi kompleks, unique constraint kru/kapal, serta kebutuhan zero-downtime dan branding multi-yard.",
    solution:
      "Script migrasi bertahap dengan validasi integritas & auto check-out, React 19 + TanStack Query + shadcn/Radix di frontend, serta Laravel 13 + PostgreSQL + Spatie Permission di backend.",
    tags: ["React 19", "TypeScript", "Laravel 13", "PostgreSQL", "Docker", "GitHub Actions"],
    period: "Sep — Des 2026",
    type: "Enterprise",
    featured: true,
    image: "/images/projects/vms-core.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "02",
    title: "Crewing System — Manajemen Kru",
    desc: "Sistem manajemen kru kapal, penugasan armada, kehadiran, dan payroll berbasis Laravel 13 + React 19 dengan RBAC, masking data pribadi (NIK/NPWP/BPJS), Azure Blob, serta 166 automated tests lulus.",
    detailedDesc:
      "Platform enterprise untuk mengelola seluruh siklus penugasan kru kapal, manajemen armada, absensi, dan penggajian (payroll). Dilengkapi keamanan akses berbasis peran (Admin, Finance, Direktur), masking data sensitif, serta export CSV penugasan dengan filter dinamis.",
    highlights: [
      "166 automated test lulus dengan migrasi test CI GitHub Actions ke SQLite in-memory",
      "RBAC bertingkat (Admin, Finance, Direktur) & masking data pribadi (NIK, NPWP, BPJS)",
      "Hapus kapal aman (diblokir bila masih aktif dipakai), reaktivasi kru, dan export CSV penugasan",
      "Arsitektur Docker (nginx + supervisord) dengan penyimpanan dokumen di Azure Blob Storage",
    ],
    challenge:
      "Menjaga integritas data penugasan kru pada kapal aktif sekaligus melindungi data sensitif karyawan sesuai standar keamanan internal.",
    solution:
      "Implementasi Laravel Passport OAuth2, Zod + React Hook Form validation, policy RBAC ketat, dan seeder demo komprehensif untuk seluruh skenario.",
    tags: ["Laravel 13", "React 19", "Passport", "Azure Blob", "Docker", "i18next"],
    period: "Sep — Des 2026",
    type: "Enterprise",
    featured: true,
    image: "/images/projects/crewing-system.svg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari",
  },
  {
    id: "03",
    title: "Agency — Ship Tariff & Invoicing",
    desc: "Mesin perhitungan tarif keagenan kapal otomatis berbasis Gross Tonnage (Port dues, Pilotage, Light dues, VTS, Escort Tug), quotation, dashboard operasional multi-kurs (USD/MYR/SGD) di Azure App Service.",
    detailedDesc:
      "Sistem operasional keagenan kapal yang mengotomatisasi kalkulasi tarif pelabuhan berdasarkan Gross Tonnage (termasuk kombinasi tug + barge) dengan berbagai model rumus (blok GT, tiered, per jam, custom), pembuatan quotation, dan penerbitan invoice.",
    highlights: [
      "Mesin perhitungan tarif otomatis berbasis Gross Tonnage untuk Port dues, Pilotage, Light dues, VTS, dan Escort Tug",
      "Dashboard operasional baru memantau kunjungan kapal, invoice terbit, dan kurs USD/MYR/SGD",
      "Optimasi performa besar-besaran: eliminasi query N+1, pembersihan dead code, dan audit bug",
      "Deploy container Docker di Azure App Service & visualisasi alur kerja via React Flow",
    ],
    challenge:
      "Menangani variasi rumus tarif pelabuhan yang kompleks (blok GT, tiered, per jam) serta mengatasi crash-loop container saat deployment Azure App Service.",
    solution:
      "Modular tariff rule engine di Laravel 13, eager-loading untuk menghilangkan N+1 query, dan perbaikan entrypoint script container Docker.",
    tags: ["Laravel 13", "React 19", "React Flow", "Docker", "Azure App Service", "DomPDF"],
    period: "Okt — Des 2026",
    type: "Enterprise",
    featured: true,
    image: "/images/projects/agency-tariff.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },
  {
    id: "04",
    title: "PT Capitol Nusantara Indonesia Tbk",
    desc: "Website company profile emiten maritim terbuka (IDX: CANI) yang dibangun dari nol dengan desain editorial non-template, multi-bahasa EN/ID, halaman armada & PDF spesifikasi, serta laporan investor.",
    detailedDesc:
      "Redesign dan pengembangan penuh website company profile perusahaan pelayaran terbuka (Tbk) dengan fokus pada kredibilitas investor dan performa tinggi. Dilengkapi Media Center (press release & berita), katalog armada lengkap dengan dokumen spesifikasi PDF, profil Dewan Direksi/Komisaris, dan laporan keuangan.",
    highlights: [
      "Live di produksi (cani.cemaraintan.id) menggunakan Azure Static Web Apps",
      "Dukungan penuh 2 bahasa (EN/ID), Media Center, katalog armada & laporan investor Tbk",
      "Optimasi gambar WebP responsif, perbaikan UX mobile iPhone, sitemap SEO, dan 0 error oxlint",
      "Animasi halus berbasis Framer Motion dan Lenis smooth scroll",
    ],
    challenge:
      "Menghadirkan tampilan korporasi maritim terbuka (Tbk) yang elegan, terpercaya, dan tidak terasa seperti template standar.",
    solution:
      "Desain sistem editorial custom dengan React 19, Vite, Tailwind v4, Framer Motion, serta optimasi aset dan metadata SEO menyeluruh.",
    tags: ["React 19", "Vite", "Tailwind v4", "Framer Motion", "Lenis", "Azure SWA"],
    period: "Okt — Des 2026",
    type: "Company Profile",
    featured: true,
    image: "/images/projects/compro-cani.jpg",
    brushColor: "#292524",
    link: "https://cani.cemaraintan.id/",
    github: "https://github.com/Greyari",
  },
  {
    id: "05",
    title: "PT Sukses Shipyard Indonesia",
    desc: "Transformasi company profile PDF menjadi website 20 halaman bilingual (EN/ID) dengan Astro 5, GSAP, Three.js, 28 unit test, dan pipeline CI/CD otomatis ke Azure Static Web Apps.",
    detailedDesc:
      "Pengembangan website korporasi multi-halaman (20 halaman) dalam 2 bahasa untuk perusahaan galangan kapal dan beton pracetak (precast & ready-mix). Menampilkan 35 portofolio proyek, fasilitas galangan, serta optimasi performa dan SEO per halaman.",
    highlights: [
      "20 halaman bilingual lengkap: produk precast, ready-mix, galangan kapal, fasilitas, dan 35 proyek",
      "Pipeline CI/CD otomatis: astro check 0 error, 28 unit test Vitest, Playwright & Lighthouse CI",
      "Interaksi visual sinematik dengan GSAP, Three.js, dan Lenis smooth scroll",
    ],
    challenge:
      "Mengonversi materi company profile PDF yang padat menjadi pengalaman web interaktif 20 halaman yang tetap ringan dan SEO-friendly.",
    solution:
      "Arsitektur static-first menggunakan Astro 5 + pnpm, pengujian otomatis Vitest & Playwright, serta auto-deploy ke Azure Static Web Apps.",
    tags: ["Astro 5", "Tailwind CSS", "GSAP", "Three.js", "Vitest", "Azure SWA"],
    period: "Okt — Des 2026",
    type: "Company Profile",
    featured: true,
    image: "/images/projects/compro-ssi.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "06",
    title: "HSE Report / SRP Platform",
    desc: "Platform pelaporan keselamatan kerja (anonim & terdaftar) dengan validasi bukti foto melalui metadata EXIF (GPS & waktu), watermark otomatis via queue, dan dashboard investigasi manajemen.",
    detailedDesc:
      "Safety Reporting Platform (SRP) untuk membangun budaya keselamatan kerja di lingkungan industri. Memungkinkan pekerja melaporkan potensi bahaya secara anonim maupun terdaftar, dengan verifikasi keaslian foto berbasis EXIF GPS/timestamp dan alur triase investigasi oleh tim HSE.",
    highlights: [
      "Validasi bukti foto otomatis membaca metadata EXIF (koordinat GPS & waktu pengambilan) via exifr",
      "Pemrosesan watermark otomatis secara asynchronous menggunakan Laravel Queue & Intervention Image",
      "Dashboard analitik HSE berbasis Recharts, export DomPDF, serta desain logo SRP & favicon adaptif",
    ],
    challenge:
      "Memastikan bukti foto laporan lapangan otentik (lokasi & waktu valid) tanpa memperlambat proses submit laporan dari perangkat mobile.",
    solution:
      "Ekstraksi EXIF di sisi klien & server, offloading watermarking ke background queue worker, dan penyimpanan gambar terpusat di Azure Blob.",
    tags: ["Laravel 13", "React 19", "EXIF GPS", "Recharts", "Azure Blob", "DomPDF"],
    period: "Sep — Nov 2026",
    type: "Enterprise",
    featured: true,
    image: "/images/projects/hse-report.jpg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari",
  },
  {
    id: "07",
    title: "Safety Training Portal",
    desc: "Portal manajemen pelatihan & sertifikasi K3 berbasis standar internal Golden Template dengan verifikasi QR Code, proteksi Altcha, tabel responsif mobile-first, dan 0 kerentanan audit.",
    detailedDesc:
      "Aplikasi manajemen pelatihan keselamatan kerja (K3) yang diaudit dan distandardisasi mengikuti Golden Template internal. Dilengkapi sertifikat berbasis QR Code, proteksi anti-bot Altcha, dan desain ikon perisai K3 custom.",
    highlights: [
      "Audit arsitektur & UI menyeluruh sesuai standar internal Golden Template (React + Laravel)",
      "Verifikasi sertifikasi via QR Code, proteksi Altcha, dan tampilan kartu responsif di mobile",
      "Perbaikan skema migrate:refresh, dokumentasi lengkap, dan composer audit 0 kerentanan",
    ],
    tags: ["Laravel 13", "React 19", "Passport", "QR Code", "Altcha", "shadcn/ui"],
    period: "Okt — Des 2026",
    type: "Enterprise",
    image: "/images/projects/safety-training.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },
  {
    id: "08",
    title: "Personal Finance Tracker",
    desc: "Aplikasi mobile Flutter + Firebase Firestore untuk pengelolaan keuangan bersama (pemasukan, pengeluaran, saving goal, investasi) dengan logika arus kas presisi dan 32/32 unit test lulus.",
    detailedDesc:
      "Aplikasi mobile pribadi yang dirancang untuk memudahkan pencatatan dan perencanaan keuangan berdua secara real-time. Memisahkan arus kas pemasukan, pengeluaran harian, target tabungan (saving goal), dan alokasi investasi dengan akurasi saldo tersisa yang transparan.",
    highlights: [
      "Sinkronisasi real-time lintas perangkat menggunakan Firebase Firestore",
      "Rumus arus kas terstruktur: sisa saldo = pemasukan − belanja − tabungan − investasi",
      "Kualitas kode ketat: flutter analyze 0 issue dan 32/32 automated test lulus",
    ],
    tags: ["Flutter", "Dart", "Firebase", "Firestore", "Unit Testing"],
    period: "Nov — Des 2026",
    type: "Personal",
    image: "/images/projects/finance-tracker.jpg",
    brushColor: "#292524",
    github: "https://github.com/Greyari",
  },
  {
    id: "09",
    title: "ChurchStage — Lyrics Presenter",
    desc: "Software desktop presentasi panggung & lirik gereja berbasis C# .NET 8 WPF + LibVLCSharp + SQLite dengan video background dan luma-key otomatis, alternatif gratis untuk ProPresenter.",
    detailedDesc:
      "Aplikasi desktop native Windows yang dibangun khusus agar gereja dapat menyajikan lirik lagu dan visual panggung profesional tanpa biaya langganan software berbayar. Mendukung pemutaran motion background via LibVLCSharp, animasi transisi teks halus, serta pemrosesan luma-key otomatis untuk video lirik berlatar hitam.",
    highlights: [
      "Dibangun dengan C# .NET 8 WPF & arsitektur bersih MVVM (CommunityToolkit)",
      "Pemutaran video background real-time dengan LibVLCSharp & database lokal SQLite",
      "Fitur luma-key otomatis untuk overlay video lirik berlatar hitam ke layar proyektor",
    ],
    tags: ["C#", ".NET 8 WPF", "MVVM", "LibVLCSharp", "SQLite"],
    period: "Okt — Des 2026",
    type: "Personal",
    image: "/images/projects/church-presenter.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari/church-presenter",
  },
  {
    id: "10",
    title: "Undangan Digital Pernikahan",
    desc: "Web undangan pernikahan interaktif mobile-first dengan animasi Framer Motion, hitung mundur acara, peta lokasi, dan buku tamu RSVP. Di-deploy ke Vercel.",
    detailedDesc:
      "Proyek freelance undangan pernikahan digital yang memprioritaskan estetika editorial romantis dan kecepatan akses di perangkat mobile. Dibangun dengan kolaborasi multi-agent workflow untuk hasil yang cepat, rapi, dan responsif.",
    highlights: [
      "Desain editorial mobile-first dengan animasi transisi lembut Framer Motion",
      "Fitur countdown timer, detail lokasi interaktif, galeri momen, dan RSVP ucapan",
      "Deploy cepat dan ringan di edge network Vercel",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    period: "Nov — Des 2026",
    type: "Freelance",
    image: "/images/projects/undangan-digital.jpg",
    brushColor: "#1c1917",
    github: "https://github.com/Greyari/e-undangan",
  },
  {
    id: "11",
    title: "Parking Smart Batam",
    desc: "Sistem pemantauan parkir dan lalu lintas real-time berbasis AI YOLOv8 dan IoT Raspberry Pi, dilengkapi deteksi polygon slot kamera, dashboard Laravel, dan notifikasi real-time.",
    detailedDesc:
      "Sistem cerdas end-to-end yang memadukan computer vision YOLOv8 pada hardware Raspberry Pi dengan web dashboard Laravel. Sistem membaca frame video dari kamera pengawas, mendeteksi polygon koordinat parkir, dan menyajikan status ketersediaan secara real-time.",
    challenge:
      "Deteksi akurat slot parkir di bawah berbagai kondisi pencahayaan dan optimasi framerate video feed pada perangkat edge computing.",
    solution:
      "Pipeline preprocessing frame gambar, model YOLO teroptimasi untuk CPU edge, tunneling aman via Railway, dan visualisasi slot real-time.",
    tags: ["Laravel", "YOLOv8", "Python", "Raspberry Pi", "MySQL"],
    period: "Feb — Jul 2025",
    type: "Akademik",
    image: "/images/projects/parking-smart.jpg",
    brushColor: "#d97706",
    github: "https://github.com/Greyari",
  },
  {
    id: "12",
    title: "HR Information System",
    desc: "Backend & mobile HRIS cross-platform (Laravel + Flutter) untuk manajemen karyawan, absensi lapangan, dan penggajian otomatis. Deploy di server internal Linux/Lubuntu.",
    detailedDesc:
      "Solusi HRIS enterprise yang menghubungkan aplikasi mobile Flutter untuk presensi pegawai dengan portal web admin Laravel untuk payroll dan rekapitulasi data pada server intranet Linux mandiri.",
    challenge:
      "Sinkronisasi data absensi karyawan lapangan secara real-time serta kalkulasi otomatis rumus payroll sesuai regulasi perusahaan.",
    solution:
      "RESTful API stateless dengan token authentication, background queuing untuk perhitungan gaji, serta script deployment otomatis di server Lubuntu.",
    tags: ["Laravel", "Flutter", "MySQL", "Linux / Lubuntu", "REST API"],
    period: "2025 — 2026",
    type: "Enterprise",
    image: "/images/projects/hris-system.jpg",
    brushColor: "#292524",
    github: "https://github.com/Greyari",
  },
  {
    id: "13",
    title: "POS & PC Builder System",
    desc: "Sistem POS dan inventory full-stack dengan simulasi rakit PC, algoritma validasi kompatibilitas komponen otomatis (soket & TDP), serta integrasi Midtrans payment gateway.",
    detailedDesc:
      "Platform e-commerce dan point of sale khusus retail komputer dengan fitur verifikasi soket CPU, motherboard, dan TDP daya secara real-time saat pengguna merakit PC custom, terintegrasi pembayaran digital Midtrans.",
    tags: ["Laravel", "MySQL", "Midtrans", "Railway", "Cloudinary"],
    period: "2025",
    type: "Freelance",
    image: "/images/projects/pos-pc-builder.jpg",
    brushColor: "#f59e0b",
    github: "https://github.com/Greyari",
  },
  {
    id: "14",
    title: "Smart Inventory with RFID",
    desc: "Sistem inventaris web terhubung perangkat keras pembaca RFID RC522 untuk pelacakan item otomatis, alur peminjaman, dan manajemen data aset real-time.",
    detailedDesc:
      "Penggabungan sensor hardware RFID dengan backend web Laravel untuk pencatatan otomatis serah-terima alat inventaris tanpa input manual serial number melalui serial port bridge listener.",
    tags: ["Laravel", "RFID", "MySQL", "IoT"],
    period: "Aug — Dec 2024",
    type: "Akademik",
    image: "/images/projects/smart-rfid.jpg",
    brushColor: "#1c1917",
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
            <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              {project.type}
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
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-stone-950 text-amber-400 font-bold border border-white/20">
              {project.type}
            </span>
            <span className="font-mono text-xs font-semibold opacity-90">{project.period}</span>
          </div>

          <div className="my-auto">
            <p className="font-mono text-[11px] uppercase tracking-widest opacity-80 mb-2 font-bold">
              System Overview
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
          {/* Circular Project Monogram Badge */}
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

        {/* Circular Diagonal Arrow Button (`.projects-arrow`) */}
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

  const categories = ["Semua", "Enterprise", "Company Profile", "Personal", "Freelance", "Akademik"];
  const filteredByCategory =
    filter === "Semua" ? projects : projects.filter((p) => p.type === filter);
  const visibleProjects =
    showAll || filter !== "Semua" ? filteredByCategory : filteredByCategory.slice(0, 6);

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
          <span>Featured Projects</span>
        </div>

        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-stone-900 uppercase tracking-tight leading-[0.95] mb-8">
          Selected
          <br />
          <span className="text-amber-500">Works</span>
        </h2>

        {/* Filter Tabs */}
        <div className="inline-flex flex-wrap justify-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-stone-100 border border-stone-200/80">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-stone-900 text-amber-400 font-bold shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Portrait Grid (`.projects-list` in Two26 Studio) */}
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

        {/* Two26 Studio Bottom CTA Block ("WE COULD KEEP GOING...") */}
        <div className="mt-24 pt-16 border-t border-stone-200/80 text-center relative max-w-4xl mx-auto">
          <div className="relative inline-block mb-10 px-4">
            {/* Tilted Pill Badges Overlapping the Big Text */}
            <span className="hidden sm:inline-block absolute -top-5 left-[8%] -rotate-6 px-3.5 py-1 rounded-full bg-stone-900 text-white font-mono text-xs font-bold shadow-md z-10">
              The plot thickens
            </span>
            <span className="hidden sm:inline-block absolute top-[45%] -right-12 md:-right-20 rotate-6 px-3.5 py-1 rounded-full bg-stone-900 text-amber-400 font-mono text-xs font-bold shadow-md z-10">
              14+ Systems Built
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

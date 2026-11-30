// components/RoadmapAndCtaSection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const roadmapItems: RoadmapItem[] = [
  {
    id: "virtual-study-rooms",
    title: "Virtual Study Rooms",
    description: "Study together globally.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="camGrad"
            x1="6"
            y1="10"
            x2="34"
            y2="30"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1D6FD8" />
            <stop offset="100%" stopColor="#0A3B82" />
          </linearGradient>
        </defs>
        <rect x="6" y="11" width="20" height="18" rx="4" fill="url(#camGrad)" />
        <path
          d="M26 16.5L33.5 12.2C34.3 11.7 35.3 12.3 35.3 13.2V26.8C35.3 27.7 34.3 28.3 33.5 27.8L26 23.5V16.5Z"
          fill="#0B479C"
        />
      </svg>
    ),
  },
  {
    id: "career-development",
    title: "Career Development",
    description: "Get career guidance.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="briefcaseGrad"
            x1="8"
            y1="9"
            x2="32"
            y2="33"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1D6FD8" />
            <stop offset="100%" stopColor="#0A3B82" />
          </linearGradient>
        </defs>
        {/* Handle */}
        <path
          d="M15 13V10.5C15 9.1 16.1 8 17.5 8H22.5C23.9 8 25 9.1 25 10.5V13"
          stroke="#0B479C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Case Body */}
        <rect
          x="7"
          y="13"
          width="26"
          height="20"
          rx="4"
          fill="url(#briefcaseGrad)"
        />
        {/* Center Gold Latch / Star */}
        <path
          d="M20 18.5L21.3 21.2L24.2 21.6L22.1 23.6L22.6 26.5L20 25.1L17.4 26.5L17.9 23.6L15.8 21.6L18.7 21.2L20 18.5Z"
          fill="#FACC15"
        />
      </svg>
    ),
  },
  {
    id: "research-hub",
    title: "Research Hub",
    description: "Access research tools.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="flaskGrad"
            x1="12"
            y1="8"
            x2="28"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1D6FD8" />
            <stop offset="100%" stopColor="#0A3B82" />
          </linearGradient>
        </defs>
        {/* Rim */}
        <line
          x1="15"
          y1="8"
          x2="25"
          y2="8"
          stroke="#0B479C"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Flask Outline & Fill */}
        <path
          d="M17 8V15.5L9.8 28.8C8.8 30.6 10.1 32.8 12.2 32.8H27.8C29.9 32.8 31.2 30.6 30.2 28.8L23 15.5V8"
          fill="url(#flaskGrad)"
        />
        {/* Liquid Level */}
        <path
          d="M13 24H27L29.5 29C30 30 29.3 31.2 28.1 31.2H11.9C10.7 31.2 10 30 10.5 29L13 24Z"
          fill="#38BDF8"
          fillOpacity="0.45"
        />
        {/* Bubble */}
        <circle cx="20" cy="27" r="1.5" fill="#E0F2FE" />
      </svg>
    ),
  },
  {
    id: "event-management",
    title: "Event Management",
    description: "Join global events.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9">
        {/* Calendar Frame */}
        <rect
          x="8"
          y="10"
          width="24"
          height="23"
          rx="4"
          fill="#FFFFFF"
          stroke="#0B479C"
          strokeWidth="2.5"
        />
        {/* Top Bar */}
        <path
          d="M8 14C8 11.8 9.8 10 12 10H28C30.2 10 32 11.8 32 14V17H8V14Z"
          fill="#0B479C"
        />
        {/* Rings */}
        <line
          x1="15"
          y1="7"
          x2="15"
          y2="12.5"
          stroke="#0B479C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="25"
          y1="7"
          x2="25"
          y2="12.5"
          stroke="#0B479C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Grid Squares */}
        <rect
          x="12.5"
          y="20"
          width="3.5"
          height="3.5"
          rx="0.8"
          fill="#1D6FD8"
        />
        <rect
          x="18.2"
          y="20"
          width="3.5"
          height="3.5"
          rx="0.8"
          fill="#0B479C"
        />
        <rect x="24" y="20" width="3.5" height="3.5" rx="0.8" fill="#1D6FD8" />
        <rect
          x="12.5"
          y="25.5"
          width="3.5"
          height="3.5"
          rx="0.8"
          fill="#0B479C"
        />
        <rect
          x="18.2"
          y="25.5"
          width="3.5"
          height="3.5"
          rx="0.8"
          fill="#1D6FD8"
        />
        <rect
          x="24"
          y="25.5"
          width="3.5"
          height="3.5"
          rx="0.8"
          fill="#0B479C"
        />
      </svg>
    ),
  },
];

export default function RoadmapAndCtaSection() {
  return (
    <section
      id="roadmap"
      className="relative w-full overflow-hidden bg-linear-to-b from-[#eef5fc] via-[#e4effc] to-[#d6e7fb] py-14 sm:py-16 lg:py-20 text-[#0B224B]"
    >
      {/* Ambient Flowing Wave Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-60 110C260 20 560 210 920 115C1190 45 1350 130 1500 70V500H-60V110Z"
          fill="#DCEBFC"
          fillOpacity="0.65"
        />
        <path
          d="M-40 270C310 180 650 340 1040 210C1260 135 1390 190 1500 150V500H-40V270Z"
          fill="#93C5FD"
          fillOpacity="0.28"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-340 px-4 sm:px-6 lg:px-8">
        {/* ================= ROADMAP HEADER ================= */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEBFC] px-4 py-1 text-xs font-bold text-[#0B224B] shadow-2xs border border-blue-200/70">
            <span className="text-[#1351A8] text-[10px]">✦</span>
            <span>Our Roadmap</span>
          </div>

          <h2 className="mt-2.5 text-[clamp(26px,3.8vw,38px)] font-extrabold tracking-tight text-[#0B224B] leading-[1.15]">
            Exciting Features Coming Soon
          </h2>
        </div>

        {/* ================= 4 ROADMAP CARDS ================= */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {roadmapItems.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col items-center justify-center rounded-2xl border border-white/95 bg-linear-to-b from-white/90 to-[#eef5fd]/85 px-5 py-7 text-center shadow-[0_8px_24px_-8px_rgba(11,34,75,0.08)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_30px_-8px_rgba(19,81,168,0.16)]"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center transition-transform duration-200 group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-[16px] sm:text-[17px] font-bold text-[#0B224B]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] text-[#4A648F]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* ================= BOTTOM DARK NAVY CTA BANNER ================= */}
        <div className="relative mt-10 sm:mt-12 rounded-[22px] sm:rounded-[26px] bg-linear-to-r from-[#022B61] via-[#04397D] to-[#022657] px-6 py-7 sm:px-10 sm:py-8 lg:px-14 shadow-[0_18px_40px_-12px_rgba(2,43,97,0.5)] border border-blue-400/20 overflow-visible">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            {/* Left: 3D Globe with Gold Orbital Ring */}
            <div className="relative flex items-center justify-center shrink-0 lg:-my-6">
              <svg
                viewBox="0 0 150 130"
                fill="none"
                className="h-24 w-28 sm:h-28 sm:w-32 lg:h-32 lg:w-36 drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
              >
                <defs>
                  <radialGradient id="ctaGlobeOcean" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="55%" stopColor="#1D6FD8" />
                    <stop offset="100%" stopColor="#072554" />
                  </radialGradient>
                  <linearGradient
                    id="ctaGoldRing"
                    x1="10"
                    y1="95"
                    x2="140"
                    y2="35"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="50%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#D97706" />
                  </linearGradient>
                </defs>

                {/* Back Half of Gold Orbit Ring */}
                <path
                  d="M18 88C10 72 36 46 78 33C118 21 142 28 136 44"
                  stroke="url(#ctaGoldRing)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeOpacity="0.65"
                />

                {/* Globe Sphere */}
                <circle cx="75" cy="65" r="46" fill="url(#ctaGlobeOcean)" />

                {/* Stylized Continents */}
                <path
                  d="M52 34C60 31 68 38 65 46C62 54 53 56 56 65C59 74 68 79 62 90C56 99 44 93 39 81C34 69 37 40 52 34Z"
                  fill="#4ADE80"
                  fillOpacity="0.85"
                />
                <path
                  d="M84 29C98 34 111 48 109 65C107 80 95 92 84 88C78 85 81 71 87 63C91 57 79 49 82 38C83 33 81 31 84 29Z"
                  fill="#38BDF8"
                  fillOpacity="0.85"
                />
                <path
                  d="M66 72C73 70 79 75 78 83C77 91 71 99 65 102"
                  fill="#4ADE80"
                  fillOpacity="0.75"
                />

                {/* Atmospheric Highlight */}
                <circle
                  cx="75"
                  cy="65"
                  r="46"
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />

                {/* Front Half of Gold Orbit Ring */}
                <path
                  d="M18 88C24 104 62 98 102 82C132 70 144 54 136 44"
                  stroke="url(#ctaGoldRing)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Center: Headline & Subtitle */}
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-2xl sm:text-[30px] lg:text-[33px] font-extrabold tracking-tight text-white leading-tight">
                Start Your Global Education Journey Today!
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-blue-100/90">
                Join Global Students and unlock a world of opportunities.
              </p>
            </div>

            {/* Right: Yellow Pill Button + Paper Airplane Trail */}
            <div className="relative flex items-center gap-4 shrink-0">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-7 py-3.5 text-sm sm:text-base font-bold text-[#0B224B] shadow-[0_10px_24px_-6px_rgba(250,204,21,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </Link>

              {/* Paper Airplane + Dashed Flight Trail */}
              <svg
                aria-hidden="true"
                viewBox="0 0 74 52"
                fill="none"
                className="hidden sm:block h-11 w-16 text-white"
              >
                {/* Gold Dashed Trail */}
                <path
                  d="M2 44C14 48 28 45 38 35"
                  stroke="#FACC15"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                />
                {/* Paper Plane */}
                <path
                  d="M68 8L32 23L45 28L68 8ZM68 8L53 39L45 28M45 28V38L50 32"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

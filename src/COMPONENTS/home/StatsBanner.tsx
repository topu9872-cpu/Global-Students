// components/StatsBanner.tsx
"use client";

import React from "react";

interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: React.ReactNode;
}

const stats: StatItem[] = [
  {
    id: "students",
    value: "1M+",
    label: "Students",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 shrink-0">
        <defs>
          <linearGradient id="goldUsers" x1="12" y1="10" x2="36" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Left User */}
        <circle cx="12.5" cy="18.5" r="4.2" fill="url(#goldUsers)" fillOpacity="0.9" />
        <path
          d="M5.5 34.5C5.5 29.8 8.6 26.8 12.5 26.8C14.1 26.8 15.6 27.3 16.8 28.2"
          fill="url(#goldUsers)"
          fillOpacity="0.9"
        />
        {/* Right User */}
        <circle cx="35.5" cy="18.5" r="4.2" fill="url(#goldUsers)" fillOpacity="0.9" />
        <path
          d="M42.5 34.5C42.5 29.8 39.4 26.8 35.5 26.8C33.9 26.8 32.4 27.3 31.2 28.2"
          fill="url(#goldUsers)"
          fillOpacity="0.9"
        />
        {/* Center Main User */}
        <circle cx="24" cy="16" r="5.6" fill="url(#goldUsers)" />
        <path
          d="M13.5 36.5C13.5 30.8 18.2 26.8 24 26.8C29.8 26.8 34.5 30.8 34.5 36.5H13.5Z"
          fill="url(#goldUsers)"
        />
      </svg>
    ),
  },
  {
    id: "countries",
    value: "120+",
    label: "Countries",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 shrink-0">
        <defs>
          <linearGradient id="goldCap" x1="8" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Cap Top */}
        <path d="M24 10L4 20L24 30L44 20L24 10Z" fill="url(#goldCap)" />
        {/* Cap Base */}
        <path
          d="M12.5 25.5V33.2C12.5 36 17.6 39 24 39C30.4 39 35.5 36 35.5 33.2V25.5L24 31.2L12.5 25.5Z"
          fill="#EAB308"
        />
        {/* Tassel */}
        <path
          d="M39.5 22.2V33.5"
          stroke="#FBBF24"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="39.5" cy="34.5" r="2" fill="#FDE047" />
      </svg>
    ),
  },
  {
    id: "rating",
    value: "4.8/5",
    label: "User Rating",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 shrink-0">
        <defs>
          <linearGradient id="goldStar" x1="10" y1="8" x2="38" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <path
          d="M24 7.5L28.9 17.4L39.8 19L31.9 26.7L33.8 37.6L24 32.4L14.2 37.6L16.1 26.7L8.2 19L19.1 17.4L24 7.5Z"
          fill="url(#goldStar)"
          stroke="#F59E0B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "courses",
    value: "100K+",
    label: "Courses",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 shrink-0">
        <defs>
          <linearGradient id="goldGlobe" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Outer Ring */}
        <circle cx="24" cy="24" r="15" stroke="url(#goldGlobe)" strokeWidth="2.6" />
        {/* Continents & Meridian */}
        <path
          d="M17 11.5C19.5 13 20.5 16.5 18.5 19C16.5 21.5 13 21.5 11.5 24C10 26.5 12 31 15.5 33.5"
          fill="url(#goldGlobe)"
        />
        <path
          d="M28 10.5C32 12 36.5 16.5 37 22C37.5 27 34 32.5 29 34.5C27 35.2 26.5 31 28.5 28.5C30.5 26 27 23.5 27.5 20C28 17 25.5 13.5 28 10.5Z"
          fill="url(#goldGlobe)"
        />
        <path
          d="M19 26C21.5 25.5 24 27.5 23.5 30.5C23 33.5 20.5 36.5 18.5 37.5"
          fill="url(#goldGlobe)"
        />
      </svg>
    ),
  },
];

export default function StatsBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#EEF6FF] py-5 sm:py-6 px-4 sm:px-6 lg:px-8">
      {/* Subtle Ambient Background Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
      >
        <path
          d="M-50 140C320 40 680 190 1060 95C1260 45 1390 80 1490 60V200H-50V140Z"
          fill="#BFDBFE"
        />
      </svg>

      {/* Main Navy Rounded Banner */}
      <div className="relative z-10 mx-auto max-w-335 rounded-[22px] sm:rounded-[28px] bg-linear-to-r from-[#082B63] via-[#0B4DA2] to-[#0A3B82] px-6 py-7 sm:px-10 sm:py-8 lg:px-14 shadow-[0_14px_34px_-10px_rgba(11,77,162,0.38)] border border-blue-300/20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-y-7 sm:gap-y-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`flex items-center justify-center gap-4 px-4 ${
                index !== stats.length - 1
                  ? "lg:border-r lg:border-white/20"
                  : ""
              }`}
            >
              {/* Gold Custom SVG Icon */}
              <div className="flex items-center justify-center transition-transform duration-200 hover:scale-105">
                {stat.icon}
              </div>

              {/* Metric Value & Label */}
              <div className="text-left leading-tight">
                <p className="text-2xl sm:text-[30px] font-extrabold tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm sm:text-[15px] font-medium text-blue-100/90">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
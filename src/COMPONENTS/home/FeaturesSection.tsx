// components/FeaturesSection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

const features: FeatureItem[] = [
  {
    id: "interactive-courses",
    title: "Interactive Courses",
    description: "Learn from world-class courses anytime, anywhere.",
    href: "/features/interactive-courses",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <path d="M24 9L4 19L24 29L44 19L24 9Z" fill="#0B224B" />
        <path
          d="M12 24.5V33C12 36 17.4 39.5 24 39.5C30.6 39.5 36 36 36 33V24.5L24 30.5L12 24.5Z"
          fill="#163E82"
        />
        <circle cx="24" cy="19" r="1.8" fill="#60A5FA" />
        <path
          d="M24 19L39 24V34"
          stroke="#1E40AF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="39" cy="35" r="2.2" fill="#0B224B" />
      </svg>
    ),
  },
  {
    id: "ai-learning-assistant",
    title: "AI Learning Assistant",
    description: "Get personalized study help with AI.",
    href: "/features/ai-learning-assistant",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        {/* Glow Base */}
        <ellipse
          cx="24"
          cy="40"
          rx="11"
          ry="3"
          fill="#93C5FD"
          fillOpacity="0.6"
        />
        {/* Antenna */}
        <line
          x1="24"
          y1="7"
          x2="24"
          y2="13"
          stroke="#1D4ED8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="6" r="2.5" fill="#2563EB" />
        {/* Ears */}
        <rect x="7" y="21" width="4" height="8" rx="2" fill="#1E40AF" />
        <rect x="37" y="21" width="4" height="8" rx="2" fill="#1E40AF" />
        {/* Robot Head */}
        <rect
          x="11"
          y="13"
          width="26"
          height="22"
          rx="9"
          fill="#E0F2FE"
          stroke="#1D4ED8"
          strokeWidth="2.2"
        />
        {/* Visor */}
        <rect x="15" y="18" width="18" height="10" rx="5" fill="#0B224B" />
        {/* Eyes */}
        <circle cx="20.5" cy="23" r="2.2" fill="#38BDF8" />
        <circle cx="27.5" cy="23" r="2.2" fill="#38BDF8" />
        {/* Smile */}
        <path
          d="M21 31C22.5 32.3 25.5 32.3 27 31"
          stroke="#1D4ED8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "global-scholarships",
    title: "Global Scholarships",
    description: "Find and apply for top scholarships worldwide.",
    href: "/features/global-scholarships",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <defs>
          <radialGradient id="scholarGlobe" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0B224B" />
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="16" fill="url(#scholarGlobe)" />
        {/* Latitude & Longitude Grid */}
        <ellipse
          cx="24"
          cy="24"
          rx="7.5"
          ry="16"
          stroke="#BAE6FD"
          strokeWidth="1.5"
        />
        <path d="M8.5 24H39.5" stroke="#BAE6FD" strokeWidth="1.5" />
        <path
          d="M11 16.5C15 18 33 18 37 16.5"
          stroke="#BAE6FD"
          strokeWidth="1.3"
        />
        <path
          d="M11 31.5C15 30 33 30 37 31.5"
          stroke="#BAE6FD"
          strokeWidth="1.3"
        />
      </svg>
    ),
  },
  {
    id: "study-analytics",
    title: "Study Analytics",
    description: "Track your progress and improve faster.",
    href: "/features/study-analytics",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        {/* Bars */}
        <rect x="11" y="29" width="6" height="10" rx="2" fill="#2563EB" />
        <rect x="21" y="23" width="6" height="16" rx="2" fill="#1D4ED8" />
        <rect x="31" y="17" width="6" height="22" rx="2" fill="#0B224B" />
        {/* Rising Trend Arrow */}
        <path
          d="M11 23L21 15L26 18L36 9"
          stroke="#0B224B"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M30 9H36V15"
          stroke="#0B224B"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "community",
    title: "Community",
    description: "Connect with students around the world.",
    href: "/features/community",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        {/* Left Person */}
        <circle cx="13.5" cy="18.5" r="4.2" fill="#0284C7" />
        <path
          d="M6.5 34C6.5 29.5 9.6 26.5 13.5 26.5C15.2 26.5 16.8 27.1 18 28.1"
          fill="#0284C7"
        />
        {/* Right Person */}
        <circle cx="34.5" cy="18.5" r="4.2" fill="#0284C7" />
        <path
          d="M41.5 34C41.5 29.5 38.4 26.5 34.5 26.5C32.8 26.5 31.2 27.1 30 28.1"
          fill="#0284C7"
        />
        {/* Center Main Person */}
        <circle cx="24" cy="16.5" r="5.5" fill="#0B224B" />
        <path
          d="M14 36C14 30.5 18.5 26.5 24 26.5C29.5 26.5 34 30.5 34 36H14Z"
          fill="#0B224B"
        />
      </svg>
    ),
  },
  {
    id: "secure-reliable",
    title: "Secure & Reliable",
    description: "Your data and privacy are always protected.",
    href: "/features/secure-reliable",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="shieldGrad"
            x1="10"
            y1="8"
            x2="38"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0B224B" />
          </linearGradient>
        </defs>
        <path
          d="M24 7L10 13V23.5C10 32.2 16 40.2 24 42C32 40.2 38 32.2 38 23.5V13L24 7Z"
          fill="url(#shieldGrad)"
        />
        <path
          d="M18 24.5L22.2 28.7L30.5 20"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "smart-planner",
    title: "Smart Planner",
    description: "Plan your study schedule effortlessly.",
    href: "/features/smart-planner",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        {/* Calendar Body */}
        <rect
          x="9"
          y="12"
          width="30"
          height="27"
          rx="5"
          fill="#FFFFFF"
          stroke="#0B224B"
          strokeWidth="2.6"
        />
        {/* Top Header */}
        <path
          d="M9 17C9 14.2386 11.2386 12 14 12H34C36.7614 12 39 14.2386 39 17V21H9V17Z"
          fill="#0B224B"
        />
        {/* Rings */}
        <line
          x1="17"
          y1="8"
          x2="17"
          y2="15"
          stroke="#0B224B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line
          x1="31"
          y1="8"
          x2="31"
          y2="15"
          stroke="#0B224B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Date Grid Dots */}
        <rect x="14" y="25" width="4" height="4" rx="1" fill="#0B224B" />
        <rect x="22" y="25" width="4" height="4" rx="1" fill="#2563EB" />
        <rect x="30" y="25" width="4" height="4" rx="1" fill="#0B224B" />
        <rect x="14" y="32" width="4" height="4" rx="1" fill="#0B224B" />
        <rect x="22" y="32" width="4" height="4" rx="1" fill="#0B224B" />
        <rect x="30" y="32" width="4" height="4" rx="1" fill="#2563EB" />
      </svg>
    ),
  },
  {
    id: "achievement-badges",
    title: "Achievement Badges",
    description: "Earn badges and showcase your skills.",
    href: "/features/achievement-badges",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="trophyGold"
            x1="14"
            y1="10"
            x2="34"
            y2="38"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Handles */}
        <path
          d="M15 14H10C10 20 12.5 23 16 23"
          stroke="#F59E0B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M33 14H38C38 20 35.5 23 32 23"
          stroke="#F59E0B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Cup */}
        <path
          d="M15 11H33V20C33 25.5 29 29.5 24 29.5C19 29.5 15 25.5 15 20V11Z"
          fill="url(#trophyGold)"
        />
        {/* Stem & Base */}
        <rect x="21.5" y="29" width="5" height="6" fill="#D97706" />
        <rect x="16" y="35" width="16" height="4" rx="2" fill="#F59E0B" />
        {/* Star Accent */}
        <circle cx="24" cy="19.5" r="2.5" fill="#FEF9C3" />
      </svg>
    ),
  },
  {
    id: "global-opportunities",
    title: "Global Opportunities",
    description: "Discover internships, programs, and more.",
    href: "/features/global-opportunities",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <circle cx="24" cy="24" r="16" fill="#7DD3FC" />
        {/* Continents */}
        <path
          d="M16 12C19 11 22 14 21 17C20 20 17 21 18 24C19 27 22 29 20 33C18 36 14 34 12 30C10 26 11 15 16 12Z"
          fill="#0F766E"
        />
        <path
          d="M28 11C33 13 37 18 36 24C35 29 31 33 27 32C25 31 26 26 28 23C29 21 25 18 26 14C26.5 12 27 11 28 11Z"
          fill="#0B224B"
        />
        <circle
          cx="24"
          cy="24"
          r="16"
          stroke="#0B224B"
          strokeWidth="1.5"
          strokeOpacity="0.2"
        />
      </svg>
    ),
  },
  {
    id: "mobile-friendly",
    title: "Mobile Friendly",
    description: "Learn on the go, anywhere anytime.",
    href: "/features/mobile-friendly",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        {/* Phone Frame */}
        <rect x="14" y="7" width="20" height="34" rx="4" fill="#0B224B" />
        {/* Screen */}
        <rect x="16.5" y="11" width="15" height="25" rx="2" fill="#E0F2FE" />
        {/* Speaker & Home Dot */}
        <line
          x1="21.5"
          y1="9"
          x2="26.5"
          y2="9"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="38.5" r="1.2" fill="#93C5FD" />
        {/* Mini App Badge Inside Screen */}
        <path d="M24 18L19 21L24 24L29 21L24 18Z" fill="#0B224B" />
        <circle cx="24" cy="27.5" r="2" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    id: "support-24-7",
    title: "24/7 Support",
    description: "Always here to help.",
    href: "/features/support",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="boltGrad"
            x1="16"
            y1="7"
            x2="32"
            y2="41"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <path
          d="M27 7L13 26H24L21 41L35 22H24L27 7Z"
          fill="url(#boltGrad)"
          stroke="#D97706"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "limitless-learning",
    title: "Limitless Learning",
    description: "No boundaries for your dreams.",
    href: "/features/limitless-learning",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
        <defs>
          <linearGradient
            id="infinityGrad"
            x1="8"
            y1="16"
            x2="40"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0B224B" />
          </linearGradient>
        </defs>
        <path
          d="M17.5 31C12.8 31 9 27.9 9 24C9 20.1 12.8 17 17.5 17C22.5 17 25.5 31 30.5 31C35.2 31 39 27.9 39 24C39 20.1 35.2 17 30.5 17C25.5 17 22.5 31 17.5 31Z"
          stroke="url(#infinityGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-linear-to-b from-[#eef5fc] via-[#f5f9fe] to-[#e9f2fc] py-14 sm:py-16 lg:py-20 text-[#0B224B]">
      {/* Subtle Ambient Blue & Wave Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-34 -right-24 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-10 h-90 w-full opacity-55"
      >
        <path
          d="M-60 95C240 20 520 220 840 120C1120 35 1290 155 1500 85V420H-60V95Z"
          fill="url(#featureWaveGrad)"
        />
        <defs>
          <linearGradient
            id="featureWaveGrad"
            x1="0"
            y1="0"
            x2="1440"
            y2="350"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#DCEBFC" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#EDF5FE" stopOpacity="0.4" />
            <stop offset="1" stopColor="#CFE3FA" stopOpacity="0.65" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-345 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1351A8] px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-white shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 fill-amber-300" />
            <span>OUR FEATURES</span>
          </div>

          <h2 className="mt-3.5 text-[clamp(26px,4.2vw,42px)] font-extrabold tracking-tight text-[#0B224B] leading-[1.15]">
            Everything You Need to Succeed
          </h2>
        </div>

        {/* 12-Card Responsive Grid (4 cols on desktop, 2 cols on tablet, 1 col on mobile) */}
        <div className="mt-9 sm:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {features.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative flex items-center justify-between gap-3.5 rounded-2xl border border-white/90 bg-linear-to-br from-white/95 via-[#f6faff]/90 to-[#e6f0fc]/90 p-4 sm:p-5 shadow-[0_6px_20px_-6px_rgba(11,34,75,0.08)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-[0_12px_28px_-8px_rgba(19,81,168,0.18)] focus:outline-none focus:ring-2 focus:ring-[#1351A8]/40"
            >
              {/* Left Soft Glow Orb + Icon */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#e7f1fd] to-[#cfe2fa] shadow-inner transition-transform duration-200 group-hover:scale-105">
                {item.icon}
              </div>

              {/* Middle Title & Description */}
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] sm:text-base font-bold leading-snug text-[#0B224B] group-hover:text-[#1351A8] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-[13px] leading-snug text-[#425C86] line-clamp-2">
                  {item.description}
                </p>
              </div>

              {/* Right Circular Arrow Button */}
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-white/80 text-[#1351A8] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#1351A8] group-hover:bg-[#1351A8] group-hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

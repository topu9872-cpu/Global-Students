// components/Footer.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
];

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Community", href: "/community" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy", href: "/privacy" },
];

export default function Footer() {
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="relative w-full overflow-hidden bg-linear-to-b from-[#eef5fc] via-[#f6fafe] to-white pt-12 sm:pt-16 text-[#0B224B]">
      {/* Bottom Layered Blue Waves Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-55 sm:h-65 w-full"
      >
        {/* Soft Sky Wave */}
        <path
          d="M0 155C260 65 540 215 880 120C1150 45 1310 130 1440 90V360H0V155Z"
          fill="#CFE3FA"
          fillOpacity="0.65"
        />
        {/* Mid Royal Blue Wave */}
        <path
          d="M0 235C220 155 470 305 790 225C1080 155 1270 250 1440 165V360H0V235Z"
          fill="#1A68C4"
        />
        {/* Bright Accent Wave */}
        <path
          d="M0 285C240 230 510 340 840 285C1130 235 1300 295 1440 225V360H0V285Z"
          fill="#0C4DA2"
        />
        {/* Deepest Bottom-Right Navy Wave */}
        <path
          d="M620 360C860 285 1140 255 1440 195V360H620Z"
          fill="#042E68"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-340 px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        {/* ================= MAIN 4-COLUMN FOOTER GRID ================= */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Logo, Tagline & Social Icons */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <svg
                width="44"
                height="38"
                viewBox="0 0 48 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-200 group-hover:scale-105"
              >
                <path d="M24 3L2 14L24 25L46 14L24 3Z" fill="#0B224B" />
                <path
                  d="M11 20.5V29.5C11 32.5 16.8 36 24 36C31.2 36 37 32.5 37 29.5V20.5L24 27L11 20.5Z"
                  fill="#102C5E"
                />
                <circle cx="24" cy="14" r="2" fill="#FBBF24" />
                <path
                  d="M24 14L41 19.5V28"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="41" cy="29.5" r="2.5" fill="#FBBF24" />
              </svg>

              <div className="flex flex-col leading-[1.08] font-bold text-[#0B224B] text-[21px] tracking-tight">
                <span>Global</span>
                <span>Students</span>
              </div>
            </Link>

            <p className="text-sm sm:text-[15px] font-medium text-[#173566]">
              Your Journey. Our Platform.
            </p>

            {/* Social Media Circle Icons */}
            <div className="flex items-center gap-3 pt-1">
              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#072C61] text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#1351A8]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 1.96 12a28.8 28.8 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22.04 12a28.8 28.8 0 0 0-.46-4.81ZM10.2 15.02V8.98L15.4 12l-5.2 3.02Z" />
                </svg>
              </a>

              {/* Telegram / Paper Plane */}
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#072C61] text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#1351A8]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M20.66 3.7 3.06 10.48c-1.2.48-1.19 1.15-.22 1.45l4.52 1.41 10.45-6.6c.49-.3.95-.14.58.19l-8.46 7.64-.31 4.65c.46 0 .66-.21.92-.46l2.21-2.15 4.6 3.4c.85.47 1.46.23 1.67-.78l3.02-14.23c.31-1.24-.47-1.8-1.36-1.47Z" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#072C61] text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#1351A8]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M21.5 6.6c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.8-2.4.9-.7-.7-1.7-1.2-2.8-1.2-2.1 0-3.9 1.7-3.9 3.9 0 .3 0 .6.1.9-3.2-.2-6.1-1.7-8-4-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.8-.5v.1c0 1.9 1.3 3.4 3.1 3.8-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.7-1.3 1-3 1.7-4.8 1.7-.3 0-.6 0-.9-.1 1.7 1.1 3.7 1.7 5.9 1.7 7.1 0 11-5.9 11-11v-.5c.7-.5 1.4-1.2 1.9-2Z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#072C61] text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#1351A8]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-bold text-[#0B224B]">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#173566]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-[#1351A8] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-bold text-[#0B224B]">Support</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#173566]">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-[#1351A8] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Stay Updated Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-[15px] font-bold text-[#0B224B]">Stay Updated</h3>
            <p className="mt-1.5 text-sm text-[#2B4775]">
              Get the latest updates and opportunities.
            </p>

            <form onSubmit={handleSubscribe} className="mt-3.5 max-w-sm">
              <div className="flex items-center rounded-full border border-blue-200/80 bg-white p-1.5 shadow-[0_8px_20px_-8px_rgba(11,34,75,0.14)] focus-within:ring-2 focus-within:ring-[#1351A8]/40">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  className="w-full bg-transparent px-4 py-2 text-sm text-[#0B224B] placeholder-[#6F86AA] focus:outline-none"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-10 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#0C4DA2] to-[#042A5E] text-white shadow-sm transition hover:brightness-110 active:scale-95"
                >
                  {submitted ? (
                    <Check className="h-4 w-4 text-amber-300 stroke-[2.6]" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-amber-300 stroke-[2.4]" />
                  )}
                </button>
              </div>

              {submitted && (
                <p className="mt-2 pl-3 text-xs font-medium text-[#0C4DA2]">
                  Thanks for subscribing to Global Students updates!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* ================= DIVIDER & BOTTOM BAR ================= */}
        <div className="mt-10 border-t border-blue-200/70 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-[13px] text-[#173566]">
          <p className="font-medium">
            © 2025 Global Students. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 font-medium text-white sm:text-[#0B224B]">
            <Link
              href="/privacy"
              className="hover:underline underline-offset-4 transition"
            >
              Privacy Policy
            </Link>
            <span className="opacity-60">|</span>
            <Link
              href="/terms"
              className="hover:underline underline-offset-4 transition"
            >
              Terms of Service
            </Link>
            <span className="opacity-60">|</span>
            <Link
              href="/contact"
              className="hover:underline underline-offset-4 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
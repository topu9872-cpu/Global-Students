"use client";

import React, { useState } from "react";
import {
  GraduationCap,

  Star,
  Rocket,
  Check,
  ArrowRight,
  Crown,
  Gem,
  ShieldCheck,
  Zap,
  Globe,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import FloatingCallout from "@/COMPONENTS/Shere/FloatingCallout";

interface PricingPlan {
  id: string;
  billingCycle: "monthly" | "yearly";
  name: string;
  description: string;
  price: string;
  period: string;
  badge?: string;
  saveTag?: string;
  isPopular?: boolean;
  icon: React.ReactNode;
  features: string[];
  buttonText: string;
}

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free-monthly",
    billingCycle: "monthly",
    name: "Free Plan",
    description: "Start your learning journey with essential features.",
    price: "$0",
    period: "/ month",
    icon: <GraduationCap className="w-8 h-8 text-[#13334C]" strokeWidth={1.75} />,
    features: [
      "Access to basic courses",
      "Study resources",
      "Community support",
      "Limited AI assistant",
    ],
    buttonText: "Get Started Free",
  },
  {
    id: "premium-monthly",
    billingCycle: "monthly",
    name: "Premium Monthly",
    description: "Unlock advanced features for a better learning experience.",
    price: "$9.99",
    period: "/ month",
    badge: "Most Popular ★",
    isPopular: true,
    icon: <Crown className="w-8 h-8 text-[#13334C]" strokeWidth={1.75} />,
    features: [
      "All Free features",
      "Advanced AI assistant",
      "Downloadable resources",
      "Priority support",
    ],
    buttonText: "Upgrade to Premium",
  },
  {
    id: "premium-yearly-monthly",
    billingCycle: "monthly",
    name: "Premium Monthly",
    description: "Annual access, billed yearly at $79.99.",
    price: "$6.67",
    period: "/ month",
    saveTag: "Save 10%",
    icon: <Gem className="w-8 h-8 text-[#13334C]" strokeWidth={1.75} />,
    features: [
      "All Premium features",
      "Exclusive content & webinars",
      "Priority support",
      "Ad-free experience",
    ],
    buttonText: "Go Yearly",
  },
  {
    id: "free-yearly",
    billingCycle: "yearly",
    name: "Free Plan",
    description: "Start your learning journey with essential features.",
    price: "$0",
    period: "/ year",
    icon: <GraduationCap className="w-8 h-8 text-[#13334C]" strokeWidth={1.75} />,
    features: [
      "Access to basic courses",
      "Study resources",
      "Community support",
      "Limited AI assistant",
    ],
    buttonText: "Get Started Free",
  },
  {
    id: "premium-monthly-yearly",
    billingCycle: "yearly",
    name: "Premium Monthly (billed yearly)",
    description: "Unlock advanced features for a better learning experience.",
    price: "$119.88",
    period: "/ year",
    isPopular: true,
    icon: <Crown className="w-8 h-8 text-[#13334C]" strokeWidth={1.75} />,
    features: [
      "All Free features",
      "Advanced AI assistant",
      "Downloadable resources",
      "Priority support",
    ],
    buttonText: "Upgrade to Premium",
  },
  {
    id: "premium-yearly",
    billingCycle: "yearly",
    name: "Premium Yearly",
    description: "Get more value with annual access.",
    price: "$79.99",
    period: "/ year",
    saveTag: "Save 30%",
    icon: <Gem className="w-8 h-8 text-[#13334C]" strokeWidth={1.75} />,
    features: [
      "All Premium features",
      "Exclusive content & webinars",
      "Priority support",
      "Ad-free experience",
    ],
    buttonText: "Go Yearly",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "“Global Students helped me prepare for my dream university!”",
    author: "Ayesha Rahman",
    role: "Student",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face",
  },
  {
    id: 2,
    quote: "“Amazing platform! Premium features are totally worth it.”",
    author: "Minhaj Islam",
    role: "Student",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face",
  },
  {
    id: 3,
    quote: "“Finally, a learning platform that understands students.”",
    author: "Nusrat Jahan",
    role: "Student",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face",
  },
];

const STUDENT_AVATARS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
];

export default function GlobalStudentsPricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const cycleSaveTag = PRICING_PLANS.find(
    (plan) => plan.billingCycle === billingCycle && plan.saveTag,
  )?.saveTag;

  const renderPlanCard = (plan: PricingPlan, cycle: string) => (
    <div
      key={`${cycle}-${plan.id}`}
      className={`relative bg-white rounded-[26px] p-5 lg:p-2 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
        plan.isPopular
          ? "border-2 border-[#13334C] shadow-xl"
          : "border border-slate-200/80 shadow-md"
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#13334C] text-white text-xs font-bold px-4 py-1 rounded-full shadow-sm whitespace-nowrap">
          {plan.badge}
        </div>
      )}

      <div>
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 lg:w-9 lg:h-9 rounded-2xl bg-[#DCE8F6] flex items-center justify-center shrink-0">
            {plan.icon}
          </div>
          <div>
            <h2 className="text-lg lg:text-sm font-extrabold text-[#112A3E]">
              {plan.name}
            </h2>
            <p className="text-xs lg:text-[10px] text-[#4E6578] mt-1 leading-tight">
              {plan.description}
            </p>
          </div>
        </div>

        <div className="mt-4 lg:mt-1 pb-4 lg:pb-1 border-b border-slate-100 flex items-baseline gap-1.5 flex-wrap">
          <span className="text-3xl lg:text-xl font-extrabold text-[#112A3E] tracking-tight">
            {plan.price}
          </span>
          <span className="text-sm lg:text-[11px] font-semibold text-[#4E6578]">
            {plan.period}
          </span>
          {plan.saveTag && (
            <span className="ml-auto bg-[#13334C] text-white text-[11px] font-bold px-3 py-1 rounded-full">
              {plan.saveTag}
            </span>
          )}
        </div>

        <ul className="mt-4 lg:mt-1 space-y-2 lg:space-y-0">
          {plan.features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-xs lg:text-[10px] leading-tight font-medium text-[#2B4356]"
            >
              <span className="w-4 h-4 rounded-full bg-[#E5C97B]/35 text-[#B48A28] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 stroke-3" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        className={`mt-6 lg:mt-2 w-full py-3 lg:py-1.5 px-5 lg:px-2 rounded-full font-bold text-sm lg:text-[11px] flex items-center justify-center gap-2 transition-all cursor-pointer ${
          plan.isPopular
            ? "bg-[#13334C] hover:bg-[#0D2538] text-white shadow-md"
            : "bg-[#183852] hover:bg-[#112A3E] text-white"
        }`}
      >
        <span>{plan.buttonText}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen relative pt-20 lg:min-h-0 -top-20 bg-[#F7FAFC] text-[#112A3E] flex flex-col justify-between selection:bg-[#E2C275]/30">
      {/* ==================== HERO SECTION WITH BACKGROUND IMAGE ==================== */}
      <section className=" w-full  overflow-hidden">
        <div
          className="absolute inset-0 bg-cover mb-60 bg-center bg-no-repeat pointer-events-none"
          style={{
            backgroundImage: "url('/Gemini_Generated_Image_e2dn9ke2dn9ke2dn.jpg')",
          }}
        />
        {/* Subtle bottom linear blend into the main page body */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#F7FAFC] to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1 pb-6 lg:pb-3">

          {/* -------------------- HERO CONTENT GRID -------------------- */}
          <div className="mt-3 lg:mt-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-3 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-3 lg:space-y-2">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#DCE9F8]/90 backdrop-blur-xs text-[#13334C] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-2xs">
                <Star className="w-3.5 h-3.5 fill-[#13334C]" />
                <span>Student Plans</span>
              </div>

              {/* Headline with Hand-Drawn Gold Underline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[34px] font-extrabold text-[#112A3E] leading-[1.08] tracking-tight">
                Invest in Your{" "}
                <span className="relative inline-block">
                  Education Journey
                  {/* Decorative gold brush stroke */}
                  <svg
                    viewBox="0 0 320 18"
                    fill="none"
                    className="w-full h-3.5 -mt-1 text-[#D8B467]"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 12C85 4 215 3 317 14"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-[#2B4356] text-base sm:text-lg lg:text-base font-medium max-w-lg leading-relaxed">
                Unlock premium features, get better learning tools, and achieve more —
                at the best value for students.{" "}
                <Rocket className="inline-block w-4 h-4 text-[#E06D53] -mt-0.5" />
              </p>

              {/* Social Proof Bar */}
              <div className="pt-1 lg:pt-0 flex items-center gap-3">
                <div className="inline-flex items-center gap-3 lg:gap-2 bg-white/85 backdrop-blur-md border border-white rounded-full py-2 lg:py-1 px-4 lg:px-2 shadow-sm">
                  <div className="flex -space-x-2">
                    {STUDENT_AVATARS.map((src, idx) => (
                      <img
                        key={idx}
                        src={src}
                        alt={`Student ${idx + 1}`}
                        className="w-8 h-8 lg:w-7 lg:h-7 rounded-full object-cover border-2 border-white"
                      />
                    ))}
                  </div>
                  <div className="text-xs leading-snug">
                    <div className="font-bold text-[#112A3E]">
                      Join 100K+ students worldwide
                    </div>
                    <div className="text-[#4E6578]">
                      and take your learning to the next level!
                    </div>
                  </div>
                </div>

                {/* Curved Doodle Arrow */}
                <svg
                  width="36"
                  height="28"
                  viewBox="0 0 36 28"
                  fill="none"
                  className="hidden sm:block text-[#13334C]"
                >
                  <path
                    d="M2 22C12 24 24 18 31 5M31 5L23 7M31 5L33 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Right Overlay Callouts (Positioned over the background students & globe) */}
            <div className="lg:col-span-6 relative min-h-50 sm:min-h-60 lg:min-h-30 flex flex-col justify-center">

              <div className="self-end lg:ml-6 mt-2 -rotate-6 ">
                <FloatingCallout dream='Dream Big...' focus="Learn More!"/>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ==================== BILLING TOGGLE & PRICING CARDS ==================== */}
      <main className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 lg:-mt-12 pb-12 lg:pb-1 w-full">
        <div className="flex items-center justify-center gap-3 mb-6 lg:mb-2">
          <div className="inline-flex items-center bg-white p-1.5 rounded-full shadow-md border border-slate-100">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              aria-pressed={billingCycle === "monthly"}
              className={`px-6 lg:px-4 py-2 lg:py-1 rounded-full text-sm font-bold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#13334C] text-white shadow-xs"
                  : "text-[#13334C] hover:bg-slate-100"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("yearly")}
              aria-pressed={billingCycle === "yearly"}
              className={`px-6 lg:px-4 py-2 lg:py-1 rounded-full text-sm font-bold transition-all cursor-pointer ${
                billingCycle === "yearly"
                  ? "bg-linear-to-r from-[#E6C77A] to-[#D4AF5A] text-[#112A3E] shadow-xs"
                  : "bg-[#E6C77A]/80 text-[#112A3E] hover:bg-[#E6C77A]"
              }`}
            >
              Yearly
            </button>
          </div>
         <div className="relative flex items-center">
            <svg
              width="24"
              height="20"
              viewBox="0 0 24 20"
              fill="none"
              className="text-[#E6C77A] -mt-4 mr-1"
            >
              <path
                d="M20 16C16 8 9 4 2 4M2 4L7 1M2 4L6 9"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {cycleSaveTag && (
              <span className="bg-[#13334C] text-[#E6C77A] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                {cycleSaveTag}
              </span>
            )}
          </div>

        </div>

        <section aria-live="polite" aria-label={`${billingCycle} pricing plans`}>
          <h2 className="sr-only">
            {billingCycle === "monthly" ? "Monthly Plans" : "Yearly Plans"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-2 items-stretch">
            {PRICING_PLANS.filter(
              (plan) => plan.billingCycle === billingCycle,
            ).map((plan) => renderPlanCard(plan, billingCycle))}
          </div>
        </section>

        {/* ==================== TRUST & VALUE STRIP ==================== */}
        <div className="mt-10 lg:mt-2 bg-[#E6EFF8]/85 border border-white rounded-2xl px-6 lg:px-2 py-5 lg:py-1 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-1 divide-y sm:divide-y-0 lg:divide-x divide-slate-300/70">
            <div className="flex items-center gap-3.5 lg:gap-1 pt-2 sm:pt-0">
              <div className="w-10 h-10 lg:w-7 lg:h-7 rounded-xl bg-[#D8C17D]/30 flex items-center justify-center text-[#C59B36] shrink-0">
                <ShieldCheck className="w-6 h-6 fill-[#D8C17D] text-white" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#112A3E]">
                  Secure &amp; Reliable
                </h3>
                <p className="text-[11px] text-[#4E6578]">
                  Your data is safe with us.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:gap-1 pt-4 sm:pt-0 lg:pt-0 lg:pl-2">
              <div className="w-10 h-10 lg:w-7 lg:h-7 rounded-xl bg-[#D8C17D]/30 flex items-center justify-center text-[#C59B36] shrink-0">
                <Zap className="w-6 h-6 fill-[#D8C17D] text-[#D8C17D]" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#112A3E]">
                  24/7 Support
                </h3>
                <p className="text-[11px] text-[#4E6578]">
                  Always here to help.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:gap-1 pt-4 lg:pt-0 lg:pl-2">
              <div className="w-10 h-10 lg:w-7 lg:h-7 rounded-xl bg-[#D8C17D]/30 flex items-center justify-center text-[#C59B36] shrink-0">
                <Globe className="w-6 h-6 text-[#C59B36]" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#112A3E]">
                  Global Access
                </h3>
                <p className="text-[11px] text-[#4E6578]">
                  Learn from anywhere.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:gap-1 pt-4 lg:pt-0 lg:pl-2">
              <div className="w-10 h-10 lg:w-7 lg:h-7 rounded-xl bg-[#D8C17D]/30 flex items-center justify-center text-[#C59B36] shrink-0">
                <Heart className="w-6 h-6 fill-[#D8C17D] text-[#D8C17D]" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#112A3E]">
                  Trusted by Students
                </h3>
                <p className="text-[11px] text-[#4E6578]">
                  Join a growing community.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== STUDENT TESTIMONIALS CAROUSEL ==================== */}
        <div className="mt-8 lg:mt-2 relative flex items-center">
          {/* Left Carousel Arrow */}
          <button
            aria-label="Previous testimonial"
            className="hidden md:flex -ml-4 mr-3 w-8 h-8 rounded-full bg-[#E6C77A] hover:bg-[#D8B467] text-[#112A3E] items-center justify-center shadow-sm shrink-0 cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-2 w-full">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-[#E6EFF8]/85 border border-white rounded-2xl p-4 lg:p-1.5 flex items-center gap-3.5 lg:gap-1.5 shadow-2xs"
              >
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-14 h-14 lg:w-8 lg:h-8 rounded-xl object-cover shrink-0 border border-white shadow-2xs"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs lg:text-[10px] font-bold text-[#112A3E] leading-tight">
                    {item.quote}
                  </p>
                  <div className="mt-2 lg:mt-0 flex items-center justify-between gap-2">
                    <span className="text-[11px] lg:text-[9px] font-semibold text-[#4E6578] truncate">
                      — {item.author}, {item.role}
                    </span>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 fill-[#E2B95B] text-[#E2B95B]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Carousel Arrow */}
          <button
            aria-label="Next testimonial"
            className="hidden md:flex -mr-4 ml-3 w-8 h-8 rounded-full bg-[#E6C77A] hover:bg-[#D8B467] text-[#112A3E] items-center justify-center shadow-sm shrink-0 cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-5 lg:py-1 text-center text-xs font-semibold text-[#4E6578]">
        Copyright © {new Date().getFullYear()} • All Rights reserved.
      </footer>
    </div>
  );
}

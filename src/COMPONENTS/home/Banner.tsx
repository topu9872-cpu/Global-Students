"use client";

import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import FloatingCallout from "../Shere/FloatingCallout";

const studentAvatars = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
];

export default function HomePage() {
  return (
    <main className="relative -top-20 bg-[#EEF6FF] text-[#0B224B] selection:bg-blue-200">
      <section className="relative isolate w-full overflow-hidden bg-[#EEF6FF]">
        {/* FULL-BLEED BACKGROUND IMAGE (Mobile & Desktop) */}
        <div
          className="
            absolute inset-0 -z-20 bg-no-repeat
            bg-cover bg-position-[82%_center]
            sm:bg-position-[78%_center]
           lg:bg-top-right
          "
          style={{
            backgroundImage:
              "url('/Gemini_Generated_Image_r8jijjr8jijjr8ji.jpg')",
          }}
        />

        {/* READABILITY OVERLAY (Stronger on mobile so text stays crisp over the background) */}
        {/* IMAGE CLARITY OVERLAY */}
<div
  className="
    absolute inset-0 -z-10
    bg-linear-to-b
    from-[#EEF6FF]/45
    via-[#EEF6FF]/25
    to-[#0F766E]/10
    sm:bg-linear-to-r
    sm:from-[#EEF6FF]/55
    sm:via-[#EEF6FF]/25
    sm:to-transparent
    lg:from-[#EEF6FF]/45
    lg:via-[#EEF6FF]/15
    lg:to-transparent
    pointer-events-none
  "
/>

        {/* HERO CONTENT */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 lg:pt-24 ">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* LEFT CONTENT */}
            <div className="min-w-0 space-y-5 sm:space-y-6 text-center sm:text-left lg:col-span-6 flex flex-col items-center sm:items-start">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-4 py-1.5 text-xs font-medium text-white shadow-sm sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300 fill-amber-300" />
                <span>AI-Powered Learning Platform</span>
              </div>

              {/* Headline */}
              <h1 className="text-[clamp(30px,7.5vw,54px)] font-extrabold leading-[1.12] tracking-tight text-[#0B224B]">
                Powerful Features <br className="hidden sm:block" />
                for Your Global Journey
              </h1>

              {/* Subtitle */}
              <p className="max-w-lg text-sm leading-relaxed text-[#26416E] sm:text-lg">
                Everything you need to learn, grow, and succeed as a global
                student — all in one place.
              </p>

              {/* CTA Buttons */}
              <div className="flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="#get-started"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0F766E] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#115E59] sm:text-base"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white/80 sm:bg-transparent px-5 py-2.5 text-sm font-semibold text-[#0B224B] hover:bg-[#F0F7F5] sm:hover:bg-white/60 transition sm:text-base"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white shadow-sm">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                  </span>
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center justify-center sm:justify-start gap-3.5 pt-2">
                <div className="flex -space-x-2.5">
                  {studentAvatars.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`Student ${index + 1}`}
                      className="h-9 w-9 rounded-full border-2 border-white object-cover shadow-sm"
                    />
                  ))}
                </div>

                <div className="text-left text-xs leading-tight sm:text-sm">
                  <p className="font-bold text-[#0B224B]">1M+ Students</p>
                  <p className="text-[#3C5885]">Trust Global Students</p>
                </div>
              </div>
            </div>
<div className="min-h-30 lg:min-h-95 text-nowrap">
  <FloatingCallout dream='Dream Big..' focus='Study Global..!'/>
</div>


          </div>
        </div>
      </section>
    </main>
  );
}
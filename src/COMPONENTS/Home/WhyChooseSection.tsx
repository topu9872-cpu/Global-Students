
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ArrowRight,
  Play,
  ArrowLeft,
  Star,
} from "lucide-react";
import type { TestimonialItem } from "@/COMPONENTS/Public_Types/Home";

// Replace this with your actual YouTube video ID.
const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";

const benefits: string[] = [
  "Learn from top institutions worldwide",
  "Get expert guidance and support",
  "Build a global network",
  "Achieve your career goals",
];

const testimonials: TestimonialItem[] = [
  {
    id: "ayesha",
    quote: '"Global Students helped me prepare for my dream university!"',
    rating: 5,
    name: "Ayesha Rahman",
    role: "Student, Bangladesh",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "liam",
    quote:
      '"The AI mentor and scholarship alerts saved me months of application prep."',
    rating: 5,
    name: "Liam Vance",
    role: "Graduate Fellow, Canada",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "sofia",
    quote:
      '"Connecting with peers across countries made moving abroad feel effortless."',
    rating: 5,
    name: "Sofia Alvarez",
    role: "Exchange Student, Spain",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
];

const WhyChooseSection = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section
      id="why-choose"
      className="relative w-full overflow-hidden bg-[#EEF6FF] py-6 sm:py-8 lg:py-10 text-[#0B224B]"
    >
      {/* Background Waves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-65"
      >
        <path
          d="M-80 120C220 35 480 250 820 140C1120 45 1290 190 1520 110V460H-80V120Z"
          fill="#BFDBFE"
        />
        <path
          d="M-60 290C280 210 620 360 980 250C1220 180 1370 270 1500 220V460H-60V290Z"
          fill="#DBEAFE"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-340 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-7">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-5 text-center sm:text-left flex flex-col items-center sm:items-start">
            <h2 className="text-[clamp(28px,3.2vw,38px)] font-extrabold leading-[1.15] tracking-tight text-[#0B224B]">
              Why Choose Global Students?
            </h2>

            <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#25406C]">
              More than just a learning platform. We&apos;re a community that
              supports your dreams and ambitions.
            </p>

            {/* Benefits */}
            <ul className="space-y-3 pt-1 w-full max-w-md text-left">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B4DA2] text-white shadow-xs">
                    <Check className="h-3.5 w-3.5 stroke-3" />
                  </span>

                  <span className="text-sm sm:text-[15px] font-medium text-[#112D5A]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B4DA2] px-7 py-3 text-sm sm:text-[15px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(11,77,162,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083B7A] active:translate-y-0"
              >
                <span>Explore More</span>
                <ArrowRight className="h-4 w-4 stroke-[2.4]" />
              </Link>
            </div>
          </div>

          {/* CENTER COLUMN: YOUTUBE VIDEO */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="group relative w-full max-w-107.5 overflow-hidden rounded-[26px] border-[3px] border-white/95 bg-white/80 p-1.5 shadow-[0_14px_34px_-10px_rgba(11,34,75,0.16)] backdrop-blur-sm">

              <div className="relative aspect-16/11 w-full overflow-hidden rounded-[21px] bg-black">

                {!videoPlaying ? (
                  <>
                    {/* ACTUAL YOUTUBE THUMBNAIL */}
                    <Image
                      src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`}
                      alt="Global Students video thumbnail"
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover object-center"
                      onError={(e) => {
                        e.currentTarget.src = `https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;
                      }}
                    />

                    {/* Thumbnail Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-[#0B224B]/65 via-transparent to-transparent pointer-events-none" />

                    {/* Play Button */}
                    <button
                      type="button"
                      onClick={() => setVideoPlaying(true)}
                      aria-label="Play Global Students video"
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                    >
                      <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-white/85 bg-[#0B4DA2]/90 shadow-lg backdrop-blur-xs transition-all duration-200 group-hover:scale-110 group-hover:bg-[#083B7A]">
                        <Play className="ml-0.5 h-6 w-6 sm:h-7 sm:w-7 fill-white text-white" />
                      </span>

                      <span className="rounded-md bg-[#0B224B]/45 px-2.5 py-0.5 text-xs sm:text-sm font-bold tracking-wide text-white drop-shadow">
                        Watch Our Story
                      </span>
                    </button>
                  </>
                ) : (
                  /* YOUTUBE PLAYER */
                  <iframe
                    className="absolute inset-0 h-full w-full border-0"
                    src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                    title="Global Students - Our Story"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}

              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: TESTIMONIAL */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-105 rounded-3xl border border-white/90 bg-linear-to-br from-white/90 via-[#F8FAFC]/85 to-[#EAF3FF]/85 p-5 sm:p-6 shadow-[0_12px_30px_-10px_rgba(11,34,75,0.12)] backdrop-blur-md">

              {/* Header */}
              <div className="text-center sm:text-left">
                <h3 className="text-xl sm:text-[22px] font-extrabold tracking-tight text-[#0B224B]">
                  What Our Students Say
                </h3>

                <p className="mt-0.5 text-xs sm:text-sm text-[#3B5580]">
                  Real stories. Real success.
                </p>
              </div>

              {/* Testimonial */}
              <div className="relative mt-4 rounded-2xl border border-white bg-white/95 p-4 shadow-[0_6px_18px_-6px_rgba(11,34,75,0.08)]">
                <div className="flex items-start gap-3.5">

                  <Image
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    width={48}
                    height={48}
                    sizes="48px"
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-blue-100"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-[13.5px] font-medium leading-snug text-[#15305C]">
                      {currentTestimonial.quote}
                    </p>

                    {/* Stars */}
                    <div
                      className="mt-2 flex items-center gap-0.5"
                      aria-label={`${currentTestimonial.rating} out of 5 stars`}
                    >
                      {Array.from({
                        length: currentTestimonial.rating,
                      }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#FBBF24] text-[#F59E0B]"
                        />
                      ))}
                    </div>

                    {/* Student Details */}
                    <div className="mt-2">
                      <p className="text-xs sm:text-sm font-bold text-[#0B224B]">
                        {currentTestimonial.name}
                      </p>

                      <p className="text-[11px] sm:text-xs text-[#546E96]">
                        {currentTestimonial.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Speech Bubble */}
                <span
                  aria-hidden="true"
                  className="mx-auto mt-2 block h-2.5 w-2.5 rotate-45 border-b border-r border-white bg-white"
                />
              </div>

              {/* Carousel Navigation */}
              <div className="mt-4 flex items-center justify-between px-1">

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-200/80 bg-white/85 text-[#0B224B] shadow-2xs transition hover:border-[#0B4DA2] hover:bg-[#0B4DA2] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4 stroke-[2.2]" />
                </button>

                <div className="flex items-center gap-2">
                  {testimonials.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to testimonial ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-2.5 bg-[#0B4DA2]"
                          : "w-2 bg-blue-200 hover:bg-blue-400"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-200/80 bg-white/85 text-[#0B224B] shadow-2xs transition hover:border-[#0B4DA2] hover:bg-[#0B4DA2] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4 stroke-[2.2]" />
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;

"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Search,
  ArrowRight,
  BookOpen,
  Play,
  FileText,
  Wrench,
  Calendar,
  Eye,
  Lightbulb,
} from "lucide-react";
import Background_Image from "@/COMPONENTS/Shere/Background_Image";
import type {
  FeaturedResource,
  ResourceCategory,
} from "@/COMPONENTS/Public_Types/Resources";

const CATEGORIES: ResourceCategory[] = [
  {
    id: "guides",
    title: "Study Guides",
    description: "Comprehensive guides for every subject.",
    actionText: "Explore Guides",
    iconBg: "bg-[#E2EBF4] text-[#527899]",
    icon: <BookOpen className="w-7 h-7 stroke-3" />,
  },
  {
    id: "videos",
    title: "Video Tutorials",
    description: "Learn with expert-led video lessons.",
    actionText: "Watch Videos",
    iconBg: "bg-[#EBE8F4] text-[#746A99]",
    icon: (
      <div className="w-9 h-7 rounded-lg bg-[#7774A8] flex items-center justify-center text-white shadow-xs">
        <Play className="w-4 h-4 fill-white ml-0.5" />
      </div>
    ),
  },
  {
    id: "materials",
    title: "Downloadable Materials",
    description: "Get notes, templates & more resources.",
    actionText: "Download Now",
    iconBg: "bg-[#E1EFEB] text-[#4D877A]",
    icon: <FileText className="w-7 h-7 stroke-3" />,
  },
  {
    id: "tools",
    title: "Useful Tools",
    description: "Boost your productivity with smart tools.",
    actionText: "Explore Tools",
    iconBg: "bg-[#F4EBE3] text-[#A67556]",
    icon: <Wrench className="w-7 h-7 stroke-3" />,
  },
];

const FEATURED_RESOURCES: FeaturedResource[] = [
  {
    id: "study-plan",
    tag: "Guide",
    title: "Complete Study Plan for International Students",
    date: "Nov 10, 2025",
    views: "12.5K",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&h=360&fit=crop",
  },
  {
    id: "scholarship-guide",
    tag: "PDF",
    title: "Global Scholarship Guide 2026",
    date: "Nov 8, 2025",
    views: "18.2K",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=360&fit=crop",
  },
  {
    id: "sop-tutorial",
    tag: "Tutorial",
    title: "How to Write a Powerful Statement of Purpose",
    date: "Nov 5, 2025",
    views: "25.3K",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=360&fit=crop",
  },
];

const ResourcesPageContent = () => {
  const [resourceQuery, setResourceQuery] = useState("");
  const [email, setEmail] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail("");
  };

  return (
    <div className=" bg-[#D5E4E9] text-[#0F2544] selection:bg-[#62879A]/15">
      {/* ==================== HERO SECTION WITH BACKGROUND IMAGE ==================== */}
      <section className="relative isolate -mt-20 mb-0 h-104 max-h-104 overflow-hidden bg-no-repeat pt-20 sm:pt-24">
        <Background_Image url="/1796110695054.jpg" />

        <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-r from-[#D5E4E9]/65 via-[#D5E4E9]/20 to-transparent sm:hidden" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-6">
            {/* Left Content */}
            <div className="space-y-1.5 lg:col-span-6 sm:space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F0F3]/95 px-3.5 py-1.5 text-[11px] font-extrabold tracking-wider text-[#355C72] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5F8DA3]" />
                OUR RESOURCES
              </div>

              <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#0B2240] sm:text-4xl lg:text-[34px]">
                Learn More. Go Further.
                <br />
                With Global Students Resources.
              </h1>

              <p className="max-w-lg text-[13px] font-medium leading-snug text-[#334E68] sm:text-base sm:leading-relaxed">
                Access helpful guides, study materials, and tools to make your
                global education journey easier and smarter.
              </p>

              {/* Search Input Pill */}
              <form
                onSubmit={handleSearch}
                className="mt-2 flex h-10 max-w-95 items-center rounded-full border border-white/80 bg-[#E5F0F3]/90 pr-1.5 pl-4 shadow-[0_6px_20px_rgba(75,112,132,0.08)] backdrop-blur-md transition-all focus-within:ring-2 focus-within:ring-[#52758B]/30 sm:mt-3 sm:h-10"
              >
                <Search
                  className="mr-2.5 h-4 w-4 shrink-0 text-[#486581]"
                  strokeWidth={2.2}
                />

                <input
                  type="text"
                  value={resourceQuery}
                  onChange={(e) => setResourceQuery(e.target.value)}
                  placeholder="Search resources..."
                  className="w-full bg-transparent text-[13px] font-medium text-[#0F2544] placeholder-[#526D8A] focus:outline-none"
                />

                <button
                  type="submit"
                  aria-label="Search resources"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#496C82] text-white transition-colors hover:bg-[#3E5F74]"
                >
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* ==================== MAIN CONTENT AREA ==================== */}
      <main className="mx-auto max-w-7xl space-y-5 px-4 py-3 sm:space-y-8 sm:px-6 lg:space-y-10 lg:px-8">
        {/* -------------------- RESOURCE CATEGORIES -------------------- */}
        <section>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E5F0F3] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#446A7F] uppercase sm:mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6F96A9]" />
            RESOURCE CATEGORIES
          </div>

          <h2 className="mb-3 text-xl font-extrabold text-[#0B2240] sm:mb-4 sm:text-2xl">
            Explore Our Resource Hub
          </h2>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="group flex cursor-pointer items-start gap-3 rounded-2xl border border-[#C2D5DC] bg-[#D5E4E9] p-3 shadow-xs transition-all hover:bg-[#CADDE3] hover:shadow-md sm:gap-3 sm:p-4"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 sm:h-12 sm:w-12 ${category.iconBg}`}
                >
                  {category.icon}
                </div>

                <div className="flex min-h-0 flex-col justify-between sm:min-h-20">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#17364B]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#496779] sm:text-xs">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#355B71] transition-colors group-hover:text-[#527E94] sm:mt-2 sm:text-xs">
                    {category.actionText}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- FEATURED RESOURCES -------------------- */}
        <section className="grid grid-cols-1 items-start gap-4 sm:gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Left Intro Column */}
          <div className="space-y-2 sm:space-y-3 lg:col-span-3">
            <div className="inline-flex items-center gap-2 bg-[#E5F0F3] text-[#446A7F] text-[11px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6F96A9]" />
              FEATURED RESOURCES
            </div>

            <h2 className="text-xl font-extrabold leading-tight text-[#0B2240] sm:text-2xl">
              Featured Resources
            </h2>

            <p className="text-sm leading-relaxed text-[#486581]">
              Handpicked resources to help you achieve your goals.
            </p>

            <div className="pt-1">
              <button className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#496C82] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#3E5F74]">
                <span>View All Resources</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 3 Resource Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 md:grid-cols-3 lg:col-span-9">
            {FEATURED_RESOURCES.map((item) => (
              <article
                key={item.id}
                className="group bg-[#D5E4E9] rounded-2xl overflow-hidden border border-[#C2D5DC] shadow-xs hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Thumbnail + Badge */}
                  <div className="relative h-28 w-full overflow-hidden bg-slate-100 sm:h-32">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs text-[#0B2240] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-xs">
                      {item.tag}
                    </span>
                  </div>

                  {/* Card Title */}
                  <div className="p-3 sm:p-3">
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-[#17364B] leading-snug group-hover:text-[#527E94] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Meta Footer */}
                <div className="flex items-center gap-3 px-3 pt-1.5 pb-3 text-[11px] font-semibold text-[#526F7F] sm:gap-3 sm:px-3 sm:pt-1.5 sm:text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#526F7F]" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#526F7F]" />
                    {item.views}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* ==================== NEWSLETTER CTA BANNER ==================== */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#D4E5EA] via-[#C5DCE4] to-[#D5E8ED] py-5 sm:py-7">
        <div className="pointer-events-none absolute -left-16 -bottom-16 w-72 h-72 rounded-full bg-[#A8CEDA]/35 blur-2xl" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
          <div className="text-center md:text-left">
            <h2 className="text-lg font-extrabold text-[#17364B] sm:text-xl">
              Stay Updated with Global Students
            </h2>
            <p className="mt-1 text-xs text-[#496779] sm:text-sm">
              Get the latest resources, study tips, and opportunities delivered
              to your inbox.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md flex items-center bg-white rounded-full p-1.5 pl-5 shadow-lg"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="bg-transparent text-sm text-[#0F2544] placeholder-slate-400 focus:outline-none w-full"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="w-10 h-10 rounded-full bg-[#52758B] hover:bg-[#456B82] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPageContent;

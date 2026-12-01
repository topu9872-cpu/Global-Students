"use client";

import React, { useState } from "react";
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

interface ResourceCategory {
  id: string;
  title: string;
  description: string;
  actionText: string;
  iconBg: string;
  icon: React.ReactNode;
}

interface FeaturedResource {
  id: string;
  tag: string;
  title: string;
  date: string;
  views: string;
  image: string;
}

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

export default function ResourcesPage() {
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
    <div className="min-h-screen bg-[#D5E4E9] text-[#0F2544] selection:bg-[#62879A]/15">
      {/* ==================== HERO SECTION WITH BACKGROUND IMAGE ==================== */}
      <section className="relative isolate -top-20 -mb-20 max-h-96 overflow-hidden bg-cover bg-center bg-no-repeat pt-20  sm:pt-24 lg:min-h-0">
        <Background_Image url="/1796110695054.jpg" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-r from-[#D5E4E9]/65 via-[#D5E4E9]/20 to-transparent sm:hidden" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-1.5 sm:space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#E5F0F3]/95 text-[#355C72] text-[11px] font-extrabold tracking-wider uppercase px-3.5 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5F8DA3]" />
                OUR RESOURCES
              </div>

              <h1 className="text-xl sm:text-5xl font-extrabold text-[#0B2240] leading-tight tracking-tight">
                Learn More. Go Further.
                <br />
                With Global Students Resources.
              </h1>

              <p className="text-[#334E68] text-[13px] sm:text-lg font-medium max-w-lg leading-snug sm:leading-relaxed">
                Access helpful guides, study materials, and tools to make your
                global education journey easier and smarter.
              </p>

              {/* Search Input Pill */}
              <form
                onSubmit={handleSearch}
                className="mt-2 sm:mt-5 max-w-95 flex items-center bg-[#E5F0F3]/90 backdrop-blur-md border border-white/80 rounded-full h-10 sm:h-11 pl-4 pr-1.5 shadow-[0_6px_20px_rgba(75,112,132,0.08)] focus-within:ring-2 focus-within:ring-[#52758B]/30 transition-all"
              >
                <Search
                  className="w-4 h-4 text-[#486581] mr-2.5 shrink-0"
                  strokeWidth={2.2}
                />
                <input
                  type="text"
                  value={resourceQuery}
                  onChange={(e) => setResourceQuery(e.target.value)}
                  placeholder="Search resources..."
                  className="bg-transparent text-[13px] font-medium text-[#0F2544] placeholder-[#526D8A] focus:outline-none w-full"
                />
                <button
                  type="submit"
                  aria-label="Search resources"
                  className="w-8 h-8 rounded-full bg-[#496C82] hover:bg-[#3E5F74] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT AREA ==================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3   space-y-5 sm:space-y-12 lg:space-y-16">
        {/* -------------------- RESOURCE CATEGORIES -------------------- */}
        <section>
          <div className="inline-flex items-center gap-2 bg-[#E5F0F3] text-[#446A7F] text-[11px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full mb-2 sm:mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6F96A9]" />
            RESOURCE CATEGORIES
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B2240] mb-3 sm:mb-7">
            Explore Our Resource Hub
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5">
            {CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="group bg-[#D5E4E9] hover:bg-[#CADDE3] rounded-2xl p-3 sm:p-5 border border-[#C2D5DC] shadow-xs hover:shadow-md transition-all flex items-start gap-3 sm:gap-4 cursor-pointer"
              >
                <div
                  className={`w-11 h-11 sm:w-14 sm:h-14 rounded-2xl ${category.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  {category.icon}
                </div>

                <div className="flex flex-col justify-between min-h-0 sm:min-h-23">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#17364B]">
                      {category.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#496779] mt-1 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#355B71] group-hover:text-[#527E94] mt-2 sm:mt-3 transition-colors">
                    {category.actionText}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- FEATURED RESOURCES -------------------- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#E5F0F3] text-[#446A7F] text-[11px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6F96A9]" />
              FEATURED RESOURCES
            </div>

            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B2240] leading-tight">
              Featured Resources
            </h2>

            <p className="text-sm text-[#486581] leading-relaxed">
              Handpicked resources to help you achieve your goals.
            </p>

            <div className="pt-2">
              <button className="inline-flex items-center gap-2 bg-[#496C82] hover:bg-[#3E5F74] text-white text-xs font-bold px-5 py-3 rounded-full shadow-sm transition-colors cursor-pointer">
                <span>View All Resources</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 3 Resource Cards */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
            {FEATURED_RESOURCES.map((item) => (
              <article
                key={item.id}
                className="group bg-[#D5E4E9] rounded-2xl overflow-hidden border border-[#C2D5DC] shadow-xs hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Thumbnail + Badge */}
                  <div className="relative h-32 sm:h-40 w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs text-[#0B2240] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-xs">
                      {item.tag}
                    </span>
                  </div>

                  {/* Card Title */}
                  <div className="p-3 sm:p-4 sm:pb-3">
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-[#17364B] leading-snug group-hover:text-[#527E94] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Meta Footer */}
                <div className="px-3 pb-3 pt-1.5 sm:px-4 sm:pb-4 sm:pt-2 flex items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-semibold text-[#526F7F]">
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
      <section className="relative overflow-hidden bg-linear-to-r from-[#D4E5EA] via-[#C5DCE4] to-[#D5E8ED] py-6 sm:py-10">
        <div className="pointer-events-none absolute -left-16 -bottom-16 w-72 h-72 rounded-full bg-[#A8CEDA]/35 blur-2xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#17364B]">
              Stay Updated with Global Students
            </h2>
            <p className="text-xs sm:text-sm text-[#496779] mt-1">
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
}

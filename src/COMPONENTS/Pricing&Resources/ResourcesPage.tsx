"use client";

import React, { useEffect, useState } from "react";
import {
  Search,
  ArrowRight,
  BookOpen,
  Play,
  FileText,
  Wrench,
  Calendar,
  Eye,
  X,
} from "lucide-react";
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
    iconBg: "bg-sky-50 text-[#527899]",
    icon: <BookOpen className="w-7 h-7 stroke-3" />,
  },
  {
    id: "videos",
    title: "Video Tutorials",
    description: "Learn with expert-led video lessons.",
    actionText: "Watch Videos",
    iconBg: "bg-sky-50 text-[#746A99]",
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
    iconBg: "bg-sky-50 text-[#4D877A]",
    icon: <FileText className="w-7 h-7 stroke-3" />,
  },
  {
    id: "tools",
    title: "Useful Tools",
    description: "Boost your productivity with smart tools.",
    actionText: "Explore Tools",
    iconBg: "bg-sky-50 text-[#A67556]",
    icon: <Wrench className="w-7 h-7 stroke-3" />,
  },
];

const FEATURED_RESOURCES: FeaturedResource[] = [
  {
    id: "study-plan",
    categoryId: "guides",
    tag: "Guide",
    title: "Complete Study Plan for International Students",
    description:
      "Build a practical weekly study routine, set clear goals, and balance coursework with the rest of student life.",
    date: "Nov 10, 2026",
    views: "12.5K",
  },
  {
    id: "scholarship-guide",
    categoryId: "materials",
    tag: "PDF",
    title: "Global Scholarship Guide 2026",
    description:
      "A concise guide to planning scholarship applications, organizing documents, and tracking important deadlines.",
    date: "Nov 8, 2026",
    views: "18.2K",
  },
  {
    id: "sop-tutorial",
    categoryId: "videos",
    tag: "Tutorial",
    title: "How to Write a Powerful Statement of Purpose",
    description:
      "Learn how to shape your story, connect your experience to your goals, and structure a compelling statement.",
    date: "Nov 5, 2026",
    views: "25.3K",
  },
  {
    id: "academic-writing",
    categoryId: "guides",
    tag: "Guide",
    title: "International Student Academic Writing Guide",
    description:
      "Review the essentials of research, outlining, citations, and clear academic writing.",
    date: "Oct 28, 2026",
    views: "9.4K",
  },
  {
    id: "exam-preparation",
    categoryId: "guides",
    tag: "Guide",
    title: "A Practical Exam Preparation Roadmap",
    description:
      "Turn a busy exam period into manageable review sessions with a simple preparation plan.",
    date: "Oct 16, 2026",
    views: "8.1K",
  },
  {
    id: "scholarship-video",
    categoryId: "videos",
    tag: "Tutorial",
    title: "Finding Scholarships That Fit Your Goals",
    description:
      "A step-by-step walkthrough for researching scholarship options and checking eligibility.",
    date: "Oct 9, 2026",
    views: "16.7K",
  },
  {
    id: "student-budget-video",
    categoryId: "videos",
    tag: "Tutorial",
    title: "Build a Student Budget Before You Travel",
    description:
      "Learn how to estimate study and living costs and plan a realistic monthly budget.",
    date: "Sep 30, 2026",
    views: "11.2K",
  },
  {
    id: "application-checklist",
    categoryId: "materials",
    tag: "Checklist",
    title: "University Application Checklist",
    description:
      "Keep application documents, deadlines, references, and follow-ups organized in one checklist.",
    date: "Sep 22, 2026",
    views: "13.8K",
  },
  {
    id: "weekly-planner",
    categoryId: "materials",
    tag: "Template",
    title: "Weekly Study Planner Template",
    description:
      "Plan classes, assignments, revision blocks, and breaks with a reusable weekly template.",
    date: "Sep 14, 2026",
    views: "7.6K",
  },
  {
    id: "deadline-tracker",
    categoryId: "tools",
    tag: "Tool",
    title: "Application Deadline Tracker",
    description:
      "Keep upcoming application dates visible and organize the next actions for each university.",
    date: "Sep 3, 2026",
    views: "10.1K",
  },
  {
    id: "study-time-planner",
    categoryId: "tools",
    tag: "Tool",
    title: "Study Time Planner",
    description:
      "Estimate focused study time for your goals and build a more balanced weekly routine.",
    date: "Aug 26, 2026",
    views: "6.9K",
  },
  {
    id: "living-cost-planner",
    categoryId: "tools",
    tag: "Tool",
    title: "Student Living Cost Planner",
    description:
      "Map expected housing, food, transport, and study expenses before choosing a destination.",
    date: "Aug 12, 2026",
    views: "8.7K",
  },
];

const ResourcesPageContent = () => {
  const [resourceQuery, setResourceQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedResource, setSelectedResource] =
    useState<FeaturedResource | null>(null);

  useEffect(() => {
    if (!selectedResource) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedResource(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedResource]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const normalizedQuery = resourceQuery.trim().toLowerCase();
  const visibleResources = FEATURED_RESOURCES.filter((resource) => {
    const matchesCategory =
      selectedCategory === null || resource.categoryId === selectedCategory;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${resource.title} ${resource.tag} ${resource.description}`
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  const selectCategory = (categoryId: string) => {
    setSelectedCategory((currentCategory) =>
      currentCategory === categoryId ? null : categoryId,
    );
    setSelectedResource(null);
    document
      .getElementById("featured-resources")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-[#f8fafc] text-[#0F2544] selection:bg-[#62879A]/15">
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-9 sm:space-y-12 sm:px-6 sm:py-12 lg:px-8">
        {/* -------------------- RESOURCE CATEGORIES -------------------- */}
        <section>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#446A7F] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
            RESOURCE CATEGORIES
          </div>

          <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-[#0B2240] sm:mb-6 sm:text-3xl">
            Explore Our Resource Hub
          </h2>

          <form
            onSubmit={handleSearch}
            className="mb-5 flex h-12 max-w-xl items-center rounded-2xl border border-[#dce7ed] bg-white p-1.5 pl-4 shadow-[0_12px_30px_rgba(25,63,85,0.08)] transition focus-within:border-[#83b5c9] focus-within:ring-4 focus-within:ring-sky-900/5 sm:mb-6"
          >
            <Search className="mr-3 h-4 w-4 shrink-0 text-[#668093]" />
            <input
              type="text"
              value={resourceQuery}
              aria-label="Search resources"
              onChange={(event) => {
                setResourceQuery(event.target.value);
                setSelectedResource(null);
              }}
              placeholder="Search guides, tutorials, and tools"
              className="w-full bg-transparent text-sm text-[#17364b] outline-none placeholder:text-[#8a9eac]"
            />
            <button
              type="submit"
              aria-label="Search resources"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#173f59] text-white transition hover:bg-[#0f3046]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedCategory === category.id}
                onClick={() => selectCategory(category.id)}
                className={`group flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3 text-left shadow-[0_5px_18px_rgba(30,65,84,0.04)] transition-all hover:-translate-y-1 hover:border-[#c5dbe5] hover:shadow-[0_16px_34px_rgba(30,65,84,0.10)] sm:p-4 ${
                  selectedCategory === category.id
                    ? "border-[#81afc2] bg-[#f3fafc]"
                    : "border-[#e1e9ee] bg-white"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 sm:h-11 sm:w-11 ${category.iconBg}`}
                >
                  {category.icon}
                </div>

                <div className="min-w-0">
                  <div>
                    <h3 className="text-xs font-extrabold text-[#17364B] sm:text-sm">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[10px] leading-snug text-[#496779] sm:text-[11px]">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#355B71] transition-colors group-hover:text-[#527E94] sm:text-[11px]">
                    {category.actionText}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* -------------------- FEATURED RESOURCES -------------------- */}
        <section id="featured-resources" className="scroll-mt-24">
          <div className="mb-4 space-y-1 sm:mb-5 sm:space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#446A7F]">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
              FEATURED RESOURCES
            </div>

            <h2 className="text-xl font-extrabold leading-tight tracking-tight text-[#0B2240] sm:text-2xl">
              Featured Resources
            </h2>

            <p className="text-xs leading-5 text-[#486581] sm:text-sm">
              Handpicked resources to help you achieve your goals.
            </p>
          </div>

          {/* Resource Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleResources.map((item) => (
              <article
                key={item.id}
                className="group flex min-h-52 flex-col justify-between overflow-hidden rounded-2xl border border-[#e1e9ee] bg-white shadow-[0_5px_18px_rgba(30,65,84,0.04)] transition-all hover:-translate-y-1 hover:border-[#c5dbe5] hover:shadow-[0_16px_34px_rgba(30,65,84,0.10)]"
              >
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-[11px] font-extrabold text-[#355B71]">
                      {item.tag}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1f7fa] text-[#4c829b] transition-colors group-hover:bg-[#e4f1f6]">
                      {item.tag === "Tutorial" ? (
                        <Play className="h-5 w-5" />
                      ) : item.tag === "PDF" ? (
                        <FileText className="h-5 w-5" />
                      ) : (
                        <BookOpen className="h-5 w-5" />
                      )}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold leading-snug text-[#17364B] transition-colors group-hover:text-[#527E94] sm:text-lg">
                    {item.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedResource(item)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#47738a]"
                  >
                    Explore resource
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

                {/* Meta Footer */}
                <div className="flex items-center gap-4 border-t border-[#edf1f4] bg-[#fbfcfd] px-4 py-3 text-[11px] font-semibold text-[#526F7F] sm:px-5 sm:text-xs">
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
            {visibleResources.length === 0 && (
              <p className="rounded-2xl border border-dashed border-[#cbdbe3] bg-white p-6 text-sm text-[#62798a] sm:col-span-2 lg:col-span-3 xl:col-span-4">
                No resources match your search. Try another keyword or choose a
                category above.
              </p>
            )}
          </div>
        </section>
      </main>

      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10283f]/55 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedResource(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-white/70 bg-white p-6 shadow-[0_30px_90px_rgba(10,32,49,0.28)] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close resource details"
              onClick={() => setSelectedResource(null)}
              className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#718696] transition hover:bg-[#f1f6f8] hover:text-[#17364b]"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5b8194]">
              {CATEGORIES.find(
                (category) => category.id === selectedResource.categoryId,
              )?.title ?? "Resource"}
            </p>
            <h2
              id="resource-modal-title"
              className="mt-3 pr-10 text-2xl font-extrabold leading-tight text-[#17364b]"
            >
              {selectedResource.title}
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#526b7e]">
              {selectedResource.description}
            </p>
            <p className="mt-6 border-t border-[#edf1f4] pt-4 text-xs font-semibold text-[#7890a0]">
              {selectedResource.tag} <span aria-hidden="true">/</span>{" "}
              Updated {selectedResource.date}
            </p>
          </section>
        </div>
      )}
    </div>
  );
};

export default ResourcesPageContent;

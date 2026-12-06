// app/opportunities/[id]/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  HelpCircle,
  ListChecks,
  MapPin,
  Share2,
  Star,
  Users,
} from "lucide-react";
import { OPPORTUNITY_DETAILS } from "./Opportunity.DetailsData";
import OpportunityDetailsSidebar from "./Opportunity.DetailsSidebar";

type TabKey = "overview" | "eligibility" | "benefits" | "process" | "faqs";

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  {
    key: "overview",
    label: "Overview",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    key: "eligibility",
    label: "Eligibility",
    icon: <Users className="h-4 w-4" />,
  },
  { key: "benefits", label: "Benefits", icon: <Gift className="h-4 w-4" /> },
  {
    key: "process",
    label: "Application Process",
    icon: <ListChecks className="h-4 w-4" />,
  },
  { key: "faqs", label: "FAQs", icon: <HelpCircle className="h-4 w-4" /> },
];

const OpportunityDetailsPage = () => {
  const params = useParams<{ id: string }>();
  const opportunity =
    OPPORTUNITY_DETAILS[params?.id ?? "5"] ?? OPPORTUNITY_DETAILS["5"];

  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) transition-colors">
      {/* Main Content */}
      <main className="mx-auto max-w-350 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column (Main Details) */}
          <div className="space-y-5 lg:col-span-8">
            {/* Hero Summary Card */}
            <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xs transition-colors sm:p-6">
              <button
            onClick={() => window.history.back()}
                className="inline-flex items-center gap-2 rounded-full border border-(--border-color) bg-(--page-bg) px-4 py-1.5 text-xs font-semibold text-(--text-secondary) transition hover:border-(--accent-color) hover:text-(--accent-color) sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Opportunities</span>
              </button>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                {/* Left Visual Banner */}
                <div className="relative h-56 overflow-hidden rounded-xl bg-(--page-bg) sm:h-64 md:col-span-6">
                  <Image
                    src={opportunity.heroImage}
                    alt={opportunity.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-black/70 via-black/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/80 bg-(--accent-color)/85 text-2xl font-black tracking-wider text-white backdrop-blur-xs">
                    {opportunity.emblemText}
                  </div>
                </div>

                {/* Right Title & Actions */}
                <div className="md:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {opportunity.badges.map((badge) => (
                      <span
                        key={badge.label}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          badge.variant === "featured"
                            ? "bg-(--accent-soft) text-(--accent-color)"
                            : "bg-(--accent-soft) text-(--accent-color)"
                        }`}
                      >
                        {badge.variant === "featured" ? (
                          <Star className="h-3.5 w-3.5 fill-(--accent-color) text-(--accent-color)" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5 text-(--accent-color)" />
                        )}
                        {badge.label}
                      </span>
                    ))}
                  </div>

                  <h1 className="mt-3 text-2xl font-extrabold leading-tight text-(--text-primary) sm:text-3xl">
                    {opportunity.title}
                  </h1>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-(--text-secondary) sm:text-sm">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-(--accent-color)" />
                      {opportunity.location}
                    </span>
                    <span className="text-(--border-color)">|</span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-4 w-4 fill-(--accent-color) text-(--accent-color)" />
                      <strong className="text-(--text-primary)">
                        {opportunity.rating}
                      </strong>
                      <span>({opportunity.reviewsCount})</span>
                    </span>
                    <span className="text-(--border-color)">|</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-(--accent-color)" />
                      {opportunity.deadline}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-(--text-secondary)">
                    {opportunity.shortDescription}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-5 flex w-full flex-nowrap items-center gap-2 sm:gap-2.5">
                    <a
                      href={opportunity.applyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-w-0 flex-[0.9] items-center justify-center gap-0 whitespace-nowrap rounded-xl bg-(--accent-color) px-1 py-2.5 text-[11px] font-semibold text-white shadow-xs transition-opacity hover:opacity-90 sm:flex-none sm:gap-2 sm:px-5 sm:text-sm"
                    >
                      <ExternalLink className="hidden h-4 w-4 shrink-0 sm:block" />
                      <span>Apply Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setIsSaved((prev) => !prev)}
                      className={`inline-flex min-w-0 flex-[1.1] items-center justify-center gap-0 whitespace-nowrap rounded-xl border px-1 py-2.5 text-[10px] font-semibold transition sm:flex-none sm:gap-2 sm:px-4 sm:text-sm ${
                        isSaved
                          ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color)"
                          : "border-(--border-color) bg-(--card-bg) text-(--text-primary) hover:bg-(--page-bg)"
                      }`}
                    >
                      <Bookmark
                        className={`hidden h-4 w-4 shrink-0 sm:block ${
                          isSaved
                            ? "fill-(--accent-color) text-(--accent-color)"
                            : ""
                        }`}
                      />
                      <span>{isSaved ? "Saved" : "Save Opportunity"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      aria-label="Share opportunity"
                      title={copied ? "Link copied!" : "Copy link"}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--border-color) bg-(--card-bg) text-(--text-secondary) transition hover:bg-(--page-bg) hover:text-(--accent-color)"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-(--accent-color)" />
                      ) : (
                        <Share2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Navigation Tabs */}
            <nav
              aria-label="Opportunity sections"
              className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "border-(--accent-color) bg-(--card-bg) text-(--accent-color) shadow-xs"
                        : "border-(--border-color) bg-(--card-bg) text-(--text-secondary) hover:bg-(--page-bg) hover:text-(--text-primary)"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-(--accent-color)" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Dynamic Tab Content Card */}
            <section className="relative overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 shadow-xs transition-colors">
              {activeTab === "overview" && (
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
                    <h2 className="text-xl font-bold text-(--text-primary)">
                      About This Opportunity
                    </h2>
                  </div>

                  <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-(--text-secondary) sm:text-[15px]">
                    {opportunity.overview.paragraphs.map((text, index) => (
                      <p key={index}>{text}</p>
                    ))}
                  </div>

                  {/* Quick Fact Strip */}
                  <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-(--border-color) bg-(--page-bg) p-4 sm:grid-cols-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--card-bg) text-(--accent-color) shadow-2xs">
                        <Globe className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-(--accent-color)">
                          Location
                        </span>
                        <span className="text-sm font-bold text-(--text-primary)">
                          {opportunity.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--card-bg) text-(--accent-color) shadow-2xs">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-(--accent-color)">
                          Program Type
                        </span>
                        <span className="text-sm font-bold text-(--text-primary)">
                          {opportunity.opportunityType}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--card-bg) text-(--accent-color) shadow-2xs">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-(--accent-color)">
                          Duration
                        </span>
                        <span className="text-sm font-bold text-(--text-primary)">
                          {opportunity.duration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--card-bg) text-(--accent-color) shadow-2xs">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-(--accent-color)">
                          Age Range
                        </span>
                        <span className="text-sm font-bold text-(--text-primary)">
                          {opportunity.ageRange}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div className="mt-7">
                    <div className="flex items-center gap-2.5">
                      <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
                      <h3 className="text-lg font-bold text-(--text-primary)">
                        Key Highlights
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-3">
                      {opportunity.overview.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-3 text-sm font-medium text-(--text-primary) sm:text-[15px]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--accent-color) text-white">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "eligibility" && (
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
                    <h2 className="text-xl font-bold text-(--text-primary)">
                      Eligibility Criteria
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {opportunity.eligibility.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-(--text-primary)"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "benefits" && (
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
                    <h2 className="text-xl font-bold text-(--text-primary)">
                      Funding & Benefits
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {opportunity.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-(--text-primary)"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "process" && (
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
                    <h2 className="text-xl font-bold text-(--text-primary)">
                      Application Process
                    </h2>
                  </div>
                  <ol className="mt-5 space-y-4">
                    {opportunity.applicationSteps.map((s, idx) => (
                      <li
                        key={s.step}
                        className="flex items-start gap-4 rounded-xl border border-(--border-color) bg-(--page-bg) p-4"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--accent-color) text-sm font-bold text-white">
                          {idx + 1}
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-(--text-primary)">
                            {s.step}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-(--text-secondary) sm:text-sm">
                            {s.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === "faqs" && (
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
                    <h2 className="text-xl font-bold text-(--text-primary)">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3">
                    {opportunity.faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-xl border border-(--border-color) bg-(--page-bg) p-4"
                      >
                        <summary className="cursor-pointer list-none text-sm font-bold text-(--text-primary)">
                          {faq.question}
                        </summary>
                        <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>

          <OpportunityDetailsSidebar opportunity={opportunity} />
        </div>
      </main>
    </div>
  );
};

export default OpportunityDetailsPage;

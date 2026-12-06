"use client";

import React, { useMemo, useState } from "react";
import {
  Trophy,
  PlusCircle,
  GraduationCap,
  Briefcase,
  Star,
  ChevronDown,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import type {
  Certificate,
  CertificateCategory,
} from "./Dashboard_Types.ts/Certificates";
import { StatsRow } from "./Certificates.StatsRow";
import { CertificateCard } from "./Certificates.CertificateCard";

const FILTER_TABS: { label: CertificateCategory; icon: React.ReactNode }[] = [
  { label: "All Certificates", icon: <Trophy className="w-3.5 h-3.5" /> },
  { label: "Course Completion", icon: <PlusCircle className="w-3.5 h-3.5" /> },
  { label: "Academic", icon: <GraduationCap className="w-3.5 h-3.5" /> },
  { label: "Professional", icon: <Briefcase className="w-3.5 h-3.5" /> },
  { label: "Achievement", icon: <Star className="w-3.5 h-3.5" /> },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "1",
    certificateId: "GS-2026-7845",
    title: "Full Stack Web Development",
    issuer: "Global Students",
    issuedDate: "Nov 10, 2026",
    timestamp: new Date("2026-11-10").getTime(),
    category: "Course Completion",
    variant: "course",
    cardLabel: "Course Completion Certificate",
    verified: true,
  },
  {
    id: "2",
    certificateId: "TI-2026-3210",
    title: "Data Science Fundamentals",
    issuer: "Tech University",
    issuedDate: "Oct 25, 2026",
    timestamp: new Date("2026-10-25").getTime(),
    category: "Professional",
    variant: "partner",
    cardLabel: "Partner Institution Certificate",
    verified: true,
  },
  {
    id: "3",
    certificateId: "GS-2026-6512",
    title: "Python for Data Science",
    issuer: "Global Students",
    issuedDate: "Sep 15, 2026",
    timestamp: new Date("2026-09-15").getTime(),
    category: "Academic",
    variant: "academic",
    cardLabel: "Academic Certificate",
    verified: true,
  },
  {
    id: "4",
    certificateId: "GS-2026-4721",
    title: "Learning Excellence Award",
    issuer: "Global Students",
    issuedDate: "Aug 20, 2026",
    timestamp: new Date("2026-08-20").getTime(),
    category: "Achievement",
    variant: "achievement",
    cardLabel: "Achievement Certificate",
    verified: true,
  },
  {
    id: "5",
    certificateId: "GS-2026-9036",
    title: "UI/UX Design Essentials",
    issuer: "Global Students",
    issuedDate: "Dec 1, 2026",
    timestamp: new Date("2026-12-01").getTime(),
    category: "Course Completion",
    variant: "course",
    cardLabel: "Course Completion Certificate",
    verified: true,
  },
  {
    id: "6",
    certificateId: "TI-2026-1842",
    title: "Cloud Computing Foundations",
    issuer: "Tech University",
    issuedDate: "Jul 12, 2026",
    timestamp: new Date("2026-07-12").getTime(),
    category: "Professional",
    variant: "partner",
    cardLabel: "Partner Institution Certificate",
    verified: true,
  },
];

const CertificatesMain = ({ backButton }: { backButton?: React.ReactNode }) => {
  const [activeTab, setActiveTab] =
    useState<CertificateCategory>("All Certificates");
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "title">("latest");
  const [verificationQuery, setVerificationQuery] = useState("");
  const [verificationResult, setVerificationResult] = useState<{
    status: "valid" | "invalid";
    message: string;
  } | null>(null);

  const filteredAndSortedCertificates = useMemo(() => {
    const filtered =
      activeTab === "All Certificates"
        ? CERTIFICATES
        : CERTIFICATES.filter((cert) => cert.category === activeTab);

    return [...filtered].sort((a, b) => {
      if (sortBy === "latest") return b.timestamp - a.timestamp;
      if (sortBy === "oldest") return a.timestamp - b.timestamp;
      return a.title.localeCompare(b.title);
    });
  }, [activeTab, sortBy]);

  const handleDownload = (cert: Certificate) => {
    alert(`Downloading ${cert.title} (${cert.certificateId})...`);
  };

  const handleVerify = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = verificationQuery.trim();
    if (!query) {
      setVerificationResult({
        status: "invalid",
        message: "Enter a certificate ID or verification URL.",
      });
      return;
    }

    const candidates = [query];
    try {
      const url = new URL(query, window.location.origin);
      const pathSegments = url.pathname.split("/").filter(Boolean);
      const finalPathSegment = pathSegments[pathSegments.length - 1];
      if (finalPathSegment) candidates.push(finalPathSegment);
      url.searchParams.forEach((value) => candidates.push(value));
    } catch {
      // The input can be a plain certificate ID rather than a URL.
    }

    const normalize = (value: string) =>
      value.toUpperCase().replace(/[^A-Z0-9]/g, "");

    const found = CERTIFICATES.find((certificate) => {
      const validIdentifiers = [
        normalize(certificate.certificateId),
        normalize(certificate.id),
      ];
      return candidates.some((candidate) =>
        validIdentifiers.includes(normalize(candidate)),
      );
    });

    setVerificationResult(
      found
        ? {
            status: "valid",
            message: `Verified: ${found.title} (${found.issuer})`,
          }
        : {
            status: "invalid",
            message: "No matching certificate found for this ID.",
          },
    );
  };

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="space-y-5">
          <div className="flex items-center justify-start gap-3">
            {backButton}
            <h1 className="text-xl font-semibold text-(--text-primary)">
              My Certificates
            </h1>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.label;
              return (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.label)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 focus-visible:ring-offset-(--page-bg) sm:text-xs ${
                    isActive
                      ? "bg-(--accent-color) text-white shadow-sm"
                      : "bg-(--card-bg) text-(--text-secondary) border border-(--border-color) hover:bg-(--accent-soft) hover:text-(--accent-color)"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--border-color) pb-4">
            <StatsRow
              totalCertificates={filteredAndSortedCertificates.length}
            />

            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <form
                onSubmit={handleVerify}
                className="flex w-full items-center gap-2 sm:w-auto"
              >
                <input
                  type="text"
                  value={verificationQuery}
                  onChange={(event) => {
                    setVerificationQuery(event.target.value);
                    setVerificationResult(null);
                  }}
                  aria-label="Certificate ID or URL"
                  placeholder="Enter Certificate ID or URL..."
                  className="min-w-0 flex-1 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 py-2 text-xs text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none focus:ring-2 focus:ring-(--accent-color) sm:w-56 sm:flex-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-xl bg-(--accent-color) px-4 py-2 text-xs font-semibold text-white transition-colors hover:opacity-90"
                >
                  Verify
                </button>
              </form>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-(--text-secondary) sm:text-sm">
                  Sort by:
                </span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as "latest" | "oldest" | "title")
                    }
                    className="appearance-none rounded-xl border border-(--border-color) bg-(--card-bg) py-2 pl-3.5 pr-9 text-xs font-semibold text-(--text-primary) shadow-2xs focus:outline-none focus:ring-2 focus:ring-(--accent-color) sm:text-sm"
                  >
                    <option value="latest">Latest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title">Title (A–Z)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-(--text-secondary)" />
                </div>
              </div>
            </div>
          </div>

          {verificationResult && (
            <div
              role="status"
              className={`inline-flex w-fit max-w-full items-center gap-2 rounded-lg border p-2.5 text-xs ${
                verificationResult.status === "valid"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
              }`}
            >
              {verificationResult.status === "valid" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{verificationResult.message}</span>
            </div>
          )}

          {/* Certificates 2-Column Grid */}
          {filteredAndSortedCertificates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAndSortedCertificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  certificate={cert}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          ) : (
            <div className="bg-(--card-bg) rounded-2xl p-10 text-center border border-(--border-color) text-(--text-secondary) text-sm">
              No certificates found under &ldquo;{activeTab}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificatesMain;

"use client";

import { useMemo } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Archive,
  Download,
  FileText,
  ArrowRight,
} from "lucide-react";

import type { LibraryResource } from "@/ADMINDASHBOARD/types/Library";

interface Props {
  resources: LibraryResource[];
  onNavigate: (tab: string) => void;
}

export default function LibraryOverview({
  resources,
  onNavigate,
}: Props) {
  const metrics = useMemo(() => {
    const published = resources.filter((r) => r.status === "Published").length;
    const pending = resources.filter((r) => r.status === "Pending Review").length;
    const drafts = resources.filter((r) => r.status === "Draft").length;
    const archived = resources.filter((r) => r.status === "Archived").length;
    const downloads = resources.reduce((sum, r) => sum + r.downloads, 0);

    return {
      published,
      pending,
      drafts,
      archived,
      downloads,
    };
  }, [resources]);

  const stats = [
    {
      label: "Total Resources",
      value: resources.length.toLocaleString(),
      icon: BookOpen,
      tone: "bg-sky-50 text-sky-700",
    },
    {
      label: "Published",
      value: metrics.published.toLocaleString(),
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Pending Review",
      value: metrics.pending.toLocaleString(),
      icon: Clock,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Drafts",
      value: metrics.drafts.toLocaleString(),
      icon: FileText,
      tone: "bg-slate-100 text-slate-700",
    },
    {
      label: "Archived",
      value: metrics.archived.toLocaleString(),
      icon: Archive,
      tone: "bg-zinc-100 text-zinc-700",
    },
    {
      label: "Total Downloads",
      value: metrics.downloads.toLocaleString(),
      icon: Download,
      tone: "bg-sky-50 text-sky-700",
    },
  ];

  const statusBreakdown = [
    {
      label: "Published",
      count: metrics.published,
      badge: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
    },
    {
      label: "Pending Review",
      count: metrics.pending,
      badge: "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
    },
    {
      label: "Drafts",
      count: metrics.drafts,
      badge: "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/15",
    },
    {
      label: "Archived",
      count: metrics.archived,
      badge: "bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-600/15",
    },
  ];

  return (
    <div className="space-y-5 bg-white text-slate-900 sm:space-y-6">
      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-slate-300"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`flex size-9 items-center justify-center rounded-xl ${tone}`}
              >
                <Icon size={18} />
              </span>
              <span className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                Library
              </span>
            </div>
            <p className="mt-3.5 text-2xl font-semibold tracking-tight text-slate-900">
              {value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Resource Status Breakdown */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Resource Status Breakdown
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Distribution of resources across publication workflow states
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {resources.length} total records
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {statusBreakdown.map(({ label, count, badge }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-sm"
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badge}`}
              >
                {label}
              </span>
              <span className="text-base font-semibold text-slate-900">
                {count.toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate("Resources")}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 transition hover:text-sky-700 hover:underline"
        >
          <span>Manage all resources</span>
          <ArrowRight size={15} />
        </button>
      </section>

      {/* Recently Added Resources */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Recently Added Resources
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Latest resources registered in the library catalog
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("Resources")}
            className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 transition hover:text-sky-700 hover:underline"
          >
            <span>View all</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {resources.slice(0, 5).map((resource) => (
            <div
              key={resource.id}
              className="flex flex-col gap-2.5 px-5 py-3.5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {resource.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {resource.category} · {resource.uploadedBy}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pl-13.5 sm:justify-end sm:pl-0">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {resource.fileSize} MB
                </span>
                <span className="shrink-0 text-xs text-slate-400">
                  {resource.uploadDate}
                </span>
              </div>
            </div>
          ))}

          {resources.length === 0 && (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                No resources available yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Added resources will appear here automatically.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
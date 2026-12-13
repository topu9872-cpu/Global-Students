"use client";

import { useMemo } from "react";
import {
  Headset,
  MessageSquareText,
  Bug,
  Lightbulb,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import { SupportItem, SupportStatus } from "@/ADMINDASHBOARD/types/Support";

interface Props {
  items: SupportItem[];
}

const statusBadgeStyle: Record<SupportStatus, string> = {
  Open: "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/20",
  "In Progress":
    "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
  Resolved:
    "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
  Rejected:
    "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
  Planned:
    "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-600/20",
  Completed:
    "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20",
  Archived:
    "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/15",
};

export default function SupportOverview({ items }: Props) {
  const stats = useMemo(
    () => [
      {
        label: "Total Requests",
        value: items.length.toLocaleString(),
        icon: Headset,
        tone: "bg-teal-50 text-teal-700",
      },
      {
        label: "Open",
        value: items.filter((item) => item.status === "Open").length.toLocaleString(),
        icon: MessageSquareText,
        tone: "bg-sky-50 text-sky-700",
      },
      {
        label: "In Progress",
        value: items
          .filter((item) => item.status === "In Progress")
          .length.toLocaleString(),
        icon: Clock3,
        tone: "bg-amber-50 text-amber-700",
      },
      {
        label: "Resolved",
        value: items
          .filter((item) => item.status === "Resolved")
          .length.toLocaleString(),
        icon: CheckCircle2,
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Bug Reports",
        value: items
          .filter((item) => item.type === "Bug Report")
          .length.toLocaleString(),
        icon: Bug,
        tone: "bg-rose-50 text-rose-700",
      },
      {
        label: "Feature Requests",
        value: items
          .filter((item) => item.type === "Feature Request")
          .length.toLocaleString(),
        icon: Lightbulb,
        tone: "bg-purple-50 text-purple-700",
      },
    ],
    [items]
  );

  const recentItems = useMemo(
    () =>
      [...items]
        .filter((item) => item.status !== "Archived")
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 5),
    [items]
  );

  return (
    <div className="space-y-5 bg-white text-slate-900 sm:space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-slate-300"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <span
                  className={`flex size-9 items-center justify-center rounded-xl ${stat.tone}`}
                >
                  <Icon size={18} />
                </span>
              </div>

              <p className="mt-3.5 text-2xl font-semibold tracking-tight text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Requests */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-1 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Recent Requests
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Latest active support, feedback, bug, and feature items
            </p>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Showing up to 5
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {recentItems.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                No recent requests
              </p>
              <p className="mt-1 text-xs text-slate-500">
                New non-archived requests will appear here.
              </p>
            </div>
          ) : (
            recentItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-2.5 px-5 py-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {item.subject}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {item.userName} · {item.type} · {item.id}
                  </p>
                </div>

                <span
                  className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusBadgeStyle[item.status]}`}
                >
                  {item.status}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
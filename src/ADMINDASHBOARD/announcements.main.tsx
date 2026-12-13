"use client";

import { useMemo, useState } from "react";
import {
  Megaphone,
  Plus,
  Search,
  Eye,
  Users,
  FileText,
  CheckCircle2,
  Clock,
  Sparkles,
  Calendar,
  Tag,
  Trash2,
} from "lucide-react";
import type {
  Announcement,
  AnnouncementFormData,
} from "@/ADMINDASHBOARD/types/Announcements";
import CreateAnnouncementModal from "./announcement.modal";

const initialAnnouncements: Announcement[] = [
  {
    id: "ANN-001",
    title: "Welcome to Global Students",
    message:
      "Welcome to our global learning community! Explore courses, connect with mentors, and track your study goals.",
    audience: "All Users",
    type: "Announcement",
    status: "Sent",
    recipients: 12500,
    readCount: 9800,
    createdAt: "2026-12-12",
  },
  {
    id: "ANN-002",
    title: "New AI Study & Summarization Features",
    message:
      "Explore our latest AI-powered note summarization and smart study planner tools now live in your dashboard.",
    audience: "Students",
    type: "Platform Update",
    status: "Sent",
    recipients: 8500,
    readCount: 6200,
    createdAt: "2026-12-11",
  },
  {
    id: "ANN-003",
    title: "Teacher Verification Update",
    message:
      "Please complete your educator profile verification to unlock live cohort hosting and badge accreditation.",
    audience: "Teachers",
    type: "Important Notice",
    status: "Sent",
    recipients: 1200,
    readCount: 900,
    createdAt: "2026-12-10",
  },
  {
    id: "ANN-004",
    title: "Scheduled Server Maintenance",
    message:
      "Routine database optimization and infrastructure upgrades will be performed between 02:00 and 04:00 UTC.",
    audience: "All Users",
    type: "Maintenance",
    status: "Scheduled",
    recipients: 0,
    readCount: 0,
    createdAt: "2026-12-13",
  },
  {
    id: "ANN-005",
    title: "Institution Partner Registration",
    message:
      "Register your university or academy on our platform to onboard students and manage research cohorts.",
    audience: "Institutions",
    type: "Announcement",
    status: "Draft",
    recipients: 0,
    readCount: 0,
    createdAt: "2026-12-13",
  },
];

export default function AnnouncementsMain() {
  const [items, setItems] = useState<Announcement[]>(initialAnnouncements);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          (filter === "All" || item.status === filter) &&
          (item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.message.toLowerCase().includes(search.toLowerCase()) ||
            item.audience.toLowerCase().includes(search.toLowerCase()))
      ),
    [items, filter, search]
  );

  const stats = [
    {
      label: "Total Broadcasts",
      value: items.length,
      icon: Megaphone,
      iconBg: "bg-indigo-100 text-indigo-600",
      borderAccent: "hover:border-indigo-300",
    },
    {
      label: "Delivered",
      value: items.filter((i) => i.status === "Sent").length,
      icon: CheckCircle2,
      iconBg: "bg-emerald-100 text-emerald-600",
      borderAccent: "hover:border-emerald-300",
    },
    {
      label: "Scheduled",
      value: items.filter((i) => i.status === "Scheduled").length,
      icon: Clock,
      iconBg: "bg-amber-100 text-amber-600",
      borderAccent: "hover:border-amber-300",
    },
    {
      label: "Saved Drafts",
      value: items.filter((i) => i.status === "Draft").length,
      icon: FileText,
      iconBg: "bg-violet-100 text-violet-600",
      borderAccent: "hover:border-violet-300",
    },
  ];

  const getStatusStyle = (status: Announcement["status"]) => {
    switch (status) {
      case "Sent":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20";
      case "Scheduled":
        return "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20";
      default:
        return "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20";
    }
  };

  const getTypeStyle = (type: AnnouncementFormData["type"]) => {
    switch (type) {
      case "Important Notice":
        return "text-rose-600 bg-rose-50";
      case "Maintenance":
        return "text-orange-600 bg-orange-50";
      case "Platform Update":
        return "text-violet-600 bg-violet-50";
      default:
        return "text-indigo-600 bg-indigo-50";
    }
  };

  const handleSaveAnnouncement = (
    formData: AnnouncementFormData,
    status: "Draft" | "Sent"
  ) => {
    const newItem: Announcement = {
      id: `ANN-${String(items.length + 1).padStart(3, "0")}`,
      ...formData,
      status,
      recipients: status === "Sent" ? 12500 : 0,
      readCount: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setItems((prev) => [newItem, ...prev]);
  };

  const deleteAnnouncement = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6 text-slate-900">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 p-6 text-white shadow-lg shadow-indigo-500/10">
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <Sparkles size={13} />
              Broadcast Center
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Announcements
            </h1>
            <p className="mt-1 text-sm text-indigo-100">
              Create, schedule, and monitor platform-wide updates across user cohorts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 active:scale-[0.99]"
          >
            <Plus size={18} />
            Create Announcement
          </button>
        </div>
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, iconBg, borderAccent }) => (
          <div
            key={label}
            className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all ${borderAccent}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {label}
              </span>
              <div className={`rounded-xl p-2.5 ${iconBg}`}>
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
          </div>
        ))}
      </div>

      {/* Search & Status Tabs */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={17}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, message, or audience..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1">
          {["All", "Sent", "Scheduled", "Draft"].map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Announcements List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4">
          <div>
            <h2 className="text-base font-semibold">Announcement History</h2>
            <p className="text-xs text-slate-500">
              Showing {filtered.length} of {items.length} broadcasts
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-200/80">
          {filtered.map((item) => {
            const readRate =
              item.recipients > 0
                ? Math.round((item.readCount / item.recipients) * 100)
                : 0;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50/80 lg:flex-row lg:items-center"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-indigo-600">
                      {item.id}
                    </span>
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${getTypeStyle(
                        item.type
                      )}`}
                    >
                      <Tag size={11} />
                      {item.type}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-sm text-slate-600">
                    {item.message}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                      <Users size={13} className="text-indigo-500" />
                      {item.audience}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-slate-400" />
                      {item.createdAt}
                    </span>
                  </div>
                </div>

                {/* Right Metrics & Actions */}
                <div className="flex shrink-0 items-center justify-between gap-5 border-t border-slate-100 pt-3 lg:justify-end lg:border-t-0 lg:pt-0">
                  {item.status === "Sent" ? (
                    <div className="w-40 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Eye size={13} className="text-indigo-500" />
                          {item.readCount.toLocaleString()} /{" "}
                          {item.recipients.toLocaleString()}
                        </span>
                        <span className="font-semibold text-indigo-600">
                          {readRate}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500 transition-all"
                          style={{ width: `${readRate}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs italic text-slate-400">
                      Not yet delivered
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => deleteAnnouncement(item.id)}
                    title="Delete announcement"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
              <div className="rounded-full bg-indigo-50 p-3 text-indigo-600">
                <Megaphone size={24} />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-900">
                No announcements found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try adjusting your search query or switching status filters.
              </p>
            </div>
          )}
        </div>
      </div>

      <CreateAnnouncementModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSaveAnnouncement}
      />
    </div>
  );
}
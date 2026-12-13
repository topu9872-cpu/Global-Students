"use client";

import { useState } from "react";
import { Megaphone, Send, X } from "lucide-react";
import type {
  AnnouncementAudience,
  AnnouncementFormData,
} from "@/ADMINDASHBOARD/types/Announcements";

const audiences: AnnouncementAudience[] = [
  "All Users",
  "Students",
  "Teachers",
  "Institutions",
  "Self-Learners",
];

const announcementTypes: AnnouncementFormData["type"][] = [
  "Announcement",
  "Important Notice",
  "Maintenance",
  "Platform Update",
];

const initialForm: AnnouncementFormData = {
  title: "",
  message: "",
  audience: "All Users",
  type: "Announcement",
};

interface CreateAnnouncementModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: AnnouncementFormData, status: "Draft" | "Sent") => void;
}

export default function CreateAnnouncementModal({
  open,
  onClose,
  onSave,
}: CreateAnnouncementModalProps) {
  const [form, setForm] = useState<AnnouncementFormData>(initialForm);

  if (!open) return null;

  const isInvalid = !form.title.trim() || !form.message.trim();

  const handleSave = (status: "Draft" | "Sent") => {
    if (isInvalid) return;
    onSave(form, status);
    setForm(initialForm);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
              <Megaphone size={18} />
            </div>
            <div>
              <h2 className="text-lg font-semibold">New Announcement</h2>
              <p className="text-xs text-slate-500">
                Broadcast a message to your selected audience
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <label className="block space-y-1.5 text-sm font-medium">
            <span>Title</span>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Spring Cohort Registration Open"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-medium">
            <div className="flex items-center justify-between">
              <span>Message</span>
              <span className="text-xs font-normal text-slate-400">
                {form.message.length} chars
              </span>
            </div>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              placeholder="Write a clear, concise message for your users..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5 text-sm font-medium">
              <span>Target Audience</span>
              <select
                value={form.audience}
                onChange={(e) =>
                  setForm({
                    ...form,
                    audience: e.target.value as AnnouncementAudience,
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
              >
                {audiences.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5 text-sm font-medium">
              <span>Category</span>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({
                    ...form,
                    type: e.target.value as AnnouncementFormData["type"],
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
              >
                {announcementTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col-reverse justify-end gap-2.5 border-t border-slate-100 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={() => handleSave("Draft")}
              disabled={isInvalid}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => handleSave("Sent")}
              disabled={isInvalid}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50"
            >
              <Send size={16} />
              Publish Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
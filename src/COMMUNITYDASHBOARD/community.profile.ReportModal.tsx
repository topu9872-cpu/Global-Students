"use client";

import { useState, FormEvent } from "react";
import { Flag, X } from "lucide-react";
import { REPORT_REASONS, ReportReason } from "./Types/community.profile";

interface ReportProfileModalProps {
  open: boolean;
  username: string;
  onClose: () => void;
  onSubmit: (payload: { reason: ReportReason; details: string }) => Promise<void> | void;
}

export function ReportProfileModal({
  open,
  username,
  onClose,
  onSubmit,
}: ReportProfileModalProps) {
  const [reason, setReason] = useState<ReportReason>(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({ reason, details: details.trim() });
      setDetails("");
      setReason(REPORT_REASONS[0]);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-(--border-color) pb-3">
          <div className="flex items-center gap-2">
            <Flag size={16} className="text-rose-600" />
            <h2
              id="report-modal-title"
              className="text-base font-bold text-(--text-primary)"
            >
              Report @{username}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-(--text-secondary) transition hover:bg-(--bg-secondary) hover:text-(--text-primary)"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-(--text-secondary)">
              Select a reason for reporting this account
            </legend>
            <div className="space-y-1.5">
              {REPORT_REASONS.map((item) => (
                <label
                  key={item}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-sm transition ${
                    reason === item
                      ? "border-[#17464C] bg-[#17464C]/8 font-medium text-(--text-primary)"
                      : "border-(--border-color) text-(--text-secondary) hover:bg-(--bg-secondary)"
                  }`}
                >
                  <input
                    type="radio"
                    name="reportReason"
                    value={item}
                    checked={reason === item}
                    onChange={() => setReason(item)}
                    className="accent-[#17464C]"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="space-y-1.5">
            <label
              htmlFor="report-details"
              className="block text-xs font-semibold text-(--text-secondary)"
            >
              Additional details (optional)
            </label>
            <textarea
              id="report-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide context or links to help review this report..."
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-primary) p-2.5 text-sm text-(--text-primary) placeholder:text-(--text-secondary)/70 focus:border-[#17464C] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-xl border border-(--border-color) px-4 text-xs font-semibold text-(--text-secondary) transition hover:bg-(--bg-secondary) hover:text-(--text-primary)"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-9 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
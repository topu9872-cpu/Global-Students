"use client";

import {
  AlertTriangle,
  X,
  School,
  MapPin,
  Mail,
  Trash2,
  ShieldAlert,
} from "lucide-react";
import type { Institution } from "./types/Institution";

interface InstitutionDeleteModalProps {
  institution: Institution | null;
  isOpen: boolean;
  onClose: () => void;
  handleDelete: (id: string | number) => void;
}

export default function InstitutionDeleteModal({
  institution,
  isOpen,
  onClose,
  handleDelete,
}: InstitutionDeleteModalProps) {
  if (!isOpen || !institution) return null;

  const infoItems = [
    {
      icon: <MapPin size={14} className="shrink-0 text-slate-400" />,
      text: `${institution.city || "Unknown"}, ${institution.country}`,
      className: "text-xs text-slate-600 sm:text-sm",
    },
    {
      icon: <Mail size={14} className="shrink-0 text-slate-400" />,
      text: institution.email || "No email provided",
      className: "break-all text-xs text-slate-600 sm:text-sm",
    },
    {
      icon: <ShieldAlert size={14} className="shrink-0 text-slate-400" />,
      text: `Institution ID: ${institution.id}`,
      className: "text-xs text-slate-600 sm:text-sm",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Delete Institution
            </h2>
          
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-3.5 px-4 py-4 sm:space-y-4 sm:px-5 sm:py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 sm:h-11 sm:w-11">
              <AlertTriangle size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                Are you sure?
              </h3>
              <p className="text-xs leading-5 text-slate-500">
                Deleting this institution from Global Students may affect its
                associated users, classes, and records.
              </p>
            </div>
          </div>

          {/* Institution Information */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#087B72]/10 text-[#087B72] sm:h-10 sm:w-10">
                <School size={18} />
              </div>
              <div className="min-w-0">
                <h4 className="truncate text-sm font-bold text-slate-900">
                  {institution.name}
                </h4>
                <p className="text-xs capitalize text-slate-500">
                  {institution.type}
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-2.5">
              {infoItems.map(({ icon, text, className }) => (
                <div key={text} className="flex items-center gap-2">
                  {icon}
                  <span className={className}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Important Warning */}
          <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2">
            <p className="text-[11px] leading-4 text-red-700 sm:text-xs sm:leading-5">
              <strong>Important:</strong> Review associated students, teachers,
              and retention policies before confirming deletion.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 sm:flex-row sm:justify-end sm:px-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 sm:w-auto sm:text-sm"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => handleDelete(institution.id)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 sm:w-auto sm:text-sm"
          >
            <Trash2 size={15} />
            Delete Institution
          </button>
        </div>
      </div>
    </div>
  );
}
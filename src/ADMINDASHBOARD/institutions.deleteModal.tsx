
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
import { Institution } from "./types/Institution";


interface InstitutionDeleteModalProps {
  institution: Institution | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (id: string | number) => void;
}

export default function InstitutionDeleteModal({
  institution,
  isOpen,
  onClose,
  onConfirm,
}: InstitutionDeleteModalProps) {
  if (!isOpen || !institution) return null;

  const handleConfirm = () => {
    onConfirm(institution.id);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Delete Institution
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Admin Dashboard / Institutions
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Warning */}
        <div className="px-6 py-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <AlertTriangle size={30} className="text-red-600" />
          </div>

          <div className="mt-4 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              Are you sure?
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              You are about to delete this institution from Global Students.
              This action may affect its associated users, classes, and records.
            </p>
          </div>

          {/* Institution Information */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#087B72]/10 text-[#087B72]">
                <School size={24} />
              </div>

              <div className="min-w-0">
                <h4 className="truncate text-sm font-bold text-slate-900">
                  {institution.name}
                </h4>

                <p className="mt-1 text-xs capitalize text-slate-500">
                  {institution.type}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin size={15} className="shrink-0 text-slate-400" />
                <span>
                  {institution.city || "Unknown"},{" "}
                  {institution.country}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail size={15} className="shrink-0 text-slate-400" />
                <span className="break-all">
                  {institution.email || "No email provided"}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <ShieldAlert size={15} className="shrink-0 text-slate-400" />
                <span>
                  Institution ID: {institution.id}
                </span>
              </div>
            </div>
          </div>

          {/* Important Warning */}
          <div className="mt-5 rounded-lg border border-red-100 bg-red-50 p-3">
            <p className="text-xs leading-5 text-red-700">
              <strong>Important:</strong> Deleting an institution must not
              automatically delete its students, teachers, or historical
              records. Review associated data and retention policies before
              confirming deletion.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            <Trash2 size={16} />
            Delete Institution
          </button>
        </div>
      </div>
    </div>
  );
}

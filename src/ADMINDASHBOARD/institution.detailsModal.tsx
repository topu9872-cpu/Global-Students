"use client";

import { useState } from "react";
import {
  X,
  School,
  FileText,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ShieldCheck,
  UserRound,
  ExternalLink,
  Trash2,
} from "lucide-react";
import { Institution, InstitutionStatus } from "./types/Institution";

export type DocumentStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Replacement Requested";

export interface InstitutionDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
  status: DocumentStatus;
  uploadedAt: string;
}

export interface InstitutionDetails extends Institution {
  registrationNumber?: string;
  website?: string;
  establishedYear?: number;
  representativeName?: string;
  representativePosition?: string;
  representativeEmail?: string;
  representativePhone?: string;
  submittedAt?: string;
  documents: InstitutionDocument[];
}

interface InstitutionDetailsModalProps {
  institution: InstitutionDetails | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string, status: InstitutionStatus) => void;
  onApprove: (id: string, note: string) => void;
  onReject: (id: string, reason: string) => void;
  onRequestChanges: (id: string, note: string) => void;
  handleDeleteClick: (institution: Institution) => void;
  onDocumentStatusChange: (
    institutionId: string,
    documentId: string,
    status: DocumentStatus,
    note: string,
  ) => void;
  canReview?: boolean;
  canApprove?: boolean;
}

const DOC_STATUS_STYLES: Record<DocumentStatus, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
  "Replacement Requested": "bg-orange-50 text-orange-700",
};

const APP_STATUS_STYLES: Record<InstitutionStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Suspended: "bg-slate-200 text-slate-700",
};

const CARD_CLASS = "rounded-2xl border border-slate-200 bg-white p-6";
const TEXTAREA_CLASS =
  "w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-[#087B72]";

export default function InstitutionDetailsModal({
  institution,
  isOpen,
  onClose,
  onStatusChange,
  onApprove,
  onReject,
  onRequestChanges,
  onDocumentStatusChange,
  canReview = true,
  canApprove = true,
  handleDeleteClick,
}: InstitutionDetailsModalProps) {
  const [reviewNote, setReviewNote] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [activeDoc, setActiveDoc] = useState<InstitutionDocument | null>(null);

  if (!isOpen || !institution) return null;

  const documents = institution.documents ?? [];
  const allDocsApproved =
    documents.length > 0 && documents.every((d) => d.status === "Approved");
  const pendingCount = documents.filter((d) => d.status === "Pending").length;

  const submitAction = (
    allowed: boolean,
    value: string,
    callback: (id: string, text: string) => void,
    clear: (v: string) => void,
  ) => {
    if (!allowed) return;
    callback(institution.id, value.trim());
    clear("");
  };

  const handleDocReview = (status: DocumentStatus) => {
    if (!activeDoc || !canReview) return;
    onDocumentStatusChange(
      institution.id,
      activeDoc.id,
      status,
      reviewNote.trim(),
    );
    setActiveDoc(null);
    setReviewNote("");
  };

  const overviewItems = [
    ["Joined Date", institution.joinedAt],
    ["Total Students", institution.students],
    ["Submitted Date", institution.submittedAt],
    ["Pending", institution.status],
  ] as const;

  const infoItems = [
    ["Official Name", institution.name],
    ["Institution Type", institution.type],
    ["Registration Number", institution.registrationNumber],
    ["Country", institution.country],
    ["City", institution.city],
    ["Email", institution.email],
    ["Website", institution.website],
    ["Established Year", institution.establishedYear],
    ["Total Students", institution.students],
    ["Joined Date", institution.joinedAt],
  ] as const;

  const representativeItems = [
    ["Full Name", institution.representativeName],
    ["Position", institution.representativePosition],
    ["Email", institution.representativeEmail],
    ["Phone", institution.representativePhone],
  ] as const;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 backdrop-blur-sm">
      <div className="min-h-screen bg-slate-50">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Admin Dashboard / Institutions
              </p>
              <h1 className="mt-1 text-xl font-bold text-slate-900">
                Institution Details
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Close modal"
            >
              <X size={21} />
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl space-y-6 px-5 py-7">
          {/* Overview */}
          <section className={CARD_CLASS}>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#087B72]/10 text-[#087B72]">
                  <School size={30} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {institution.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {institution.type} · {institution.city},{" "}
                    {institution.country}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Institution ID: {institution.id}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => handleDeleteClick(institution)}
                  className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
                <span
                  className={`flex items-center rounded-full px-3 py text-xs font-semibold ${APP_STATUS_STYLES[institution.status]}`}
                >
                  {institution.status}
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
              {overviewItems.map(([label, value]) => (
                <InfoItem key={label} label={label} value={value} />
              ))}
            </div>
          </section>

          {/* Institution Information */}
          <section className={CARD_CLASS}>
            <SectionTitle
              icon={<School size={20} />}
              title="Institution Information"
            />
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {infoItems.map(([label, value]) => (
                <InfoItem key={label} label={label} value={value} />
              ))}
            </div>
          </section>

          {/* Representative */}
          <section className={CARD_CLASS}>
            <SectionTitle
              icon={<UserRound size={20} />}
              title="Authorized Representative"
            />
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {representativeItems.map(([label, value]) => (
                <InfoItem key={label} label={label} value={value} />
              ))}
            </div>
          </section>

          {/* Documents */}
          <section className={CARD_CLASS}>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <SectionTitle
                  icon={<FileText size={20} />}
                  title="Submitted Documents"
                />
                <p className="mt-1 text-sm text-slate-500">
                  Review each document before approving the institution.
                </p>
              </div>
              <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                {pendingCount} Pending
              </span>
            </div>

            <div className="space-y-3">
              {documents.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-500">
                  No documents submitted.
                </div>
              ) : (
                documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-red-50 p-3 text-red-600">
                        <FileText size={23} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-800">
                          {doc.name}
                        </h4>
                        <p className="mt-1 text-xs text-slate-400">
                          {doc.type} · {doc.size}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Uploaded: {doc.uploadedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${DOC_STATUS_STYLES[doc.status]}`}
                      >
                        {doc.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveDoc(doc)}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        <Eye size={15} />
                        Review
                      </button>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                        aria-label="Open document"
                      >
                        <ExternalLink size={16} />
                      </a>
                      <a
                        href={doc.url}
                        download
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                        aria-label="Download document"
                      >
                        <Download size={16} />
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Verification Actions */}
          {institution.status === "Pending" && (
            <section className={CARD_CLASS}>
              <SectionTitle
                icon={<ShieldCheck size={20} />}
                title="Verification Decision"
              />

              <label className="mb-2 mt-5 block text-sm font-medium text-slate-700">
                Review Notes
              </label>
              <textarea
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                rows={4}
                placeholder="Write review notes or feedback..."
                className={TEXTAREA_CLASS}
              />

              {!allDocsApproved && (
                <p className="mt-2 text-xs text-amber-600">
                  All documents must be approved before approving the
                  institution.
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={!canApprove || !allDocsApproved}
                  onClick={() =>
                    submitAction(
                      canApprove && allDocsApproved,
                      reviewNote,
                      onApprove,
                      setReviewNote,
                    )
                  }
                  className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CheckCircle2 size={17} />
                  Approve Institution
                </button>

                <button
                  type="button"
                  disabled={!canReview || !reviewNote.trim()}
                  onClick={() =>
                    submitAction(
                      canReview && Boolean(reviewNote.trim()),
                      reviewNote,
                      onRequestChanges,
                      setReviewNote,
                    )
                  }
                  className="flex items-center gap-2 rounded-lg border border-amber-300 px-4 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-50 disabled:opacity-40"
                >
                  <RefreshCw size={17} />
                  Request Changes
                </button>
              </div>

              {canApprove && (
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Rejection Reason
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    rows={3}
                    placeholder="Explain why this application is rejected..."
                    className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-red-400"
                  />
                  <button
                    type="button"
                    disabled={!rejectionReason.trim()}
                    onClick={() =>
                      submitAction(
                        Boolean(rejectionReason.trim()),
                        rejectionReason,
                        onReject,
                        setRejectionReason,
                      )
                    }
                    className="mt-3 flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-40"
                  >
                    <XCircle size={17} />
                    Reject Application
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Account Management */}
          <section className={CARD_CLASS}>
            <SectionTitle
              icon={<ShieldCheck size={20} />}
              title="Account Management"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              {institution.status !== "Active" && (
                <button
                  type="button"
                  onClick={() => onStatusChange(institution.id, "Active")}
                  className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Activate Institution
                </button>
              )}
              {institution.status !== "Suspended" && (
                <button
                  type="button"
                  onClick={() => onStatusChange(institution.id, "Suspended")}
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Suspend Institution
                </button>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* Individual Document Review */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4">
          <div className="w-full max-w-3xl rounded-2xl bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">Document Review</h3>
                <p className="mt-1 text-xs text-slate-500">{activeDoc.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close document review"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
              {activeDoc.type.toLowerCase().includes("pdf") ? (
                <iframe
                  src={activeDoc.url}
                  title={activeDoc.name}
                  className="h-[55vh] w-full rounded-lg"
                />
              ) : (
                <div className="text-center">
                  <FileText className="mx-auto text-slate-400" size={40} />
                  <p className="mt-3 text-sm text-slate-600">
                    Preview is not available for this file type.
                  </p>
                  <a
                    href={activeDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#087B72]"
                  >
                    Open Document <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>

            <label className="mb-2 mt-5 block text-sm font-medium text-slate-700">
              Document Review Note
            </label>
            <textarea
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              rows={3}
              placeholder="Write a document review note..."
              className={TEXTAREA_CLASS}
            />

            {canReview && (
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleDocReview("Replacement Requested")}
                  className="rounded-lg border border-amber-300 px-3 py-2 text-sm font-medium text-amber-700 hover:bg-amber-50"
                >
                  Request Replacement
                </button>
                <button
                  type="button"
                  onClick={() => handleDocReview("Rejected")}
                  className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Reject Document
                </button>
                <button
                  type="button"
                  onClick={() => handleDocReview("Approved")}
                  className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                  Approve Document
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 wrap-break-word text-sm font-medium text-slate-800">
        {value ?? "Not provided"}
      </p>
    </div>
  );
}

function SectionTitle({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 text-[#087B72]">
      {icon}
      <h3 className="font-bold text-slate-900">{title}</h3>
    </div>
  );
}

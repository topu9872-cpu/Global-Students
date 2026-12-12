"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  UserRound,
  FileText,
  Plus,
  Trash2,
  RotateCcw,
  Send,
} from "lucide-react";
import type { InstitutionType } from "@/ADMINDASHBOARD/types/Institution";
import type {
  InstitutionDetails,
  InstitutionDocument,
} from "@/ADMINDASHBOARD/institution.detailsModal";

type FieldSpec = {
  key: keyof InstitutionDetails;
  label: string;
  type?: "text" | "email" | "number" | "url";
  required?: boolean;
  placeholder?: string;
};

const TYPES: InstitutionType[] = [
  "School",
  "College",
  "University",
  "Training Center",
];

const INFO_FIELDS_TOP: FieldSpec[] = [
  {
    key: "name",
    label: "Institution Name",
    required: true,
    placeholder: "Enter institution name",
  },
  {
    key: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "info@du.ac.bd",
  },
  {
    key: "registrationNumber",
    label: "Registration Number",
    placeholder: "REG-2026-01",
  },
  {
    key: "country",
    label: "Country",
    required: true,
    placeholder: "Country Name",
  },
  { key: "city", label: "City", required: true, placeholder: "City Name" },
  {
    key: "website",
    label: "Website (optional)",
    type: "url",
    placeholder: "https://example.edu.bd",
  },
  {
    key: "establishedYear",
    label: "Established Year",
    type: "number",
    placeholder: "1921",
  },
  { key: "students", label: "Total Students", type: "number", required: true },
];

const REP_FIELDS: FieldSpec[] = [
  {
    key: "representativeName",
    label: "Full Name",
    placeholder: "Enter your Name",
  },
  {
    key: "representativeEmail",
    label: "Email",
    type: "email",
    placeholder: "registrar@edu.bd",
  },
  {
    key: "representativePhone",
    label: "Phone",
    placeholder: "Enter your Number",
  },
];

const INPUT_CLASS =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#073B3A] focus:bg-white focus:ring-2 focus:ring-[#073B3A]/10";
const LABEL_CLASS =
  "mb-1.5 block text-xs font-semibold tracking-wide text-slate-600";
const CARD_CLASS =
  "rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6";

const makeId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const today = () => new Date().toISOString().slice(0, 10);

const emptyDoc = (): InstitutionDocument => ({
  id: makeId("DOC"),
  name: "",
  type: "",
  size: "",
  url: "",
  status: "Pending",
  uploadedAt: today(),
});

const INITIAL_FORM: InstitutionDetails = {
  id: "",
  name: "",
  email: "",
  type: "University",
  country: "",
  city: "",
  students: 0,
  status: "Pending",
  joinedAt: "",
  registrationNumber: "",
  website: "",
  establishedYear: undefined,
  representativeName: "",
  representativePosition: "",
  representativeEmail: "",
  representativePhone: "",
  submittedAt: "",
  documents: [],
};

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

export default function InstitutionDetailsForm() {
  const [form, setForm] = useState<InstitutionDetails>(INITIAL_FORM);

  const resetForm = () =>
    setForm({
      ...INITIAL_FORM,
      id: makeId("INS"),
      joinedAt: today(),
      documents: [emptyDoc()],
    });

  useEffect(() => {
    resetForm();
  }, []);

  const setField = <K extends keyof InstitutionDetails>(
    key: K,
    value: InstitutionDetails[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const updateDoc = <K extends keyof InstitutionDocument>(
    index: number,
    key: K,
    value: InstitutionDocument[K],
  ) =>
    setForm((prev) => ({
      ...prev,
      documents: prev.documents.map((doc, i) =>
        i === index ? { ...doc, [key]: value } : doc,
      ),
    }));

  const handleFileChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      documents: prev.documents.map((doc, i) =>
        i === index
          ? {
              ...doc,
              name: doc.name || file.name,
              type: file.type || file.name.split(".").pop()?.toUpperCase() || "",
              size: formatSize(file.size),
            }
          : doc,
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Institution details sent to admin:", {
      ...form,
      submittedAt: today(),
    });
  };

  const renderFieldInput = ({
    key,
    label,
    type = "text",
    required,
    placeholder,
  }: FieldSpec) => (
    <div key={String(key)}>
      <label className={LABEL_CLASS}>{label}</label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={
          type === "number"
            ? ((form[key] as number | undefined) ?? "")
            : String(form[key] ?? "")
        }
        onChange={(e) => {
          const raw = e.target.value;
          const val =
            type === "number" ? (raw === "" ? undefined : Number(raw)) : raw;
          setField(key, val as InstitutionDetails[typeof key]);
        }}
        className={INPUT_CLASS}
      />
    </div>
  );

  const renderHeader = (
    icon: React.ReactNode,
    title: string,
    subtitle: string,
  ) => (
    <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087B72]/10 text-[#087B72]">
        {icon}
      </div>
      <div className="min-w-0">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="mx-auto w-full max-w-6xl space-y-5 p-3 sm:space-y-6 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-xs sm:flex-row sm:items-center sm:px-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#073B3A] text-white">
            <Building2 size={22} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
              Submit Institution Details to Admin
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Send your institution profile, authorized representative info, and
              verification documents to the admin team for review.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
          {/* Institution Information */}
          <section className={CARD_CLASS}>
            {renderHeader(
              <Building2 size={20} />,
              "Institution Information",
              "Provide your institution details to send to the admin for verification.",
            )}

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INFO_FIELDS_TOP.map(renderFieldInput)}
              <div>
                <label className={LABEL_CLASS}>Institution Type</label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setField("type", e.target.value as InstitutionType)
                  }
                  className={INPUT_CLASS}
                >
                  {TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Authorized Representative */}
          <section className={CARD_CLASS}>
            {renderHeader(
              <UserRound size={20} />,
              "Authorized Representative",
              "Share contact details of the representative the admin can reach during review.",
            )}

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {REP_FIELDS.map(renderFieldInput)}
            </div>
          </section>

          {/* Submitted Documents */}
          <section className={CARD_CLASS}>
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087B72]/10 text-[#087B72]">
                  <FileText size={20} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900">
                    Verification Documents for Admin
                  </h2>
                  <p className="text-xs text-slate-500">
                    Attach supporting files or links so the admin can verify
                    your institution.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    documents: [...prev.documents, emptyDoc()],
                  }))
                }
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#073B3A] hover:bg-slate-50 sm:w-auto"
              >
                <Plus size={15} />
                Add Document
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {form.documents.map((doc, idx) => (
                <div
                  key={doc.id}
                  className="grid grid-cols-1 items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/40 p-3.5 transition hover:border-slate-300 md:grid-cols-[1.2fr_1.4fr_auto]"
                >
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(idx, e)}
                    className={`${INPUT_CLASS} file:mr-2.5 file:rounded-lg file:border-0 file:bg-[#087B72]/10 file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-[#087B72] hover:file:bg-[#087B72]/20`}
                  />
                  <input
                    type="url"
                    value={doc.url}
                    onChange={(e) => updateDoc(idx, "url", e.target.value)}
                    placeholder="Document URL (optional)"
                    className={INPUT_CLASS}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        documents: prev.documents.filter((_, i) => i !== idx),
                      }))
                    }
                    aria-label="Remove document"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-rose-200/80 text-xs font-medium text-rose-600 transition hover:bg-rose-50 md:w-10 md:border-transparent"
                  >
                    <Trash2 size={16} />
                    <span className="md:hidden">Remove</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-xs sm:flex-row sm:items-center sm:justify-end sm:px-5">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:w-auto"
            >
              <RotateCcw size={15} />
              Reset
            </button>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#073B3A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0B514E] sm:w-auto"
            >
              <Send size={15} />
              Send Institution Details to Admin
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
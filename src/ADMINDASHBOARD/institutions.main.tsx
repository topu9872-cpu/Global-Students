"use client";

import { useMemo, useState } from "react";
import { X, Building2 } from "lucide-react";

import { InstitutionStats } from "./institution.stats";
import { InstitutionToolbar } from "./institution.toolbar";
import { InstitutionsTable } from "./institutions.table";
import {
  Institution,
  InstitutionFormData,
  InstitutionStatus,
  InstitutionType,
} from "./types/Institution";
import InstitutionDetailsModal, {
  type InstitutionDetails,
} from "./institution.detailsModal";
import InstitutionDeleteModal from "./institutions.deleteModal";

const INITIAL_INSTITUTIONS: Institution[] = [
  {
    id: "INS-001",
    name: "Dhaka University",
    email: "info@du.ac.bd",
    type: "University",
    country: "Bangladesh",
    city: "Dhaka",
    students: 32000,
    status: "Active",
    joinedAt: "2026-01-12",
  },
  {
    id: "INS-002",
    name: "North South University",
    email: "info@nsu.edu.bd",
    type: "University",
    country: "Bangladesh",
    city: "Dhaka",
    students: 18000,
    status: "Active",
    joinedAt: "2026-02-05",
  },
  {
    id: "INS-003",
    name: "Rajshahi College",
    email: "contact@rc.edu.bd",
    type: "College",
    country: "Bangladesh",
    city: "Rajshahi",
    students: 12000,
    status: "Pending",
    joinedAt: "2026-03-18",
  },
  {
    id: "INS-004",
    name: "Chittagong Grammar School",
    email: "info@cgs.edu.bd",
    type: "School",
    country: "Bangladesh",
    city: "Chattogram",
    students: 2500,
    status: "Active",
    joinedAt: "2026-04-10",
  },
  {
    id: "INS-005",
    name: "Bangladesh Technical Training Center",
    email: "info@bttc.edu.bd",
    type: "Training Center",
    country: "Bangladesh",
    city: "Dhaka",
    students: 1800,
    status: "Suspended",
    joinedAt: "2026-05-22",
  },
  {
    id: "INS-006",
    name: "BRAC University",
    email: "info@bracu.ac.bd",
    type: "University",
    country: "Bangladesh",
    city: "Dhaka",
    students: 15000,
    status: "Pending",
    joinedAt: "2026-06-14",
  },
  {
    id: "INS-007",
    name: "Khulna Public College",
    email: "contact@kpc.edu.bd",
    type: "College",
    country: "Bangladesh",
    city: "Khulna",
    students: 4200,
    status: "Active",
    joinedAt: "2026-07-02",
  },
];

const EMPTY_FORM: InstitutionFormData = {
  name: "",
  email: "",
  type: "University",
  country: "",
  city: "",
};

const INSTITUTION_TYPES: InstitutionType[] = [
  "School",
  "College",
  "University",
  "Training Center",
];

const TEXT_FIELDS: {
  key: "name" | "email" | "country" | "city";
  label: string;
  type: "text" | "email";
  placeholder: string;
}[] = [
  {
    key: "name",
    label: "Institution Name",
    type: "text",
    placeholder: "Enter institution name",
  },
  {
    key: "email",
    label: "Email Address",
    type: "email",
    placeholder: "institution@example.com",
  },
  { key: "country", label: "Country", type: "text", placeholder: "Country" },
  { key: "city", label: "City", type: "text", placeholder: "City" },
];

const CSV_HEADERS = [
  "ID",
  "Name",
  "Email",
  "Type",
  "Country",
  "City",
  "Students",
  "Status",
  "Joined At",
];

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]";

export default function InstitutionsPage() {
  const [institutions, setInstitutions] =
    useState<Institution[]>(INITIAL_INSTITUTIONS);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<InstitutionFormData>(EMPTY_FORM);
  const [error, setError] = useState("");
  const [deleteInstitution, setDeleteInstitution] =
    useState<Institution | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedInstitution, setSelectedInstitution] =
    useState<InstitutionDetails | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const pageSize = 5;

  const filteredInstitutions = useMemo(() => {
    const q = search.toLowerCase().trim();
    return institutions.filter(
      (item) =>
        (!q ||
          [item.name, item.email, item.city, item.country].some((v) =>
            v.toLowerCase().includes(q),
          )) &&
        (type === "All" || item.type === type) &&
        (status === "All" || item.status === status),
    );
  }, [institutions, search, type, status]);

  const setFilter = (setter: (v: string) => void) => (value: string) => {
    setter(value);
    setPage(1);
  };

  const closeModal = () => {
    setModalOpen(false);
    setForm(EMPTY_FORM);
    setError("");
  };

  const closeDeleteModal = () => {
    setIsDeleteOpen(false);
    setDeleteInstitution(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      institutions.some(
        (item) => item.email.toLowerCase() === form.email.toLowerCase(),
      )
    ) {
      setError("An institution with this email already exists.");
      return;
    }

    setInstitutions((prev) => [
      {
        id: `INS-${Date.now()}`,
        ...form,
        students: 0,
        status: "Pending",
        joinedAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setPage(1);
    closeModal();
  };

  const handleStatusChange = (id: string, newStatus: InstitutionStatus) => {
    setInstitutions((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );
  };

  const handleDeleteClick = (institution: Institution) => {
    setDeleteInstitution(institution);
    setIsDeleteOpen(true);
  };

  const handleDelete = (id: string | number) => {
    setInstitutions((prev) => prev.filter((item) => String(item.id) !== String(id)));
    closeDeleteModal();
  };

  const handleExport = () => {
    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows = filteredInstitutions.map((i) => [
      i.id,
      i.name,
      i.email,
      i.type,
      i.country,
      i.city,
      i.students,
      i.status,
      i.joinedAt,
    ]);

    const csv = [CSV_HEADERS, ...rows]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "global-students-institutions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSearch("");
    setType("All");
    setStatus("All");
    setPage(1);
  };

  const updateField = <K extends keyof InstitutionFormData>(
    key: K,
    value: InstitutionFormData[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const onViewDetails = (institution: Institution) => {
    setSelectedInstitution({ ...institution, documents: [] });
    setIsDetailsOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:ml-64 lg:p-8">
        <div>
          <div className="flex items-center gap-2">
            <Building2 size={22} className="text-[#073B3A]" />
            <h1 className="text-2xl font-bold text-slate-800">Institutions</h1>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage schools, colleges, universities and training centers.
          </p>
        </div>

        <InstitutionStats institutions={institutions} />

        <InstitutionToolbar
          search={search}
          setSearch={setFilter(setSearch)}
          type={type}
          setType={setFilter(setType)}
          status={status}
          setStatus={setFilter(setStatus)}
          onAdd={() => {
            setForm(EMPTY_FORM);
            setError("");
            setModalOpen(true);
          }}
          onExport={handleExport}
          onReset={handleReset}
        />

        <InstitutionsTable
          handleDeleteClick={handleDeleteClick}
          institutions={filteredInstitutions}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onStatusChange={handleStatusChange}
          onViewDetails={onViewDetails}
        />

        <InstitutionDetailsModal
        handleDeleteClick={handleDeleteClick}
          institution={selectedInstitution}
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          onStatusChange={handleStatusChange}
          onApprove={(id, note) => console.log("Approved:", id, note)}
          onReject={(id, reason) => console.log("Rejected:", id, reason)}
          onRequestChanges={(id, note) =>
            console.log("Changes requested:", id, note)
          }
          onDocumentStatusChange={(
            institutionId,
            documentId,
            docStatus,
            note,
          ) =>
            console.log({ institutionId, documentId, status: docStatus, note })
          }
          canReview={true}
          canApprove={true}
        />

        <InstitutionDeleteModal
          institution={deleteInstitution}
          isOpen={isDeleteOpen}
          onClose={closeDeleteModal}
          handleDelete={handleDelete}
        />
      </main>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="institution-modal-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2
                  id="institution-modal-title"
                  className="text-lg font-bold text-slate-800"
                >
                  Add Institution
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the institution details below.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              {TEXT_FIELDS.slice(0, 2).map((f) => (
                <div key={f.key}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {f.label}
                  </label>
                  <input
                    required
                    type={f.type}
                    value={form[f.key]}
                    onChange={(e) => updateField(f.key, e.target.value)}
                    placeholder={f.placeholder}
                    className={INPUT_CLASS}
                  />
                </div>
              ))}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Institution Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    updateField("type", e.target.value as InstitutionType)
                  }
                  className={`${INPUT_CLASS} bg-white`}
                >
                  {INSTITUTION_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {TEXT_FIELDS.slice(2).map((f) => (
                  <div key={f.key}>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      {f.label}
                    </label>
                    <input
                      required
                      type={f.type}
                      value={form[f.key]}
                      onChange={(e) => updateField(f.key, e.target.value)}
                      placeholder={f.placeholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#073B3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B514E]"
                >
                  Create Institution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
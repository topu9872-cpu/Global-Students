"use client";

import { useMemo, useState } from "react";
import { X, Building2 } from "lucide-react";

import type {
  Institution,
  InstitutionFormData,
  InstitutionStatus,
  InstitutionType,
} from "./types/institution";
import { InstitutionStats } from "./institution.stats";
import { InstitutionToolbar } from "./institution.toolbar";
import { InstitutionsTable } from "./institutions.table";

const initialInstitutions: Institution[] = [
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

const emptyForm: InstitutionFormData = {
  name: "",
  email: "",
  type: "University",
  country: "",
  city: "",
};

export default function InstitutionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [institutions, setInstitutions] =
    useState<Institution[]>(initialInstitutions);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<InstitutionFormData>(emptyForm);
  const [error, setError] = useState("");

  const pageSize = 5;

  const filteredInstitutions = useMemo(() => {
    const query = search.toLowerCase().trim();

    return institutions.filter((institution) => {
      const matchesSearch =
        institution.name.toLowerCase().includes(query) ||
        institution.email.toLowerCase().includes(query) ||
        institution.city.toLowerCase().includes(query) ||
        institution.country.toLowerCase().includes(query);

      const matchesType = type === "All" || institution.type === type;
      const matchesStatus =
        status === "All" || institution.status === status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [institutions, search, type, status]);

  const openAddModal = () => {
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailExists = institutions.some(
      (institution) =>
        institution.email.toLowerCase() === form.email.toLowerCase(),
    );

    if (emailExists) {
      setError("An institution with this email already exists.");
      return;
    }

    const newInstitution: Institution = {
      id: `INS-${Date.now()}`,
      ...form,
      students: 0,
      status: "Pending",
      joinedAt: new Date().toISOString().split("T")[0],
    };

    setInstitutions((current) => [newInstitution, ...current]);
    setPage(1);
    closeModal();
  };

  const handleStatusChange = (
    id: string,
    newStatus: InstitutionStatus,
  ) => {
    setInstitutions((current) =>
      current.map((institution) =>
        institution.id === id
          ? { ...institution, status: newStatus }
          : institution,
      ),
    );
  };

  const handleDelete = (id: string) => {
    const institution = institutions.find((item) => item.id === id);

    if (!institution) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${institution.name}?`,
    );

    if (!confirmed) return;

    setInstitutions((current) =>
      current.filter((institution) => institution.id !== id),
    );
  };

  const handleExport = () => {
    const headers = [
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

    const rows = filteredInstitutions.map((institution) => [
      institution.id,
      institution.name,
      institution.email,
      institution.type,
      institution.country,
      institution.city,
      institution.students,
      institution.status,
      institution.joinedAt,
    ]);

    const escapeCsv = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\n");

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

  const updateForm = <K extends keyof InstitutionFormData>(
    key: K,
    value: InstitutionFormData[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
    
      <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:ml-64 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Building2 size={22} className="text-[#073B3A]" />
              <h1 className="text-2xl font-bold text-slate-800">
                Institutions
              </h1>
            </div>

            <p className="mt-1 text-sm text-slate-500">
              Manage schools, colleges, universities and training centers.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <InstitutionStats institutions={institutions} />

        {/* Toolbar */}
        <InstitutionToolbar
          search={search}
          setSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          type={type}
          setType={(value) => {
            setType(value);
            setPage(1);
          }}
          status={status}
          setStatus={(value) => {
            setStatus(value);
            setPage(1);
          }}
          onAdd={openAddModal}
          onExport={handleExport}
          onReset={handleReset}
        />

        {/* Institutions Table (no edit prop) */}
        <InstitutionsTable
          institutions={filteredInstitutions}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </main>

      {/* Add Institution Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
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
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Institution Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(event) => updateForm("name", event.target.value)}
                  placeholder="Enter institution name"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => updateForm("email", event.target.value)}
                  placeholder="institution@example.com"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Institution Type
                </label>
                <select
                  value={form.type}
                  onChange={(event) =>
                    updateForm("type", event.target.value as InstitutionType)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
                >
                  <option value="School">School</option>
                  <option value="College">College</option>
                  <option value="University">University</option>
                  <option value="Training Center">Training Center</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Country
                  </label>
                  <input
                    required
                    value={form.country}
                    onChange={(event) =>
                      updateForm("country", event.target.value)
                    }
                    placeholder="Country"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    City
                  </label>
                  <input
                    required
                    value={form.city}
                    onChange={(event) => updateForm("city", event.target.value)}
                    placeholder="City"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
                  />
                </div>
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
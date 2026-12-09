"use client";

import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, X } from "lucide-react";

import type {
  Opportunity,
  OpportunityStatus,
  OpportunityType,
} from "./types/opportunities";
import OpportunityToolbar from "./opportunity.toolbar";
import OpportunitiesTable from "./opportunities.table";
import OpportunityStats from "./opportunity.stats";

const initialOpportunities: Opportunity[] = [
  {
    id: "OP-001",
    title: "Global Excellence Scholarship",
    organization: "University of Toronto",
    type: "Scholarship",
    country: "Canada",
    deadline: "2027-02-15",
    applicants: 1240,
    status: "Published",
    createdAt: "2026-11-20",
  },
  {
    id: "OP-002",
    title: "Frontend Developer Internship",
    organization: "Tech Solutions Ltd.",
    type: "Internship",
    country: "Bangladesh",
    deadline: "2027-01-20",
    applicants: 320,
    status: "Published",
    createdAt: "2026-11-22",
  },
  {
    id: "OP-003",
    title: "International Research Grant",
    organization: "Global Research Foundation",
    type: "Scholarship",
    country: "United Kingdom",
    deadline: "2027-03-10",
    applicants: 860,
    status: "Pending",
    createdAt: "2026-11-25",
  },
  {
    id: "OP-004",
    title: "Junior Software Engineer",
    organization: "Digital Innovation",
    type: "Job",
    country: "Bangladesh",
    deadline: "2027-01-30",
    applicants: 185,
    status: "Draft",
    createdAt: "2026-11-27",
  },
  {
    id: "OP-005",
    title: "Student Innovation Challenge",
    organization: "Future Leaders Network",
    type: "Competition",
    country: "United States",
    deadline: "2027-02-28",
    applicants: 540,
    status: "Published",
    createdAt: "2026-11-29",
  },
  {
    id: "OP-006",
    title: "International Student Conference",
    organization: "Education Connect",
    type: "Event",
    country: "Malaysia",
    deadline: "2026-12-01",
    applicants: 210,
    status: "Expired",
    createdAt: "2026-11-30",
  },
];

const emptyForm = {
  title: "",
  organization: "",
  type: "Scholarship" as OpportunityType,
  country: "",
  deadline: "",
};

const PAGE_SIZE = 5;

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] =
    useState<Opportunity[]>(initialOpportunities);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] =
    useState<OpportunityType | "All">("All");
  const [statusFilter, setStatusFilter] =
    useState<OpportunityStatus | "All">("All");

  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpportunity, setEditingOpportunity] =
    useState<Opportunity | null>(null);

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredOpportunities = useMemo(() => {
    const query = search.toLowerCase().trim();

    return opportunities.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.organization.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query);

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [opportunities, search, typeFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOpportunities.length / PAGE_SIZE)
  );

  useEffect(() => {
    setPage(1);
  }, [search, typeFilter, statusFilter]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginatedOpportunities = filteredOpportunities.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const stats = {
    total: opportunities.length,
    published: opportunities.filter((item) => item.status === "Published")
      .length,
    pending: opportunities.filter((item) => item.status === "Pending").length,
    applicants: opportunities.reduce(
      (total, item) => total + item.applicants,
      0
    ),
  };

  const openAddModal = () => {
    setEditingOpportunity(null);
    setForm(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (opportunity: Opportunity) => {
    setEditingOpportunity(opportunity);
    setForm({
      title: opportunity.title,
      organization: opportunity.organization,
      type: opportunity.type,
      country: opportunity.country,
      deadline: opportunity.deadline,
    });
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingOpportunity(null);
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const title = form.title.trim();
    const organization = form.organization.trim();
    const country = form.country.trim();

    if (!title || !organization || !country || !form.deadline) {
      setError("Please fill in all fields.");
      return;
    }

    if (editingOpportunity) {
      setOpportunities((current) =>
        current.map((item) =>
          item.id === editingOpportunity.id
            ? {
                ...item,
                ...form,
                title,
                organization,
                country,
              }
            : item
        )
      );
    } else {
      const newOpportunity: Opportunity = {
        id: `OP-${Date.now()}`,
        title,
        organization,
        country,
        type: form.type,
        deadline: form.deadline,
        applicants: 0,
        status: "Draft",
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setOpportunities((current) => [newOpportunity, ...current]);
      setPage(1);
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (!confirmed) return;

    setOpportunities((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const handleStatusChange = (
    id: string,
    status: OpportunityStatus
  ) => {
    setOpportunities((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const handleExport = () => {
    const headers = [
      "ID",
      "Title",
      "Organization",
      "Type",
      "Country",
      "Deadline",
      "Applicants",
      "Status",
      "Created At",
    ];

    const escapeCsv = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const rows = filteredOpportunities.map((item) =>
      [
        item.id,
        item.title,
        item.organization,
        item.type,
        item.country,
        item.deadline,
        item.applicants,
        item.status,
        item.createdAt,
      ]
        .map(escapeCsv)
        .join(",")
    );

    const csv = [headers.map(escapeCsv).join(","), ...rows].join("\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "opportunities.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:ml-64 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 text-xs text-slate-400">
              Administration / Opportunities
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-[#E8F2EF] p-2 text-[#087B72]">
                <BriefcaseBusiness size={20} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
                Opportunities
              </h1>
            </div>

            <p className="mt-1 text-sm text-slate-500">
              Manage scholarships, internships, jobs, competitions, and events.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <OpportunityStats {...stats} />

        {/* Toolbar */}
        <OpportunityToolbar
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onAdd={openAddModal}
          onExport={handleExport}
        />

        {/* Table */}
        <OpportunitiesTable
          opportunities={paginatedOpportunities}
          onEdit={openEditModal}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />

        {/* Pagination */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Showing{" "}
            {filteredOpportunities.length === 0
              ? 0
              : (page - 1) * PAGE_SIZE + 1}
            {" - "}
            {Math.min(page * PAGE_SIZE, filteredOpportunities.length)} of{" "}
            {filteredOpportunities.length} opportunities
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-2 text-sm text-slate-600">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </main>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="opportunity-modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2
                  id="opportunity-modal-title"
                  className="text-lg font-bold text-[#073B3A]"
                >
                  {editingOpportunity
                    ? "Edit Opportunity"
                    : "Add Opportunity"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {editingOpportunity
                    ? "Update the selected opportunity details."
                    : "Enter the opportunity details below."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Opportunity Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="Enter opportunity title"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Organization
                </label>
                <input
                  value={form.organization}
                  onChange={(e) =>
                    setForm({ ...form, organization: e.target.value })
                  }
                  placeholder="Enter organization name"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Opportunity Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      type: e.target.value as OpportunityType,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                >
                  <option value="Scholarship">Scholarship</option>
                  <option value="Internship">Internship</option>
                  <option value="Job">Job</option>
                  <option value="Competition">Competition</option>
                  <option value="Event">Event</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Country
                </label>
                <input
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                  placeholder="Enter country"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Application Deadline
                </label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) =>
                    setForm({ ...form, deadline: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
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
                  {editingOpportunity ? "Save Changes" : "Create Opportunity"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
"use client";

import { useEffect, useMemo, useState } from "react";
import { CreditCard, X } from "lucide-react";
import {
  BillingCycle,
  SubscriptionPlan,
  SubscriptionStatus,
} from "./types/Subscriptions";
import SubscriptionStats from "./subscription.stats";
import SubscriptionToolbar from "./subscription.toolbar";
import SubscriptionsTable from "./subscriptions.table";

const initialPlans: SubscriptionPlan[] = [
  {
    id: "SUB-001",
    name: "Free",
    description: "Essential features for every student.",
    price: 0,
    currency: "BDT",
    billingCycle: "Lifetime",
    subscribers: 8500,
    status: "Active",
    createdAt: "2026-11-01",
  },
  {
    id: "SUB-002",
    name: "Student Plus Monthly",
    description: "Advanced learning tools and productivity features.",
    price: 199,
    currency: "BDT",
    billingCycle: "Monthly",
    subscribers: 1250,
    status: "Active",
    createdAt: "2026-11-05",
  },
  {
    id: "SUB-003",
    name: "Student Plus Yearly",
    description: "Annual access with discounted pricing.",
    price: 1499,
    currency: "BDT",
    billingCycle: "Yearly",
    subscribers: 720,
    status: "Active",
    createdAt: "2026-11-08",
  },
  {
    id: "SUB-004",
    name: "Institution",
    description: "Centralized student management for institutions.",
    price: 4999,
    currency: "BDT",
    billingCycle: "Yearly",
    subscribers: 45,
    status: "Inactive",
    createdAt: "2026-11-12",
  },
];

const emptyForm = {
  name: "",
  description: "",
  price: "0",
  currency: "BDT",
  billingCycle: "Monthly" as BillingCycle,
};

const PAGE_SIZE = 5;

export default function SubscriptionsPage() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>(initialPlans);
  const [search, setSearch] = useState("");
  const [cycleFilter, setCycleFilter] =
    useState<BillingCycle | "All">("All");
  const [statusFilter, setStatusFilter] =
    useState<SubscriptionStatus | "All">("All");

  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] =
    useState<SubscriptionPlan | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredPlans = useMemo(() => {
    const query = search.toLowerCase().trim();

    return plans.filter((plan) => {
      const matchesSearch =
        plan.name.toLowerCase().includes(query) ||
        plan.description.toLowerCase().includes(query);

      const matchesCycle =
        cycleFilter === "All" || plan.billingCycle === cycleFilter;

      const matchesStatus =
        statusFilter === "All" || plan.status === statusFilter;

      return matchesSearch && matchesCycle && matchesStatus;
    });
  }, [plans, search, cycleFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPlans.length / PAGE_SIZE)
  );

  useEffect(() => {
    setPage(1);
  }, [search, cycleFilter, statusFilter]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginatedPlans = filteredPlans.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const stats = {
    totalPlans: plans.length,
    activePlans: plans.filter((plan) => plan.status === "Active").length,
    subscribers: plans.reduce(
      (total, plan) => total + plan.subscribers,
      0
    ),
    monthlyRevenue: plans
      .filter((plan) => plan.status === "Active")
      .reduce((total, plan) => {
        if (plan.billingCycle === "Monthly") {
          return total + plan.price * plan.subscribers;
        }

        if (plan.billingCycle === "Yearly") {
          return total + (plan.price / 12) * plan.subscribers;
        }

        return total;
      }, 0),
  };

  const openAddModal = () => {
    setEditingPlan(null);
    setForm(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (plan: SubscriptionPlan) => {
    setEditingPlan(plan);
    setForm({
      name: plan.name,
      description: plan.description,
      price: String(plan.price),
      currency: plan.currency,
      billingCycle: plan.billingCycle,
    });
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPlan(null);
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const name = form.name.trim();
    const description = form.description.trim();
    const currency = form.currency.trim().toUpperCase();
    const price = Number(form.price);

    if (!name || !description || !currency) {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setError("Enter a valid price.");
      return;
    }

    const planData = {
      name,
      description,
      price,
      currency,
      billingCycle: form.billingCycle,
    };

    if (editingPlan) {
      setPlans((current) =>
        current.map((plan) =>
          plan.id === editingPlan.id ? { ...plan, ...planData } : plan
        )
      );
    } else {
      const newPlan: SubscriptionPlan = {
        id: `SUB-${Date.now()}`,
        ...planData,
        subscribers: 0,
        status: "Inactive",
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setPlans((current) => [newPlan, ...current]);
      setPage(1);
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this subscription plan?"
    );

    if (!confirmed) return;

    setPlans((current) => current.filter((plan) => plan.id !== id));
  };

  const handleStatusChange = (
    id: string,
    status: SubscriptionStatus
  ) => {
    setPlans((current) =>
      current.map((plan) =>
        plan.id === id ? { ...plan, status } : plan
      )
    );
  };

  const handleExport = () => {
    const headers = [
      "ID",
      "Plan",
      "Description",
      "Price",
      "Currency",
      "Billing Cycle",
      "Subscribers",
      "Status",
      "Created At",
    ];

    const escapeCsv = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const rows = filteredPlans.map((plan) =>
      [
        plan.id,
        plan.name,
        plan.description,
        plan.price,
        plan.currency,
        plan.billingCycle,
        plan.subscribers,
        plan.status,
        plan.createdAt,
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
    link.download = "subscription-plans.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:ml-64 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 text-xs text-slate-400">
              Administration / Subscriptions
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-[#E8F2EF] p-2 text-[#087B72]">
                <CreditCard size={20} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
                Subscriptions
              </h1>
            </div>

            <p className="mt-1 text-sm text-slate-500">
              Manage subscription plans, pricing, and plan availability.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <SubscriptionStats {...stats} />

        {/* Toolbar */}
        <SubscriptionToolbar
          search={search}
          setSearch={setSearch}
          cycleFilter={cycleFilter}
          setCycleFilter={setCycleFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onAdd={openAddModal}
          onExport={handleExport}
        />

        {/* Plans Table */}
        <SubscriptionsTable
          plans={paginatedPlans}
          onEdit={openEditModal}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />

        {/* Pagination */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Showing{" "}
            {filteredPlans.length === 0
              ? 0
              : (page - 1) * PAGE_SIZE + 1}
            {" - "}
            {Math.min(page * PAGE_SIZE, filteredPlans.length)} of{" "}
            {filteredPlans.length} plans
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
            aria-labelledby="subscription-modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2
                  id="subscription-modal-title"
                  className="text-lg font-bold text-[#073B3A]"
                >
                  {editingPlan ? "Edit Plan" : "Add Subscription Plan"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Configure the plan details and pricing.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Plan Name
                </label>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Student Plus"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  placeholder="Describe the plan..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Price
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Currency
                  </label>
                  <input
                    value={form.currency}
                    onChange={(e) =>
                      setForm({ ...form, currency: e.target.value })
                    }
                    placeholder="BDT"
                    maxLength={3}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm uppercase outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Billing Cycle
                </label>
                <select
                  value={form.billingCycle}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      billingCycle: e.target.value as BillingCycle,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Yearly">Yearly</option>
                  <option value="Lifetime">Lifetime</option>
                </select>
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
                  {editingPlan ? "Save Changes" : "Create Plan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
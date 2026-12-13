"use client";

import { useState, type FormEvent } from "react";
import {
  Users,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Plus,
  Globe,
  Sparkles,
  Edit,
  X,
  Trash2,
} from "lucide-react";

import type {
  SubscriptionPlan,
  SubscriptionStatus,
  UserSubscription,
} from "./types/Subscriptions";
import SubscriptionsOverviewTab from "./subscriptions.OverviewTab";
import SubscriptionsTableTab from "./subscriptions.TableTab";
import SubscriptionFormModal from "./subscriptions.FormModal";

type Tab = "Overview" | "Subscriptions" | "Plans";

const statusStyles: Record<SubscriptionStatus, string> = {
  Active:
    "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
  Trial: "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20",
  "Past Due": "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20",
  Cancelled: "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20",
  Expired: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
  Suspended:
    "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/20",
};

const initialPlans: SubscriptionPlan[] = [
  {
    id: "PLAN-001",
    name: "Free",
    description: "Essential learning features.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    currency: "USD",
    features: [
      "Basic learning tools",
      "Community access",
      "Limited study planner",
    ],
    isActive: true,
    isPopular: false,
  },
  {
    id: "PLAN-002",
    name: "Student Plus",
    description: "More tools for serious learners.",
    monthlyPrice: 4.99,
    yearlyPrice: 39.99,
    currency: "USD",
    features: [
      "Advanced study planner",
      "Unlimited bookmarks",
      "Learning analytics",
      "Premium opportunities",
    ],
    isActive: true,
    isPopular: true,
  },
  {
    id: "PLAN-003",
    name: "Teacher Pro",
    description: "Tools for professional educators.",
    monthlyPrice: 9.99,
    yearlyPrice: 89.99,
    currency: "USD",
    features: [
      "Class management",
      "Student analytics",
      "Advanced teaching tools",
      "Priority support",
    ],
    isActive: true,
    isPopular: false,
  },
  {
    id: "PLAN-004",
    name: "Institution",
    description: "Management tools for institutions.",
    monthlyPrice: 29.99,
    yearlyPrice: 279.99,
    currency: "USD",
    features: [
      "Institution dashboard",
      "Teacher management",
      "Student management",
      "Advanced analytics",
    ],
    isActive: true,
    isPopular: false,
  },
];

const initialSubscriptions: UserSubscription[] = [
  {
    id: "SUB-001",
    userName: "Mehedi Hasan",
    userEmail: "mehedi@example.com",
    userRole: "Student",
    planName: "Student Plus",
    amount: 4.99,
    currency: "USD",
    interval: "Monthly",
    status: "Active",
    startDate: "2026-11-10",
    nextBillingDate: "2026-12-10",
    country: "Bangladesh",
  },
  {
    id: "SUB-002",
    userName: "John Smith",
    userEmail: "john@example.com",
    userRole: "Teacher",
    planName: "Teacher Pro",
    amount: 9.99,
    currency: "USD",
    interval: "Monthly",
    status: "Active",
    startDate: "2026-11-15",
    nextBillingDate: "2026-12-15",
    country: "United States",
  },
  {
    id: "SUB-003",
    userName: "Global Academy",
    userEmail: "admin@academy.com",
    userRole: "Institution",
    planName: "Institution",
    amount: 279.99,
    currency: "USD",
    interval: "Yearly",
    status: "Active",
    startDate: "2026-10-01",
    nextBillingDate: "2027-10-01",
    country: "United Kingdom",
  },
  {
    id: "SUB-004",
    userName: "Sarah Ahmed",
    userEmail: "sarah@example.com",
    userRole: "Student",
    planName: "Student Plus",
    amount: 4.99,
    currency: "USD",
    interval: "Monthly",
    status: "Past Due",
    startDate: "2026-10-10",
    nextBillingDate: "2026-12-10",
    country: "Bangladesh",
  },
  {
    id: "SUB-005",
    userName: "Alex Johnson",
    userEmail: "alex@example.com",
    userRole: "Self-Learner",
    planName: "Student Plus",
    amount: 39.99,
    currency: "USD",
    interval: "Yearly",
    status: "Cancelled",
    startDate: "2026-01-10",
    nextBillingDate: "2027-01-10",
    country: "Canada",
  },
  {
    id: "SUB-006",
    userName: "Learning Center",
    userEmail: "info@learning.com",
    userRole: "Institution",
    planName: "Institution",
    amount: 29.99,
    currency: "USD",
    interval: "Monthly",
    status: "Trial",
    startDate: "2026-12-01",
    nextBillingDate: "2026-12-15",
    country: "India",
  },
];

export default function SubscriptionsMain() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [subscriptions, setSubscriptions] =
    useState<UserSubscription[]>(initialSubscriptions);
  const [plans, setPlans] = useState<SubscriptionPlan[]>(initialPlans);
  const [editingPlan, setEditingPlan] = useState<SubscriptionPlan | null>(null);
  const [newFeature, setNewFeature] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const activeCount = subscriptions.filter((s) => s.status === "Active").length;

  const pastDueCount = subscriptions.filter(
    (s) => s.status === "Past Due",
  ).length;

  const monthlyRevenue = subscriptions
    .filter((s) => s.status === "Active")
    .reduce((total, s) => {
      if (s.currency !== "USD") return total;
      if (s.interval === "Yearly") return total + s.amount / 12;
      if (s.interval === "Lifetime") return total;
      return total + s.amount;
    }, 0);

  const updateStatus = (id: string, status: SubscriptionStatus) => {
    setSubscriptions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, status } : sub)),
    );
  };

  const handleEditSubscription = (updated: UserSubscription) => {
    setSubscriptions((prev) =>
      prev.map((sub) => (sub.id === updated.id ? updated : sub)),
    );
  };

  const togglePlan = (id: string) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id ? { ...plan, isActive: !plan.isActive } : plan,
      ),
    );
  };

  const openPlanModal = (plan: SubscriptionPlan) => {
    setEditingPlan({ ...plan, features: [...plan.features] });
    setNewFeature("");
  };

  const addFeatureRow = () => {
    if (!editingPlan) return;
    const trimmed = newFeature.trim();
    if (!trimmed) return;
    setEditingPlan({
      ...editingPlan,
      features: [...editingPlan.features, trimmed],
    });
    setNewFeature("");
  };

  const updateFeatureRow = (index: number, value: string) => {
    if (!editingPlan) return;
    const updated = editingPlan.features.map((item, idx) =>
      idx === index ? value : item,
    );
    setEditingPlan({ ...editingPlan, features: updated });
  };

  const removeFeatureRow = (index: number) => {
    if (!editingPlan) return;
    setEditingPlan({
      ...editingPlan,
      features: editingPlan.features.filter((_, idx) => idx !== index),
    });
  };

  const submitPlanEdit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPlan) return;

    const cleanedFeatures = editingPlan.features
      .map((f) => f.trim())
      .filter(Boolean);

    const monthly = Number.isFinite(editingPlan.monthlyPrice)
      ? Math.max(0, editingPlan.monthlyPrice)
      : 0;
    const yearly = Number.isFinite(editingPlan.yearlyPrice)
      ? Math.max(0, editingPlan.yearlyPrice)
      : 0;
    const rawOff = (editingPlan as SubscriptionPlan & { offPercent?: number })
      .offPercent;
    const off =
      typeof rawOff === "number" && Number.isFinite(rawOff)
        ? Math.min(100, Math.max(0, rawOff))
        : 0;

    setPlans((prev) =>
      prev.map((p) =>
        p.id === editingPlan.id
          ? ({
              ...editingPlan,
              name: editingPlan.name.trim() || p.name,
              description: editingPlan.description.trim(),
              monthlyPrice: monthly,
              yearlyPrice: yearly,
              offPercent: off,
              features: cleanedFeatures,
            } as SubscriptionPlan)
          : p,
      ),
    );

    setEditingPlan(null);
    setNewFeature("");
  };

  const stats = [
    {
      label: "Active Subscriptions",
      value: activeCount,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Monthly Revenue (USD)",
      value: `$${monthlyRevenue.toFixed(2)}`,
      icon: TrendingUp,
      iconStyle: "bg-indigo-100 text-indigo-600",
    },
    {
      label: "Total Subscribers",
      value: subscriptions.length,
      icon: Users,
      iconStyle: "bg-violet-100 text-violet-600",
    },
    {
      label: "Past Due",
      value: pastDueCount,
      icon: AlertCircle,
      iconStyle: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="space-y-6 text-slate-900">
      <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 p-5 text-white shadow-lg sm:p-6">
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <Sparkles size={13} />
              Billing & Tiers
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Subscriptions
            </h1>
            <p className="mt-1 text-sm text-indigo-100">
              Manage subscription plans, pricing, and active subscribers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 sm:w-auto"
          >
            <Plus size={18} />
            Create Subscription
          </button>
        </div>
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      </div>

      <SubscriptionFormModal
        open={modalOpen}
        plans={plans}
        initialData={null}
        onClose={() => setModalOpen(false)}
        onSubmit={(record, isEdit) => {
          setPlans((prev) =>
            isEdit
              ? prev.map((item) => (item.id === record.id ? record : item))
              : [record, ...prev],
          );
        }}
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, iconStyle }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {label}
              </span>
              <div className={`rounded-xl p-2 ${iconStyle}`}>
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
        {(["Overview", "Subscriptions", "Plans"] as Tab[]).map((item) => {
          const active = tab === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {tab === "Overview" && (
        <SubscriptionsOverviewTab
          subscriptions={subscriptions}
          plans={plans}
          statusStyles={statusStyles}
          onNavigatePlans={() => setTab("Plans")}
        />
      )}

      {tab === "Subscriptions" && (
        <SubscriptionsTableTab
          subscriptions={subscriptions}
          plans={plans}
          statusStyles={statusStyles}
          onUpdateStatus={updateStatus}
          onEditSubscription={handleEditSubscription}
        />
      )}

      {tab === "Plans" && (
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Subscription Plans
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Edit plan pricing, features, popularity, or availability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition sm:p-6 ${
                  plan.isPopular
                    ? "border-indigo-300 ring-1 ring-indigo-500/15"
                    : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-medium text-indigo-600">
                        {plan.id}
                      </span>
                      <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {plan.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {plan.isPopular && (
                        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 ring-1 ring-inset ring-indigo-600/20">
                          Popular
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => openPlanModal(plan)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Edit size={13} /> Edit
                      </button>
                    </div>
                  </div>

                  <div className="my-5 rounded-xl bg-slate-50 p-3.5">
                    <p className="text-2xl font-bold text-slate-900">
                      ${plan.monthlyPrice.toFixed(2)}
                      <span className="text-sm font-normal text-slate-500">
                        /month
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      ${plan.yearlyPrice.toFixed(2)}/year billed annually
                    </p>
                  </div>

                  <div className="space-y-2.5 border-t border-slate-100 pt-4">
                    {plan.features.map((feature, idx) => (
                      <p
                        key={idx}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-indigo-600"
                        />
                        {feature}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      plan.isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {plan.isActive ? "Active" : "Disabled"}
                  </span>

                  <button
                    type="button"
                    onClick={() => togglePlan(plan.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      plan.isActive
                        ? "border border-slate-200 text-slate-700 hover:bg-slate-50"
                        : "bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-sm hover:from-indigo-700 hover:to-violet-700"
                    }`}
                  >
                    {plan.isActive ? "Disable Plan" : "Enable Plan"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
                <Globe size={18} />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Regional Pricing
              </h3>
            </div>
            <p className="mt-2.5 text-sm text-slate-600">
              Configure country-specific subscription prices and purchasing
              power parity adjustments.
            </p>
            <p className="mt-2 text-xs font-medium text-amber-600">
              Regional pricing management is planned for a future release.
            </p>
          </div>
        </div>
      )}

      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitPlanEdit}
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-semibold">Edit Plan</h3>
                <p className="text-xs text-slate-500">{editingPlan.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPlan(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <label className="block space-y-1 text-xs font-semibold text-slate-700">
              <span>Plan Name</span>
              <input
                value={editingPlan.name}
                onChange={(e) =>
                  setEditingPlan({ ...editingPlan, name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
              />
            </label>

            <label className="block space-y-1 text-xs font-semibold text-slate-700">
              <span>Description</span>
              <input
                value={editingPlan.description}
                onChange={(e) =>
                  setEditingPlan({
                    ...editingPlan,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
              />
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Monthly ({editingPlan.currency})</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={editingPlan.monthlyPrice}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      monthlyPrice: parseFloat(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                />
              </label>

              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Yearly ({editingPlan.currency})</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={editingPlan.yearlyPrice}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      yearlyPrice: parseFloat(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                />
              </label>

              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Off (%)</span>
                <input
                  type="number"
                  step="1"
                  min="0"
                  max="100"
                  value={
                    (editingPlan as SubscriptionPlan & { offPercent?: number })
                      .offPercent ?? 0
                  }
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      offPercent: parseFloat(e.target.value),
                    } as SubscriptionPlan)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                />
              </label>
            </div>

            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-slate-700">
                Features (one by one)
              </span>

              <div className="flex gap-2">
                <input
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addFeatureRow();
                    }
                  }}
                  placeholder="Add a feature..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={addFeatureRow}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                >
                  <Plus size={15} /> Add
                </button>
              </div>

              <div className="space-y-2">
                {editingPlan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      value={feat}
                      onChange={(e) => updateFeatureRow(idx, e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeFeatureRow(idx)}
                      aria-label="Remove feature"
                      className="rounded-xl border border-slate-200 p-2 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-slate-700">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingPlan.isPopular}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      isPopular: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                Mark as Popular
              </label>

              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingPlan.isActive}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      isActive: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                Plan Active
              </label>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEditingPlan(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-violet-700"
              >
                Save Plan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

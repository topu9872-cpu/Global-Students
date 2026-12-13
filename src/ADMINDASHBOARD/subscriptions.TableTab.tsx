"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  Play,
  Pause,
  XCircle,
  Edit,
  X,
} from "lucide-react";
import type {
  BillingInterval,
  SubscriptionPlan,
  SubscriptionStatus,
  UserSubscription,
} from "./types/Subscriptions";

interface SubscriptionsTableTabProps {
  subscriptions: UserSubscription[];
  plans: SubscriptionPlan[];
  statusStyles: Record<SubscriptionStatus, string>;
  onUpdateStatus: (id: string, status: SubscriptionStatus) => void;
  onEditSubscription: (updated: UserSubscription) => void;
}

const allStatuses: ("All" | SubscriptionStatus)[] = [
  "All",
  "Active",
  "Trial",
  "Past Due",
  "Cancelled",
  "Expired",
  "Suspended",
];

const editableStatuses: SubscriptionStatus[] = [
  "Active",
  "Trial",
  "Past Due",
  "Cancelled",
  "Expired",
  "Suspended",
];

const intervals: BillingInterval[] = ["Monthly", "Yearly", "Lifetime"];

export default function SubscriptionsTableTab({
  subscriptions,
  plans,
  statusStyles,
  onUpdateStatus,
  onEditSubscription,
}: SubscriptionsTableTabProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<string | null>(null);
  const [editingSub, setEditingSub] = useState<UserSubscription | null>(null);

  const filteredSubscriptions = useMemo(() => {
    const q = search.toLowerCase();
    return subscriptions.filter((sub) => {
      const matchesSearch =
        sub.userName.toLowerCase().includes(q) ||
        sub.userEmail.toLowerCase().includes(q) ||
        sub.id.toLowerCase().includes(q) ||
        sub.planName.toLowerCase().includes(q);
      const matchesFilter = filter === "All" || sub.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [subscriptions, search, filter]);

  const handleAction = (id: string, status: SubscriptionStatus) => {
    onUpdateStatus(id, status);
    setSelected(null);
  };

  const openEditModal = (sub: UserSubscription) => {
    setEditingSub({ ...sub });
    setSelected(null);
  };

  const handleSaveEdit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingSub) return;
    const safeAmount = Number.isFinite(editingSub.amount)
      ? Math.max(0, editingSub.amount)
      : 0;
    onEditSubscription({
      ...editingSub,
      amount: safeAmount,
    });
    setEditingSub(null);
  };

  const renderActionsMenu = (sub: UserSubscription) => (
    <div className="absolute right-0 z-20 mt-1.5 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
      <button
        type="button"
        onClick={() => openEditModal(sub)}
        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-indigo-700 transition hover:bg-indigo-50"
      >
        <Edit size={14} /> Edit Subscription
      </button>
      {sub.status !== "Active" && (
        <button
          type="button"
          onClick={() => handleAction(sub.id, "Active")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-emerald-700 transition hover:bg-emerald-50"
        >
          <Play size={14} /> Activate
        </button>
      )}
      {sub.status !== "Suspended" && (
        <button
          type="button"
          onClick={() => handleAction(sub.id, "Suspended")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-amber-700 transition hover:bg-amber-50"
        >
          <Pause size={14} /> Suspend
        </button>
      )}
      {sub.status !== "Cancelled" && (
        <button
          type="button"
          onClick={() => handleAction(sub.id, "Cancelled")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-rose-600 transition hover:bg-rose-50"
        >
          <XCircle size={14} /> Cancel
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, plan, or ID..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={17} className="shrink-0 text-indigo-600" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white sm:w-auto"
          >
            {allStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        {filteredSubscriptions.map((sub) => (
          <div
            key={sub.id}
            className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-medium text-indigo-600">
                  {sub.id}
                </span>
                <p className="text-sm font-semibold text-slate-900">
                  {sub.userName}
                </p>
                <p className="text-xs text-slate-500">{sub.userEmail}</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[sub.status]}`}
              >
                {sub.status}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
              <div>
                <span className="text-slate-400">Plan</span>
                <p className="font-medium text-slate-800">
                  {sub.planName} ({sub.interval})
                </p>
              </div>
              <div>
                <span className="text-slate-400">Amount</span>
                <p className="font-semibold text-slate-900">
                  {sub.currency} {sub.amount.toFixed(2)}
                </p>
              </div>
              <div>
                <span className="text-slate-400">Role</span>
                <p className="text-slate-700">{sub.userRole}</p>
              </div>
              <div>
                <span className="text-slate-400">Next Billing</span>
                <p className="text-slate-700">{sub.nextBillingDate}</p>
              </div>
            </div>

            <div className="mt-3 flex justify-end border-t border-slate-100 pt-2.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setSelected(selected === sub.id ? null : sub.id)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <MoreHorizontal size={15} /> Actions
                </button>
                {selected === sub.id && renderActionsMenu(sub)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full min-w-205 text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Subscriber</th>
              <th className="px-5 py-3.5">Plan</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Next Billing</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredSubscriptions.map((sub) => (
              <tr key={sub.id} className="transition hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">{sub.userName}</p>
                  <p className="text-xs text-slate-500">{sub.userEmail}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-indigo-600">
                    {sub.userRole} · {sub.id}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-800">{sub.planName}</p>
                  <p className="text-xs text-slate-500">{sub.interval}</p>
                </td>
                <td className="px-5 py-4 font-semibold text-slate-900">
                  {sub.currency} {sub.amount.toFixed(2)}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[sub.status]}`}
                  >
                    {sub.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-xs font-medium text-slate-600">
                  {sub.nextBillingDate}
                </td>
                <td className="relative px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      setSelected(selected === sub.id ? null : sub.id)
                    }
                    className="inline-flex rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
                    aria-label="Subscription actions"
                  >
                    <MoreHorizontal size={17} />
                  </button>
                  {selected === sub.id && renderActionsMenu(sub)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredSubscriptions.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
          No subscriptions match your current search or filter.
        </div>
      )}

      {editingSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-semibold">Edit Subscription</h3>
                <p className="text-xs text-slate-500">
                  {editingSub.userName} ({editingSub.id})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSub(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Plan</span>
                <select
                  value={editingSub.planName}
                  onChange={(e) =>
                    setEditingSub({ ...editingSub, planName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                >
                  {plans.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Billing Interval</span>
                <select
                  value={editingSub.interval}
                  onChange={(e) =>
                    setEditingSub({
                      ...editingSub,
                      interval: e.target.value as BillingInterval,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                >
                  {intervals.map((iv) => (
                    <option key={iv} value={iv}>
                      {iv}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Amount ({editingSub.currency})</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={editingSub.amount}
                  onChange={(e) =>
                    setEditingSub({
                      ...editingSub,
                      amount: parseFloat(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                />
              </label>

              <label className="block space-y-1 text-xs font-semibold text-slate-700">
                <span>Status</span>
                <select
                  value={editingSub.status}
                  onChange={(e) =>
                    setEditingSub({
                      ...editingSub,
                      status: e.target.value as SubscriptionStatus,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
                >
                  {editableStatuses.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1 text-xs font-semibold text-slate-700">
              <span>Next Billing Date</span>
              <input
                type="date"
                value={editingSub.nextBillingDate}
                onChange={(e) =>
                  setEditingSub({
                    ...editingSub,
                    nextBillingDate: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
              />
            </label>

            <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEditingSub(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-violet-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
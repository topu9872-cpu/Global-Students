"use client";

import { Wallet, CreditCard, ArrowRight } from "lucide-react";
import { SubscriptionPlan, SubscriptionStatus, UserSubscription } from "./types/Subscriptions";


interface SubscriptionsOverviewTabProps {
  subscriptions: UserSubscription[];
  plans: SubscriptionPlan[];
  statusStyles: Record<SubscriptionStatus, string>;
  onNavigatePlans: () => void;
}

const breakdownStatuses: { status: SubscriptionStatus; barColor: string }[] = [
  { status: "Active", barColor: "bg-emerald-500" },
  { status: "Trial", barColor: "bg-indigo-500" },
  { status: "Past Due", barColor: "bg-amber-500" },
  { status: "Cancelled", barColor: "bg-slate-400" },
  { status: "Suspended", barColor: "bg-orange-500" },
];

export default function SubscriptionsOverviewTab({
  subscriptions,
  plans,
  statusStyles,
  onNavigatePlans,
}: SubscriptionsOverviewTabProps) {
  const total = Math.max(subscriptions.length, 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
              <Wallet size={18} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Subscription Summary
              </h2>
              <p className="text-xs text-slate-500">
                Distribution across subscriber states
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {breakdownStatuses.map(({ status, barColor }) => {
              const count = subscriptions.filter(
                (s) => s.status === status
              ).length;
              const pct = Math.round((count / total) * 100);

              return (
                <div key={status} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-600">{status}</span>
                    <span className="font-semibold text-slate-900">
                      {count}{" "}
                      <span className="text-xs font-normal text-slate-400">
                        ({pct}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-violet-100 p-2 text-violet-600">
                <CreditCard size={18} />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Available Plans
                </h2>
                <p className="text-xs text-slate-500">
                  Current tier pricing and availability
                </p>
              </div>
            </div>

            <div className="mt-5 divide-y divide-slate-100">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {plan.name}
                      </p>
                      {plan.isPopular && (
                        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 ring-1 ring-inset ring-indigo-600/20">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">
                      ${plan.monthlyPrice.toFixed(2)}/month · $
                      {plan.yearlyPrice.toFixed(2)}/year
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                      plan.isActive
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                        : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20"
                    }`}
                  >
                    {plan.isActive ? "Available" : "Disabled"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onNavigatePlans}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
          >
            View all plans
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Recent Subscriptions
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Latest billing and enrollment activity across regions.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {subscriptions.slice(0, 4).map((sub) => (
            <div
              key={sub.id}
              className="flex flex-col justify-between gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-indigo-600">
                    {sub.id}
                  </span>
                  <p className="text-sm font-semibold text-slate-900">
                    {sub.userName}
                  </p>
                  <span className="text-xs text-slate-400">·</span>
                  <span className="text-xs font-medium text-slate-600">
                    {sub.planName}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {sub.userEmail} · {sub.country}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-sm font-semibold text-slate-800">
                  {sub.currency} {sub.amount.toFixed(2)}
                </span>
                <span
                  className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[sub.status]}`}
                >
                  {sub.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
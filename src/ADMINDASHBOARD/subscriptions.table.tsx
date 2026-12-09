
import { Edit2, Trash2 } from "lucide-react";
import { SubscriptionPlan } from "./types/Subscriptions";

interface SubscriptionsTableProps {
  plans: SubscriptionPlan[];
  onEdit: (plan: SubscriptionPlan) => void;
  onDelete: (id: string) => void;
  onStatusChange: (
    id: string,
    status: SubscriptionPlan["status"]
  ) => void;
}

const statusStyles: Record<SubscriptionPlan["status"], string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Inactive: "bg-yellow-50 text-yellow-700",
  Archived: "bg-slate-100 text-slate-600",
};

export default function SubscriptionsTable({
  plans,
  onEdit,
  onDelete,
  onStatusChange,
}: SubscriptionsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-213 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Plan</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Billing Cycle</th>
              <th className="px-5 py-4">Subscribers</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {plans.map((plan) => (
              <tr key={plan.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {plan.name}
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    {plan.description}
                  </p>
                </td>

                <td className="px-5 py-4 font-medium text-slate-800">
                  {plan.currency} {plan.price.toLocaleString()}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {plan.billingCycle}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {plan.subscribers.toLocaleString()}
                </td>

                <td className="px-5 py-4">
                  <select
                    value={plan.status}
                    onChange={(e) =>
                      onStatusChange(
                        plan.id,
                        e.target.value as SubscriptionPlan["status"]
                      )
                    }
                    className={`rounded-full border-0 px-3 py-1.5 text-xs font-medium outline-none ${statusStyles[plan.status]}`}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Archived">Archived</option>
                  </select>
                </td>

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(plan)}
                      title="Edit plan"
                      className="rounded-lg p-2 text-slate-500 hover:bg-[#E8F3F0] hover:text-[#073B3A]"
                    >
                      <Edit2 size={16} />
                    </button>

                    <button
                      onClick={() => onDelete(plan.id)}
                      title="Delete plan"
                      className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {plans.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-slate-500"
                >
                  No subscription plans found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

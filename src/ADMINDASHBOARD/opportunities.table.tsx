
import { Edit2, Trash2 } from "lucide-react";
import { Opportunity } from "./types/opportunities";

interface OpportunitiesTableProps {
  opportunities: Opportunity[];
  onEdit: (opportunity: Opportunity) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Opportunity["status"]) => void;
}

const statusStyles: Record<Opportunity["status"], string> = {
  Published: "bg-emerald-50 text-emerald-700",
  Pending: "bg-yellow-50 text-yellow-700",
  Draft: "bg-slate-100 text-slate-600",
  Expired: "bg-red-50 text-red-600",
};

export default function OpportunitiesTable({
  opportunities,
  onEdit,
  onDelete,
  onStatusChange,
}: OpportunitiesTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Opportunity</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Country</th>
              <th className="px-5 py-4">Deadline</th>
              <th className="px-5 py-4">Applicants</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {opportunities.map((opportunity) => (
              <tr key={opportunity.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {opportunity.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {opportunity.organization}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {opportunity.type}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {opportunity.country}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {opportunity.deadline}
                </td>

                <td className="px-5 py-4 font-medium text-slate-700">
                  {opportunity.applicants.toLocaleString()}
                </td>

                <td className="px-5 py-4">
                  <select
                    value={opportunity.status}
                    onChange={(e) =>
                      onStatusChange(
                        opportunity.id,
                        e.target.value as Opportunity["status"]
                      )
                    }
                    className={`rounded-full border-0 px-3 py-1.5 text-xs font-medium outline-none ${statusStyles[opportunity.status]}`}
                  >
                    <option value="Published">Published</option>
                    <option value="Pending">Pending</option>
                    <option value="Draft">Draft</option>
                    <option value="Expired">Expired</option>
                  </select>
                </td>

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(opportunity)}
                      title="Edit opportunity"
                      className="rounded-lg p-2 text-slate-500 hover:bg-[#E8F3F0] hover:text-[#073B3A]"
                    >
                      <Edit2 size={16} />
                    </button>

                    <button
                      onClick={() => onDelete(opportunity.id)}
                      title="Delete opportunity"
                      className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {opportunities.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-12 text-center text-slate-500"
                >
                  No opportunities found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

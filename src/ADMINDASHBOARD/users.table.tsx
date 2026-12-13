"use client";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import { User, UserRole, UserStatus } from "./types/Users";

const ROLE_OPTIONS: UserRole[] = [
  "Student",
  "Teacher",
  "Institution",
  "Self-Learning",
  "Moderator",
];

interface UsersTableProps {
  users: User[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onStatusChange: (id: string, status: UserStatus) => void;
  onRoleChange: (id: string, role: UserRole) => void;
  handleDeleteClick: (user: User) => void;
  onViewDetails: (user: User) => void;
}

const statusStyles: Record<UserStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Suspended: "bg-red-50 text-red-700",
};

export default function UsersTable({
  users,
  page,
  pageSize,
  onPageChange,
  onStatusChange,
  onRoleChange,
  handleDeleteClick,
  onViewDetails,
}: UsersTableProps) {
  const totalPages = Math.max(1, Math.ceil(users.length / pageSize));

  const currentUsers = users.slice((page - 1) * pageSize, page * pageSize);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-213 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-5 py-4 font-medium">User</th>
              <th className="px-5 py-4 font-medium">Role</th>
              <th className="px-5 py-4 font-medium">Country</th>
              <th className="px-5 py-4 font-medium">Joined Date</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {currentUsers.map((user) => (
              <tr key={user.id} className="transition hover:bg-slate-50">
                {/* User */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F2EF] font-semibold text-[#087B72]">
                      {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="font-semibold text-slate-700">
                        {user.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Role Dropdown */}
                <td className="px-5 py-4">
                  <select
                    aria-label={`Change role for ${user.name}`}
                    value={user.role}
                    onChange={(e) =>
                      onRoleChange(user.id as string, e.target.value as UserRole)
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 focus:border-[#087B72] focus:outline-none focus:ring-2 focus:ring-[#087B72]/15"
                  >
                    {!ROLE_OPTIONS.includes(user.role) && (
                      <option value={user.role}>{user.role}</option>
                    )}
                    {ROLE_OPTIONS.map((roleOption) => (
                      <option key={roleOption} value={roleOption}>
                        {roleOption}
                      </option>
                    ))}
                  </select>
                </td>

                {/* Country */}
                <td className="px-5 py-4 text-slate-500">{user.country}</td>

                {/* Joined Date */}
                <td className="px-5 py-4 text-slate-500">{user.joinedAt}</td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[user.status]}`}
                  >
                    {user.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    {/* Activate */}
                    {user.status !== "Active" && (
                      <button
                        type="button"
                        title="Activate user"
                        aria-label={`Activate ${user.name}`}
                        onClick={() =>
                          onStatusChange(user.id as string, "Active")
                        }
                        className="rounded-lg p-2 text-emerald-600 transition hover:bg-emerald-50"
                      >
                        <UserCheck size={16} />
                      </button>
                    )}

                    {/* Suspend */}
                    {user.status !== "Suspended" && (
                      <button
                        type="button"
                        title="Suspend user"
                        aria-label={`Suspend ${user.name}`}
                        onClick={() =>
                          onStatusChange(user.id as string, "Suspended")
                        }
                        className="rounded-lg p-2 text-amber-600 transition hover:bg-amber-50"
                      >
                        <ShieldCheck size={16} />
                      </button>
                    )}

                    {/* View Details */}
                    <button
                      type="button"
                      title="View user details"
                      aria-label={`View details of ${user.name}`}
                      onClick={() => onViewDetails(user)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#087B72]"
                    >
                      <Eye size={16} />
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      title="Delete user"
                      aria-label={`Delete ${user.name}`}
                      onClick={() => handleDeleteClick(user)}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Empty State */}
            {currentUsers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <UserX size={22} />
                  </div>

                  <p className="mt-3 font-medium text-slate-600">
                    No users found
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Try changing your search or filters.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
        <p className="text-xs text-slate-400">
          Showing {users.length === 0 ? 0 : (page - 1) * pageSize + 1} to{" "}
          {Math.min(page * pageSize, users.length)} of {users.length} users
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="min-w-16 text-center text-xs font-medium text-slate-600">
            {page} / {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
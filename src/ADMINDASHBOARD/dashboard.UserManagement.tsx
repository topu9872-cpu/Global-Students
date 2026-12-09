"use client";

import { useMemo, useState } from "react";
import {
  Search, ArrowUpRight, Check, ShieldCheck,
  Trash2, ChevronLeft, ChevronRight, X,
} from "lucide-react";

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Pending" | "Suspended";
  date: string;
};

interface UserManagementProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  onNotify: (msg: string) => void;
  onViewAll: () => void;
}

const STATUS_STYLES: Record<User["status"], string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Suspended: "bg-red-50 text-red-700",
};

export function UserManagement({
  users,
  setUsers,
  modalOpen,
  setModalOpen,
  onNotify,
  onViewAll,
}: UserManagementProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);

  // Modal form state
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState("Student");

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase();
    return users.filter((u) => {
      const matchesSearch = u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || u.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [users, search, statusFilter]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const currentUsers = filteredUsers.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleAddUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    const formattedDate = new Date().toLocaleDateString("en-US", {
      month: "short", day: "2-digit", year: "numeric",
    });

    setUsers((prev) => [
      { id: Date.now(), name: newName.trim(), email: newEmail.trim(), role: newRole, status: "Pending", date: formattedDate },
      ...prev,
    ]);

    setNewName("");
    setNewEmail("");
    setNewRole("Student");
    setModalOpen(false);
    setPage(1);
    onNotify("User added successfully!");
  };

  const updateStatus = (id: number, status: User["status"]) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
    onNotify(`User status updated to ${status}`);
  };

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    onNotify("User deleted from demo data");
  };

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-2">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#073B3A]">Recent Users</h3>
            <p className="mt-1 text-xs text-slate-400">Manage recently registered users</p>
          </div>
          <button onClick={onViewAll} className="text-sm font-semibold text-[#087B72] hover:underline">
            View all users <ArrowUpRight size={14} className="inline" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 p-4 sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-teal-600">
            <Search size={16} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search name or email..."
              className="w-full text-sm outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-162 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-700">{user.name}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{user.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-500">{user.role}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-500">{user.date}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button title="Approve user" onClick={() => updateStatus(user.id, "Active")} className="rounded p-1.5 text-emerald-700 hover:bg-emerald-50">
                        <Check size={16} />
                      </button>
                      <button title="Suspend user" onClick={() => updateStatus(user.id, "Suspended")} className="rounded p-1.5 text-amber-700 hover:bg-amber-50">
                        <ShieldCheck size={16} />
                      </button>
                      <button title="Delete user" onClick={() => deleteUser(user.id)} className="rounded p-1.5 text-red-500 hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-400">
                    No users match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-100 p-4">
          <p className="text-xs text-slate-400">
            Showing {filteredUsers.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filteredUsers.length)} of {filteredUsers.length}
          </p>
          <div className="flex items-center gap-2">
            <button disabled={safePage === 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-slate-200 p-2 disabled:opacity-30">
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs text-slate-500">{safePage} / {totalPages}</span>
            <button disabled={safePage >= totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-slate-200 p-2 disabled:opacity-30">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={handleAddUser} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#073B3A]">Add New User</h2>
                <p className="mt-1 text-xs text-slate-400">Add a user to demo data</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-2 hover:bg-slate-100">
                <X size={19} />
              </button>
            </div>

            <label className="mb-1.5 block text-sm font-medium">Full Name</label>
            <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Enter full name" className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600" />

            <label className="mb-1.5 block text-sm font-medium">Email Address</label>
            <input required type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="name@example.com" className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600" />

            <label className="mb-1.5 block text-sm font-medium">Role</label>
            <select value={newRole} onChange={(e) => setNewRole(e.target.value)} className="mb-6 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600">
              <option>Student</option>
              <option>Teacher</option>
              <option>Institution Admin</option>
            </select>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#073B3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#0B5350]">
                Add User
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
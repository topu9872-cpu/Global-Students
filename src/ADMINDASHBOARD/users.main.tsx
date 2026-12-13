"use client";

import { useMemo, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { User, UserFormData, UserRole, UserStatus } from "./types/Users";
import UserStats from "./user.stats";
import UserToolbar from "./users.toolbar";
import UsersTable from "./users.table";
import UserDetailsModal from "./user.detailsModal";
import DeleteUserModal from "./user.deleteModal";

const initialUsers: User[] = [
  {
    id: "1",
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Student",
    status: "Active",
    country: "Bangladesh",
    joinedAt: "Dec 09, 2026",
  },
  {
    id: "2",
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Student",
    status: "Active",
    country: "Bangladesh",
    joinedAt: "Dec 09, 2026",
  },
  {
    id: "3",
    name: "Tanvir Hasan",
    email: "tanvir@example.com",
    role: "Teacher",
    status: "Pending",
    country: "Bangladesh",
    joinedAt: "Dec 08, 2026",
  },
  {
    id: "4",
    name: "Sadia Islam",
    email: "sadia@example.com",
    role: "Student",
    status: "Active",
    country: "Bangladesh",
    joinedAt: "Dec 08, 2026",
  },
  {
    id: "5",
    name: "Mahmud Hasan",
    email: "mahmud@example.com",
    role: "Institution Admin",
    status: "Suspended",
    country: "Bangladesh",
    joinedAt: "Dec 07, 2026",
  },
  {
    id: "6",
    name: "Ayesha Rahman",
    email: "ayesha@example.com",
    role: "Mentor",
    status: "Active",
    country: "India",
    joinedAt: "Dec 07, 2026",
  },
  {
    id: "7",
    name: "Sakib Khan",
    email: "sakib@example.com",
    role: "Teacher",
    status: "Pending",
    country: "Bangladesh",
    joinedAt: "Dec 06, 2026",
  },
  {
    id: "8",
    name: "Mim Akter",
    email: "mim@example.com",
    role: "Student",
    status: "Active",
    country: "Nepal",
    joinedAt: "Dec 06, 2026",
  },
];

const emptyForm: UserFormData = {
  name: "",
  email: "",
  role: "Student",
  country: "",
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [status, setStatus] = useState("All");
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState<boolean>(false);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<UserFormData>(emptyForm);
  const [toast, setToast] = useState("");

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase().trim();
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      const matchesRole = role === "All" || user.role === role;
      const matchesStatus = status === "All" || user.status === status;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, role, status]);

  const openAddModal = () => {
    setForm(emptyForm);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const duplicateEmail = users.some(
      (user) => user.email.toLowerCase() === form.email.toLowerCase(),
    );

    if (duplicateEmail) {
      showToast("Email address already exists.");
      return;
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      ...form,
      status: "Pending",
      joinedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    setUsers((prev) => [newUser, ...prev]);
    setPage(1);
    setModalOpen(false);
    setForm(emptyForm);
    showToast("User added successfully!");
  };

  const handleStatusChange = (id: string, newStatus: UserStatus) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, status: newStatus } : user,
      ),
    );
    showToast(`User status changed to ${newStatus}.`);
  };

  const handleExport = () => {
    const headers = [
      "Name",
      "Email",
      "Role",
      "Status",
      "Country",
      "Joined Date",
    ];
    const rows = filteredUsers.map((user) => [
      user.name,
      user.email,
      user.role,
      user.status,
      user.country,
      user.joinedAt,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "global-students-users.csv";
    link.click();
    URL.revokeObjectURL(url);

    showToast("Users exported successfully!");
  };

  const resetFilters = () => {
    setSearch("");
    setRole("All");
    setStatus("All");
    setPage(1);
  };

  const onViewDetails = (user: User) => {
    setSelectedUser(user);
    setIsDetailsOpen(true);
  };
  const handleRoleChange = (id: string, newRole: UserRole) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id ? { ...user, role: newRole } : user,
      ),
    );
  };
  const handleDeleteClick = (user: User) => {
    setDeleteUser(user);
    setIsDeleteOpen(true);
  };

  const handleDelete = (id: string | number) => {
    handleDelete(id);
    setIsDeleteOpen(false);
    setDeleteUser(null);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="space-y-6 ">
        {/* Page Header */}
        <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 text-xs text-slate-400">
              Administration / Users
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
              User Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage students, teachers, mentors and institutions.
            </p>
          </div>
        </section>

        {/* Statistics */}
        <UserStats users={users} />

        {/* Toolbar */}
        <UserToolbar
          search={search}
          setSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          role={role}
          setRole={(value) => {
            setRole(value);
            setPage(1);
          }}
          status={status}
          setStatus={(value) => {
            setStatus(value);
            setPage(1);
          }}
          onAdd={openAddModal}
          onExport={handleExport}
          onReset={resetFilters}
        />

        {/* Users Table (no edit prop) */}
        <UsersTable
          users={users}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onViewDetails={onViewDetails}
          onStatusChange={handleStatusChange}
          onRoleChange={handleRoleChange}
          handleDeleteClick={handleDeleteClick}
        />
        {/* user  main  */}
        <UserDetailsModal
          user={selectedUser}
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          onStatusChange={handleStatusChange}
          handleDeleteClick={handleDeleteClick}
        />

        <DeleteUserModal
          user={deleteUser}
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setDeleteUser(null);
          }}
          handleDelete={handleDelete}
        />
      </main>

      {/* Add User Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#073B3A]">
                  Add New User
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Create a new platform account.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Role</label>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value as UserRole })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                >
                  <option value="Student">Student</option>
                  <option value="Teacher">Teacher</option>
                  <option value="Mentor">Mentor</option>
                  <option value="Institution Admin">Institution Admin</option>
                  <option value="Platform Admin">Platform Admin</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Country
                </label>
                <input
                  required
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                  placeholder="Enter country"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B5350]"
              >
                Create User
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-70 flex items-center gap-2 rounded-xl bg-[#073B3A] px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

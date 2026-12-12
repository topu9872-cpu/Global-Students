"use client";

import { useEffect, useRef, useState } from "react";
import {
  Download,
  Plus,
  Settings,
  CheckCircle2,
  UserPlus,
  Building2,
  BookOpen,
  AlertCircle,
} from "lucide-react";
import { UserManagement } from "./dashboard.UserManagement";
import { OverviewAnalytics } from "./dashboard.OverviewAnalytics";
import { User } from "./types/Users";

const INITIAL_USERS: User[] = [
  {
    id: 1,
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Student",
    status: "Active",
    date: "Dec 09, 2026",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Student",
    status: "Active",
    date: "Dec 09, 2026",
  },
  {
    id: 3,
    name: "Tanvir Hasan",
    email: "tanvir@example.com",
    role: "Teacher",
    status: "Pending",
    date: "Dec 08, 2026",
  },
  {
    id: 4,
    name: "Sadia Islam",
    email: "sadia@example.com",
    role: "Student",
    status: "Active",
    date: "Dec 08, 2026",
  },
  {
    id: 5,
    name: "Mahmud Hasan",
    email: "mahmud@example.com",
    role: "Institution Admin",
    status: "Suspended",
    date: "Dec 07, 2026",
  },
  {
    id: 6,
    name: "Ayesha Rahman",
    email: "ayesha@example.com",
    role: "Student",
    status: "Active",
    date: "Dec 07, 2026",
  },
  {
    id: 7,
    name: "Sakib Khan",
    email: "sakib@example.com",
    role: "Teacher",
    status: "Pending",
    date: "Dec 06, 2026",
  },
  {
    id: 8,
    name: "Mim Akter",
    email: "mim@example.com",
    role: "Student",
    status: "Active",
    date: "Dec 06, 2026",
  },
];

const RECENT_ACTIVITIES = [
  {
    title: "New student registered",
    detail: "Rahim Ahmed created an account",
    time: "2 min ago",
    icon: UserPlus,
    color: "bg-teal-50 text-teal-700",
  },
  {
    title: "Institution submitted",
    detail: "Dhaka International College",
    time: "18 min ago",
    icon: Building2,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Scholarship published",
    detail: "International Scholarship 2027",
    time: "45 min ago",
    icon: BookOpen,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "New report received",
    detail: "Inappropriate content reported",
    time: "1 hour ago",
    icon: AlertCircle,
    color: "bg-red-50 text-red-700",
  },
];

const SYSTEM_SERVICES = [
  { name: "Frontend", operational: true },
  { name: "Database", operational: true },
  { name: "Authentication", operational: true },
  { name: "AI Services", operational: false },
];

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("Overview");
  const [modalOpen, setModalOpen] = useState(false);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const exportUsersCSV = () => {
    const header = ["Name", "Email", "Role", "Status", "Joined"];
    const rows = users.map((u) => [u.name, u.email, u.role, u.status, u.date]);
    const csv = [header, ...rows]
      .map((row) =>
        row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "global-students-users.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("CSV exported successfully!");
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <div className="flex min-h-screen flex-col lg:ml-64">
        <main className="mx-auto w-full max-w-375 flex-1 space-y-6 p-4 sm:p-7">
          {activePage !== "Overview" ? (
            <section className="rounded-xl border border-slate-200 bg-white p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8F2EF] text-[#087B72]">
                <Settings size={26} />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#073B3A]">
                {activePage}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                This admin module is ready for its own frontend implementation.
                The current prototype focuses on the interactive overview.
              </p>
              <button
                onClick={() => setActivePage("Overview")}
                className="mt-5 rounded-lg bg-[#073B3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#0B5350]"
              >
                Back to Overview
              </button>
            </section>
          ) : (
            <>
              {/* Header */}
              <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
                    Dashboard Overview
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Welcome back! Here&apos;s what&apos;s happening across your
                    platform.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={exportUsersCSV}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium hover:bg-slate-50"
                  >
                    <Download size={16} /> Export CSV
                  </button>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="flex items-center gap-2 rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B5350]"
                  >
                    <Plus size={17} /> Add User
                  </button>
                </div>
              </section>

              {/* Component 2: KPIs & Charts */}
              <OverviewAnalytics onNavigate={setActivePage} />

              {/* Component 3: User Table + Activity Feed */}
              <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                <UserManagement
                  users={users}
                  setUsers={setUsers}
                  modalOpen={modalOpen}
                  setModalOpen={setModalOpen}
                  onNotify={showToast}
                  onViewAll={() => setActivePage("Users")}
                />

                <div className="rounded-xl border border-slate-200 bg-white">
                  <div className="border-b border-slate-100 p-5">
                    <h3 className="font-bold text-[#073B3A]">
                      Recent Activity
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Latest platform events
                    </p>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {RECENT_ACTIVITIES.map(
                      ({ title, detail, time, icon: Icon, color }) => (
                        <div key={title} className="flex gap-3 p-4">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${color}`}
                          >
                            <Icon size={17} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700">
                              {title}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {detail}
                            </p>
                            <p className="mt-2 text-[11px] text-slate-400">
                              {time}
                            </p>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </section>

              {/* System Status */}
              <section className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[#073B3A]">System Status</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Demo service availability
                    </p>
                  </div>
                  <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 size={14} /> All demo services operational
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {SYSTEM_SERVICES.map(({ name, operational }) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-lg bg-slate-50 p-4"
                    >
                      <span className="text-sm text-slate-600">{name}</span>
                      <span
                        className={`text-xs font-semibold ${operational ? "text-emerald-600" : "text-slate-400"}`}
                      >
                        {operational ? "Operational" : "Not configured"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>

        <footer className="border-t border-slate-200 px-7 py-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Global Students · Platform Administration
        </footer>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-70 flex items-center gap-2 rounded-xl bg-[#073B3A] px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

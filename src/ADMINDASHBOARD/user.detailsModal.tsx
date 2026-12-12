
"use client";

import {
  X,
  UserRound,
  Mail,
  MapPin,
  CalendarDays,
  ShieldCheck,
  Clock,
  Activity,
  Globe,
  Shield,
  CircleCheck,
  CircleX,
  Ban,
  Trash2,
} from "lucide-react";
import { User, UserStatus } from "./types/Users";

// interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
//   country: string;
//   joinedAt: string;
//   status: string;
// }

interface UserDetailsModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
 onStatusChange: (id: string, status: UserStatus) => void;
  handleDeleteClick:(user:User)=>void
}

export default function UserDetailsModal({
  user,
  isOpen,
  onClose,
  onStatusChange,
  handleDeleteClick
}: UserDetailsModalProps) {
  if (!isOpen || !user) return null;

  const details = [
    { label: "Full Name", value: user.name, icon: UserRound },
    { label: "Email Address", value: user.email, icon: Mail },
    { label: "Role", value: user.role, icon: Shield },
    { label: "Country", value: user.country, icon: MapPin },
    { label: "Joined Date", value: user.joinedAt, icon: CalendarDays },
    { label: "User ID", value: user.id, icon: Globe },
  ];

  const isActive = user.status === "Active";
  const isSuspended = user.status === "Suspended";

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/40 backdrop-blur-sm">

      <div className="min-h-screen bg-slate-50">

        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Administration / User Management
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-800">
                User Details
              </h2>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              title="Close"
            >
              <X size={20} />
            </button>

          </div>
        </header>

        <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">

          {/* Profile Overview */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E8F2EF] text-2xl font-bold text-[#087B72]">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    {user.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {user.email}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">

                    <span className="rounded-full bg-[#E8F2EF] px-3 py-1 text-xs font-medium text-[#087B72]">
                      {user.role}
                    </span>

                    <span className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : isSuspended
                        ? "bg-amber-50 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {user.status}
                    </span>

                  </div>
                </div>

              </div>

              <div className="flex flex-wrap gap-2">

                {isActive ? (
                  <button
                    onClick={() => onStatusChange(user.id as string, "Suspended")}
                    className="flex items-center gap-2 rounded-lg border border-amber-200 px-4 py-2 text-sm font-medium text-amber-700 transition hover:bg-amber-50"
                  >
                    <Ban size={16} />
                    Suspend User
                  </button>
                ) : (
                  <button
                    onClick={() => onStatusChange(user.id as string, "Active")}
                    className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                  >
                    <CircleCheck size={16} />
                    Activate User
                  </button>
                )}

                <button
                  onClick={() => handleDeleteClick(user)}
                  className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-slate-400">
                <CalendarDays size={17} />
                <span className="text-sm">Member Since</span>
              </div>
              <p className="mt-3 text-lg font-semibold text-slate-800">
                {user.joinedAt}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck size={17} />
                <span className="text-sm">Account Status</span>
              </div>
              <p className="mt-3 text-lg font-semibold text-slate-800">
                {user.status}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-slate-400">
                <Activity size={17} />
                <span className="text-sm">Account Role</span>
              </div>
              <p className="mt-3 text-lg font-semibold text-slate-800">
                {user.role}
              </p>
            </div>

          </section>

          {/* Personal Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">

            <div className="mb-6 flex items-center gap-2">
              <UserRound size={19} className="text-[#087B72]" />
              <h3 className="font-semibold text-slate-800">
                Personal Information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {details.map((item:any) => {
                const Icon = item.icon;

                return (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                      <Icon size={15} />
                      {item.label}
                    </div>

                    <p className="break-all text-sm font-medium text-slate-700">
                      {item.value}
                    </p>
                  </div>
                );
              })}

            </div>
          </section>

{/* Recent Activity */}
<section className="rounded-2xl border border-slate-200 bg-white p-6">

  <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
    <div>
      <div className="flex items-center gap-2">
        <Activity size={19} className="text-[#087B72]" />
        <h3 className="font-semibold text-slate-800">
          Recent Activity
        </h3>
      </div>
      <p className="mt-1 text-xs text-slate-400">
        Track user actions and account activities.
      </p>
    </div>

    <button
      type="button"
      className="text-sm font-medium text-[#087B72] hover:underline"
    >
      View All Activity
    </button>
  </div>

  {/* Activity Timeline */}
  <div className="space-y-6">

    {[
      {
        title: "Account Created",
        description: "User account was successfully registered.",
        date: "Dec 12, 2026",
        time: "10:30 AM",
        icon: UserRound,
        color: "bg-emerald-50 text-emerald-600",
      },
      {
        title: "Email Verified",
        description: "User email address was successfully verified.",
        date: "Dec 12, 2026",
        time: "10:35 AM",
        icon: Mail,
        color: "bg-sky-50 text-sky-600",
      },
      {
        title: "Account Login",
        description: "User logged in to Global Students.",
        date: "Dec 12, 2026",
        time: "11:00 AM",
        icon: ShieldCheck,
        color: "bg-teal-50 text-teal-600",
      },
    ].map((activity, index) => {
      const Icon = activity.icon;

      return (
        <div key={index} className="relative flex gap-4">

          {/* Timeline Line */}
          {index !== 2 && (
            <div className="absolute left-4.5 top-10 h-full w-px bg-slate-200" />
          )}

          {/* Icon */}
          <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${activity.color}`}>
            <Icon size={16} />
          </div>

          {/* Activity Details */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-start">

            <div>
              <p className="text-sm font-semibold text-slate-700">
                {activity.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {activity.description}
              </p>
            </div>

            <div className="shrink-0 sm:text-right">
              <p className="text-xs font-medium text-slate-600">
                {activity.date}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {activity.time}
              </p>
            </div>

          </div>
        </div>
      );
    })}

  </div>

</section>


        

        </main>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { StudentFilterTab, StudentItem } from "./Types/messages";
import { RemoveStudentModal } from "./messages.RemoveStudentModal";
import Link from "next/link";

const INITIAL_STUDENTS: StudentItem[] = [
  {
    id: "s1",
    name: "Sarah Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=sarah1",
    isFollowing: true,
    isOnline: false,
    isSuggested: false,
  },
  {
    id: "s2",
    name: "Bana Luunn",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=bana",
    isFollowing: true,
    isOnline: false,
    isSuggested: true,
  },
  {
    id: "s3",
    name: "Sarah Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=sarah2",
    isFollowing: false,
    isOnline: false,
    isSuggested: true,
  },
  {
    id: "s4",
    name: "Sarah Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=sarah3",
    isFollowing: false,
    isOnline: false,
    isSuggested: false,
  },
  {
    id: "s5",
    name: "Sarah Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=sarah4",
    isFollowing: true,
    isOnline: true,
    isSuggested: false,
  },
  {
    id: "s6",
    name: "Sarah Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=sarah5",
    isFollowing: false,
    isOnline: false,
    isSuggested: true,
  },
  {
    id: "s7",
    name: "Banorn Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=banorn",
    isFollowing: false,
    isOnline: false,
    isSuggested: false,
  },
  {
    id: "s8",
    name: "Sarah Chen",
    department: "Computer Science",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?u=sarah6",
    isFollowing: true,
    isOnline: false,
    isSuggested: false,
  },
];

const FILTER_TABS: StudentFilterTab[] = [
  "All Students",
  "Following",
  "Online",
  "Suggested",
];

export default function MessagesPage() {
  const [students, setStudents] = useState<StudentItem[]>(INITIAL_STUDENTS);
  const [activeTab, setActiveTab] = useState<StudentFilterTab>("All Students");
  const [searchQuery, setSearchQuery] = useState("");
  const [studentToRemove, setStudentToRemove] = useState<StudentItem | null>(
    null,
  );

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      if (activeTab === "Following" && !student.isFollowing) return false;
      if (activeTab === "Online" && !student.isOnline) return false;
      if (activeTab === "Suggested" && !student.isSuggested) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = student.name.toLowerCase().includes(q);
        const matchesDept = student.department.toLowerCase().includes(q);
        const matchesRole = student.role.toLowerCase().includes(q);
        return matchesName || matchesDept || matchesRole;
      }

      return true;
    });
  }, [students, activeTab, searchQuery]);

  const handleConfirmRemove = (studentId: string) => {
    setStudents((prev) => prev.filter((item) => item.id !== studentId));
    setStudentToRemove(null);
  };

  

  return (
    <div className="min-h-screen bg-[#EEF3F7] text-slate-900 px-6 sm:px-10 py-6">
      {/* Top Header & Search */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Messages
          </h1>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#224E54]"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#224E54] text-white"
                    : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Student List Card */}
        <section className="bg-white border border-slate-200/80 rounded-xl shadow-2xs overflow-hidden">
          {filteredStudents.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No students match your current filter.
            </div>
          ) : (
           <ul className="divide-y divide-slate-200/80">
  {filteredStudents.map((student) => (
    <li
      key={student.id}
      className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50/70 transition-colors"
    >
      {/* Avatar + Student Info (opens chat) */}
      <Link
        href={`/community/messages/${student.id}`}
        className="flex items-center gap-3.5 min-w-0 flex-1"
      >
        <img
          src={student.avatar}
          alt={student.name}
          className="w-10 h-10 rounded-full object-cover shrink-0 bg-slate-200"
        />
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
            {student.name}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
            <span>
              {student.department} · {student.role}
            </span>
            {student.isOnline && (
              <span
                title="Online"
                className="inline-block w-2 h-2 rounded-full bg-emerald-500 shrink-0"
              />
            )}
          </div>
        </div>
      </Link>

      {/* Row Actions */}
      <div className="flex z-50 cursor-pointer items-center gap-6 sm:gap-10 shrink-0 pr-1 sm:pr-4">
        <button
          type="button"
          onClick={() => setStudentToRemove(student)}
          className="text-xs font-medium text-[#D07A7A] hover:text-[#B84A4A] transition-colors"
        >
          Remove
        </button>
      </div>
    </li>
  ))}
</ul>
          )}
        </section>
      </div>

      {/* Confirmation Modal */}
      <RemoveStudentModal
        student={studentToRemove}
        onCancel={() => setStudentToRemove(null)}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}
